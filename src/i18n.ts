// Từ điển ngôn ngữ cho web giacongsme — các trang chính (VI / JA).
// Nguồn bản dịch tiếng Nhật: catalogue song ngữ SME TECH 2026 (Demo 6) là chuẩn
// cho dịch vụ, máy móc, vật liệu, quy trình, chất lượng, thông tin công ty và
// 3 giá trị (品質 / 節約 / 最適化). Các chuỗi còn lại do trợ lý soạn nháp — xem
// danh sách rà soát ở goals/website-gia-c-ng-c-kh-sme-tech/hidden_files/ja-review-list.md
// Số liệu và sự thật (máy, số lượng, diện tích, nhân sự, dung sai, liên hệ) giữ nguyên.

export type Lang = "vi" | "ja";

export type FaqItem = { q: string; a: string };
export type NamedDesc = { name: string; desc: string };
export type CountedItem = { name: string; brand: string; spec: string; count: number };

export interface Dict {
  topbar: { quote: string; send: string; hotline: string };
  nav: {
    services: string;
    machines: string;
    materials: string;
    process: string;
    quality: string;
    catalogue: string;
    blog: string;
    quoteCta: string;
    openMenu: string;
    closeMenu: string;
    call: string;
    zaloAria: string;
    zalo: string;
    logoAria: string;
    logoAlt: string;
  };
  quoteContact: { text: string; zalo: string; call: string; fine: string };
  contactBox: {
    eyebrow: string;
    title: string;
    lead: string;
    hotlineLabel: string;
    callNow: string;
    zaloLabel: string;
    zaloMsg: string;
    emailLabel: string;
    emailSend: string;
    addressLabel: string;
    cta: string;
    fine: string;
  };
  ctaBand: { eyebrow: string; title: string; text: string; quote: string; callPrefix: string };
  footer: {
    brand: string;
    fine: string;
    services: string;
    info: string;
    contact: string;
    capacity: string;
    materials: string;
    finishes: string;
    process: string;
    quality: string;
    blog: string;
    about: string;
    hotline: string;
    zalo: string;
    email: string;
    address: string;
    sendDrawing: string;
    rights: string;
  };
  workshop: { ariaLabel: string; photos: { label: string; alt: string }[] };
  home: {
    heroBadge: string;
    h1a: string;
    h1hl: string;
    h1b: string;
    heroSub: string;
    usp: { strong: string; rest: string }[];
    heroNote: string;
    quoteHead: string;
    quoteSub: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesIntro: string;
    viewMore: string;
    ctaTitle: string;
    ctaText: string;
    ctaBtn: string;
    whyMediaLabel: string;
    whyMediaRows: string[];
    whyMediaHint: string;
    whyEyebrow: string;
    whyTitle: string;
    whyCta: string;
    processEyebrow: string;
    processTitle: string;
    processSub: string;
    processMore: string;
    machinesEyebrow: string;
    machinesTitle: string;
    machinesSub: string;
    tableEquip: string;
    tableBrand: string;
    tableSpec: string;
    tableCount: string;
    countUnit: string;
    machinesMore: string;
    materialsEyebrow: string;
    materialsTitle: string;
    materialsSub: string;
    otherMaterial: string;
    otherMaterialText: string;
    sendNow: string;
    materialsMore: string;
    stripAria: string;
    stripLabel: string;
    stripItems: string[];
    stats: { value: string; label: string }[];
    finishesEyebrow: string;
    finishesTitle: string;
    finishesLead: string;
    finishAlt: (name: string) => string;
    finishNote: string;
    faqEyebrow: string;
    faqTitle: string;
    faqLead: string;
    faqCta: string;
    faqHotline: string;
  };
  whyChoose: { n: string; title: string; desc: string }[];
  process: { n: number; title: string; desc: string }[];
  machines: CountedItem[];
  materials: NamedDesc[];
  finishes: NamedDesc[];
  homeFaqs: FaqItem[];
  service: {
    home: string;
    services: string;
    quote: string;
    next: (title: string) => string;
    note: string;
    cardTitle: string;
    cardRows: { strong: string; rest: string }[];
    cardFine: string;
    specsEyebrow: string;
    specsTitle: (title: string) => string;
    specsNote: string;
    photosEyebrow: string;
    photosTitle: (title: string) => string;
    materialsEyebrow: string;
    materialsTitle: (title: string) => string;
    chipNote: string;
    processEyebrow: string;
    processTitle: string;
    faqEyebrow: string;
    faqTitle: (title: string) => string;
  };
  machinesPage: {
    breadcrumb: string;
    title: string;
    sub: string;
    tableEquip: string;
    tableBrand: string;
    tableSpec: string;
    tableCount: string;
    total: string;
    note: string;
  };
  processPage: { breadcrumb: string; title: string; sub: string };
  qualityPage: {
    breadcrumb: string;
    title: string;
    sub: string;
    items: { code: string; name: string; desc: string }[];
    note: string;
  };
  about: {
    breadcrumb: string;
    title: string;
    labels: {
      company: string;
      brand: string;
      field: string;
      address: string;
      founded: string;
      area: string;
      staff: string;
      capacity: string;
    };
    fieldValue: string;
    areaValue: string;
    staffValue: string;
    capacityValue: string;
  };
  cataloguePage: { breadcrumb: string; title: string; intro: string; download: string; view: string; viewerTitle: string };
  materialsPage: {
    breadcrumb: string;
    title: string;
    sub: string;
    otherMaterial: string;
    otherMaterialText: string;
    sendNow: string;
  };
  quotePage: { breadcrumb: string; title: string; sub: string; head: string; headSub: string; note: string };
  contactPage: { breadcrumb: string; title: string; subA: string; subLink: string; subB: string; map: string };
  notFound: { title: string; text: string; home: string };
  meta: {
    homeTitle: string;
    homeDesc: string;
    machinesTitle: string;
    machinesDesc: string;
    processTitle: string;
    processDesc: string;
    qualityTitle: string;
    qualityDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    catalogueTitle: string;
    catalogueDesc: string;
    materialsTitle: string;
    materialsDesc: string;
    quoteTitle: string;
    quoteDesc: string;
    contactTitle: string;
    contactDesc: string;
  };
}

