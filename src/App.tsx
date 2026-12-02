import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cog,
  FileUp,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  RefreshCw,
  Scissors,
  Sparkles,
  X,
} from "lucide-react";
import phay from "./content/services/phay-cnc.json";
import tien from "./content/services/tien-cnc.json";
import catDay from "./content/services/cat-day-wire-edm.json";
import xuLy from "./content/services/xu-ly-be-mat.json";
import lapRap from "./content/services/lap-rap.json";

type Faq = { q: string; a: string };
type Spec = { label: string; value: string };
type Service = {
  title: string;
  slug: string;
  short: string;
  intro: string;
  benefits: unknown[];
  materials: unknown[];
  specs: Spec[];
  faqs: Faq[];
};

const HOTLINE = "0372068721";
const EMAIL = "sale.cokhitieuchuan@gmail.com";
const ADDRESS = "KCN Đại Đồng, xã Đại Đồng, tỉnh Bắc Ninh";
const ZALO_URL = "https://zalo.me/0372068721";
const MAX_FILE_MB = 20;
const ALLOWED_EXT = new Set(["step", "stp", "stl", "dxf", "pdf"]);

/** CMS có thể lưu danh sách dạng chuỗi hoặc dạng object — chuẩn hoá về chuỗi. */
function toStr(v: unknown): string {
  if (typeof v === "string") return v;
  if (v && typeof v === "object") return String(Object.values(v as object)[0] ?? "");
  return "";
}

/** Giá trị "CẦN ĐIỀN" không hiển thị nguyên văn ra web — chỉ hiện "Đang cập nhật". */
function displaySpec(v: string): string {
  if (!v.includes("CẦN ĐIỀN")) return v;
  const rest = v.replace(/^CẦN ĐIỀN\s*[—–-]\s*/, "");
  if (rest && rest !== v) return `Đang cập nhật — ${rest}`;
  return "Đang cập nhật";
}

const SERVICES: Service[] = [phay, tien, catDay, xuLy, lapRap] as Service[];

const WHY_CHOOSE = [
  { n: "01", title: "Tư vấn kỹ thuật", desc: "Tư vấn giải pháp gia công phù hợp với bản vẽ và yêu cầu kỹ thuật của khách hàng." },
  { n: "02", title: "Báo giá trong ngày", desc: "Nhận báo giá trong ngày làm việc, kèm thời gian giao hàng dự kiến." },
  { n: "03", title: "Tiến hành gia công", desc: "Sản xuất theo đúng bản vẽ và yêu cầu kỹ thuật đã xác nhận." },
  { n: "04", title: "Linh kiện tiêu chuẩn", desc: "Hơn 1.000 mã linh kiện tiêu chuẩn sẵn có, hỗ trợ lắp ráp đồng bộ." },
  { n: "05", title: "Giao vận nhanh chóng", desc: "Đóng gói chống trầy xước, giao hàng tận nơi đúng hẹn." },
  { n: "06", title: "Hỗ trợ và hướng dẫn", desc: "Hỗ trợ kỹ thuật trong suốt quá trình đặt hàng và sau giao hàng." },
];

const PROCESS = [
  { n: 1, title: "Gửi bản vẽ", desc: "Gửi file bản vẽ (STEP / STL / DXF / PDF) qua email hoặc Zalo, kèm vật liệu, số lượng, ngày cần hàng." },
  { n: 2, title: "Báo giá trong ngày", desc: "Nhận báo giá trong ngày làm việc, kèm thời gian giao hàng dự kiến." },
  { n: 3, title: "Xác nhận & sản xuất", desc: "Xác nhận đơn hàng, sản xuất theo đúng bản vẽ và yêu cầu kỹ thuật." },
  { n: 4, title: "Kiểm tra chất lượng", desc: "Đo kiểm thành phẩm theo bản vẽ trước khi giao hàng." },
  { n: 5, title: "Giao hàng", desc: "Đóng gói chống trầy xước, giao hàng tận nơi đúng hẹn." },
];

const MACHINES = [
  { name: "Trung tâm gia công đứng / Máy phay CNC đứng", brand: "JINZOO JZ-855, HOOGI G-V650, HISION", spec: "Hành trình 800 × 550 × 550 mm, đầu côn BT40", count: 10 },
  { name: "Máy tiện CNC băng nghiêng", brand: "PMW P-C400K", spec: "Tiện trục, mặt đầu, ren trong — ngoài chính xác cao", count: 6 },
  { name: "Máy cắt dây (Wire EDM)", brand: "EDM Wire-Cut", spec: "Cắt biên dạng phức tạp, khuôn mẫu, độ nhẵn và chính xác cao", count: 2 },
];

const MATERIALS = [
  { name: "Nhôm", desc: "Nhôm hợp kim — nhẹ, gia công nhanh, anodize được." },
  { name: "Đồng thau", desc: "Đồng thau — gia công tốt, dùng cho chi tiết chính xác." },
  { name: "Đồng đỏ", desc: "Đồng đỏ — dẫn điện, dẫn nhiệt tốt." },
  { name: "Thép", desc: "Thép — chi tiết chịu lực, khuôn mẫu." },
  { name: "Inox (SUS)", desc: "Inox SUS — chống gỉ, dùng cho môi trường khắc nghiệt." },
];

