// Worker entrypoint cho giacongsme (Cloudflare Workers + Static Assets).
// Build trigger 2026-12-02 — ép Cloudflare build lại sau khi chuyển API sang Worker.
// API form báo giá chạy qua fetch handler này — KHÔNG dùng thư mục functions/
// (Pages Functions), vì luồng Workers mới không tự nhận functions/.
// Route:
// - POST /api/bao-gia    -> nhận form báo giá (lưu file vào R2, gửi email)
// - GET  /api/tai-ban-ve -> tải 1 file bản vẽ từ R2 (cần token trong link email)
// - còn lại              -> env.ASSETS.fetch() (trang tĩnh + SPA fallback)
/// <reference types="@cloudflare/workers-types" />

const SALES_EMAIL = "sale.cokhitieuchuan@gmail.com";
const FROM = "SME TECH <bao-gia@giacongsme.com>";
const MAX_FILE_MB = 20;
const MAX_FILES = 5;
const MAX_TOTAL_MB = 100;
const ALLOWED_EXT = new Set(["step", "stp", "stl", "dxf", "pdf"]);

interface Env {
  ASSETS: Fetcher;
  RFQ_BUCKET: R2Bucket;
  EMAIL: {
    send(message: {
      from: string;
      to: string | string[];
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
}

function isFile(v: unknown): v is File {
  return (
    typeof v === "object" &&
    v !== null &&
    "name" in v &&
    "size" in v &&
    "arrayBuffer" in v &&
    typeof (v as File).arrayBuffer === "function"
  );
}

function extOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i + 1).toLowerCase() : "";
}

function safeName(name: string, fallback: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const clean = base
    .replace(/[^\w.\-À-ỹà-ỹ ]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 80);
  return clean || fallback;
}

function asciiName(name: string): string {
  const n = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w.\-]/g, "_");
  return n.slice(0, 80) || "ban-ve";
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function newId(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate(),
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `BG-${ymd}-${rand}`;
}

