import { createContext, useContext, useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Cog,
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
import { getDict, type Dict, type Lang } from "./i18n";
import phay from "./content/services/phay-cnc.json";
import tien from "./content/services/tien-cnc.json";
import catDay from "./content/services/cat-day-wire-edm.json";
import xuLy from "./content/services/xu-ly-be-mat.json";
import lapRap from "./content/services/lap-rap.json";
import phayJa from "./content/services/phay-cnc.ja.json";
import tienJa from "./content/services/tien-cnc.ja.json";
import catDayJa from "./content/services/cat-day-wire-edm.ja.json";
import xuLyJa from "./content/services/xu-ly-be-mat.ja.json";
import lapRapJa from "./content/services/lap-rap.ja.json";
import phayCncBlog from "./content/blog/phay-cnc-la-gi.json";
import tienCncBlog from "./content/blog/tien-cnc-la-gi.json";
import giaCongCncBacNinhBlog from "./content/blog/gia-cong-cnc-bac-ninh.json";
import phayVaTienBlog from "./content/blog/phay-cnc-va-tien-cnc.json";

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
  images?: { src: string; alt: string; caption: string; wide?: boolean }[];
};

const HOTLINE = "0372068721";
const EMAIL = "sale.cokhitieuchuan@gmail.com";
const ADDRESS = "KCN Đại Đồng, xã Đại Đồng, tỉnh Bắc Ninh";
const ZALO_URL = "https://zalo.me/0372068721";

/** CMS có thể lưu danh sách dạng chuỗi hoặc dạng object — chuẩn hoá về chuỗi. */
function toStr(v: unknown): string {
  if (typeof v === "string") return v;
  if (v && typeof v === "object") return String(Object.values(v as object)[0] ?? "");
  return "";
}

/** Giá trị "CẦN ĐIỀN" không hiển thị nguyên văn ra web — chỉ hiện "Đang cập nhật" / "確認中". */
function displaySpec(v: string, lang: Lang): string {
  if (!v.includes("CẦN ĐIỀN")) return v;
  const pending = lang === "ja" ? "確認中" : "Đang cập nhật";
  const rest = v.replace(/^CẦN ĐIỀN\s*[—–-]\s*/, "");
  if (rest && rest !== v) return `${pending} — ${rest}`;
  // Trường hợp JA có ghi chú trong ngoặc đơn, vd: "CẦN ĐIỀN（色、膜厚）"
  const paren = v.replace(/^CẦN ĐIỀN\s*/, "");
  if (lang === "ja" && paren.startsWith("（")) return `${pending}${paren}`;
  return pending;
}

/** Ngôn ngữ lấy từ tiền tố URL: /ja hoặc /ja/... là tiếng Nhật, còn lại là tiếng Việt. */
function langFromPath(p: string): Lang {
  return p === "/ja" || p.startsWith("/ja/") ? "ja" : "vi";
}

/** Bỏ tiền tố /ja khỏi đường dẫn — "/ja/phay-cnc" -> "/phay-cnc", "/ja" -> "/". */
function stripLang(p: string): string {
  if (p === "/ja") return "/";
  if (p.startsWith("/ja/")) return p.slice(3);
  return p;
}

/** Gắn tiền tố /ja cho đường dẫn gốc (trừ blog — blog chỉ có bản tiếng Việt). */
function resolvePath(to: string, lang: Lang): string {
  if (to.startsWith("/blog")) return to;
  const base = to === "/ja" || to.startsWith("/ja/") ? stripLang(to) : to;
  if (lang === "ja") return base === "/" ? "/ja/" : `/ja${base}`;
  return base;
}

const LangContext = createContext<Lang>("vi");
function useLang(): Lang {
  return useContext(LangContext);
}
function useDict(): Dict {
  return getDict(useLang());
}

const SERVICES_VI: Service[] = [phay, tien, catDay, xuLy, lapRap] as Service[];
const SERVICES_JA: Service[] = [phayJa, tienJa, catDayJa, xuLyJa, lapRapJa] as Service[];
function getServices(lang: Lang): Service[] {
  return lang === "ja" ? SERVICES_JA : SERVICES_VI;
}
function useServices(): Service[] {
  return getServices(useLang());
}

type BlogImage = { src: string; alt: string; caption: string };
type BlogSection = {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  images?: BlogImage[];
  table?: { headers: string[]; rows: string[][] };
  link?: { to: string; label: string };
};
type BlogPost = {
  title: string;
  slug: string;
  seoTitle: string;
  seoMeta: string;
  date: string;
  excerpt: string;
  heroImage: BlogImage;
  sapo: string[];
  quickAnswer?: string;
  sections: BlogSection[];
  faqs: Faq[];
  conclusion: string[];
  related: { to: string; label: string }[];
};

const BLOG_POSTS: BlogPost[] = [phayVaTienBlog as BlogPost, giaCongCncBacNinhBlog as BlogPost, tienCncBlog as BlogPost, phayCncBlog as BlogPost];

