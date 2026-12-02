import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cog,
  Factory,
  FileUp,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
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

/** CMS có thể lưu danh sách dạng chuỗi hoặc dạng object — chuẩn hoá về chuỗi. */
function toStr(v: unknown): string {
  if (typeof v === "string") return v;
  if (v && typeof v === "object") return String(Object.values(v as object)[0] ?? "");
  return "";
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

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">SME TECH</span>
          <span className="brand-sub">Cơ Khí Tiêu Chuẩn</span>
        </Link>
        <nav className="main-nav">
          <Link to="/phay-cnc/">Phay CNC</Link>
          <Link to="/tien-cnc/">Tiện CNC</Link>
          <Link to="/cat-day-wire-edm/">Cắt dây</Link>
          <Link to="/xu-ly-be-mat/">Xử lý bề mặt</Link>
          <Link to="/may-moc/">Máy móc</Link>
          <Link to="/quy-trinh/">Quy trình</Link>
          <Link to="/gioi-thieu/">Về công ty</Link>
        </nav>
        <div className="header-contact">
          <a className="header-phone" href={`tel:${HOTLINE}`}>
            <Phone size={16} /> {HOTLINE}
          </a>
          <Link to="/bao-gia/" className="btn btn-primary">
            Gửi bản vẽ báo giá
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="brand-mark">SME TECH</div>
          <p>CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN</p>
          <p>Gia công cơ khí chính xác theo yêu cầu.</p>
        </div>
        <div>
          <h4>Liên hệ</h4>
          <p><MapPin size={14} /> {ADDRESS}</p>
          <p><Phone size={14} /> <a href={`tel:${HOTLINE}`}>{HOTLINE}</a></p>
          <p><Mail size={14} /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <div>
          <h4>Dịch vụ</h4>
          {SERVICES.map((s) => (
            <p key={s.slug}><Link to={`/${s.slug}/`}>{s.title}</Link></p>
          ))}
        </div>
        <div>
          <h4>Thông tin</h4>
          <p><Link to="/quy-trinh/">Quy trình làm việc</Link></p>
          <p><Link to="/chat-luong/">Quản lý chất lượng</Link></p>
          <p><Link to="/may-moc/">Danh mục máy móc</Link></p>
          <p><Link to="/vat-lieu/">Vật liệu gia công</Link></p>
          <p><Link to="/blog/">Blog / Tài nguyên</Link></p>
        </div>
      </div>
      <div className="wrap footer-bottom">© 2026 CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN</div>
    </footer>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>Gửi bản vẽ — nhận báo giá trong ngày</h2>
          <p>File STEP / STL / DXF / PDF — file của anh được bảo mật, chỉ dùng để báo giá.</p>
        </div>
        <Link to="/bao-gia/" className="btn btn-light">
          Gửi bản vẽ ngay <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Gia công CNC theo yêu cầu — Báo giá trong ngày</h1>
          <p className="hero-sub">
            Phay CNC, tiện CNC, cắt dây Wire EDM, xử lý bề mặt, lắp ráp &amp; giao hàng.
            Gửi bản vẽ, nhận báo giá trong ngày làm việc.
          </p>
          <div className="hero-actions">
            <Link to="/bao-gia/" className="btn btn-primary btn-lg">
              <FileUp size={18} /> Gửi bản vẽ báo giá
            </Link>
            <a className="btn btn-outline btn-lg" href={`tel:${HOTLINE}`}>
              <Phone size={18} /> {HOTLINE}
            </a>
          </div>
          <p className="hero-note">
            <ShieldCheck size={15} /> File STEP / STL / DXF / PDF — tối đa 20 MB/file, file được bảo mật, chỉ dùng để báo giá.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Dịch vụ gia công chính</h2>
          <div className="card-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/${s.slug}/`} className="card service-card">
                <Cog size={22} />
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="card-link">Xem chi tiết →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <h2>Vì sao chọn SME TECH</h2>
          <div className="card-grid">
            {WHY_CHOOSE.map((w) => (
              <div key={w.n} className="card">
                <span className="why-num">{w.n}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Quy trình làm việc — 5 bước</h2>
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.n}>
                <span className="step-num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
          <p><Link to="/quy-trinh/" className="card-link">Xem quy trình chi tiết →</Link></p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <h2>Năng lực sản xuất — 18 máy</h2>
          <table className="spec-table">
            <thead>
              <tr><th>Thiết bị</th><th>Thương hiệu &amp; Model</th><th>Thông số</th><th>Số lượng</th></tr>
            </thead>
            <tbody>
              {MACHINES.map((m) => (
                <tr key={m.name}>
                  <td>{m.name}</td>
                  <td>{m.brand}</td>
                  <td>{m.spec}</td>
                  <td>{m.count} máy</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p><Link to="/may-moc/" className="card-link">Xem danh mục máy móc →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Vật liệu gia công</h2>
          <div className="card-grid">
            {MATERIALS.map((m) => (
              <div key={m.name} className="card">
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
          <p><Link to="/vat-lieu/" className="card-link">Xem vật liệu &amp; báo giá →</Link></p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Dịch vụ / {service.title}</p>
          <h1>{service.title}</h1>
          <p className="page-sub">{service.intro}</p>
          <Link to="/bao-gia/" className="btn btn-primary">
            Gửi bản vẽ báo giá <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <h2>Lợi ích</h2>
          <ul className="check-list">
            {service.benefits.map((b, i) => (
              <li key={i}><CheckCircle2 size={16} /> {toStr(b)}</li>
            ))}
          </ul>
          <h2>Vật liệu phù hợp</h2>
          <p>{service.materials.map(toStr).join(" · ")}</p>
          <h2>Bảng thông số kỹ thuật</h2>
          <table className="spec-table">
            <tbody>
              {service.specs.map((s) => (
                <tr key={s.label}>
                  <td>{s.label}</td>
                  <td>{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">Chỉ ghi số thật của xưởng. Thông số đang cập nhật sẽ được bổ sung khi xác nhận.</p>
          <h2>Câu hỏi thường gặp</h2>
          {service.faqs.map((f) => (
            <div key={f.q} className="faq">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Máy móc</p>
          <h1>Danh mục máy móc — 18 máy</h1>
          <p className="page-sub">Xưởng 3.000 m² tại KCN Đại Đồng, Bắc Ninh — 10 trung tâm gia công đứng, 6 máy tiện CNC băng nghiêng, 2 máy cắt dây EDM.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <table className="spec-table">
            <thead>
              <tr><th>Thiết bị</th><th>Thương hiệu &amp; Model</th><th>Thông số / Hành trình gia công</th><th>Số lượng (máy)</th></tr>
            </thead>
            <tbody>
              {MACHINES.map((m) => (
                <tr key={m.name}>
                  <td>{m.name}</td>
                  <td>{m.brand}</td>
                  <td>{m.spec}</td>
                  <td>{m.count}</td>
                </tr>
              ))}
              <tr className="total-row"><td colSpan={3}>Tổng cộng</td><td>18</td></tr>
            </tbody>
          </table>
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Quy trình</p>
          <h1>Quy trình làm việc — 5 bước</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.n}>
                <span className="step-num">{s.n}</span>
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Chất lượng</p>
          <h1>Năng lực quản lý chất lượng</h1>
          <p className="page-sub">Kiểm soát chất lượng 3 tầng: IQC – PQC – OQC, đo kiểm theo bản vẽ trước khi giao hàng.</p>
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
          <p className="note">Thiết bị đo: panme, thước cặp điện tử, đồng hồ so, máy đo 2D — số lượng và độ phân giải đang cập nhật. Chứng chỉ ISO đang chờ xác nhận, chưa công bố trên web.</p>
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Về công ty</p>
          <h1>Giới thiệu công ty</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <table className="spec-table">
            <tbody>
              {facts.map(([k, v]) => (
                <tr key={k}><td>{k}</td><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Vật liệu</p>
          <h1>Vật liệu gia công</h1>
          <p className="page-sub">Nhôm, đồng thau, đồng đỏ, thép, inox (SUS). Nhựa kỹ thuật đang chờ xác nhận.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="card-grid">
            {MATERIALS.map((m) => (
              <div key={m.name} className="card">
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function QuotePage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ref, setRef] = useState("");
  const [emailOk, setEmailOk] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/bao-gia", { method: "POST", body: new FormData(e.currentTarget) });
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
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Báo giá</p>
          <h1>Gửi bản vẽ — nhận báo giá trong ngày</h1>
          <p className="page-sub">File của anh được bảo mật, chỉ dùng để báo giá. Gửi về {EMAIL}.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          {status === "sent" ? (
            <div className="card">
              <h3><CheckCircle2 size={18} /> Đã nhận yêu cầu báo giá{ref ? ` — mã ${ref}` : ""}</h3>
              <p>
                Chúng tôi sẽ báo giá trong ngày làm việc. Vui lòng giữ mã yêu cầu để đối chiếu.
              </p>
              {!emailOk && (
                <p className="note">
                  Lưu ý: email thông báo cho đội kinh doanh gặp sự cố — yêu cầu của anh đã được lưu,
                  đội kinh doanh sẽ kiểm tra lại. Cần gấp thì gọi hotline{" "}
                  <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>.
                </p>
              )}
            </div>
          ) : status === "error" ? (
            <div className="card">
              <h3>Chưa gửi được yêu cầu</h3>
              <p>{errMsg}</p>
              <p>
                Anh có thể gửi bản vẽ trực tiếp qua email{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a> hoặc Zalo/hotline{" "}
                <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>.
              </p>
              <button className="btn btn-primary" type="button" onClick={() => setStatus("idle")}>
                Thử lại
              </button>
            </div>
          ) : (
            <form className="quote-form" onSubmit={onSubmit}>
              <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />
              <label>Họ tên *<input required name="ho_ten" placeholder="Nguyễn Văn A" /></label>
              <label>Công ty<input name="cong_ty" placeholder="Tên công ty" /></label>
              <label>Email *<input required name="email" type="email" placeholder="ban@congty.vn" /></label>
              <label>Điện thoại / Zalo *<input required name="dien_thoai" placeholder="09xx xxx xxx" /></label>
              <label>
                File bản vẽ * (STEP / STL / DXF / PDF — tối đa 20 MB/file, nhiều file)
                <input type="file" name="files" multiple accept=".step,.stp,.stl,.dxf,.pdf" />
              </label>
              <label>
                Vật liệu
                <select name="vat_lieu">
                  <option>Nhôm</option>
                  <option>Đồng thau</option>
                  <option>Đồng đỏ</option>
                  <option>Thép</option>
                  <option>Inox SUS</option>
                  <option>Nhựa kỹ thuật</option>
                  <option>Khác</option>
                </select>
              </label>
              <label>Số lượng *<input required name="so_luong" type="number" min={1} placeholder="100" /></label>
              <label>Dung sai yêu cầu<input name="dung_sai" placeholder="vd ±0.05 mm — để trống nếu theo bản vẽ" /></label>
              <label>
                Xử lý bề mặt
                <select name="xu_ly_be_mat">
                  <option>Không</option>
                  <option>Anodize</option>
                  <option>Mạ kẽm</option>
                  <option>Sơn tĩnh điện</option>
                  <option>Đánh bóng</option>
                  <option>Khác</option>
                </select>
              </label>
              <label>Ngày cần hàng<input name="ngay_can_hang" type="date" /></label>
              <label>Ghi chú<textarea name="ghi_chu" rows={4} placeholder="Yêu cầu thêm về chi tiết, đóng gói, giao hàng..." /></label>
              <button className="btn btn-primary btn-lg" type="submit" disabled={status === "sending"}>
                <FileUp size={18} /> {status === "sending" ? "Đang gửi..." : "Gửi bản vẽ"}
              </button>
              <p className="note"><Clock size={14} /> Cam kết: báo giá trong ngày làm việc.</p>
            </form>
          )}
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Liên hệ</p>
          <h1>Liên hệ</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <p><MapPin size={16} /> {ADDRESS}</p>
          <p><Phone size={16} /> Hotline: <a href={`tel:${HOTLINE}`}>{HOTLINE}</a></p>
          <p><Mail size={16} /> Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>
            <a href="https://www.google.com/maps/search/KCN+%C4%90%E1%BA%A1i+%C4%90%E1%BB%93ng,+B%E1%BA%AFc+Ninh" target="_blank" rel="noreferrer">
              Mở bản đồ →
            </a>
          </p>
          <p className="note">Cần báo giá nhanh? Gửi bản vẽ qua <Link to="/bao-gia/">form báo giá</Link> — nhận báo giá trong ngày.</p>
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
          <p className="breadcrumb"><Link to="/">Trang chủ</Link> / Blog</p>
          <h1>Blog / Tài nguyên kỹ thuật</h1>
          <p className="page-sub">Hướng dẫn thiết kế CNC, bảng dung sai, ren tiêu chuẩn, mẹo DFM giảm chi phí — đang được biên soạn.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap"><p>Bài viết đầu tiên sẽ đăng sau khi web chính thức mở.</p></div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Không tìm thấy trang</h1>
        <p>Trang này không tồn tại hoặc đã chuyển. <Link to="/">Về trang chủ →</Link></p>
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
      <div className="factory-note">
        <Factory size={14} /> SME TECH — Gia công chính xác theo yêu cầu
      </div>
    </div>
  );
}