export const vi: Dict = {
  topbar: {
    quote: "Báo giá trong ngày làm việc",
    send: "gửi bản vẽ STEP / STL / DXF / PDF",
    hotline: "Hotline/Zalo: ",
  },
  nav: {
    services: "Dịch vụ",
    machines: "Máy móc",
    materials: "Vật liệu",
    process: "Quy trình",
    quality: "Chất lượng",
    catalogue: "Catalogue",
    blog: "Blog",
    quoteCta: "Nhận báo giá trong ngày",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    call: "Gọi",
    zaloAria: "Chat Zalo",
    zalo: "Zalo",
    logoAria: "SME TECH - trang chủ",
    logoAlt: "SME TECH — Gia công CNC",
  },
  quoteContact: {
    text: "Gửi bản vẽ qua Zalo hoặc email — SME TECH phản hồi báo giá trong ngày làm việc.",
    zalo: "Chat Zalo — gửi bản vẽ",
    call: "Gọi",
    fine: "File bản vẽ: STEP / STL / DXF / PDF · tối đa 20 MB/file. File được bảo mật, SME TECH chỉ dùng để báo giá.",
  },
  contactBox: {
    eyebrow: "Liên hệ trực tiếp",
    title: "Liên Hệ",
    lead: "Cần tư vấn phương án gia công hoặc tiến độ gấp? Gọi hotline, nhắn Zalo hoặc gửi email — đội kỹ thuật SME TECH phản hồi trong ngày làm việc.",
    hotlineLabel: "Hotline / Zalo",
    callNow: "Gọi ngay",
    zaloLabel: "Zalo",
    zaloMsg: "Nhắn Zalo",
    emailLabel: "Email",
    emailSend: "Gửi email",
    addressLabel: "Địa chỉ xưởng",
    cta: "Nhận báo giá trong ngày",
    fine: "Gửi kèm bản vẽ STEP / STL / DXF / PDF để được báo giá nhanh nhất.",
  },
  ctaBand: {
    eyebrow: "Sẵn sàng báo giá",
    title: "Gửi bản vẽ — nhận báo giá trong ngày",
    text: "File STEP / STL / DXF / PDF — tối đa 20 MB/file. File của anh được bảo mật, chỉ dùng để báo giá.",
    quote: "Nhận báo giá trong ngày",
    callPrefix: "Gọi hotline ",
  },
  footer: {
    brand:
      "SME TECH — gia công CNC theo yêu cầu: phay, tiện, cắt dây tốc độ cao, xử lý bề mặt, lắp ráp và giao hàng tận nơi.",
    fine: "File bản vẽ được bảo mật và chỉ dùng để báo giá.",
    services: "Dịch vụ",
    info: "Thông tin",
    contact: "Liên hệ",
    capacity: "Năng lực sản xuất",
    materials: "Vật liệu gia công",
    finishes: "Hoàn thiện bề mặt",
    process: "Quy trình làm việc",
    quality: "Quản lý chất lượng",
    blog: "Blog / Tài nguyên",
    about: "Về công ty",
    hotline: "Hotline: ",
    zalo: "Zalo: ",
    email: "Email: ",
    address: "Địa chỉ: ",
    sendDrawing: "Gửi bản vẽ",
    rights: "Bảo lưu mọi quyền.",
  },
  workshop: {
    ariaLabel: "Ảnh thật tại xưởng SME TECH",
    photos: [
      { label: "Máy tiện CNC", alt: "Dãy máy tiện CNC PMW P-C400K tại xưởng SME TECH" },
      { label: "Máy phay CNC", alt: "Dãy máy phay HISION và JINZOO tại xưởng SME TECH" },
      { label: "HOOGI G-V650", alt: "Máy phay HOOGI G-V650 tại xưởng SME TECH" },
      { label: "Máy cắt dây", alt: "Máy cắt dây tốc độ cao DaTie tại xưởng SME TECH" },
      { label: "Đồ gá gia công", alt: "Đồ gá gia công và chi tiết tiện CNC tại xưởng SME TECH" },
      { label: "Vận hành máy", alt: "Kỹ thuật viên vận hành máy phay HOOGI G-V650 tại xưởng SME TECH" },
    ],
  },
  home: {
    heroBadge: "SME TECH · Gia công CNC theo yêu cầu",
    h1a: "Báo giá gia công CNC ",
    h1hl: "trong ngày",
    h1b: "",
    heroSub:
      "Phay CNC, tiện CNC, cắt dây Wire EDM, xử lý bề mặt, lắp ráp & giao hàng. Gửi bản vẽ, nhận báo giá trong ngày làm việc.",
    usp: [
      { strong: "18 máy CNC", rest: " đang vận hành tại xưởng" },
      { strong: "1.000+ mã linh kiện", rest: " tiêu chuẩn sẵn có" },
      { strong: "Đo kiểm QC", rest: " trước khi giao hàng" },
      { strong: "Bảo mật file", rest: " — chỉ dùng để báo giá" },
    ],
    heroNote: "File STEP / STL / DXF / PDF — tối đa 20 MB/file",
    quoteHead: "Nhận báo giá trong ngày",
    quoteSub: "Gửi bản vẽ qua Zalo hoặc email — SME TECH phản hồi trong ngày làm việc.",
    servicesEyebrow: "Dịch vụ gia công",
    servicesTitle: "Năm dịch vụ chính của SME TECH",
    servicesIntro:
      "Từ một chi tiết đơn lẻ tới lô sản xuất, SME TECH phụ trách trọn gói: gia công, xử lý bề mặt, lắp ráp, đo kiểm và giao hàng tận nơi.",
    viewMore: "Xem danh mục →",
    ctaTitle: "Chưa rõ nên chọn dịch vụ nào?",
    ctaText: "Gửi bản vẽ, đội kỹ thuật SME TECH tư vấn phương án gia công phù hợp với dung sai và ngân sách.",
    ctaBtn: "Nhận báo giá trong ngày",
    whyMediaLabel: "Bản vẽ đã xác nhận",
    whyMediaRows: [
      "Vật liệu: Theo yêu cầu kỹ thuật",
      "Số lượng: Theo đơn hàng",
      "Dung sai: Theo bản vẽ — xác nhận khi báo giá",
      "Tiến độ: Cập nhật theo từng đơn hàng",
    ],
    whyMediaHint: "Trạng thái: đang sản xuất · QC trước giao hàng",
    whyEyebrow: "Vì sao chọn SME TECH",
    whyTitle: "Một đầu mối cho cả chuỗi gia công",
    whyCta: "Xem năng lực sản xuất",
    processEyebrow: "Quy trình làm việc",
    processTitle: "Năm bước từ bản vẽ tới giao hàng",
    processSub: "Mỗi bước đều được xác nhận với khách hàng trước khi chuyển sang bước tiếp theo.",
    processMore: "Xem quy trình chi tiết →",
    machinesEyebrow: "Năng lực sản xuất",
    machinesTitle: "18 máy CNC tại xưởng SME TECH",
    machinesSub: "Danh mục thiết bị chính, phù hợp cho cả chi tiết đơn lẻ (prototype) và lô sản xuất định kỳ.",
    tableEquip: "Thiết bị",
    tableBrand: "Thương hiệu & Model",
    tableSpec: "Thông số",
    tableCount: "Số lượng",
    countUnit: "máy",
    machinesMore: "Xem danh mục máy móc →",
    materialsEyebrow: "Vật liệu gia công",
    materialsTitle: "Nhôm, đồng thau, đồng đỏ, thép và inox (SUS)",
    materialsSub:
      "Khai triển theo yêu cầu kỹ thuật và môi trường làm việc của chi tiết. Nhựa kỹ thuật đang chờ xác nhận.",
    otherMaterial: "Cần vật liệu khác?",
    otherMaterialText: "Gửi bản vẽ và yêu cầu kỹ thuật, SME TECH tư vấn vật liệu thay thế tương đương.",
    sendNow: "Gửi bản vẽ ngay →",
    materialsMore: "Xem vật liệu & báo giá →",
    stripAria: "Cam kết của SME TECH",
    stripLabel: "Cam kết",
    stripItems: [
      "Báo giá trong ngày",
      "Kiểm tra QC trước giao hàng",
      "Bảo mật file bản vẽ",
      "Giao hàng đúng hẹn",
    ],
    stats: [
      { value: "1.000+", label: "Linh kiện tiêu chuẩn sẵn có" },
      { value: "18", label: "Máy CNC đang vận hành" },
      { value: "Trong ngày", label: "Báo giá trong ngày làm việc" },
      { value: "Tận nơi", label: "Giao hàng đúng hẹn" },
    ],
    finishesEyebrow: "Hoàn thiện bề mặt",
    finishesTitle: "Bốn phương án xử lý bề mặt",
    finishesLead:
      "Chọn phương án theo yêu cầu chống gỉ, chống mài mòn, cách điện hoặc thẩm mỹ. SME TECH tư vấn lớp phủ phù hợp với vật liệu và môi trường sử dụng.",
    finishAlt: (name: string) => `Bề mặt ${name}`,
    finishNote: "Hình minh hoạ bề mặt — SME TECH gửi mẫu thực tế khi cần xác nhận màu và độ nhám.",
    faqEyebrow: "Câu hỏi thường gặp",
    faqTitle: "Giải đáp trước khi đặt hàng",
    faqLead:
      "Nếu chưa thấy câu trả lời cần tìm, gửi bản vẽ hoặc gọi hotline — đội kỹ thuật SME TECH phản hồi trong ngày làm việc.",
    faqCta: "Nhận báo giá trong ngày",
    faqHotline: "Hotline: ",
  },
  whyChoose: [
    { n: "01", title: "Tư vấn kỹ thuật", desc: "Tư vấn giải pháp gia công phù hợp với bản vẽ và yêu cầu kỹ thuật của khách hàng." },
    { n: "02", title: "Báo giá trong ngày", desc: "Nhận báo giá trong ngày làm việc, kèm thời gian giao hàng dự kiến." },
    { n: "03", title: "Tiến hành gia công", desc: "Sản xuất theo đúng bản vẽ và yêu cầu kỹ thuật đã xác nhận." },
    { n: "04", title: "Linh kiện tiêu chuẩn", desc: "Hơn 1.000 mã linh kiện tiêu chuẩn sẵn có, hỗ trợ lắp ráp đồng bộ." },
    { n: "05", title: "Giao vận nhanh chóng", desc: "Đóng gói chống trầy xước, giao hàng tận nơi đúng hẹn." },
    { n: "06", title: "Hỗ trợ và hướng dẫn", desc: "Hỗ trợ kỹ thuật trong suốt quá trình đặt hàng và sau giao hàng." },
  ],
  process: [
    { n: 1, title: "Gửi bản vẽ", desc: "Gửi file bản vẽ (STEP / STL / DXF / PDF) qua email hoặc Zalo, kèm vật liệu, số lượng, ngày cần hàng." },
    { n: 2, title: "Báo giá trong ngày", desc: "Nhận báo giá trong ngày làm việc, kèm thời gian giao hàng dự kiến." },
    { n: 3, title: "Xác nhận & sản xuất", desc: "Xác nhận đơn hàng, sản xuất theo đúng bản vẽ và yêu cầu kỹ thuật." },
    { n: 4, title: "Kiểm tra chất lượng", desc: "Đo kiểm thành phẩm theo bản vẽ trước khi giao hàng." },
    { n: 5, title: "Giao hàng", desc: "Đóng gói chống trầy xước, giao hàng tận nơi đúng hẹn." },
  ],
  machines: [
    { name: "Trung tâm gia công đứng / Máy phay CNC đứng", brand: "JINZOO JZ-855, HOOGI G-V650, HISION", spec: "Hành trình 800 × 550 × 550 mm, đầu côn BT40", count: 10 },
    { name: "Máy tiện CNC băng nghiêng", brand: "PMW P-C400K", spec: "Tiện trục, mặt đầu, ren trong — ngoài chính xác cao", count: 6 },
    { name: "Máy cắt dây (Wire EDM)", brand: "DaTie", spec: "Hành trình 320 × 400 mm, cắt biên dạng phức tạp, khuôn mẫu", count: 2 },
  ],
  materials: [
    { name: "Nhôm", desc: "Nhôm hợp kim — nhẹ, gia công nhanh, anodize được." },
    { name: "Đồng thau", desc: "Đồng thau — gia công tốt, dùng cho chi tiết chính xác." },
    { name: "Đồng đỏ", desc: "Đồng đỏ — dẫn điện, dẫn nhiệt tốt." },
    { name: "Thép", desc: "Thép — chi tiết chịu lực, khuôn mẫu." },
    { name: "Inox (SUS)", desc: "Inox SUS — chống gỉ, dùng cho môi trường khắc nghiệt." },
  ],
  finishes: [
    { name: "Anodize", desc: "Tăng độ cứng bề mặt và khả năng chống oxy hóa cho nhôm, cho lớp màu trang trí hoặc chi tiết chịu mài mòn." },
    { name: "Mạ kẽm", desc: "Bảo vệ chi tiết thép khỏi gỉ sét, chi phí hợp lý, phù hợp cho chi tiết kết cấu và linh kiện cơ khí." },
    { name: "Sơn tĩnh điện", desc: "Lớp sơn đều màu, bền màu, chống trầy tốt. Có thể chọn mã màu RAL theo yêu cầu thương hiệu." },
    { name: "Đánh bóng", desc: "Làm phẳng và tăng độ bóng bề mặt cho chi tiết inox, nhôm, đồng thau trước khi giao hoặc trước khi mạ." },
  ],
  homeFaqs: [
    { q: "CNC là gì?", a: "CNC (Computer Numerical Control) là phương pháp gia công cắt gọt trong đó máy công cụ chạy theo chương trình số hoá từ bản vẽ CAD/CAM. Nhờ đó chi tiết được tạo hình chính xác, lặp lại ổn định giữa các lần sản xuất — phù hợp cho cả chi tiết đơn lẻ lẫn lô sản xuất." },
    { q: "Thời gian báo giá / giao hàng?", a: "Báo giá được gửi trong ngày làm việc sau khi nhận đủ bản vẽ và thông tin vật liệu, số lượng, ngày cần hàng. Thời gian sản xuất phụ thuộc số lượng và công đoạn xử lý bề mặt; tiến độ dự kiến được ghi rõ trong báo giá và xác nhận trước khi sản xuất." },
    { q: "Có kiểm tra chất lượng trước khi giao không?", a: "Có. Mọi đơn hàng đều qua bước đo kiểm thành phẩm theo bản vẽ (kích thước, ren, độ vuông góc, độ nhám khi có yêu cầu) trước khi đóng gói và giao hàng. SME TECH gửi kết quả đo kèm đơn khi khách hàng yêu cầu." },
    { q: "File bản vẽ có được bảo mật không?", a: "File bản vẽ được SME TECH bảo mật, chỉ dùng cho mục đích báo giá và sản xuất, không chia sẻ cho bên thứ ba. Khi cần, hai bên có thể ký thoả thuận bảo mật (NDA) trước khi trao đổi bản vẽ chi tiết." },
    { q: "Hỗ trợ những định dạng file nào?", a: "STEP, STP, STL, DXF, PDF. Khuyến khích gửi kèm bản vẽ 3D và bản vẽ 2D ghi rõ dung sai, vật liệu, số lượng và ngày cần hàng để báo giá nhanh hơn. Giới hạn 20 MB mỗi file." },
    { q: "Có nhận đơn số lượng nhỏ (prototype) không?", a: "Có. SME TECH nhận từ 1 chi tiết (prototype, chi tiết thay thế, sửa chữa máy) tới lô sản xuất định kỳ hàng nghìn chi tiết. Với đơn lô lớn, đội kỹ thuật sẽ tư vấn phương án gá, vật liệu và công đoạn để tối ưu chi phí." },
  ],
  service: {
    home: "Trang chủ",
    services: "Dịch vụ",
    quote: "Gửi bản vẽ báo giá",
    next: (title: string) => `Xem tiếp: ${title}`,
    note: "File STEP / STL / DXF / PDF — tối đa 20 MB/file, bảo mật chỉ dùng để báo giá.",
    cardTitle: "Báo giá trong ngày làm việc",
    cardRows: [
      { strong: "18 máy CNC", rest: " đang vận hành tại xưởng" },
      { strong: "Đo kiểm QC", rest: " thành phẩm theo bản vẽ trước khi giao hàng" },
      { strong: "Bảo mật file", rest: " — chỉ dùng để báo giá" },
    ],
    cardFine: "Hotline/Zalo ",
    specsEyebrow: "Thông số kỹ thuật",
    specsTitle: (title: string) => `${title} — thông số chính`,
    specsNote: "Chỉ ghi số thật của xưởng. Thông số đang cập nhật sẽ được bổ sung khi xác nhận.",
    photosEyebrow: "Ảnh thật tại xưởng",
    photosTitle: (title: string) => `Máy ${title} tại xưởng SME TECH`,
    materialsEyebrow: "Vật liệu phù hợp",
    materialsTitle: (title: string) => `Vật liệu gia công ${title.toLowerCase()}`,
    chipNote: "Cần vật liệu khác? Ghi trong ghi chú kỹ thuật — SME TECH tư vấn phương án tương đương.",
    processEyebrow: "Quy trình làm việc",
    processTitle: "Năm bước từ bản vẽ tới giao hàng",
    faqEyebrow: "Câu hỏi thường gặp",
    faqTitle: (title: string) => `${title} — giải đáp`,
  },
  machinesPage: {
    breadcrumb: "Máy móc",
    title: "Danh mục máy móc — 18 máy",
    sub: "Xưởng 3.000 m² tại KCN Đại Đồng, Bắc Ninh — 10 trung tâm gia công đứng, 6 máy tiện CNC băng nghiêng, 2 máy cắt dây EDM.",
    tableEquip: "Thiết bị",
    tableBrand: "Thương hiệu & Model",
    tableSpec: "Thông số / Hành trình gia công",
    tableCount: "Số lượng (máy)",
    total: "Tổng cộng",
    note: "Ảnh xưởng thật đang được cập nhật.",
  },
  processPage: {
    breadcrumb: "Quy trình",
    title: "Quy trình làm việc — 5 bước",
    sub: "Mỗi bước đều được xác nhận với khách hàng trước khi chuyển sang bước tiếp theo.",
  },
  qualityPage: {
    breadcrumb: "Chất lượng",
    title: "Năng lực quản lý chất lượng",
    sub: "Kiểm soát chất lượng 3 tầng: IQC – PQC – OQC, đo kiểm theo bản vẽ trước khi giao hàng.",
    items: [
      { code: "IQC", name: "Kiểm tra đầu vào", desc: "Kiểm tra vật liệu, phôi đúng chủng loại, quy cách trước khi gia công." },
      { code: "PQC", name: "Kiểm tra trong quá trình", desc: "Đo kích thước chính trong lúc gia công, phát hiện sai lệch sớm để điều chỉnh." },
      { code: "OQC", name: "Kiểm tra xuất hàng", desc: "Đo kiểm thành phẩm theo bản vẽ, ghi kết quả, đóng gói chống trầy xước để giao hàng." },
    ],
    note: "Thiết bị đo: panme, thước cặp điện tử, đồng hồ so, máy đo 2D — số lượng và độ phân giải đang cập nhật. Chứng chỉ ISO đang chờ xác nhận, chưa công bố trên web.",
  },
  about: {
    breadcrumb: "Về công ty",
    title: "Giới thiệu công ty",
    labels: {
      company: "Tên công ty",
      brand: "Thương hiệu",
      field: "Lĩnh vực",
      address: "Địa chỉ",
      founded: "Thành lập",
      area: "Diện tích nhà xưởng",
      staff: "Nhân sự",
      capacity: "Năng lực",
    },
    fieldValue: "Phân phối linh kiện tiêu chuẩn; Gia công chính xác theo yêu cầu",
    areaValue: "3.000 m²",
    staffValue: "84 người",
    capacityValue: "Hơn 1.000 mã linh kiện tiêu chuẩn",
  },
  cataloguePage: {
    breadcrumb: "Catalogue",
    title: "Catalogue SME TECH",
    intro:
      "Catalogue giới thiệu dịch vụ gia công CNC, danh mục máy móc, vật liệu và quy trình làm việc của SME TECH — 10 trang, song ngữ Việt – Nhật.",
    download: "Tải Catalogue (PDF, 2,9 MB)",
    view: "Xem trực tuyến",
    viewerTitle: "Catalogue SME TECH 2026",
  },
  materialsPage: {
    breadcrumb: "Vật liệu",
    title: "Vật liệu gia công",
    sub: "Nhôm, đồng thau, đồng đỏ, thép, inox (SUS). Nhựa kỹ thuật đang chờ xác nhận.",
    otherMaterial: "Cần vật liệu khác?",
    otherMaterialText: "Gửi bản vẽ và yêu cầu kỹ thuật, SME TECH tư vấn vật liệu thay thế tương đương.",
    sendNow: "Gửi bản vẽ ngay →",
  },
  quotePage: {
    breadcrumb: "Báo giá",
    title: "Gửi bản vẽ — nhận báo giá trong ngày",
    sub: "File của anh được bảo mật, chỉ dùng để báo giá. Gửi về ",
    head: "Nhận báo giá trong ngày",
    headSub: "Gửi bản vẽ qua Zalo hoặc email — SME TECH phản hồi trong ngày làm việc.",
    note: "Cam kết: báo giá trong ngày làm việc.",
  },
  contactPage: {
    breadcrumb: "Liên hệ",
    title: "Liên hệ",
    subA: "Cần báo giá nhanh? Gửi bản vẽ qua ",
    subLink: "trang báo giá",
    subB: " — nhận báo giá trong ngày.",
    map: "Mở bản đồ →",
  },
  notFound: {
    title: "Không tìm thấy trang",
    text: "Trang này không tồn tại hoặc đã chuyển.",
    home: "Về trang chủ →",
  },
  meta: {
    homeTitle: "Gia công CNC theo yêu cầu — Báo giá trong ngày | SME TECH",
    homeDesc:
      "Gia công CNC theo yêu cầu — phay, tiện, cắt dây Wire EDM. Gửi bản vẽ, nhận báo giá trong ngày. SME TECH — CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN, KCN Đại Đồng, Bắc Ninh.",
    machinesTitle: "Danh mục máy móc — 18 máy | SME TECH",
    machinesDesc:
      "Danh mục máy móc SME TECH: 10 trung tâm gia công đứng, 6 máy tiện CNC băng nghiêng PMW P-C400K, 2 máy cắt dây DaTie. Xưởng 3.000 m² tại KCN Đại Đồng, Bắc Ninh.",
    processTitle: "Quy trình làm việc — 5 bước | SME TECH",
    processDesc:
      "Quy trình làm việc 5 bước: gửi bản vẽ, báo giá trong ngày, xác nhận & sản xuất, kiểm tra chất lượng, giao hàng tận nơi.",
    qualityTitle: "Năng lực quản lý chất lượng | SME TECH",
    qualityDesc:
      "Kiểm soát chất lượng 3 tầng IQC – PQC – OQC, đo kiểm thành phẩm theo bản vẽ trước khi giao hàng.",
    aboutTitle: "Giới thiệu công ty | SME TECH",
    aboutDesc:
      "SME TECH — CÔNG TY TNHH CƠ KHÍ TIÊU CHUẨN, thành lập 2023, KCN Đại Đồng, Bắc Ninh. Nhà xưởng 3.000 m², 84 nhân sự, hơn 1.000 mã linh kiện tiêu chuẩn.",
    catalogueTitle: "Catalogue SME TECH | SME TECH",
    catalogueDesc:
      "Catalogue SME TECH (10 trang, song ngữ Việt – Nhật): dịch vụ gia công CNC, danh mục máy móc, vật liệu, quy trình làm việc. Tải file PDF.",
    materialsTitle: "Vật liệu gia công | SME TECH",
    materialsDesc:
      "Vật liệu gia công: nhôm, đồng thau, đồng đỏ, thép, inox (SUS). Tư vấn vật liệu theo yêu cầu kỹ thuật của bản vẽ.",
    quoteTitle: "Gửi bản vẽ — nhận báo giá trong ngày | SME TECH",
    quoteDesc:
      "Gửi bản vẽ STEP / STL / DXF / PDF qua Zalo hoặc email — nhận báo giá trong ngày làm việc. File được bảo mật, chỉ dùng để báo giá.",
    contactTitle: "Liên hệ | SME TECH",
    contactDesc:
      "Liên hệ SME TECH: hotline 0372068721, email sale.cokhitieuchuan@gmail.com, KCN Đại Đồng, xã Đại Đồng, tỉnh Bắc Ninh.",
  },
};