function normalizePath(raw: string): string {
  let p = decodeURIComponent(raw);
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p === "" ? "/" : p;
}

/** Chuyển trang nội bộ — giữ nguyên ngôn ngữ hiện tại (trừ blog, luôn là tiếng Việt). */
function go(path: string) {
  const lang = langFromPath(normalizePath(window.location.pathname));
  const resolved = resolvePath(path, lang);
  window.history.pushState({}, "", resolved);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

/** Chuyển trang tới đúng đường dẫn đã cho, không gắn tiền tố ngôn ngữ (dùng cho nút đổi ngôn ngữ). */
function goTo(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Link({ to, children, className, "aria-label": ariaLabel }: { to: string; children: React.ReactNode; className?: string; "aria-label"?: string }) {
  const lang = useLang();
  const href = resolvePath(to, lang);
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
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

function Accordion({ items }: { items: Faq[] }) {
  const lang = useLang();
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
            <p>{displaySpec(f.a, lang)}</p>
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

/**
 * TẠM THỜI (2/12): form tải file tắt vì chưa có bucket R2 — thẻ chưa kích hoạt được
 * nên Cloudflare không cho triển khai Worker. Khách gửi bản vẽ qua Zalo/email.
 * Khi R2 sẵn sàng, khôi phục QuoteForm từ git (commit ed4d8c9) + bật lại main +
 * bindings trong wrangler.toml.
 */
function QuoteContact() {
  const t = useDict();
  return (
    <div className="quote-contact">
      <p className="quote-contact__text">{t.quoteContact.text}</p>
      <a className="btn btn--primary btn--full" href={ZALO_URL} target="_blank" rel="noopener">
        <MessageCircle size={18} /> {t.quoteContact.zalo}
      </a>
      <a className="btn btn--ghost btn--full" href={`mailto:${EMAIL}`}>
        <Mail size={18} /> {EMAIL}
      </a>
      <a className="btn btn--ghost btn--full" href={`tel:${HOTLINE}`}>
        <Phone size={18} /> {t.quoteContact.call} {HOTLINE}
      </a>
      <p className="quote-card__fine">{t.quoteContact.fine}</p>
    </div>
  );
}

function Header() {
  const t = useDict();
  const lang = useLang();
  const services = useServices();
  const basePath = stripLang(normalizePath(window.location.pathname));
  const isBlogPage = basePath === "/blog" || basePath.startsWith("/blog/");
  const switchTarget =
    lang === "ja"
      ? isBlogPage
        ? "/"
        : basePath
      : isBlogPage
        ? "/ja/"
        : basePath === "/"
          ? "/ja/"
          : `/ja${basePath}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  /** Bảng Dịch vụ chỉ mở khi rê chuột (desktop) — sau khi bấm thì ẩn ngay
      cho tới khi chuột rời khỏi vùng bảng (04/12). ddOpen chỉ còn dùng cho
      menu burger trên điện thoại (không có hover). */
  const [ddHidden, setDdHidden] = useState(false);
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
            <strong>{t.topbar.quote}</strong> — {t.topbar.send}
          </span>
          <span className="topbar__links">
            <a href={`tel:${HOTLINE}`}>{t.topbar.hotline}{HOTLINE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </span>
        </div>
      </header>
      <nav className={`nav${stuck ? " is-stuck" : ""}`}>
        <div className="wrap nav__inner">
          <Link to="/" className="logo" aria-label={t.nav.logoAria}>
            <img src="/images/logo-sme-tech.png" alt={t.nav.logoAlt} className="logo__img" />
          </Link>
          <ul
            className={`nav__menu${menuOpen ? " is-open" : ""}`}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) {
                if ((e.target as HTMLElement).closest(".nav__dd-menu")) setDdHidden(true);
                setMenuOpen(false);
                setDdOpen(false);
              }
            }}
          >
            <li
              className={`nav__dd${ddOpen ? " is-open" : ""}${ddHidden ? " is-hidden" : ""}`}
              onMouseLeave={() => setDdHidden(false)}
            >
              <button
                type="button"
                className="nav__dd-toggle"
                aria-haspopup="true"
                aria-expanded={ddOpen ? "true" : "false"}
                onClick={() => {
                  if (menuOpen) {
                    setDdOpen((v) => !v);
                  } else {
                    setDdOpen(false);
                    setDdHidden(true);
                  }
                }}
              >
                {t.nav.services} <ChevronDown size={13} />
              </button>
              <ul className="nav__dd-menu">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/${s.slug}/`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link to="/may-moc/">{t.nav.machines}</Link>
            </li>
            <li>
              <Link to="/vat-lieu/">{t.nav.materials}</Link>
            </li>
            <li>
              <Link to="/quy-trinh/">{t.nav.process}</Link>
            </li>
            <li>
              <Link to="/chat-luong/">{t.nav.quality}</Link>
            </li>
            <li>
              <Link to="/catalogue/">{t.nav.catalogue}</Link>
            </li>
            <li>
              <Link to="/blog/">{t.nav.blog}</Link>
            </li>
            <li className="lang-switch">
              {lang === "vi" ? (
                <span className="is-active">VI</span>
              ) : (
                <a
                  href={switchTarget}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(switchTarget);
                    window.scrollTo(0, 0);
                  }}
                >
                  VI
                </a>
              )}
              <span className="lang-switch__sep">|</span>
              {lang === "ja" ? (
                <span className="is-active">日本語</span>
              ) : (
                <a
                  href={switchTarget}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(switchTarget);
                    window.scrollTo(0, 0);
                  }}
                >
                  日本語
                </a>
              )}
            </li>
          </ul>
          <div className="nav__actions">
            <Link to="/bao-gia/" className="btn btn--primary">
              {t.nav.quoteCta}
            </Link>
            <button
              className="nav__burger"
              type="button"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen ? "true" : "false"}
              onClick={() => {
                setMenuOpen((v) => !v);
                setDdOpen(false);
                setDdHidden(false);
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>
      <div className="mobile-cta">
        <Link to="/bao-gia/" className="btn btn--primary btn--full">
          {t.nav.quoteCta}
        </Link>
        <a className="btn btn--ghost" href={`tel:${HOTLINE}`} aria-label={`${t.nav.call} hotline ${HOTLINE}`}>
          {t.nav.call}
        </a>
        <a className="btn btn--ghost" href={ZALO_URL} target="_blank" rel="noopener" aria-label={t.nav.zaloAria}>
          {t.nav.zalo}
        </a>
      </div>
    </>
  );
}