const FINISHES = [
  { name: "Anodize", desc: "Tăng độ cứng bề mặt và khả năng chống oxy hóa cho nhôm, cho lớp màu trang trí hoặc chi tiết chịu mài mòn." },
  { name: "Mạ kẽm", desc: "Bảo vệ chi tiết thép khỏi gỉ sét, chi phí hợp lý, phù hợp cho chi tiết kết cấu và linh kiện cơ khí." },
  { name: "Sơn tĩnh điện", desc: "Lớp sơn đều màu, bền màu, chống trầy tốt. Có thể chọn mã màu RAL theo yêu cầu thương hiệu." },
  { name: "Đánh bóng", desc: "Làm phẳng và tăng độ bóng bề mặt cho chi tiết inox, nhôm, đồng thau trước khi giao hoặc trước khi mạ." },
];

const HOME_FAQS: Faq[] = [
  { q: "CNC là gì?", a: "CNC (Computer Numerical Control) là phương pháp gia công cắt gọt trong đó máy công cụ chạy theo chương trình số hoá từ bản vẽ CAD/CAM. Nhờ đó chi tiết được tạo hình chính xác, lặp lại ổn định giữa các lần sản xuất — phù hợp cho cả chi tiết đơn lẻ lẫn lô sản xuất." },
  { q: "Thời gian báo giá / giao hàng?", a: "Báo giá được gửi trong ngày làm việc sau khi nhận đủ bản vẽ và thông tin vật liệu, số lượng, ngày cần hàng. Thời gian sản xuất phụ thuộc số lượng và công đoạn xử lý bề mặt; tiến độ dự kiến được ghi rõ trong báo giá và xác nhận trước khi sản xuất." },
  { q: "Có kiểm tra chất lượng trước khi giao không?", a: "Có. Mọi đơn hàng đều qua bước đo kiểm thành phẩm theo bản vẽ (kích thước, ren, độ vuông góc, độ nhám khi có yêu cầu) trước khi đóng gói và giao hàng. SME TECH gửi kết quả đo kèm đơn khi khách hàng yêu cầu." },
  { q: "File bản vẽ có được bảo mật không?", a: "File bản vẽ được SME TECH bảo mật, chỉ dùng cho mục đích báo giá và sản xuất, không chia sẻ cho bên thứ ba. Khi cần, hai bên có thể ký thoả thuận bảo mật (NDA) trước khi trao đổi bản vẽ chi tiết." },
  { q: "Hỗ trợ những định dạng file nào?", a: "STEP, STP, STL, DXF, PDF. Khuyến khích gửi kèm bản vẽ 3D và bản vẽ 2D ghi rõ dung sai, vật liệu, số lượng và ngày cần hàng để báo giá nhanh hơn. Giới hạn 20 MB mỗi file." },
  { q: "Có nhận đơn số lượng nhỏ (prototype) không?", a: "Có. SME TECH nhận từ 1 chi tiết (prototype, chi tiết thay thế, sửa chữa máy) tới lô sản xuất định kỳ hàng nghìn chi tiết. Với đơn lô lớn, đội kỹ thuật sẽ tư vấn phương án gá, vật liệu và công đoạn để tối ưu chi phí." },
];

function normalizePath(raw: string): string {
  let p = decodeURIComponent(raw);
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p === "" ? "/" : p;
}

function go(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Link({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        go(to);
        window.scrollTo(0, 0);
      }}
    >
      {children}
    </a>
  );
}