export const ja: Dict = {
  topbar: {
    quote: "営業日中に見積もり",
    send: "図面（STEP / STL / DXF / PDF）をお送りください",
    hotline: "ホットライン / Zalo：",
  },
  nav: {
    services: "サービス",
    machines: "設備一覧",
    materials: "加工材料",
    process: "業務フロー",
    quality: "品質管理",
    catalogue: "カタログ",
    blog: "ブログ",
    quoteCta: "当日の見積もり",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    call: "電話",
    zaloAria: "Zaloでチャット",
    zalo: "Zalo",
    logoAria: "SME TECH - トップページ",
    logoAlt: "SME TECH — CNC加工",
  },
  quoteContact: {
    text: "図面をZaloまたはメールでお送りください — 営業日中に見積もりをご返信します。",
    zalo: "Zaloでチャット — 図面を送る",
    call: "電話",
    fine: "図面ファイル：STEP / STL / DXF / PDF · 1ファイル最大20 MB。図面は厳重に管理し、お見積もり以外には使用いたしません。",
  },
  contactBox: {
    eyebrow: "直接お問い合わせ",
    title: "お問い合わせ",
    lead: "加工方法や急ぎの納期についてご相談ください。ホットライン、Zalo、メールでお気軽にどうぞ — 技術チームが営業日中にご返信します。",
    hotlineLabel: "ホットライン / Zalo",
    callNow: "今すぐ電話",
    zaloLabel: "Zalo",
    zaloMsg: "Zaloでメッセージ",
    emailLabel: "メール",
    emailSend: "メールを送る",
    addressLabel: "工場の住所",
    cta: "当日の見積もり",
    fine: "最速でお見積もりするために、図面（STEP / STL / DXF / PDF）を添えてお送りください。",
  },
  ctaBand: {
    eyebrow: "お見積もりの準備ができました",
    title: "図面を送る — 当日見積もり",
    text: "図面ファイル（STEP / STL / DXF / PDF）— 1ファイル最大20 MB。図面は厳重に管理し、お見積もり以外には使用いたしません。",
    quote: "当日の見積もり",
    callPrefix: "ホットライン ",
  },
  footer: {
    brand:
      "SME TECH — ご要望に応じたCNC加工：フライス加工、旋盤加工、高速ワイヤーカット放電加工、表面処理、組立、ご指定の場所への納品。",
    fine: "図面ファイルは厳重に管理し、お見積もり以外には使用いたしません。",
    services: "サービス",
    info: "会社情報",
    contact: "お問い合わせ",
    capacity: "製造能力",
    materials: "加工材料",
    finishes: "表面処理",
    process: "業務フロー",
    quality: "品質管理",
    blog: "ブログ / 技術資料",
    about: "会社概要",
    hotline: "ホットライン：",
    zalo: "Zalo：",
    email: "メール：",
    address: "住所：",
    sendDrawing: "図面を送る",
    rights: "All Rights Reserved.",
  },
  workshop: {
    ariaLabel: "SME TECH工場の実際の写真",
    photos: [
      { label: "CNC旋盤", alt: "工場のPMW P-C400K CNC旋盤" },
      { label: "CNCフライス盤", alt: "工場のHISIONとJINZOOのCNCフライス盤" },
      { label: "HOOGI G-V650", alt: "工場のHOOGI G-V650フライス盤" },
      { label: "ワイヤーカット放電加工機", alt: "工場の高速ワイヤーカット放電加工機DaTie" },
      { label: "治具", alt: "工場の治具とCNC旋盤加工部品" },
      { label: "機械の操作", alt: "HOOGI G-V650フライス盤を操作する技術者" },
    ],
  },
  home: {
    heroBadge: "SME TECH · ご要望に応じたCNC加工",
    h1a: "CNC加工のお見積もりは",
    h1hl: "当日",
    h1b: "ご回答",
    heroSub:
      "CNCフライス加工、CNC旋盤加工、ワイヤーカット放電加工、表面処理、組立・納品。図面をお送りいただければ、営業日中に見積もりいたします。",
    usp: [
      { strong: "CNC工作機械18台", rest: "が稼働中" },
      { strong: "標準部品1,000点以上", rest: "を在庫" },
      { strong: "出荷前のQC検査", rest: "を実施します" },
      { strong: "図面の機密保持", rest: " — お見積もりのみに使用" },
    ],
    heroNote: "図面ファイル（STEP / STL / DXF / PDF）— 1ファイル最大20 MB",
    quoteHead: "当日の見積もり",
    quoteSub: "図面をZaloまたはメールでお送りください — 営業日中にご返信します。",
    servicesEyebrow: "加工サービス",
    servicesTitle: "SME TECHの5つの主要サービス",
    servicesIntro:
      "単品から量産ロットまで、SME TECHが一貫して対応します。加工、表面処理、組立、検査、ご指定の場所への納品まで。",
    viewMore: "詳細を見る →",
    ctaTitle: "どのサービスを選べばよいかわからない場合",
    ctaText: "図面をお送りください。技術チームが公差とご予算に合った加工方法をご提案します。",
    ctaBtn: "当日の見積もり",
    whyMediaLabel: "確認済みの図面",
    whyMediaRows: [
      "材質：技術要求通り",
      "数量：ご注文通り",
      "公差：図面通り — 見積もり時に確認",
      "納期：ご注文ごとに更新",
    ],
    whyMediaHint: "状況：製造中 · 出荷前にQC検査",
    whyEyebrow: "SME TECHが選ばれる理由",
    whyTitle: "加工の全工程をワンストップで対応",
    whyCta: "製造能力を見る",
    processEyebrow: "業務フロー",
    processTitle: "図面から納品までの5つのステップ",
    processSub: "各ステップは、次のステップに進む前に、お客様と確認します。",
    processMore: "業務フローの詳細を見る →",
    machinesEyebrow: "製造能力",
    machinesTitle: "SME TECH工場のCNC工作機械18台",
    machinesSub: "主な設備一覧。単品（プロトタイプ）から定期的な量産ロットまで対応します。",
    tableEquip: "設備名",
    tableBrand: "メーカー・型式",
    tableSpec: "主な仕様",
    tableCount: "台数",
    countUnit: "台",
    machinesMore: "設備一覧を見る →",
    materialsEyebrow: "加工材料",
    materialsTitle: "アルミニウム、真鍮、銅、鉄鋼、ステンレス（SUS）",
    materialsSub: "部品の技術要求と使用環境に合わせて対応します。エンジニアリングプラスチックは確認中です。",
    otherMaterial: "ほかの材料が必要ですか。",
    otherMaterialText: "図面と技術要求をお送りください。代替材料をご提案します。",
    sendNow: "今すぐ図面を送る →",
    materialsMore: "材料とお見積もりを見る →",
    stripAria: "SME TECHの約束",
    stripLabel: "お約束",
    stripItems: ["当日の見積もり", "出荷前のQC検査", "図面ファイルの機密保持", "納期通りの納品"],
    stats: [
      { value: "1,000点以上", label: "標準部品を在庫" },
      { value: "18", label: "稼働中のCNC工作機械" },
      { value: "当日", label: "営業日中の見積もり" },
      { value: "ご指定の場所へ", label: "納期通りの納品" },
    ],
    finishesEyebrow: "表面処理",
    finishesTitle: "4つの表面処理方法",
    finishesLead:
      "防錆、耐摩耗性、絶縁性、美観など、ご要望に合わせてお選びください。材料と使用環境に合ったコーティングをご提案します。",
    finishAlt: (name: string) => `${name}の表面`,
    finishNote: "表面のイメージ画像 — 色や粗さの確認が必要な場合は、実際のサンプルをお送りします。",
    faqEyebrow: "よくあるご質問",
    faqTitle: "ご注文前のご質問にお答えします",
    faqLead:
      "お探しの答えが見つからない場合は、図面をお送りいただくか、ホットラインまでお電話ください — 技術チームが営業日中にご返信します。",
    faqCta: "当日の見積もり",
    faqHotline: "ホットライン：",
  },
  whyChoose: [
    { n: "01", title: "技術コンサルティング", desc: "図面と技術要求に合わせた最適な加工方法をご提案します。" },
    { n: "02", title: "当日の見積もり", desc: "営業日中にお見積もりをお出しします。納期の目安もご案内します。" },
    { n: "03", title: "加工を行う", desc: "ご確認いただいた図面と技術要求通りに製造します。" },
    { n: "04", title: "標準部品", desc: "1,000点以上の標準部品を取り揃え、組立にも対応します。" },
    { n: "05", title: "迅速な配送", desc: "傷防止梱包で、ご指定の場所へ納期通りにお届けします。" },
    { n: "06", title: "サポートとガイダンス", desc: "ご注文時から納品後まで、技術サポートをご提供します。" },
  ],
  process: [
    { n: 1, title: "図面送付", desc: "図面ファイル（STEP / STL / DXF / PDF）をメールまたはZaloでお送りください。材料、数量、納期もあわせてお知らせください。" },
    { n: 2, title: "当日の見積もり", desc: "営業日中にお見積もりをお出しします。納期の目安もお知らせします。" },
    { n: 3, title: "受注・製造", desc: "ご注文を確認し、図面と技術要求通りに製造します。" },
    { n: 4, title: "品質検査", desc: "出荷前に完成品を図面通りに検査します。" },
    { n: 5, title: "納品", desc: "傷防止梱包で、ご指定の場所へ納期通りにお届けします。" },
  ],
  machines: [
    { name: "立型マシニングセンタ / 立型フライス盤", brand: "JINZOO JZ-855、HOOGI G-V650、HISION", spec: "最大移動量：800 × 550 × 550 mm（BT40主軸）", count: 10 },
    { name: "傾斜ベッドCNC旋盤", brand: "PMW P-C400K", spec: "シャフト・端面・内外径ねじの高精度加工", count: 6 },
    { name: "ワイヤーカット放電加工機", brand: "DaTie", spec: "最大移動量 320 × 400 mm、複雑な形状・金型の切断", count: 2 },
  ],
  materials: [
    { name: "アルミニウム", desc: "アルミニウム合金 — 軽量で加工が速く、アルマイト処理が可能です。" },
    { name: "真鍮", desc: "真鍮 — 加工性が良く、精密部品に使用します。" },
    { name: "銅", desc: "銅 — 電気・熱伝導性に優れています。" },
    { name: "鉄鋼", desc: "鉄鋼 — 強度が必要な部品、金型に使用します。" },
    { name: "ステンレス（SUS）", desc: "ステンレス（SUS）— さびに強く、過酷な環境で使用します。" },
  ],
  finishes: [
    { name: "アルマイト処理", desc: "アルミニウムの表面硬度と耐酸化性を高め、装飾色や耐摩耗部品に対応します。" },
    { name: "亜鉛メッキ", desc: "鋼部品をさびから守ります。コストが手頃で、構造部品や機械部品に適しています。" },
    { name: "粉体塗装", desc: "均一で色あせしにくく、傷に強い塗膜。ブランドに合わせたRALカラーをお選びいただけます。" },
    { name: "研磨", desc: "納品前やメッキ前に、ステンレス、アルミニウム、真鍮部品の表面を平滑にし、光沢を高めます。" },
  ],
  homeFaqs: [
    { q: "CNCとは何ですか。", a: "CNC（コンピュータ数値制御）は、CAD/CAM図面から作成した数値プログラムに従って工作機械が切削加工を行う方法です。部品を高精度に、繰り返し安定して製造できます。単品から量産ロットまで対応可能です。" },
    { q: "見積もりや納期はどのくらいですか。", a: "図面と材質・数量・ご希望納期の情報をいただいた後、営業日中に見積もりをお出しします。製造期間は数量と表面処理の工程により異なります。予定納期は見積もりに明記し、製造前に確認します。" },
    { q: "出荷前に品質検査は行いますか。", a: "はい。すべてのご注文は、出荷前に図面通りの完成品検査（寸法、ねじ、直角度、ご要望に応じた表面粗さ）を行います。ご要望に応じて、測定結果を納品時に同封します。" },
    { q: "図面ファイルは機密保持されますか。", a: "図面ファイルは厳重に管理し、お見積もりと製造のみに使用し、第三者と共有することはありません。必要に応じて、詳細な図面を共有する前に秘密保持契約（NDA）を締結できます。" },
    { q: "対応しているファイル形式は何ですか。", a: "STEP、STP、STL、DXF、PDFに対応しています。3D図面と、公差・材質・数量・ご希望納期を明記した2D図面をあわせてお送りいただくと、より早くお見積もりできます。1ファイル最大20 MBです。" },
    { q: "少量（プロトタイプ）の注文は可能ですか。", a: "はい。1個のプロトタイプや交換部品、修理部品から、定期的な数千個の量産ロットまで対応します。量産ロットの場合は、治具・材質・工程について、コストを最適化する方法をご提案します。" },
  ],
  service: {
    home: "トップページ",
    services: "サービス",
    quote: "図面を送って見積もりを依頼する",
    next: (title: string) => `次を見る：${title}`,
    note: "図面ファイル（STEP / STL / DXF / PDF）— 1ファイル最大20 MB。厳重に管理し、お見積もりのみに使用します。",
    cardTitle: "営業日中に見積もり",
    cardRows: [
      { strong: "CNC工作機械18台", rest: "が稼働中" },
      { strong: "QC検査", rest: " — 出荷前に完成品を図面通りに検査" },
      { strong: "図面の機密保持", rest: " — お見積もりのみに使用" },
    ],
    cardFine: "ホットライン / Zalo ",
    specsEyebrow: "主な仕様",
    specsTitle: (title: string) => `${title} — 主な仕様`,
    specsNote: "工場の実際の数値のみを記載しています。確認中の仕様は、確認ができ次第追加します。",
    photosEyebrow: "工場の実際の写真",
    photosTitle: (title: string) => `${title} — SME TECH工場`,
    materialsEyebrow: "対応材料",
    materialsTitle: (title: string) => `${title}の加工材料`,
    chipNote: "ほかの材料が必要ですか。技術的な備考にご記入ください — 代替案をご提案します。",
    processEyebrow: "業務フロー",
    processTitle: "図面から納品までの5つのステップ",
    faqEyebrow: "よくあるご質問",
    faqTitle: (title: string) => `${title} — よくあるご質問`,
  },
  machinesPage: {
    breadcrumb: "設備一覧",
    title: "設備一覧 — 18台",
    sub: "バクニン省ダイドン工業団地の3,000 m²工場 — 立型マシニングセンタ10台、傾斜ベッドCNC旋盤6台、ワイヤーカット放電加工機2台。",
    tableEquip: "設備名",
    tableBrand: "メーカー・型式",
    tableSpec: "主な仕様・加工範囲",
    tableCount: "台数",
    total: "合計",
    note: "工場の実際の写真は準備中です。",
  },
  processPage: {
    breadcrumb: "業務フロー",
    title: "業務フロー — 5つのステップ",
    sub: "各ステップは、次のステップに進む前に、お客様と確認します。",
  },
  qualityPage: {
    breadcrumb: "品質管理",
    title: "品質管理能力",
    sub: "3段階の品質管理：IQC – PQC – OQC。出荷前に図面通りに検査します。",
    items: [
      { code: "IQC", name: "受入検査", desc: "加工前に、材料および素材の種類と仕様が正しいことを確認します" },
      { code: "PQC", name: "工程内検査", desc: "加工中に主要寸法を測定し、ずれを早期発見して調整します" },
      { code: "OQC", name: "出荷検査", desc: "完成品を図面通りに検査し、結果を記録、傷防止梱包で出荷します" },
    ],
    note: "測定機器：マイクロメータ、デジタルノギス、ダイヤルゲージ、2次元測定機 — 数量と分解能は確認中です。ISO認証は確認中のため、ウェブサイトにはまだ掲載していません。",
  },
  about: {
    breadcrumb: "会社概要",
    title: "会社概要",
    labels: {
      company: "会社名",
      brand: "ブランド",
      field: "事業内容",
      address: "本社・工場",
      founded: "設立",
      area: "工場面積",
      staff: "従業員数",
      capacity: "生産能力",
    },
    fieldValue: "標準部品の販売；ご要望に応じた精密加工",
    areaValue: "3,000 m²",
    staffValue: "84名",
    capacityValue: "標準部品 1,000点以上",
  },
  cataloguePage: {
    breadcrumb: "カタログ",
    title: "SME TECHカタログ",
    intro:
      "SME TECHのCNC加工サービス、設備一覧、材料、業務フローを紹介するカタログです。10ページ、日越バイリンガル版。",
    download: "カタログをダウンロード（PDF、2.9 MB）",
    view: "オンラインで見る",
    viewerTitle: "SME TECHカタログ 2026",
  },
  materialsPage: {
    breadcrumb: "加工材料",
    title: "加工材料",
    sub: "アルミニウム、真鍮、銅、鉄鋼、ステンレス（SUS）。エンジニアリングプラスチックは確認中です。",
    otherMaterial: "ほかの材料が必要ですか。",
    otherMaterialText: "図面と技術要求をお送りください。代替材料をご提案します。",
    sendNow: "今すぐ図面を送る →",
  },
  quotePage: {
    breadcrumb: "お見積もり",
    title: "図面を送る — 当日見積もり",
    sub: "図面は厳重に管理し、お見積もり以外には使用いたしません。こちらまでお送りください：",
    head: "当日の見積もり",
    headSub: "図面をZaloまたはメールでお送りください — 営業日中にご返信します。",
    note: "お約束：営業日中に見積もりをお出しします。",
  },
  contactPage: {
    breadcrumb: "お問い合わせ",
    title: "お問い合わせ",
    subA: "お急ぎの見積もりが必要ですか。図面を",
    subLink: "「お見積もり」ページ",
    subB: "からお送りください — 当日お見積もりいたします。",
    map: "地図を開く →",
  },
  notFound: {
    title: "ページが見つかりません",
    text: "このページは存在しないか、移動しました。",
    home: "トップページへ →",
  },
  meta: {
    homeTitle: "CNC加工のご依頼 — 当日見積もり | SME TECH",
    homeDesc:
      "CNC加工のご依頼 — フライス加工、旋盤加工、ワイヤーカット放電加工。図面をお送りいただければ、営業日中に見積もりいたします。SME TECH — バクニン省ダイドン工業団地の標準部品メーカー。",
    machinesTitle: "設備一覧 — 18台 | SME TECH",
    machinesDesc:
      "SME TECH工場の設備一覧：立型マシニングセンタ10台、傾斜ベッドCNC旋盤6台、ワイヤーカット放電加工機2台。3,000 m²、バクニン省ダイドン工業団地。",
    processTitle: "業務フロー — 5つのステップ | SME TECH",
    processDesc: "図面送付から納品までの5つのステップ。各ステップは、お客様と確認してから次に進みます。",
    qualityTitle: "品質管理 | SME TECH",
    qualityDesc: "3段階の品質管理：IQC受入検査、PQC工程内検査、OQC出荷検査。出荷前に図面通りに検査します。",
    aboutTitle: "会社概要 | SME TECH",
    aboutDesc: "SME TECH — 2023年設立、バクニン省ダイドン工業団地、工場面積3,000 m²、従業員84名、標準部品1,000点以上。",
    catalogueTitle: "カタログ | SME TECH",
    catalogueDesc:
      "SME TECHカタログ（10ページ、日越バイリンガル版）：CNC加工サービス、設備一覧、材料、業務フロー。PDFをダウンロードできます。",
    materialsTitle: "加工材料 | SME TECH",
    materialsDesc: "加工材料：アルミニウム、真鍮、銅、鉄鋼、ステンレス（SUS）。図面の技術要求に合わせて対応します。",
    quoteTitle: "お見積もり — 図面を送る | SME TECH",
    quoteDesc:
      "図面（STEP / STL / DXF / PDF）をお送りください。営業日中に見積もりをお出しします。図面は厳重に管理します。",
    contactTitle: "お問い合わせ | SME TECH",
    contactDesc:
      "SME TECHへのお問い合わせ：ホットライン 0372068721、メール sale.cokhitieuchuan@gmail.com、バクニン省ダイドン工業団地。",
  },
};

export function getDict(lang: Lang): Dict {
  return lang === "ja" ? ja : vi;
}