function ContactBox() {
  const t = useDict();
  return (
    <aside className="contact-box">
      <span className="eyebrow">{t.contactBox.eyebrow}</span>
      <h2>{t.contactBox.title}</h2>
      <p className="contact-box__lead">{t.contactBox.lead}</p>
      <ul className="contact-box__list">
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <Phone size={17} />
          </span>
          <div>
            <span className="contact-box__label">{t.contactBox.hotlineLabel}</span>
            <a className="contact-box__value" href={`tel:${HOTLINE}`}>
              {HOTLINE}
            </a>
          </div>
          <a className="btn btn--primary contact-box__btn" href={`tel:${HOTLINE}`}>
            {t.contactBox.callNow}
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <MessageCircle size={17} />
          </span>
          <div>
            <span className="contact-box__label">{t.contactBox.zaloLabel}</span>
            <a className="contact-box__value" href={ZALO_URL} target="_blank" rel="noopener">
              zalo.me/{HOTLINE}
            </a>
          </div>
          <a className="btn btn--ghost contact-box__btn" href={ZALO_URL} target="_blank" rel="noopener">
            {t.contactBox.zaloMsg}
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <Mail size={17} />
          </span>
          <div>
            <span className="contact-box__label">{t.contactBox.emailLabel}</span>
            <a className="contact-box__value" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
          <a className="btn btn--ghost contact-box__btn" href={`mailto:${EMAIL}`}>
            {t.contactBox.emailSend}
          </a>
        </li>
        <li>
          <span className="contact-box__ic" aria-hidden="true">
            <MapPin size={17} />
          </span>
          <div>
            <span className="contact-box__label">{t.contactBox.addressLabel}</span>
            <span className="contact-box__value">{ADDRESS}</span>
          </div>
        </li>
      </ul>
      <Link to="/bao-gia/" className="btn btn--primary btn--full contact-box__cta">
        {t.contactBox.cta}
      </Link>
      <p className="contact-box__fine">{t.contactBox.fine}</p>
    </aside>
  );
}