async function handleBaoGia(request: Request, env: Env): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Không đọc được form gửi lên." }, 400);
  }

  // Honeypot: bot thường điền ô ẩn này — trả thành công giả, không xử lý.
  if (String(form.get("website") ?? "").trim() !== "") {
    return json({ ok: true, id: "" });
  }

  const str = (k: string) => String(form.get(k) ?? "").trim();
  const hoTen = str("ho_ten");
  const email = str("email");
  const dienThoai = str("dien_thoai");
  const soLuong = Number(str("so_luong"));

  if (!hoTen) return json({ ok: false, error: "Vui lòng nhập họ tên." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return json({ ok: false, error: "Email không đúng định dạng." }, 400);
  if (!dienThoai) return json({ ok: false, error: "Vui lòng nhập điện thoại / Zalo." }, 400);
  if (!Number.isFinite(soLuong) || soLuong < 1)
    return json({ ok: false, error: "Số lượng phải lớn hơn 0." }, 400);

  const files = form.getAll("files").filter(isFile);
  if (files.length === 0)
    return json(
      { ok: false, error: "Vui lòng đính kèm ít nhất 1 file bản vẽ (STEP / STL / DXF / PDF)." },
      400,
    );
  if (files.length > MAX_FILES)
    return json({ ok: false, error: `Tối đa ${MAX_FILES} file mỗi lần gửi.` }, 400);

  let total = 0;
  for (const f of files) {
    if (!ALLOWED_EXT.has(extOf(f.name))) {
      return json(
        { ok: false, error: `File "${f.name}" không đúng định dạng. Chỉ nhận STEP / STL / DXF / PDF.` },
        400,
      );
    }
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      return json({ ok: false, error: `File "${f.name}" vượt quá ${MAX_FILE_MB} MB.` }, 400);
    }
    total += f.size;
  }
  if (total > MAX_TOTAL_MB * 1024 * 1024) {
    return json({ ok: false, error: `Tổng dung lượng file vượt quá ${MAX_TOTAL_MB} MB.` }, 400);
  }

  const id = newId();
  const token = crypto.randomUUID();
  const origin = new URL(request.url).origin;

  const stored: { name: string; key: string; size: number }[] = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const key = `rfq/${id}/${i + 1}-${safeName(f.name, `ban-ve-${i + 1}`)}`;
    await env.RFQ_BUCKET.put(key, f, {
      httpMetadata: { contentType: f.type || "application/octet-stream" },
    });
    stored.push({ name: f.name, key, size: f.size });
  }

  const meta = {
    id,
    token,
    createdAt: new Date().toISOString(),
    ho_ten: hoTen,
    cong_ty: str("cong_ty"),
    email,
    dien_thoai: dienThoai,
    vat_lieu: str("vat_lieu"),
    so_luong: soLuong,
    dung_sai: str("dung_sai"),
    xu_ly_be_mat: str("xu_ly_be_mat"),
    ngay_can_hang: str("ngay_can_hang"),
    ghi_chu: str("ghi_chu"),
    files: stored,
  };
  await env.RFQ_BUCKET.put(`rfq/${id}/meta.json`, JSON.stringify(meta), {
    httpMetadata: { contentType: "application/json" },
  });

  const links = stored
    .map(
      (s, i) =>
        `${i + 1}. ${s.name} (${(s.size / 1024 / 1024).toFixed(2)} MB)\n   ${origin}/api/tai-ban-ve?id=${encodeURIComponent(id)}&f=${i}&t=${encodeURIComponent(token)}`,
    )
    .join("\n");

  const body = [
    `Yêu cầu báo giá mới — mã ${id}`,
    ``,
    `Họ tên: ${hoTen}`,
    `Công ty: ${meta.cong_ty || "—"}`,
    `Email: ${email}`,
    `Điện thoại / Zalo: ${dienThoai}`,
    `Vật liệu: ${meta.vat_lieu || "—"}`,
    `Số lượng: ${soLuong}`,
    `Dung sai yêu cầu: ${meta.dung_sai || "theo bản vẽ"}`,
    `Xử lý bề mặt: ${meta.xu_ly_be_mat || "—"}`,
    `Ngày cần hàng: ${meta.ngay_can_hang || "—"}`,
    `Ghi chú: ${meta.ghi_chu || "—"}`,
    ``,
    `File bản vẽ (${stored.length} file — link tải, cần token, file lưu 30 ngày):`,
    links,
    ``,
    `Trả lời khách trong ngày làm việc.`,
  ].join("\n");

  // LƯU Ý: gói Workers Free chỉ gửi được tới địa chỉ đã xác minh — nên email này
  // chỉ gửi cho đội kinh doanh; khách nhận xác nhận ngay trên màn hình web.
  // Muốn gửi email xác nhận cho khách (địa chỉ bất kỳ) thì cần Workers Paid ($5/tháng).
  let emailSent = true;
  try {
    await env.EMAIL.send({
      from: FROM,
      to: SALES_EMAIL,
      subject: `[Báo giá giacongsme] ${hoTen} — ${soLuong} chi tiết — ${id}`,
      text: body,
    });
  } catch (err) {
    emailSent = false;
    console.error("EMAIL SEND FAILED", id, err);
  }

  return json({ ok: true, id, emailSent });
}

async function handleTaiBanVe(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") ?? "";
  const token = url.searchParams.get("t") ?? "";
  const f = Number(url.searchParams.get("f") ?? "");

  if (!/^BG-\d{8}-[A-Z0-9]{6}$/.test(id) || !token || !Number.isInteger(f) || f < 0) {
    return new Response("Không tìm thấy file.", { status: 404 });
  }

  const metaObj = await env.RFQ_BUCKET.get(`rfq/${id}/meta.json`);
  if (!metaObj) return new Response("Không tìm thấy file.", { status: 404 });
  const meta = (await metaObj.json()) as {
    token?: string;
    files?: { name: string; key: string }[];
  };
  if (meta.token !== token || !meta.files || !meta.files[f]) {
    return new Response("Link tải không hợp lệ.", { status: 403 });
  }

  const file = meta.files[f];
  const obj = await env.RFQ_BUCKET.get(file.key);
  if (!obj || !obj.body) return new Response("Không tìm thấy file.", { status: 404 });

  const headers = new Headers();
  headers.set("content-type", obj.httpMetadata?.contentType ?? "application/octet-stream");
  headers.set(
    "content-disposition",
    `attachment; filename="${asciiName(file.name)}"; filename*=UTF-8''${encodeURIComponent(file.name)}`,
  );
  return new Response(obj.body, { headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/bao-gia" && request.method === "POST") {
      return handleBaoGia(request, env);
    }
    if (url.pathname === "/api/tai-ban-ve" && request.method === "GET") {
      return handleTaiBanVe(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
