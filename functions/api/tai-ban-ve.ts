// Pages Function: GET /api/tai-ban-ve?id=BG-...&f=0&t=<token>
// Tải 1 file bản vẽ từ R2 sau khi kiểm tra token trong meta.json.
// Link tải chỉ có trong email gửi cho đội kinh doanh.

interface Env {
  RFQ_BUCKET: R2Bucket;
}

function asciiName(name: string): string {
  const n = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w.\-]/g, "_");
  return n.slice(0, 80) || "ban-ve";
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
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