function CtaBand() {
  const t = useDict();
  return (
    <section className="final-cta">
      <div className="wrap final-cta__inner">
        <div>
          <span className="eyebrow eyebrow--light">{t.ctaBand.eyebrow}</span>
          <h2>{t.ctaBand.title}</h2>
          <p>{t.ctaBand.text}</p>
        </div>
        <div className="final-cta__actions">
          <Link to="/bao-gia/" className="btn btn--primary">
            {t.ctaBand.quote}
          </Link>
          <a className="btn btn--light" href={`tel:${HOTLINE}`}>
            {t.ctaBand.callPrefix}
            {HOTLINE}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useDict();
  const services = useServices();
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer__col footer__col--brand">
            <Link to="/" className="logo logo--light" aria-label={t.nav.logoAria}>
              <img src="/images/logo-sme-tech.png" alt={t.nav.logoAlt} className="logo__img" />
            </Link>
            <p>{t.footer.brand}</p>
            <p className="footer__fine">{t.footer.fine}</p>
          </div>
          <div className="footer__col">
            <h4>{t.footer.services}</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}/`}>{s.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/gioi-thieu/">{t.footer.about}</Link>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>{t.footer.info}</h4>
            <ul>
              <li>
                <Link to="/may-moc/">{t.footer.capacity}</Link>
              </li>
              <li>
                <Link to="/vat-lieu/">{t.footer.materials}</Link>
              </li>
              <li>
                <Link to="/xu-ly-be-mat/">{t.footer.finishes}</Link>
              </li>
              <li>
                <Link to="/quy-trinh/">{t.footer.process}</Link>
              </li>
              <li>
                <Link to="/chat-luong/">{t.footer.quality}</Link>
              </li>
              <li>
                <Link to="/blog/">{t.footer.blog}</Link>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>{t.footer.contact}</h4>
            <ul className="footer__contact">
              <li>
                {t.footer.hotline}<a href={`tel:${HOTLINE}`}>{HOTLINE}</a>
              </li>
              <li>
                {t.footer.zalo}{" "}
                <a href={ZALO_URL} target="_blank" rel="noopener">
                  {HOTLINE}
                </a>
              </li>
              <li>
                {t.footer.email}<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>{t.footer.address}{ADDRESS}</li>
            </ul>
            <Link to="/bao-gia/" className="btn btn--ghost">
              {t.footer.sendDrawing}
            </Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {year} SME TECH. {t.footer.rights}</span>
        </div>
      </footer>
    </>
  );
}

const SERVICE_ICONS = [Cog, RefreshCw, Scissors, Sparkles, PackageCheck];

const WORKSHOP_PHOTOS = [
  { src: "/images/may-tien-pmw-p-c400k-2.jpg", pos: "center 45%" },
  { src: "/images/may-phay-hision-jinzoo.jpg", pos: "center 40%" },
  { src: "/images/may-phay-hoogi-g-v650-3.jpg", pos: "center 30%" },
  { src: "/images/may-cat-day-wire-edm-slide.jpg", pos: "center" },
  { src: "/images/do-ga-lap-rap-tien-cnc.jpg", pos: "center 45%" },
  { src: "/images/may-phay-hoogi-g-v650-van-hanh.jpg", pos: "center" },
];

const FINISH_IMAGES = [
  "/images/xu-ly-be-mat-anodize.jpg",
  "/images/xu-ly-be-mat-ma-kem.jpg",
  "/images/xu-ly-be-mat-son-tinh-dien.jpg",
  "/images/xu-ly-be-mat-danh-bong.jpg",
];

function WorkshopGallery() {
  const t = useDict();
  return (
    <section className="workshop-gallery" aria-label={t.workshop.ariaLabel}>
      <div className="workshop-gallery__grid">
        {WORKSHOP_PHOTOS.map((p, i) => (
          <figure key={p.src} className="wg-photo">
            <img src={p.src} alt={t.workshop.photos[i].alt} style={{ objectPosition: p.pos }} />
            <figcaption>{t.workshop.photos[i].label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  const t = useDict();
  const services = useServices();
  return (
    <>
      <section className="hero">
        <div className="wrap hero__inner">
          <div className="hero__copy">
            <span className="hero__badge">{t.home.heroBadge}</span>
            <h1>
              {t.home.h1a}
              <span className="hl">{t.home.h1hl}</span>
              {t.home.h1b}
            </h1>
            <p className="hero__sub">{t.home.heroSub}</p>
            <ul className="hero__usp">
              {t.home.usp.map((u, i) => (
                <li key={i}>
                  <strong>{u.strong}</strong>
                  {u.rest}
                </li>
              ))}
            </ul>
            <p className="hero__note">{t.home.heroNote}</p>
          </div>
          <div className="quote-card" id="bao-gia">
            <div className="quote-card__head">
              <h2>{t.home.quoteHead}</h2>
              <p>{t.home.quoteSub}</p>
            </div>
            <QuoteContact />
          </div>
        </div>
      </section>

      <section className="section" id="dich-vu">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.home.servicesEyebrow}</span>
            <h2>{t.home.servicesTitle}</h2>
            <p>{t.home.servicesIntro}</p>
          </div>
          <div className="grid g3">
            {services.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <article className="card" key={s.slug}>
                  <div className="card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <Link to={`/${s.slug}/`} className="link-more">
                    {t.home.viewMore}
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="cta-inline">
            <div>
              <h3>{t.home.ctaTitle}</h3>
              <p>{t.home.ctaText}</p>
            </div>
            <Link to="/bao-gia/" className="btn btn--primary">
              {t.home.ctaBtn}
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
                  <p className="media-card__label">{t.home.whyMediaLabel}</p>
                  <div className="media-card__rows">
                    {t.home.whyMediaRows.map((r, i) => (
                      <span key={i}>{r}</span>
                    ))}
                  </div>
                  <div className="media-card__bar">
                    <i style={{ width: "78%" }}></i>
                  </div>
                  <p className="media-card__hint">{t.home.whyMediaHint}</p>
                </div>
              </div>
            </div>
            <div className="two-col__copy">
              <span className="eyebrow">{t.home.whyEyebrow}</span>
              <h2>{t.home.whyTitle}</h2>
              <ul className="check-list">
                {t.whyChoose.map((w) => (
                  <li key={w.n}>{w.desc}</li>
                ))}
              </ul>
              <Link to="/may-moc/" className="btn btn--ghost">
                {t.home.whyCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="quy-trinh">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{t.home.processEyebrow}</span>
            <h2>{t.home.processTitle}</h2>
            <p>{t.home.processSub}</p>
          </div>
          <ol className="steps">
            {t.process.map((s) => (
              <li key={s.n} className="step">
                <span className="step__no">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 24 }}>
            <Link to="/quy-trinh/" className="link-more">
              {t.home.processMore}
            </Link>
          </p>
        </div>
      </section>

      <WorkshopGallery />

      <section className="section section--soft" id="nang-luc">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.home.machinesEyebrow}</span>
            <h2>{t.home.machinesTitle}</h2>
            <p>{t.home.machinesSub}</p>
          </div>
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>{t.home.tableEquip}</th>
                  <th>{t.home.tableBrand}</th>
                  <th>{t.home.tableSpec}</th>
                  <th>{t.home.tableCount}</th>
                </tr>
              </thead>
              <tbody>
                {t.machines.map((m) => (
                  <tr key={m.name}>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td>{m.brand}</td>
                    <td>{m.spec}</td>
                    <td>
                      <span className="tag">{m.count} {t.home.countUnit}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16 }}>
            <Link to="/may-moc/" className="link-more">
              {t.home.machinesMore}
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="vat-lieu">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.home.materialsEyebrow}</span>
            <h2>{t.home.materialsTitle}</h2>
            <p>{t.home.materialsSub}</p>
          </div>
          <div className="grid g3">
            {t.materials.map((m) => (
              <article className="card mat" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </article>
            ))}
            <article className="card mat mat--accent">
              <h3>{t.home.otherMaterial}</h3>
              <p>{t.home.otherMaterialText}</p>
              <Link to="/bao-gia/" className="link-more">
                {t.home.sendNow}
              </Link>
            </article>
          </div>
          <p style={{ marginTop: 16 }}>
            <Link to="/vat-lieu/" className="link-more">
              {t.home.materialsMore}
            </Link>
          </p>
        </div>
      </section>

      <section className="strip" aria-label={t.home.stripAria}>
        <div className="wrap strip__inner">
          {t.home.stripItems.map((item, i) => (
            <span key={i} className="strip__item">
              <em>{t.home.stripLabel}</em> {item}
            </span>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="stats__grid">
            {t.home.stats.map((s, i) => (
              <div key={i} className="stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" id="hoan-thien">
        <div className="wrap">
          <div className="two-col two-col--rev">
            <div className="two-col__copy">
              <span className="eyebrow">{t.home.finishesEyebrow}</span>
              <h2>{t.home.finishesTitle}</h2>
              <p className="section-lead">{t.home.finishesLead}</p>
              <AccordionList items={t.finishes} />
            </div>
            <div className="finish-gallery">
              {FINISH_IMAGES.map((src, i) => (
                <figure className="fg" key={src}>
                  <img src={src} alt={t.home.finishAlt(t.finishes[i].name)} />
                  <figcaption>{t.finishes[i].name}</figcaption>
                </figure>
              ))}
              <p className="fg-note">{t.home.finishNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-side">
              <span className="eyebrow">{t.home.faqEyebrow}</span>
              <h2>{t.home.faqTitle}</h2>
              <p className="section-lead">{t.home.faqLead}</p>
              <Link to="/bao-gia/" className="btn btn--primary btn--full">
                {t.home.faqCta}
              </Link>
              <a className="btn btn--ghost btn--full" href={`tel:${HOTLINE}`}>
                {t.home.faqHotline}
                {HOTLINE}
              </a>
            </div>
            <div className="faq-grid">
              <div className="faq-main">
                <Accordion items={t.homeFaqs} />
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
  const t = useDict();
  const lang = useLang();
  const services = useServices();
  const idx = services.findIndex((s) => s.slug === service.slug);
  const next = services[(idx + 1) % services.length];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap crumbs__inner">
          <ol>
            <li>
              <Link to="/">{t.service.home}</Link>
            </li>
            <li>
              <span>{t.service.services}</span>
            </li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </div>
      </nav>
      <section className="subhero">
        <div className="wrap subhero__inner">
          <div>
            <span className="subhero__badge">{t.service.services} · SME TECH</span>
            <h1>{service.title}</h1>
            <p className="subhero__sub">{service.intro}</p>
            <ul className="subhero__usp">
              {service.benefits.map((b, i) => (
                <li key={i}>{toStr(b)}</li>
              ))}
            </ul>
            <div className="subhero__actions">
              <Link to="/bao-gia/" className="btn btn--primary">
                {t.service.quote} <ArrowRight size={16} />
              </Link>
              <Link to={`/${next.slug}/`} className="btn btn--ghost">
                {t.service.next(next.title)}
              </Link>
            </div>
            <p className="subhero__note">{t.service.note}</p>
          </div>
          <div className="subhero__card">
            <p className="subhero__card-label">{t.service.cardTitle}</p>
            <ul className="subhero__card-rows">
              {t.service.cardRows.map((r, i) => (
                <li key={i}>
                  <strong>{r.strong}</strong>
                  {r.rest}
                </li>
              ))}
            </ul>
            <Link to="/bao-gia/" className="btn btn--primary btn--full">
              {t.service.quote}
            </Link>
            <p className="subhero__card-fine">
              {t.service.cardFine}
              <a href={`tel:${HOTLINE}`}>{HOTLINE}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.service.specsEyebrow}</span>
            <h2>{t.service.specsTitle(service.title)}</h2>
          </div>
          <div className="spec-list">
            {service.specs.map((s) => (
              <div key={s.label} className="spec">
                <span className="spec__k">{s.label}</span>
                <span className="spec__v">{displaySpec(s.value, lang)}</span>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            {t.service.specsNote}
          </p>
        </div>
      </section>

      {service.images && service.images.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">{t.service.photosEyebrow}</span>
              <h2>{t.service.photosTitle(service.title)}</h2>
            </div>
            <div className="photo-grid">
              {service.images.map((img, i) => (
                <figure key={i} className={img.wide ? "photo photo--wide" : "photo"}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <figcaption>{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--soft">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.service.materialsEyebrow}</span>
            <h2>{t.service.materialsTitle(service.title)}</h2>
          </div>
          <div className="chip-grid">
            {service.materials.map((m, i) => (
              <span key={i} className="chip">
                {toStr(m)}
              </span>
            ))}
          </div>
          <p className="chip-note">{t.service.chipNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t.service.processEyebrow}</span>
            <h2>{t.service.processTitle}</h2>
          </div>
          <ol className="steps">
            {t.process.map((s) => (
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
            <span className="eyebrow">{t.service.faqEyebrow}</span>
            <h2>{t.service.faqTitle(service.title)}</h2>
          </div>
          <Accordion items={service.faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function MachinesPage() {
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.machinesPage.breadcrumb}
          </p>
          <h1>{t.machinesPage.title}</h1>
          <p className="page-sub">{t.machinesPage.sub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>{t.machinesPage.tableEquip}</th>
                  <th>{t.machinesPage.tableBrand}</th>
                  <th>{t.machinesPage.tableSpec}</th>
                  <th>{t.machinesPage.tableCount}</th>
                </tr>
              </thead>
              <tbody>
                {t.machines.map((m) => (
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
                  <td colSpan={3}>{t.machinesPage.total}</td>
                  <td>18</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">{t.machinesPage.note}</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function ProcessPage() {
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.processPage.breadcrumb}
          </p>
          <h1>{t.processPage.title}</h1>
          <p className="page-sub">{t.processPage.sub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ol className="steps">
            {t.process.map((s) => (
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
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.qualityPage.breadcrumb}
          </p>
          <h1>{t.qualityPage.title}</h1>
          <p className="page-sub">{t.qualityPage.sub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="card-grid">
            {t.qualityPage.items.map((q) => (
              <div key={q.code} className="card">
                <span className="why-num">{q.code}</span>
                <h3>{q.name}</h3>
                <p>{q.desc}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            {t.qualityPage.note}
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function AboutPage() {
  const t = useDict();
  const facts: [string, string][] = [
    [t.about.labels.company, "CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN"],
    [t.about.labels.brand, "SME TECH"],
    [t.about.labels.field, t.about.fieldValue],
    [t.about.labels.address, ADDRESS],
    [t.about.labels.founded, "2023"],
    [t.about.labels.area, t.about.areaValue],
    [t.about.labels.staff, t.about.staffValue],
    [t.about.labels.capacity, t.about.capacityValue],
  ];
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.about.breadcrumb}
          </p>
          <h1>{t.about.title}</h1>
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

function CataloguePage() {
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.cataloguePage.breadcrumb}
          </p>
          <h1>{t.cataloguePage.title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p>{t.cataloguePage.intro}</p>
          <p>
            <a className="btn btn--primary" href="/catalogue-sme-tech.pdf" download="Catalogue-SME-TECH-2026.pdf">
              {t.cataloguePage.download}
            </a>{" "}
            <a
              className="btn btn--ghost"
              href="/catalogue-sme-tech.pdf"
              target="_blank"
              rel="noopener"
            >
              {t.cataloguePage.view}
            </a>
          </p>
          <div className="catalogue-viewer">
            <iframe src="/catalogue-sme-tech.pdf" title={t.cataloguePage.viewerTitle} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function MaterialsPage() {
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.materialsPage.breadcrumb}
          </p>
          <h1>{t.materialsPage.title}</h1>
          <p className="page-sub">{t.materialsPage.sub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g3">
            {t.materials.map((m) => (
              <article className="card mat" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </article>
            ))}
            <article className="card mat mat--accent">
              <h3>{t.materialsPage.otherMaterial}</h3>
              <p>{t.materialsPage.otherMaterialText}</p>
              <Link to="/bao-gia/" className="link-more">
                {t.materialsPage.sendNow}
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
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.quotePage.breadcrumb}
          </p>
          <h1>{t.quotePage.title}</h1>
          <p className="page-sub">
              {t.quotePage.sub}
              {EMAIL}.
            </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <div className="quote-card">
            <div className="quote-card__head">
              <h2>{t.quotePage.head}</h2>
              <p>{t.quotePage.headSub}</p>
            </div>
            <QuoteContact />
          </div>
          <p className="note" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6 }}>
            <Clock size={14} /> {t.quotePage.note}
          </p>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const t = useDict();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumb">
            <Link to="/">{t.service.home}</Link> / {t.contactPage.breadcrumb}
          </p>
          <h1>{t.contactPage.title}</h1>
          <p className="page-sub">
            {t.contactPage.subA}
            <Link to="/bao-gia/" className="link-more">
              {t.contactPage.subLink}
            </Link>{" "}
            {t.contactPage.subB}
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
              {t.contactPage.map}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

function BlogPostPage({ post }: { post: BlogPost }) {
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap crumbs__inner">
          <ol>
            <li>
              <Link to="/">Trang chủ</Link>
            </li>
            <li>
              <Link to="/blog/">Blog</Link>
            </li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </div>
      </nav>
      <article className="blog-article">
        <div className="wrap narrow">
          <p className="blog-meta">Blog · {post.date} · SME TECH</p>
          <h1>{post.title}</h1>
          {post.sapo.map((p, i) => (
            <p key={i} className="blog-sapo">
              {toStr(p)}
            </p>
          ))}
          {post.quickAnswer && (
            <div className="blog-quick">
              <strong>Trả lời nhanh:</strong> {toStr(post.quickAnswer)}
            </div>
          )}
          <figure className="photo blog-hero">
            <img src={post.heroImage.src} alt={post.heroImage.alt} />
            <figcaption>{post.heroImage.caption}</figcaption>
          </figure>
          {post.sections.map((s, i) => (
            <section key={i}>
              <h2>{s.h2}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j}>{toStr(p)}</p>
              ))}
              {s.table && (
                <div className="table-wrap">
                  <table className="spec-table">
                    <thead>
                      <tr>
                        {s.table.headers.map((h, k) => (
                          <th key={k}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r, k) => (
                        <tr key={k}>
                          {r.map((c, m) => (
                            <td key={m}>{m === 0 ? <strong>{c}</strong> : c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b, j) => (
                    <li key={j}>{toStr(b)}</li>
                  ))}
                </ul>
              )}
              {s.steps && (
                <ol>
                  {s.steps.map((b, j) => (
                    <li key={j}>{toStr(b)}</li>
                  ))}
                </ol>
              )}
              {s.images && (
                <div className="photo-grid">
                  {s.images.map((img, j) => (
                    <figure key={j} className="photo">
                      <img src={img.src} alt={img.alt} loading="lazy" />
                      <figcaption>{img.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {s.link && (
                <p>
                  <Link to={s.link.to} className="link-more">
                    {s.link.label} →
                  </Link>
                </p>
              )}
            </section>
          ))}
          <h2>Câu hỏi thường gặp</h2>
          <Accordion items={post.faqs} />
          {post.conclusion.map((p, i) => (
            <p key={i}>{toStr(p)}</p>
          ))}
          <div className="blog-related">
            <h3>Xem thêm</h3>
            <ul>
              {post.related.map((r, i) => (
                <li key={i}>
                  <Link to={r.to}>{r.label} →</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
      <CtaBand />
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
          <div className="blog-list">
            {BLOG_POSTS.map((p) => (
              <article className="blog-card" key={p.slug}>
                <p className="blog-meta">Blog · {p.date}</p>
                <h2>
                  <Link to={`/blog/${p.slug}/`}>{p.title}</Link>
                </h2>
                <p>{p.excerpt}</p>
                <Link to={`/blog/${p.slug}/`} className="link-more">
                  Đọc bài →
                </Link>
              </article>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            Bài viết mới đang được biên soạn.
          </p>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  const t = useDict();
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>{t.notFound.title}</h1>
        <p>
          {t.notFound.text} <Link to="/">{t.notFound.home}</Link>
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [lang, setLang] = useState<Lang>(() => langFromPath(normalizePath(window.location.pathname)));

  useEffect(() => {
    const onPop = () => {
      const raw = normalizePath(window.location.pathname);
      // Blog chỉ có bản tiếng Việt: /ja/blog... gõ tay sẽ về URL tiếng Việt.
      if (raw === "/ja/blog" || raw.startsWith("/ja/blog/")) {
        const viPath = stripLang(raw);
        window.history.replaceState({}, "", viPath);
        setLang("vi");
        setPath(viPath);
        return;
      }
      setLang(langFromPath(raw));
      setPath(raw);
    };
    onPop();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const basePath = stripLang(path);
  const services = getServices(lang);
  const service = services.find((s) => `/${s.slug}` === basePath);
  const post = BLOG_POSTS.find((p) => `/blog/${p.slug}` === basePath);

  /** Title/meta/hreflang theo ngôn ngữ + trang hiện tại. */
  useEffect(() => {
    const t = getDict(lang);
    const isBlog = basePath === "/blog" || basePath.startsWith("/blog/");
    let title: string;
    let desc: string;
    if (post) {
      title = post.seoTitle;
      desc = post.seoMeta;
    } else if (service) {
      title = `${service.title} | SME TECH`;
      desc = service.short;
    } else if (basePath === "/") {
      title = t.meta.homeTitle;
      desc = t.meta.homeDesc;
    } else if (basePath === "/may-moc") {
      title = t.meta.machinesTitle;
      desc = t.meta.machinesDesc;
    } else if (basePath === "/quy-trinh") {
      title = t.meta.processTitle;
      desc = t.meta.processDesc;
    } else if (basePath === "/chat-luong") {
      title = t.meta.qualityTitle;
      desc = t.meta.qualityDesc;
    } else if (basePath === "/gioi-thieu") {
      title = t.meta.aboutTitle;
      desc = t.meta.aboutDesc;
    } else if (basePath === "/catalogue") {
      title = t.meta.catalogueTitle;
      desc = t.meta.catalogueDesc;
    } else if (basePath === "/vat-lieu") {
      title = t.meta.materialsTitle;
      desc = t.meta.materialsDesc;
    } else if (basePath === "/bao-gia") {
      title = t.meta.quoteTitle;
      desc = t.meta.quoteDesc;
    } else if (basePath === "/lien-he") {
      title = t.meta.contactTitle;
      desc = t.meta.contactDesc;
    } else if (basePath === "/blog") {
      title = "Blog / Tài nguyên kỹ thuật | SME TECH";
      desc = "Hướng dẫn thiết kế CNC, bảng dung sai, ren tiêu chuẩn, mẹo DFM giảm chi phí — Blog kỹ thuật SME TECH.";
    } else {
      title = lang === "ja" ? "ページが見つかりません | SME TECH" : "Không tìm thấy trang | SME TECH";
      desc = lang === "ja" ? "このページは存在しないか、移動しました。" : "Trang này không tồn tại hoặc đã chuyển.";
    }
    document.title = title;
    document.documentElement.lang = lang;
    const metaEl = document.querySelector('meta[name="description"]');
    if (metaEl) metaEl.setAttribute("content", desc);
    const origin = window.location.origin;
    const viUrl = origin + basePath;
    const jaUrl = origin + (basePath === "/" ? "/ja/" : `/ja${basePath}`);
    const setAlt = (hreflang: string, href: string) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute("href", href);
    };
    setAlt("vi", viUrl);
    if (isBlog) {
      document.querySelector('link[rel="alternate"][hreflang="ja"]')?.remove();
    } else {
      setAlt("ja", jaUrl);
    }
    setAlt("x-default", viUrl);
    // Canonical tự tham chiếu theo URL đang xem (giữ tiền tố /ja nếu có);
    // dùng origin đang live nên ngày mua tên miền không cần sửa code.
    const canonical =
      document.querySelector('link[rel="canonical"]') ??
      Object.assign(document.createElement("link"), { rel: "canonical" });
    if (!canonical.parentNode) document.head.appendChild(canonical);
    canonical.setAttribute("href", origin + (path === "/" ? "/" : `${path}/`));
  }, [basePath, lang, path, post, service]);

  return (
    <LangContext.Provider value={lang}>
      <div className="site">
        <Header />
        <main>
          {basePath === "/" ? (
            <HomePage />
          ) : service ? (
            <ServicePage service={service} />
          ) : post ? (
            <BlogPostPage post={post} />
          ) : basePath === "/may-moc" ? (
            <MachinesPage />
          ) : basePath === "/quy-trinh" ? (
            <ProcessPage />
          ) : basePath === "/chat-luong" ? (
            <QualityPage />
          ) : basePath === "/gioi-thieu" ? (
            <AboutPage />
          ) : basePath === "/catalogue" ? (
            <CataloguePage />
          ) : basePath === "/vat-lieu" ? (
            <MaterialsPage />
          ) : basePath === "/bao-gia" ? (
            <QuotePage />
          ) : basePath === "/lien-he" ? (
            <ContactPage />
          ) : basePath === "/blog" ? (
            <BlogPage />
          ) : (
            <NotFound />
          )}
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