function humanSize(b: number): string {
  if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(b / 1024))} KB`;
}

function extOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i + 1).toLowerCase() : "";
}

function Accordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <div key={f.q} className={`faq__item${open === i ? " is-open" : ""}`}>
          <button
            className="faq__btn"
            type="button"
            aria-expanded={open === i ? "true" : "false"}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            {f.q}
            <span className="faq__ic">{open === i ? "−" : "+"}</span>
          </button>
          <div className="faq__panel">
            <p>{displaySpec(f.a)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function AccordionList({ items }: { items: { name: string; desc: string }[] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="acc">
      {items.map((f, i) => (
        <div key={f.name} className={`acc__item${open === i ? " is-open" : ""}`}>
          <button
            className="acc__btn"
            type="button"
            aria-expanded={open === i ? "true" : "false"}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            {f.name}
            <span className="acc__ic">{open === i ? "−" : "+"}</span>
          </button>
          <div className="acc__panel">
            <p>{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Form báo giá dùng chung cho hero trang chủ và trang /bao-gia/ — POST thật tới /api/bao-gia. */
function QuoteForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [fileMsg, setFileMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ref, setRef] = useState("");
  const [emailOk, setEmailOk] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(incoming: FileList | File[]) {
    let rejected = 0;
    let duplicate = 0;
    const next = [...files];
    Array.from(incoming).forEach((f) => {
      if (!f || !f.name) return;
      if (extOf(f.name) && !ALLOWED_EXT.has(extOf(f.name))) {
        rejected++;
        return;
      }
      if (next.some((x) => x.name === f.name && x.size === f.size)) {
        duplicate++;
        return;
      }
      next.push(f);
    });
    setFiles(next);
    const notes: string[] = [];
    if (rejected) notes.push(`${rejected} file không đúng định dạng hỗ trợ (STEP / STL / DXF / PDF).`);
    if (duplicate) notes.push(`${duplicate} file đã có trong danh sách.`);
    const tooBig = next.filter((f) => f.size > MAX_FILE_MB * 1024 * 1024).length;
    if (tooBig) notes.push(`${tooBig} file vượt 20 MB, vui lòng gửi qua email hoặc Zalo.`);
    setFileMsg(notes.join(" "));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrMsg("");
    if (files.length === 0) {
      setErrMsg("Vui lòng chọn ít nhất một file bản vẽ (STEP / STL / DXF / PDF).");
      setStatus("error");
      return;
    }
    const tooBig = files.filter((f) => f.size > MAX_FILE_MB * 1024 * 1024);
    if (tooBig.length > 0) {
      setErrMsg(`Có ${tooBig.length} file vượt quá 20 MB. Vui lòng xoá hoặc gửi riêng qua email/Zalo.`);
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const fd = new FormData(e.currentTarget);
      fd.delete("files");
      files.forEach((f) => fd.append("files", f));
      const res = await fetch("/api/bao-gia", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; emailSent?: boolean; error?: string };
      if (res.ok && data.ok) {
        setRef(data.id ?? "");
        setEmailOk(data.emailSent !== false);
        setStatus("sent");
      } else {
        setErrMsg(data.error ?? "Không gửi được. Vui lòng thử lại hoặc liên hệ trực tiếp.");
        setStatus("error");
      }
    } catch {
      setErrMsg("Không kết nối được máy chủ. Vui lòng gửi bản vẽ qua email hoặc Zalo.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="quote-sent">
        <h3>
          <CheckCircle2 size={18} /> Đã nhận yêu cầu báo giá{ref ? ` — mã ${ref}` : ""}
        </h3>
        <p>Chúng tôi sẽ báo giá trong ngày làm việc. Vui lòng giữ mã yêu cầu để đối chiếu.</p>
        {!emailOk && (
          <p className="note">
            Lưu ý: email thông báo cho đội kinh doanh gặp sự cố — yêu cầu của anh đã được lưu, đội kinh
            doanh sẽ kiểm tra lại. Cần gấp thì gọi hotline <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>.
          </p>
        )}
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />
      <label
        className={`drop${dragOver ? " is-over" : ""}`}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer?.files) addFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          name="files"
          multiple
          accept=".step,.stp,.stl,.dxf,.pdf"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <span className="drop__icon" aria-hidden="true">
          <FileUp size={17} />
        </span>
        <span className="drop__title">Kéo thả hoặc chọn bản vẽ</span>
        <span className="drop__hint">STEP, STL, DXF, PDF · tối đa 20 MB/file</span>
      </label>
      {files.length > 0 && (
        <ul className="filelist">
          {files.map((f, idx) => (
            <li key={`${f.name}-${f.size}`}>
              <span className="fname">{f.name}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="fmeta">
                  {humanSize(f.size)}
                  {f.size > MAX_FILE_MB * 1024 * 1024 ? " · quá 20 MB" : ""}
                </span>
                <button
                  type="button"
                  className="fdel"
                  aria-label={`Xoá ${f.name}`}
                  onClick={() => {
                    setFiles(files.filter((_, i) => i !== idx));
                    setFileMsg("");
                  }}
                >
                  ×
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {fileMsg && <p className="form-msg form-msg--warn">{fileMsg}</p>}

      <div className="field-row">
        <label className="field">
          <span>Họ tên *</span>
          <input required name="ho_ten" placeholder="Nguyễn Văn A" />
        </label>
        <label className="field">
          <span>Công ty</span>
          <input name="cong_ty" placeholder="Tên công ty" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Email *</span>
          <input required name="email" type="email" placeholder="ban@congty.vn" />
        </label>
        <label className="field">
          <span>Điện thoại / Zalo *</span>
          <input required name="dien_thoai" placeholder="09xx xxx xxx" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Vật liệu</span>
          <select name="vat_lieu" defaultValue="Nhôm">
            <option>Nhôm</option>
            <option>Đồng thau</option>
            <option>Đồng đỏ</option>
            <option>Thép</option>
            <option>Inox SUS</option>
            <option>Nhựa kỹ thuật</option>
            <option>Khác</option>
          </select>
        </label>
        <label className="field">
          <span>Số lượng *</span>
          <input required name="so_luong" type="number" min={1} placeholder="100" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Dung sai yêu cầu</span>
          <input name="dung_sai" placeholder="Ghi dung sai theo bản vẽ, để trống nếu chưa rõ" />
        </label>
        <label className="field">
          <span>Xử lý bề mặt</span>
          <select name="xu_ly_be_mat" defaultValue="Không">
            <option>Không</option>
            <option>Anodize</option>
            <option>Mạ kẽm</option>
            <option>Sơn tĩnh điện</option>
            <option>Đánh bóng</option>
            <option>Khác</option>
          </select>
        </label>
      </div>
      <label className="field">
        <span>Ngày cần hàng</span>
        <input name="ngay_can_hang" type="date" />
      </label>
      <label className="field">
        <span>Ghi chú kỹ thuật (không bắt buộc)</span>
        <textarea name="ghi_chu" rows={2} placeholder="Yêu cầu thêm về chi tiết, đóng gói, giao hàng..." />
      </label>

      {status === "error" && errMsg && <p className="form-msg form-msg--err">{errMsg}</p>}
      <button className="btn btn--primary btn--full" type="submit" disabled={status === "sending"}>
        <FileUp size={18} /> {status === "sending" ? "Đang gửi..." : "Nhận báo giá trong ngày"}
      </button>
      <p className="quote-card__fine">File bản vẽ được bảo mật, SME TECH chỉ dùng để báo giá.</p>
    </form>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__inner">
          <span>
            <strong>Báo giá trong ngày làm việc</strong> — gửi bản vẽ STEP / STL / DXF / PDF
          </span>
          <span className="topbar__links">
            <a href={`tel:${HOTLINE}`}>Hotline/Zalo: {HOTLINE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </span>
        </div>
      </header>
      <nav className={`nav${stuck ? " is-stuck" : ""}`}>
        <div className="wrap nav__inner">
          <Link to="/" className="logo" aria-label="SME TECH - trang chủ">
            <span className="logo__mark">SME</span>
            <span className="logo__text">
              TECH<em>Gia công CNC</em>
            </span>
          </Link>
          <ul
            className={`nav__menu${menuOpen ? " is-open" : ""}`}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) {
                setMenuOpen(false);
                setDdOpen(false);
              }
            }}
          >
            <li className={`nav__dd${ddOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="nav__dd-toggle"
                aria-haspopup="true"
                aria-expanded={ddOpen ? "true" : "false"}
                onClick={() => setDdOpen(!ddOpen)}
              >
                Dịch vụ <ChevronDown size={13} />
              </button>
              <ul className="nav__dd-menu">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/${s.slug}/`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link to="/may-moc/">Máy móc</Link>
            </li>
            <li>
              <Link to="/vat-lieu/">Vật liệu</Link>
            </li>
            <li>
              <Link to="/quy-trinh/">Quy trình</Link>
            </li>
            <li>
              <Link to="/chat-luong/">Chất lượng</Link>
            </li>
            <li>
              <Link to="/gioi-thieu/">Về công ty</Link>
            </li>
            <li>
              <Link to="/blog/">Blog</Link>
            </li>
          </ul>
          <div className="nav__actions">
            <a className="btn btn--primary" href="/bao-gia/" onClick={(e) => { e.preventDefault(); go("/bao-gia/"); window.scrollTo(0, 0); }}>
              Nhận báo giá trong ngày
            </a>
            <button
              className="nav__burger"
              type="button"
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen ? "true" : "false"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>
      <div className="mobile-cta">
        <Link to="/bao-gia/" className="btn btn--primary btn--full">
          Nhận báo giá trong ngày
        </Link>
        <a className="btn btn--ghost" href={`tel:${HOTLINE}`} aria-label={`Gọi hotline ${HOTLINE}`}>
          Gọi
        </a>
        <a className="btn btn--ghost" href={ZALO_URL} target="_blank" rel="noopener" aria-label="Chat Zalo">
          Zalo
        </a>
      </div>
    </>
  );
}

function ContactBox() {
  return (
    <aside className="contact-box">
      <span className="eyebrow">Liên hệ trực tiếp</span>
      <h2>Liên Hệ</h2>
      <p className="contact-box__lead">
        Cần tư vấn phương án gia công hoặc tiến độ gấp? Gọi hotline, nhắn Zalo hoặc gửi email — đội kỹ thuật
        SME TECH phản hồi trong ngày làm việc.
      </p>
      <ul className="contact-box__list">
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <Phone size={17} />
          </span>
          <div>
            <span className="contact-box__label">Hotline / Zalo</span>
            <a className="contact-box__value" href={`tel:${HOTLINE}`}>
              {HOTLINE}
            </a>
          </div>
          <a className="btn btn--primary contact-box__btn" href={`tel:${HOTLINE}`}>
            Gọi ngay
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <MessageCircle size={17} />
          </span>
          <div>
            <span className="contact-box__label">Zalo</span>
            <a className="contact-box__value" href={ZALO_URL} target="_blank" rel="noopener">
              zalo.me/{HOTLINE}
            </a>
          </div>
          <a className="btn btn--ghost contact-box__btn" href={ZALO_URL} target="_blank" rel="noopener">
            Nhắn Zalo
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <Mail size={17} />
          </span>
          <div>
            <span className="contact-box__label">Email</span>
            <a className="contact-box__value" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
          <a className="btn btn--ghost contact-box__btn" href={`mailto:${EMAIL}`}>
            Gửi email
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <MapPin size={17} />
          </span>
          <div>
            <span className="contact-box__label">Địa chỉ xưởng</span>
            <span className="contact-box__value">{ADDRESS}</span>
          </div>
        </li>
      </ul>
      <Link to="/bao-gia/" className="btn btn--primary btn--full contact-box__cta">
        Nhận báo giá trong ngày
      </Link>
      <p className="contact-box__fine">Gửi kèm bản vẽ STEP / STL / DXF / PDF để được báo giá nhanh nhất.</p>
    </aside>
  );
}

function CtaBand() {
  return (
    <section className="final-cta">
      <div className="wrap final-cta__inner">
        <div>
          <span className="eyebrow eyebrow--light">Sẵn sàng báo giá</span>
          <h2>Gửi bản vẽ — nhận báo giá trong ngày</h2>
          <p>File STEP / STL / DXF / PDF — tối đa 20 MB/file. File của anh được bảo mật, chỉ dùng để báo giá.</p>
        </div>
        <div className="final-cta__actions">
          <Link to="/bao-gia/" className="btn btn--primary">
            Nhận báo giá trong ngày
          </Link>
          <a className="btn btn--light" href={`tel:${HOTLINE}`}>
            Gọi hotline {HOTLINE}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer__col footer__col--brand">
            <Link to="/" className="logo logo--light" aria-label="SME TECH - trang chủ">
              <span className="logo__mark">SME</span>
              <span className="logo__text">
                TECH<em>Gia công CNC</em>
              </span>
            </Link>
            <p>
              SME TECH — gia công CNC theo yêu cầu: phay, tiện, cắt dây Wire EDM, xử lý bề mặt, lắp ráp và
              giao hàng tận nơi.
            </p>
            <p className="footer__fine">File bản vẽ được bảo mật và chỉ dùng để báo giá.</p>
          </div>
          <div className="footer__col">
            <h4>Dịch vụ</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}/`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4>Thông tin</h4>
            <ul>
              <li>
                <Link to="/may-moc/">Năng lực sản xuất</Link>
              </li>
              <li>
                <Link to="/vat-lieu/">Vật liệu gia công</Link>
              </li>
              <li>
                <Link to="/xu-ly-be-mat/">Hoàn thiện bề mặt</Link>
              </li>
              <li>
                <Link to="/quy-trinh/">Quy trình làm việc</Link>
              </li>
              <li>
                <Link to="/chat-luong/">Quản lý chất lượng</Link>
              </li>
              <li>
                <Link to="/blog/">Blog / Tài nguyên</Link>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Liên hệ</h4>
            <ul className="footer__contact">
              <li>
                Hotline: <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>
              </li>
              <li>
                Zalo:{" "}
                <a href={ZALO_URL} target="_blank" rel="noopener">
                  {HOTLINE}
                </a>
              </li>
              <li>
                Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>Địa chỉ: {ADDRESS}</li>
            </ul>
            <Link to="/bao-gia/" className="btn btn--ghost">
              Gửi bản vẽ
            </Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {year} SME TECH. Bảo lưu mọi quyền.</span>
        </div>
      </footer>
    </>
  );
}

const SERVICE_ICONS = [Cog, RefreshCw, Scissors, Sparkles, PackageCheck];

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__inner">
          <div className="hero__copy">
            <span className="hero__badge">SME TECH · Gia công CNC theo yêu cầu</span>
            <h1>
              Báo giá gia công CNC <span className="hl">trong ngày</span>
            </h1>
            <p className="hero__sub">
              Phay CNC, tiện CNC, cắt dây Wire EDM, xử lý bề mặt, lắp ráp &amp; giao hàng. Gửi bản vẽ, nhận
              báo giá trong ngày làm việc.
            </p>
            <ul className="hero__usp">
              <li>
                <strong>18 máy CNC</strong> đang vận hành tại xưởng
              </li>
              <li>
                <strong>1.000+ mã linh kiện</strong> tiêu chuẩn sẵn có
              </li>
              <li>
                <strong>Đo kiểm QC</strong> trước khi giao hàng
              </li>
              <li>
                <strong>Bảo mật file</strong> — chỉ dùng để báo giá
              </li>
            </ul>
            <p className="hero__note">File STEP / STL / DXF / PDF — tối đa 20 MB/file</p>
          </div>
          <div className="quote-card" id="bao-gia">
            <div className="quote-card__head">
              <h2>Nhận báo giá trong ngày</h2>
              <p>Tải bản vẽ lên, chọn vật liệu và số lượng — SME TECH phản hồi trong ngày làm việc.</p>
            </div>
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="section" id="dich-vu">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Dịch vụ gia công</span>
            <h2>Năm dịch vụ chính của SME TECH</h2>
            <p>
              Từ một chi tiết đơn lẻ tới lô sản xuất, SME TECH phụ trách trọn gói: gia công, xử lý bề mặt, lắp
              ráp, đo kiểm và giao hàng tận nơi.
            </p>
          </div>
          <div className="grid g3">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <article className="card" key={s.slug}>
                  <div className="card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <Link to={`/${s.slug}/`} className="link-more">
                    Xem danh mục →
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="cta-inline">
            <div>
              <h3>Chưa rõ nên chọn dịch vụ nào?</h3>
              <p>Gửi bản vẽ, đội kỹ thuật SME TECH tư vấn phương án gia công phù hợp với dung sai và ngân sách.</p>
            </div>
            <Link to="/bao-gia/" className="btn btn--primary">
              Nhận báo giá trong ngày
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="vi-sao">
        <div className="wrap">
          <div className="two-col">
            <div className="two-col__media">
              <div className="media-card">
                <div className="media-card__top">
                  <span className="media-card__dot"></span>
                  <span className="media-card__dot"></span>
                  <span className="media-card__dot"></span>
                </div>
                <div className="media-card__body">
                  <p className="media-card__label">Bản vẽ đã xác nhận</p>
                  <div className="media-card__rows">
                    <span>Vật liệu: Theo yêu cầu kỹ thuật</span>
                    <span>Số lượng: Theo đơn hàng</span>
                    <span>Dung sai: Theo bản vẽ — xác nhận khi báo giá</span>
                    <span>Tiến độ: Cập nhật theo từng đơn hàng</span>
                  </div>
                  <div className="media-card__bar">
                    <i style={{ width: "78%" }}></i>
                  </div>
                  <p className="media-card__hint">Trạng thái: đang sản xuất · QC trước giao hàng</p>
                </div>
              </div>
            </div>
            <div className="two-col__copy">
              <span className="eyebrow">Vì sao chọn SME TECH</span>
              <h2>Một đầu mối cho cả chuỗi gia công</h2>
              <ul className="check-list">
                {WHY_CHOOSE.map((w) => (
                  <li key={w.n}>{w.desc}</li>
                ))}
              </ul>
              <Link to="/may-moc/" className="btn btn--ghost">
                Xem năng lực sản xuất
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="quy-trinh">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Quy trình làm việc</span>
            <h2>Năm bước từ bản vẽ tới giao hàng</h2>
            <p>Mỗi bước đều được xác nhận với khách hàng trước khi chuyển sang bước tiếp theo.</p>
          </div>
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.n} className="step">
                <span className="step__no">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 24 }}>
            <Link to="/quy-trinh/" className="link-more">
              Xem quy trình chi tiết →
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--soft" id="nang-luc">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Năng lực sản xuất</span>
            <h2>18 máy CNC tại xưởng SME TECH</h2>
            <p>Danh mục thiết bị chính, phù hợp cho cả chi tiết đơn lẻ (prototype) và lô sản xuất định kỳ.</p>
          </div>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Thiết bị</th>
                  <th>Thương hiệu &amp; Model</th>
                  <th>Thông số</th>
                  <th>Số lượng</th>
                </tr>
              </thead>
              <tbody>
                {MACHINES.map((m) => (
                  <tr key={m.name}>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td>{m.brand}</td>
                    <td>{m.spec}</td>
                    <td>
                      <span className="tag">{m.count} máy</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16 }}>
            <Link to="/may-moc/" className="link-more">
              Xem danh mục máy móc →
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="vat-lieu">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Vật liệu gia công</span>
            <h2>Nhôm, đồng thau, đồng đỏ, thép và inox (SUS)</h2>
            <p>
              Khai triển theo yêu cầu kỹ thuật và môi trường làm việc của chi tiết. Nhựa kỹ thuật đang chờ xác
              nhận.
            </p>
          </div>
          <div className="grid g3">
            {MATERIALS.map((m) => (
              <article className="card mat" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </article>
            ))}
            <article className="card mat mat--accent">
              <h3>Cần vật liệu khác?</h3>
              <p>Gửi bản vẽ và yêu cầu kỹ thuật, SME TECH tư vấn vật liệu thay thế tương đương.</p>
              <Link to="/bao-gia/" className="link-more">
                Gửi bản vẽ ngay →
              </Link>
            </article>
          </div>
          <p style={{ marginTop: 16 }}>
            <Link to="/vat-lieu/" className="link-more">
              Xem vật liệu &amp; báo giá →
            </Link>
          </p>
        </div>
      </section>

      <section className="strip" aria-label="Cam kết của SME TECH">
        <div className="wrap strip__inner">
          <span className="strip__item">
            <em>Cam kết</em> Báo giá trong ngày
          </span>
          <span className="strip__item">
            <em>Cam kết</em> Kiểm tra QC trước giao hàng
          </span>
          <span className="strip__item">
            <em>Cam kết</em> Bảo mật file bản vẽ
          </span>
          <span className="strip__item">
            <em>Cam kết</em> Giao hàng đúng hẹn
          </span>
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="stats__grid">
            <div className="stat">
              <strong>1.000+</strong>
              <span>Linh kiện tiêu chuẩn sẵn có</span>
            </div>
            <div className="stat">
              <strong>18</strong>
              <span>Máy CNC đang vận hành</span>
            </div>
            <div className="stat">
              <strong>Trong ngày</strong>
              <span>Báo giá trong ngày làm việc</span>
            </div>
            <div className="stat">
              <strong>Tận nơi</strong>
              <span>Giao hàng đúng hẹn</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="hoan-thien">
        <div className="wrap">
          <div className="two-col two-col--rev">
            <div className="two-col__copy">
              <span className="eyebrow">Hoàn thiện bề mặt</span>
              <h2>Bốn phương án xử lý bề mặt</h2>
              <p className="section-lead">
                Chọn phương án theo yêu cầu chống gỉ, chống mài mòn, cách điện hoặc thẩm mỹ. SME TECH tư vấn
                lớp phủ phù hợp với vật liệu và môi trường sử dụng.
              </p>
              <AccordionList items={FINISHES} />
            </div>
            <div className="finish-gallery">
              <figure className="fg fg--1">
                <figcaption>Anodize</figcaption>
              </figure>
              <figure className="fg fg--2">
                <figcaption>Mạ kẽm</figcaption>
              </figure>
              <figure className="fg fg--3">
                <figcaption>Sơn tĩnh điện</figcaption>
              </figure>
              <figure className="fg fg--4">
                <figcaption>Đánh bóng</figcaption>
              </figure>
              <p className="fg-note">
                Hình minh hoạ bề mặt — SME TECH gửi mẫu thực tế khi cần xác nhận màu và độ nhám.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-side">
              <span className="eyebrow">Câu hỏi thường gặp</span>
              <h2>Giải đáp trước khi đặt hàng</h2>
              <p className="section-lead">
                Nếu chưa thấy câu trả lời cần tìm, gửi bản vẽ hoặc gọi hotline — đội kỹ thuật SME TECH phản
                hồi trong ngày làm việc.
              </p>
              <Link to="/bao-gia/" className="btn btn--primary btn--full">
                Nhận báo giá trong ngày
              </Link>
              <a className="btn btn--ghost btn--full" href={`tel:${HOTLINE}`}>
                Hotline: {HOTLINE}
              </a>
            </div>
            <div className="faq-grid">
              <div className="faq-main">
                <Accordion items={HOME_FAQS} />
              </div>
              <ContactBox />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function ServicePage({ service }: { service: Service }) {
  const idx = SERVICES.findIndex((s) => s.slug === service.slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap crumbs__inner">
          <ol>
            <li>
              <Link to="/">Trang chủ</Link>
            </li>
            <li>
              <span>Dịch vụ</span>
            </li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </div>
      </nav>
      <section className="subhero">
        <div className="wrap subhero__inner">
          <div>
            <span className="subhero__badge">Dịch vụ · SME TECH</span>
            <h1>{service.title}</h1>
            <p className="subhero__sub">{service.intro}</p>
            <ul className="subhero__usp">
              {service.benefits.map((b, i) => (
                <li key={i}>{toStr(b)}</li>
              ))}
            </ul>
            <div className="subhero__actions">
              <Link to="/bao-gia/" className="btn btn--primary">
                Gửi bản vẽ báo giá <ArrowRight size={16} />
              </Link>
              <Link to={`/${next.slug}/`} className="btn btn--ghost">
                Xem tiếp: {next.title}
              </Link>
            </div>
            <p className="subhero__note">File STEP / STL / DXF / PDF — tối đa 20 MB/file, bảo mật chỉ dùng để báo giá.</p>
          </div>
          <div className="subhero__card">
            <p className="subhero__card-label">Báo giá trong ngày làm việc</p>
            <ul className="subhero__card-rows">
              <li>
                <strong>18 máy CNC</strong> đang vận hành tại xưởng
              </li>
              <li>
                <strong>Đo kiểm QC</strong> thành phẩm theo bản vẽ trước khi giao hàng
              </li>
              <li>
                <strong>Bảo mật file</strong> — chỉ dùng để báo giá
              </li>
            </ul>
            <Link to="/bao-gia/" className="btn btn--primary btn--full">
              Gửi bản vẽ báo giá
            </Link>
            <p className="subhero__card-fine">
              Hotline/Zalo <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Thông số kỹ thuật</span>
            <h2>{service.title} — thông số chính</h2>
          </div>
          <div className="spec-list">
            {service.specs.map((s) => (
              <div key={s.label} className="spec">
                <span className="spec__k">{s.label}</span>
                <span className="spec__v">{displaySpec(s.value)}</span>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            Chỉ ghi số thật của xưởng. Thông số đang cập nhật sẽ được bổ sung khi xác nhận.
          </p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Vật liệu phù hợp</span>
            <h2>Vật liệu gia công {service.title.toLowerCase()}</h2>
          </div>
          <div className="chip-grid">
            {service.materials.map((m, i) => (
              <span key={i} className="chip">
                {toStr(m)}
              </span>
            ))}
          </div>
          <p className="chip-note">
            Cần vật liệu khác? Ghi trong ghi chú kỹ thuật — SME TECH tư vấn phương án tương đương.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Quy trình làm việc</span>
            <h2>Năm bước từ bản vẽ tới giao hàng</h2>
          </div>
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.n} className="step">
                <span className="step__no">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap narrow">
          <div className="section-head">
            <span className="eyebrow">Câu hỏi thường gặp</span>
            <h2>{service.title} — giải đáp</h2>
          </div>
          <Accordion items={service.faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function MachinesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Máy móc
          </p>
          <h1>Danh mục máy móc — 18 máy</h1>
          <p className="page-sub">
            Xưởng 3.000 m² tại KCN Đại Đồng, Bắc Ninh — 10 trung tâm gia công đứng, 6 máy tiện CNC băng
            nghiêng, 2 máy cắt dây EDM.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Thiết bị</th>
                  <th>Thương hiệu &amp; Model</th>
                  <th>Thông số / Hành trình gia công</th>
                  <th>Số lượng (máy)</th>
                </tr>
              </thead>
              <tbody>
                {MACHINES.map((m) => (
                  <tr key={m.name}>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td>{m.brand}</td>
                    <td>{m.spec}</td>
                    <td>
                      <span className="tag">{m.count}</span>
                    </td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td colSpan={3}>Tổng cộng</td>
                  <td>18</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">Ảnh xưởng thật đang được cập nhật.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function ProcessPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Quy trình
          </p>
          <h1>Quy trình làm việc — 5 bước</h1>
          <p className="page-sub">Mỗi bước đều được xác nhận với khách hàng trước khi chuyển sang bước tiếp theo.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.n} className="step">
                <span className="step__no">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function QualityPage() {
  const items = [
    { code: "IQC", name: "Kiểm tra đầu vào", desc: "Kiểm tra vật liệu, phôi đúng chủng loại, quy cách trước khi gia công." },
    { code: "PQC", name: "Kiểm tra trong quá trình", desc: "Đo kích thước chính trong lúc gia công, phát hiện sai lệch sớm để điều chỉnh." },
    { code: "OQC", name: "Kiểm tra xuất hàng", desc: "Đo kiểm thành phẩm theo bản vẽ, ghi kết quả, đóng gói chống trầy xước để giao hàng." },
  ];
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Chất lượng
          </p>
          <h1>Năng lực quản lý chất lượng</h1>
          <p className="page-sub">
            Kiểm soát chất lượng 3 tầng: IQC – PQC – OQC, đo kiểm theo bản vẽ trước khi giao hàng.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="card-grid">
            {items.map((q) => (
              <div key={q.code} className="card">
                <span className="why-num">{q.code}</span>
                <h3>{q.name}</h3>
                <p>{q.desc}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            Thiết bị đo: panme, thước cặp điện tử, đồng hồ so, máy đo 2D — số lượng và độ phân giải đang cập
            nhật. Chứng chỉ ISO đang chờ xác nhận, chưa công bố trên web.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function AboutPage() {
  const facts = [
    ["Tên công ty", "CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN"],
    ["Thương hiệu", "SME TECH"],
    ["Lĩnh vực", "Phân phối linh kiện tiêu chuẩn; Gia công chính xác theo yêu cầu"],
    ["Địa chỉ", ADDRESS],
    ["Thành lập", "2023"],
    ["Diện tích nhà xưởng", "3.000 m²"],
    ["Nhân sự", "84 người"],
    ["Năng lực", "Hơn 1.000 mã linh kiện tiêu chuẩn"],
  ];
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Về công ty
          </p>
          <h1>Giới thiệu công ty</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="table-wrap">
            <table className="spec-table">
              <tbody>
                {facts.map(([k, v]) => (
                  <tr key={k}>
                    <td>
                      <strong>{k}</strong>
                    </td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function MaterialsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Vật liệu
          </p>
          <h1>Vật liệu gia công</h1>
          <p className="page-sub">Nhôm, đồng thau, đồng đỏ, thép, inox (SUS). Nhựa kỹ thuật đang chờ xác nhận.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g3">
            {MATERIALS.map((m) => (
              <article className="card mat" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </article>
            ))}
            <article className="card mat mat--accent">
              <h3>Cần vật liệu khác?</h3>
              <p>Gửi bản vẽ và yêu cầu kỹ thuật, SME TECH tư vấn vật liệu thay thế tương đương.</p>
              <Link to="/bao-gia/" className="link-more">
                Gửi bản vẽ ngay →
              </Link>
            </article>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function QuotePage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Báo giá
          </p>
          <h1>Gửi bản vẽ — nhận báo giá trong ngày</h1>
          <p className="page-sub">File của anh được bảo mật, chỉ dùng để báo giá. Gửi về {EMAIL}.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <div className="quote-card">
            <div className="quote-card__head">
              <h2>Nhận báo giá trong ngày</h2>
              <p>Tải bản vẽ lên, chọn vật liệu và số lượng — SME TECH phản hồi trong ngày làm việc.</p>
            </div>
            <QuoteForm />
          </div>
          <p className="note" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6 }}>
            <Clock size={14} /> Cam kết: báo giá trong ngày làm việc.
          </p>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Liên hệ
          </p>
          <h1>Liên hệ</h1>
          <p className="page-sub">
            Cần báo giá nhanh? Gửi bản vẽ qua{" "}
            <Link to="/bao-gia/" className="link-more">
              form báo giá
            </Link>{" "}
            — nhận báo giá trong ngày.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="contact-box--wide">
            <ContactBox />
          </div>
          <p style={{ marginTop: 16 }}>
            <a
              href="https://www.google.com/maps/search/KCN+%C4%90%E1%BA%A1i+%C4%90%E1%BB%93ng,+B%E1%BA%AFc+Ninh"
              target="_blank"
              rel="noreferrer"
              className="link-more"
            >
              Mở bản đồ →
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">Trang chủ</Link> / Blog
          </p>
          <h1>Blog / Tài nguyên kỹ thuật</h1>
          <p className="page-sub">
            Hướng dẫn thiết kế CNC, bảng dung sai, ren tiêu chuẩn, mẹo DFM giảm chi phí — đang được biên soạn.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p>Bài viết đầu tiên sẽ đăng sau khi web chính thức mở.</p>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Không tìm thấy trang</h1>
        <p>
          Trang này không tồn tại hoặc đã chuyển. <Link to="/">Về trang chủ →</Link>
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const service = SERVICES.find((s) => `/${s.slug}` === path);

  return (
    <div className="site">
      <Header />
      <main>
        {path === "/" ? (
          <HomePage />
        ) : service ? (
          <ServicePage service={service} />
        ) : path === "/may-moc" ? (
          <MachinesPage />
        ) : path === "/quy-trinh" ? (
          <ProcessPage />
        ) : path === "/chat-luong" ? (
          <QualityPage />
        ) : path === "/gioi-thieu" ? (
          <AboutPage />
        ) : path === "/vat-lieu" ? (
          <MaterialsPage />
        ) : path === "/bao-gia" ? (
          <QuotePage />
        ) : path === "/lien-he" ? (
          <ContactPage />
        ) : path === "/blog" ? (
          <BlogPage />
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
    </div>
  );
}
