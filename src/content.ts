// All site copy, pulled from www.sumeratech.com (EN + TR) and kept in one place.

export type Lang = 'en' | 'tr'

export type ProductId = 'pay' | 'guest' | 'glutenot'

export interface Product {
  id: ProductId
  name: string
  status: string
  summary: string
  body: string
  how?: string
  features: string[]
  cta: string
  href: string
  domain: string
  image?: string
}

const contact = {
  email: 'info@sumeratech.com',
  phone: '+90 506 177 88 51',
  phoneHref: 'tel:+905061778851',
  address: ['Çalca OSB 1. Cadde, Tasarım Teknokent A.Ş.,', 'No: 1/3, İç Kapı No: 227,', 'Merkez / Kütahya'],
}

const mail = (subject: string, body: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

const en = {
  meta: {
    title: 'Sumeratech | QR Menu, Digital Payments and Software',
  },
  nav: {
    links: [
      { label: 'Platform', href: '#platform' },
      { label: 'Company', href: '#company' },
      { label: 'Careers', href: '#careers' },
      { label: 'FAQ', href: '#faq' },
    ],
    demo: 'Book a demo',
    menu: 'Menu',
    close: 'Close menu',
    language: 'Language',
    products: 'Products',
    productsFooter: 'Open a live product',
    seeAll: 'Compare all products',
    announce: 'Glutenot is in R&D at Tasarım Teknokent.',
    announceCta: 'Request early access',
    dismiss: 'Dismiss announcement',
  },
  hero: {
    origin: 'Kütahya, Türkiye. Building at Tasarım Teknokent since 2025.',
    title: 'Engineered for Tomorrow.',
    lede: 'Sumeratech brings ordering, payments, and operations together in one platform for restaurants and hotels, while Glutenot helps people make safer food decisions.',
    primary: 'Book a demo',
    secondary: 'Explore products',
    flowLabel: 'Live order, Sumeratech Pay',
    table: 'Table 12',
    order: 'Order',
    total: 'Total',
    steps: [
      { key: 'scan', title: 'Guest scans the QR', note: 'Digital menu opens at the table' },
      { key: 'kitchen', title: 'Kitchen screen', note: 'Order lands instantly' },
      { key: 'waiter', title: 'Waiter notified', note: 'Delivered to table or room' },
      { key: 'paid', title: 'Paid with iyzico', note: 'Tab, instant, or POS' },
      { key: 'invoice', title: 'Invoice sent', note: 'Automatic via Paraşüt' },
    ],
    replay: 'Replay',
  },
  products: {
    title: 'Products built under Sumeratech.',
    lede: 'Sumeratech Pay, Sumeratech Guest, and Glutenot: products built with the same engineering standards and product discipline.',
    howTitle: 'How an order moves',
    payOptionsTitle: 'Three ways to pay',
    payOptions: [
      { title: 'Open tab', note: 'Add up charges and settle later by re-scanning the QR.' },
      { title: 'Pay instantly', note: 'Guests pay from their phone the moment they order.' },
      { title: 'Physical POS', note: 'Request the bill and pay at the terminal.' },
    ],
    glutenot: [
      { dish: 'Pasta Primavera', note: 'Gluten flagged', verdict: 'Review', ok: false },
      { dish: 'Grilled Salmon', note: 'No allergens', verdict: 'Clear', ok: true },
      { dish: 'Caesar Salad', note: 'Contains lactose', verdict: 'Review', ok: false },
    ],
    items: [
      {
        id: 'pay',
        name: 'Sumeratech Pay',
        status: 'Live',
        summary: 'QR menu, ordering, payment, and operations infrastructure for restaurants, cafés, and hotels.',
        body: 'A digital ordering and payment platform for restaurants, hotels, cafés, and service businesses. Sumeratech Pay helps businesses manage menus, orders, payments, tables, rooms, and operations from one connected system.',
        how: "A guest scans a QR code, browses the digital menu, and builds an order in-app. The order lands on the kitchen screen instantly; once the kitchen starts preparing it, the waiter's screen is updated; the waiter then delivers the order to the table or room. Payments are processed on iyzico's infrastructure, with invoices generated automatically through a Paraşüt integration.",
        features: [
          'QR menu and digital ordering',
          'Call-waiter button and waiter order notifications',
          'Kitchen display and order management',
          'Open tab, instant payment, or physical POS',
          'Online payment via iyzico, automatic invoicing via Paraşüt',
          'Product ingredient and recipe information',
          'White-label, customizable QR menu branding',
          'Restaurant and hotel operations management',
          'Reporting and business insights',
          'Admin panel',
        ],
        cta: 'Visit Sumeratech Pay',
        href: 'https://pay.sumeratech.com',
        domain: 'pay.sumeratech.com',
        image: '/product-visuals/sumeratech-pay-hero-en.webp',
      },
      {
        id: 'guest',
        name: 'Sumeratech Guest',
        status: 'Explore',
        summary: 'Room requests, housekeeping, and technical support through a QR code in every hotel room.',
        body: 'A digital hospitality platform that lets hotel guests submit room needs, housekeeping and technical support requests through the QR code in their room.',
        features: [
          'In-room QR code access',
          'Room PIN verification',
          'Room needs requests',
          'Housekeeping requests',
          'Technical support requests',
          'Guest requests routed to the staff operations screen',
          'Room- and department-based routing',
        ],
        cta: 'Visit Sumeratech Guest',
        href: 'https://guest.sumeratech.com',
        domain: 'guest.sumeratech.com',
        image: '/product-visuals/sumeratech-guest-en.webp',
      },
      {
        id: 'glutenot',
        name: 'Glutenot',
        status: 'R&D',
        summary: 'Helping gluten-free communities find safer places, products, and information.',
        body: 'A digital platform designed to help gluten-free communities discover safer places, products, and information with confidence. Glutenot focuses on accessibility, trust, and better daily decision-making, and is currently under R&D at Tasarım Teknokent.',
        features: [
          'Gluten-free place discovery',
          'Community-focused guidance',
          'Product and business information',
          'AI-supported recommendations',
          'Safety-oriented digital experience',
        ],
        cta: 'Request early access',
        href: '#contact',
        domain: 'glutenot.sumeratech.com',
      },
    ] as Product[],
  },
  band: {
    title: 'Put your menu on a QR code.',
    body: 'Ordering, kitchen, waiter, and payment in one flow. Works with iyzico and PayTR, with invoices sent automatically through Paraşüt.',
    primary: 'Book a demo',
    secondary: 'Open Sumeratech Pay',
  },
  earlyAccess: {
    label: 'Email for early access',
    placeholder: 'you@example.com',
    submit: 'Get early access',
    note: 'One email when Glutenot opens. Nothing else.',
    invalid: 'Enter a valid email address.',
    sent: 'Your email app opened with the request. Send it and you are on the list.',
    subject: 'Glutenot early access',
  },
  platform: {
    title: 'Core capabilities behind our products.',
    capabilities: [
      { icon: 'code', area: 'Software', title: 'End-to-end product development', body: 'Systems designed and developed by one team, from idea to live product.' },
      { icon: 'ai', area: 'Artificial intelligence', title: 'Intelligence embedded into the product', body: 'Applied solutions that interpret menu, content, and operational data.' },
      { icon: 'pay', area: 'Payments', title: 'Secure transaction infrastructure', body: 'A unified structure that brings together digital ordering, collection, and e-document workflows.' },
      { icon: 'ops', area: 'Operations', title: 'Workflows designed for the sector', body: 'Products tailored to the daily processes of restaurants, hotels, and service businesses.' },
    ],
    whyTitle: 'Why Sumeratech',
    whyLede: 'We combine design, engineering, automation, and business processes through a unified product approach.',
    why: [
      { icon: 'stack', title: 'Product-focused engineering', body: 'We design software not as a one-off project, but as a continuously evolving product.' },
      { icon: 'target', title: 'Real operational workflows', body: 'We build systems around daily operations, teams, and measurable business needs.' },
      { icon: 'sparkle', title: 'Purpose-driven AI', body: 'We use AI only where it creates tangible value, speed, and better decision quality.' },
      { icon: 'shield', title: 'Secure and scalable infrastructure', body: 'We consider security, continuity, and growth requirements from the very first version.' },
      { icon: 'plug', title: 'Operations and integration experience', body: 'We address the processes of restaurants, hotels, and service businesses together with their existing systems.' },
      { icon: 'globe', title: 'Technology developed in Türkiye', body: 'Founded in Kütahya, Sumeratech develops technology with a global product vision.' },
    ],
  },
  company: {
    title: 'Building software products from Türkiye.',
    body: 'Founded in Kütahya in 2025, Sumeratech develops digital products for real business needs. Sumeratech Pay is advancing as our active commercial product, while Glutenot is being developed as an R&D project within Tasarım Teknokent.',
    facts: [
      { label: 'Founded', value: '2025' },
      { label: 'Headquarters', value: 'Kütahya' },
      { label: 'R&D', value: 'Tasarım Teknokent' },
    ],
    founderRole: 'Founder, Sumeratech',
    founderQuote: [
      'I founded Sumeratech to build working, sustainable digital products for real-life problems, not just ideas. Today we grow this vision as a team that brings together design, technology, business development, and user experience.',
      'With Sumeratech Pay, we make ordering, QR payment at the table, and operations simpler and more manageable for restaurants and hotels. With Glutenot, we are building a long-term technology foundation that strengthens access to reliable information on gluten-free living and food safety.',
      'For us, technology is not just about building a new system. It means creating solutions that genuinely work in the daily lives of people and businesses, earn trust, and can grow over time.',
    ],
    principles: ['Product-focused approach', 'Real operational needs', 'Software + payments + process design'],
    photoAlt: 'Sümeyra Topal, founder of Sumeratech',
  },
  careers: {
    title: 'Join Sumeratech.',
    lede: 'We would like to meet candidates who want to grow in technology, product development, and digital operations.',
    roles: [
      {
        title: 'Internship application',
        body: 'We welcome internship applications in software, design, product development, and digital operations.',
        cta: 'Apply for an internship',
        href: mail('Sumeratech Internship Application', 'Full Name:\nPhone:\nEmail:\nSchool / Department:\nPreferred field:\nMandatory internship:\nInternship date range:\nShort introduction:\n\nPlease attach your CV to this email.'),
      },
      {
        title: 'General application',
        body: 'Even when there is no open position, you can share your experience and preferred field with us.',
        cta: 'Send your CV',
        href: mail('Sumeratech General Job Application', 'Full Name:\nPhone:\nEmail:\nPreferred field:\nYears of experience:\nShort introduction:\n\nPlease attach your CV to this email.'),
      },
    ],
    blogTitle: 'Insights from Sumeratech',
    blogBody: 'We are preparing content on enterprise software, digital operations, artificial intelligence, and product development.',
    blogCta: 'Ask to be notified',
  },
  faq: {
    title: 'Common questions.',
    items: [
      { q: 'What does Sumeratech do?', a: 'Sumeratech develops software products for the real operational needs of businesses. Our active product, Sumeratech Pay, brings digital menus, ordering, QR payment at the table, and operations together in one system for restaurants, cafés, hotels, and service businesses. Glutenot is our R&D project in gluten-free living and food safety.' },
      { q: 'How can I request a demo?', a: "Use the 'Book a demo' button to reach the contact form. Share your business structure and needs, and we'll get in touch to plan a suitable demo." },
      { q: 'Which payment providers does Sumeratech Pay support?', a: 'Sumeratech Pay currently works with the iyzico and PayTR payment infrastructures. The provider and integration scope are evaluated according to the technical and commercial needs of each business.' },
      { q: 'Can Sumeratech integrate with our existing systems?', a: 'Yes. Integration needs with APIs, payments, e-documents, and operations systems are reviewed per project, and an integration plan is prepared based on your existing infrastructure.' },
      { q: 'How do you manage data privacy?', a: 'We process personal and business data only to the extent required to deliver the service. We apply technical measures such as authorization, access control, and secure data transfer, and structure our processes in line with KVKK and related regulations.' },
      { q: 'What is Glutenot?', a: 'Glutenot is a digital platform project designed to help gluten-free users access safer venues, products, and information. The project is currently under R&D within Tasarım Teknokent.' },
    ],
  },
  contact: {
    title: 'Book a demo.',
    lede: "Tell us about your operation. We'll walk you through Sumeratech Pay, Glutenot, or the platform capabilities relevant to your industry.",
    salesLabel: 'Sales and demos',
    hqLabel: 'Headquarters',
    hq: 'Kütahya, Türkiye',
    ticket: 'Demo request',
    fields: { firstName: 'First name', lastName: 'Last name', email: 'Work email', company: 'Company', industry: 'Industry', message: 'Message' },
    industryPlaceholder: 'Select your industry',
    stepsTitle: 'What happens next',
    steps: [
      'Tell us how your business runs: tables, rooms, or both.',
      'We reply within one business day to plan the demo.',
      'We walk you through Sumeratech Pay set up for your operation.',
    ],
    industries: ['Hotel and hospitality', 'Restaurant and F&B', 'Healthcare', 'Payments and fintech', 'Other'],
    submit: 'Book my demo',
    response: 'No commitment. We reply within one business day.',
    privacy: 'Your details are only used to answer this request and are never shared with third parties.',
    sent: 'Your email app opened with the request filled in. Send it there and we will reply within one business day.',
    required: 'Fill in your name, work email, and company so we can reach you.',
    mailSubject: 'Demo request',
  },
  footer: {
    tagline: 'Sumeratech is an enterprise software company developing digital products, payment solutions, and operational platforms for businesses.',
    products: 'Products',
    company: 'Company',
    contact: 'Contact',
    companyLinks: [
      { label: 'About', href: '#company' },
      { label: 'Careers', href: '#careers' },
      { label: 'Platform', href: '#platform' },
      { label: 'Contact', href: '#contact' },
    ],
    rights: 'All rights reserved.',
    legal: ['Privacy Policy', 'KVKK', 'Terms of Service', 'Cookie Policy'],
  },
  cookie: {
    body: 'We may use analytics cookies to improve the experience and measure site usage. Advertising cookies are not used. You can change your preference anytime.',
    reject: 'Reject',
    accept: 'Accept analytics cookies',
  },
}

export type Content = typeof en

const tr: Content = {
  meta: {
    title: 'Sumeratech | QR Menü, Dijital Ödeme ve Yazılım Çözümleri',
  },
  nav: {
    links: [
      { label: 'Platform', href: '#platform' },
      { label: 'Şirket', href: '#company' },
      { label: 'Kariyer', href: '#careers' },
      { label: 'SSS', href: '#faq' },
    ],
    demo: 'Demo planla',
    menu: 'Menü',
    close: 'Menüyü kapat',
    language: 'Dil',
    products: 'Ürünler',
    productsFooter: 'Canlı ürünü aç',
    seeAll: 'Tüm ürünleri karşılaştır',
    announce: 'Glutenot, Tasarım Teknokent bünyesinde Ar-Ge aşamasında.',
    announceCta: 'Erken erişim talep et',
    dismiss: 'Duyuruyu kapat',
  },
  hero: {
    origin: "Kütahya, Türkiye. 2025'ten beri Tasarım Teknokent'te geliştiriyoruz.",
    title: 'Yarın için mühendislik.',
    lede: 'Sumeratech, restoran ve otel işletmeleri için sipariş, ödeme ve operasyon süreçlerini tek bir sistemde birleştirir; gıda güvenliği alanında ise Glutenot ile toplulukları doğru bilgiye ulaştırır.',
    primary: 'Demo planla',
    secondary: 'Ürünleri incele',
    flowLabel: 'Canlı sipariş, Sumeratech Pay',
    table: 'Masa 12',
    order: 'Sipariş',
    total: 'Toplam',
    steps: [
      { key: 'scan', title: 'Misafir QR okutur', note: 'Dijital menü masada açılır' },
      { key: 'kitchen', title: 'Mutfak ekranı', note: 'Sipariş anında düşer' },
      { key: 'waiter', title: 'Garsona bildirim', note: 'Masaya ya da odaya teslim' },
      { key: 'paid', title: 'iyzico ile ödendi', note: 'Açık hesap, anlık ya da POS' },
      { key: 'invoice', title: 'Fatura kesildi', note: 'Paraşüt ile otomatik' },
    ],
    replay: 'Tekrar oynat',
  },
  products: {
    title: 'Sumeratech çatısı altında geliştirilen ürünler.',
    lede: 'Sumeratech Pay, Sumeratech Guest ve Glutenot: aynı mühendislik standartları ve ürün disipliniyle geliştirilen ürünler.',
    howTitle: 'Sipariş nasıl ilerler',
    payOptionsTitle: 'Üç ödeme seçeneği',
    payOptions: [
      { title: 'Açık hesap', note: 'Harcamaları biriktirin, QR ile toplu ödeyin.' },
      { title: 'Anlık ödeme', note: 'Misafir sipariş anında telefonundan öder.' },
      { title: 'Fiziki POS', note: 'Hesabı isteyin, POS cihazıyla ödeyin.' },
    ],
    glutenot: [
      { dish: 'Pasta Primavera', note: 'Gluten işaretlendi', verdict: 'İncele', ok: false },
      { dish: 'Grilled Salmon', note: 'Alerjen yok', verdict: 'Temiz', ok: true },
      { dish: 'Caesar Salad', note: 'Laktoz içerir', verdict: 'İncele', ok: false },
    ],
    items: [
      {
        id: 'pay',
        name: 'Sumeratech Pay',
        status: 'Canlı',
        summary: 'Restoran, kafe ve oteller için QR menü, sipariş, ödeme ve operasyon altyapısı.',
        body: 'Restoran, otel, kafe ve hizmet işletmeleri için dijital sipariş ve ödeme platformu. Sumeratech Pay; menüler, siparişler, ödemeler, masalar/odalar ve operasyonu tek bir bağlı sistemden yönetmenizi sağlar.',
        how: 'Müşteri QR kodu okutur, dijital menüden sepetine ekler ve siparişini oluşturur. Sipariş anında mutfak ekranına düşer; mutfak hazırlığa başladığında bilgi garson ekranına iletilir; garson siparişi masaya/odaya götürür. Tahsilat, iyzico altyapısı üzerinden gerçekleşir ve Paraşüt entegrasyonu ile fatura otomatik olarak kesilir.',
        features: [
          'QR menü ve dijital sipariş',
          'Garson çağırma ve garsona sipariş bildirimi',
          'Mutfak ekranı ve sipariş yönetimi',
          'Açık hesap, anlık ödeme veya fiziki POS',
          'iyzico altyapısıyla online ödeme, Paraşüt ile otomatik faturalama',
          'Ürün içerik ve reçete bilgisi paylaşımı',
          'Firmaya özel (white-label) QR menü görünümü',
          'Restoran ve otel operasyon yönetimi',
          'Raporlama ve iş içgörüleri',
          'Yönetici (admin) paneli',
        ],
        cta: "Sumeratech Pay'e git",
        href: 'https://pay.sumeratech.com',
        domain: 'pay.sumeratech.com',
        image: '/product-visuals/sumeratech-pay-hero-tr.webp',
      },
      {
        id: 'guest',
        name: 'Sumeratech Guest',
        status: 'Keşfet',
        summary: 'Her otel odasındaki QR kod ile oda talepleri, kat hizmetleri ve teknik destek.',
        body: 'Otel misafirlerinin oda ihtiyaçları, kat hizmetleri ve teknik destek taleplerini odalarındaki QR kod üzerinden iletebildiği dijital hizmet platformu.',
        features: [
          'Odaya özel QR kod erişimi',
          'Oda PIN doğrulaması',
          'Oda ihtiyaç talepleri',
          'Kat hizmetleri talepleri',
          'Teknik destek talepleri',
          'Misafir taleplerinin personel operasyon ekranına yönlendirilmesi',
          'Oda ve departman bazlı yönlendirme',
        ],
        cta: "Sumeratech Guest'e git",
        href: 'https://guest.sumeratech.com',
        domain: 'guest.sumeratech.com',
        image: '/product-visuals/sumeratech-guest-en.webp',
      },
      {
        id: 'glutenot',
        name: 'Glutenot',
        status: 'Ar-Ge',
        summary: 'Glütensiz beslenen toplulukların daha güvenli mekan, ürün ve bilgiye ulaşması için.',
        body: 'Glütensiz beslenen toplulukların daha güvenli mekanları, ürünleri ve bilgiyi güvenle keşfetmesine yardımcı olmak için tasarlanmış bir dijital platform. Glutenot; erişilebilirlik, güven ve daha iyi günlük karar almaya odaklanır. Tasarım Teknokent bünyesinde Ar-Ge çalışmaları devam etmektedir.',
        features: [
          'Glütensiz mekan keşfi',
          'Topluluk odaklı yönlendirme',
          'Ürün ve işletme bilgisi',
          'Yapay zekâ destekli öneriler',
          'Güvenlik odaklı dijital deneyim',
        ],
        cta: 'Erken erişim talep et',
        href: '#contact',
        domain: 'glutenot.sumeratech.com',
      },
    ],
  },
  band: {
    title: 'Menünüzü QR koda taşıyın.',
    body: 'Sipariş, mutfak, garson ve ödeme tek akışta. iyzico ve PayTR ile çalışır, faturalar Paraşüt ile otomatik kesilir.',
    primary: 'Demo planla',
    secondary: "Sumeratech Pay'i aç",
  },
  earlyAccess: {
    label: 'Erken erişim için e-posta',
    placeholder: 'siz@ornek.com',
    submit: 'Erken erişim al',
    note: 'Glutenot açıldığında tek bir e-posta. Başka bir şey değil.',
    invalid: 'Geçerli bir e-posta adresi girin.',
    sent: 'E-posta uygulamanız talep ile açıldı. Gönderin, listeye eklenin.',
    subject: 'Glutenot erken erişim',
  },
  platform: {
    title: 'Ürünlerimizi güçlendiren temel yetkinlikler.',
    capabilities: [
      { icon: 'code', area: 'Yazılım', title: 'Uçtan uca ürün geliştirme', body: 'Fikirden canlı ürüne, tek ekip tarafından tasarlanan ve geliştirilen sistemler.' },
      { icon: 'ai', area: 'Yapay zekâ', title: 'Ürünün içine yerleşik zekâ', body: 'Menü, içerik ve operasyon verilerini anlamlandıran uygulamalı çözümler.' },
      { icon: 'pay', area: 'Ödeme', title: 'Güvenli işlem altyapısı', body: 'Dijital sipariş, tahsilat ve e-belge süreçlerini tek akışta birleştiren yapı.' },
      { icon: 'ops', area: 'Operasyon', title: 'Sektöre göre tasarlanmış akışlar', body: 'Restoran, otel ve hizmet işletmelerinin günlük süreçlerine uyumlu ürünler.' },
    ],
    whyTitle: 'Neden Sumeratech',
    whyLede: 'Tasarım, mühendislik, otomasyon ve iş süreçlerini tek bir ürün yaklaşımında birleştiriyoruz.',
    why: [
      { icon: 'stack', title: 'Ürün odaklı mühendislik', body: 'Yazılımı tek seferlik proje değil, sürekli gelişen bir ürün olarak tasarlarız.' },
      { icon: 'target', title: 'Gerçek iş akışları', body: 'Sistemleri günlük operasyon, ekip ve ölçülebilir ihtiyaçlar üzerinden kurarız.' },
      { icon: 'sparkle', title: 'Amaca yönelik yapay zekâ', body: 'Yapay zekâyı yalnızca somut fayda, hız ve karar kalitesi sağladığı yerde kullanırız.' },
      { icon: 'shield', title: 'Güvenli ve ölçeklenebilir altyapı', body: 'İlk günden itibaren güvenlik, süreklilik ve büyüme ihtiyaçlarını dikkate alırız.' },
      { icon: 'plug', title: 'Operasyon ve entegrasyon deneyimi', body: 'Restoran, otel ve hizmet işletmelerinin süreçlerini mevcut sistemlerle birlikte ele alırız.' },
      { icon: 'globe', title: "Türkiye'de geliştirilen teknoloji", body: "Kütahya'da kurulan Sumeratech, küresel ürün vizyonuyla teknoloji geliştirir." },
    ],
  },
  company: {
    title: "Türkiye'den yazılım ürünleri geliştiriyoruz.",
    body: "2025 yılında Kütahya'da kurulan Sumeratech; işletmelerin gerçek ihtiyaçlarına yönelik dijital ürünler geliştirir. Sumeratech Pay ticari ürünümüz olarak aktif şekilde ilerlerken, Glutenot projemiz Tasarım Teknokent bünyesinde Ar-Ge kapsamında geliştirilmektedir.",
    facts: [
      { label: 'Kuruluş', value: '2025' },
      { label: 'Merkez', value: 'Kütahya' },
      { label: 'Ar-Ge', value: 'Tasarım Teknokent' },
    ],
    founderRole: 'Kurucu, Sumeratech',
    founderQuote: [
      'Sumeratech’i, gerçek hayatta karşılığı olan sorunlara yalnızca fikir değil, çalışan ve sürdürülebilir dijital ürünler geliştirmek amacıyla kurdum. Bugün bu vizyonu; tasarım, teknoloji, iş geliştirme ve kullanıcı deneyimini bir araya getiren ekip çalışmasıyla büyütüyoruz.',
      'Sumeratech Pay ile restoran ve otellerin sipariş, masadan QR ile ödeme ve operasyon süreçlerini daha sade ve yönetilebilir hale getirirken; Glutenot ile glütensiz yaşam ve gıda güvenliği alanında güvenilir bilgiye erişimi güçlendiren uzun vadeli bir teknoloji altyapısı geliştiriyoruz.',
      'Bizim için teknoloji, yalnızca yeni bir sistem kurmak değil; insanların ve işletmelerin günlük hayatında gerçekten işe yarayan, güven veren ve zamanla büyüyebilen çözümler üretmek demek.',
    ],
    principles: ['Ürün odaklı yaklaşım', 'Gerçek operasyon ihtiyaçları', 'Yazılım + ödeme + süreç tasarımı'],
    photoAlt: 'Sumeratech kurucusu Sümeyra Topal',
  },
  careers: {
    title: "Sumeratech'e katılın.",
    lede: 'Teknoloji, ürün geliştirme ve dijital operasyon alanlarında kendini geliştirmek isteyen adaylarla tanışmak istiyoruz.',
    roles: [
      {
        title: 'Staj başvurusu',
        body: 'Yazılım, tasarım, ürün geliştirme ve dijital operasyon alanlarında staj başvurularınızı değerlendirmeye alıyoruz.',
        cta: 'Staj için başvur',
        href: mail('Sumeratech Staj Başvurusu', 'Ad Soyad:\nTelefon:\nE-posta:\nOkul / Bölüm:\nTercih edilen alan:\nZorunlu staj:\nStaj tarih aralığı:\nKısa tanıtım:\n\nLütfen CV’nizi bu e-postaya ekleyin.'),
      },
      {
        title: 'Genel iş başvurusu',
        body: 'Açık bir ilan olmasa da deneyiminizi ve çalışma alanınızı bizimle paylaşabilirsiniz.',
        cta: 'CV gönder',
        href: mail('Sumeratech Genel İş Başvurusu', 'Ad Soyad:\nTelefon:\nE-posta:\nTercih edilen alan:\nDeneyim yılı:\nKısa tanıtım:\n\nLütfen CV’nizi bu e-postaya ekleyin.'),
      },
    ],
    blogTitle: "Sumeratech'ten içgörüler",
    blogBody: 'Kurumsal yazılım, dijital operasyonlar, yapay zekâ ve ürün geliştirme üzerine içerikler hazırlıyoruz.',
    blogCta: 'Haber verilmesini iste',
  },
  faq: {
    title: 'Sık sorulan sorular.',
    items: [
      { q: 'Sumeratech ne iş yapar?', a: 'Sumeratech; işletmelerin gerçek operasyonel ihtiyaçlarına yönelik yazılım ürünleri geliştirir. Aktif ürünümüz Sumeratech Pay, restoran, kafe, otel ve hizmet işletmeleri için dijital menü, sipariş, masadan QR ile ödeme ve operasyon süreçlerini tek yapıda birleştirir. Glutenot ise glütensiz yaşam ve gıda güvenliği alanında geliştirdiğimiz Ar-Ge projemizdir.' },
      { q: 'Nasıl demo talep edebilirim?', a: "Sayfadaki 'Demo planla' butonunu kullanarak iletişim formuna ulaşabilirsiniz. İşletmenizin yapısını ve ihtiyaçlarını paylaştığınızda sizinle iletişime geçerek uygun demo sürecini planlarız." },
      { q: 'Sumeratech Pay hangi ödeme sağlayıcılarını destekliyor?', a: 'Sumeratech Pay, mevcut yapıda iyzico ve PayTR ödeme altyapılarıyla çalışacak şekilde geliştirilmiştir. Kullanılacak sağlayıcı ve entegrasyon kapsamı işletmenin teknik ve ticari ihtiyaçlarına göre değerlendirilir.' },
      { q: 'Sumeratech mevcut sistemlerimizle entegre olabilir mi?', a: 'Evet. API, ödeme, e-belge ve operasyon sistemleriyle entegrasyon ihtiyaçları proje bazında incelenir. Mevcut altyapınızın teknik yapısına göre uygun entegrasyon planı hazırlanır.' },
      { q: 'Veri gizliliğini nasıl yönetiyorsunuz?', a: 'Kişisel ve işletmeye ait verileri yalnızca hizmetin sunulması için gerekli kapsamda işleriz. Yetkilendirme, erişim kontrolü ve güvenli veri aktarımı gibi teknik önlemler uygular; süreçlerimizi KVKK ve ilgili mevzuata uygun şekilde yapılandırırız.' },
      { q: 'Glutenot nedir?', a: 'Glutenot, glütensiz beslenen kullanıcıların daha güvenli mekan, ürün ve bilgiye ulaşmasını amaçlayan dijital bir platform projesidir. Proje şu anda Tasarım Teknokent bünyesinde Ar-Ge aşamasında geliştirilmektedir.' },
    ],
  },
  contact: {
    title: 'Demo planlayalım.',
    lede: 'Operasyonunuzu bize anlatın. Sumeratech Pay, Glutenot veya sektörünüze uygun platform yeteneklerini birlikte inceleyelim.',
    salesLabel: 'Satış ve demo',
    hqLabel: 'Merkez',
    hq: 'Kütahya, Türkiye',
    ticket: 'Demo talebi',
    fields: { firstName: 'Ad', lastName: 'Soyad', email: 'Kurumsal e-posta', company: 'Şirket', industry: 'Sektör', message: 'Mesaj' },
    industryPlaceholder: 'Sektörünüzü seçin',
    stepsTitle: 'Sonraki adımlar',
    steps: [
      'İşletmenizin nasıl çalıştığını anlatın: masalar, odalar ya da ikisi.',
      'Demoyu planlamak için bir iş günü içinde dönüş yaparız.',
      'Sumeratech Pay’i operasyonunuza göre kurulmuş şekilde gösteririz.',
    ],
    industries: ['Otel ve konaklama', 'Restoran ve yiyecek-içecek', 'Sağlık', 'Ödemeler ve fintech', 'Diğer'],
    submit: 'Demomu planla',
    response: 'Hiçbir taahhüt yok. Bir iş günü içinde dönüş yaparız.',
    privacy: 'Bilgileriniz yalnızca bu talebi yanıtlamak için kullanılır ve üçüncü taraflarla paylaşılmaz.',
    sent: 'E-posta uygulamanız talep doldurulmuş şekilde açıldı. Oradan gönderin, bir iş günü içinde dönüş yapalım.',
    required: 'Size ulaşabilmemiz için adınızı, kurumsal e-postanızı ve şirketinizi girin.',
    mailSubject: 'Demo talebi',
  },
  footer: {
    tagline: 'Sumeratech; işletmeler için dijital ürünler, ödeme çözümleri ve operasyon platformları geliştiren kurumsal bir yazılım şirketidir.',
    products: 'Ürünler',
    company: 'Şirket',
    contact: 'İletişim',
    companyLinks: [
      { label: 'Hakkımızda', href: '#company' },
      { label: 'Kariyer', href: '#careers' },
      { label: 'Platform', href: '#platform' },
      { label: 'İletişim', href: '#contact' },
    ],
    rights: 'Tüm hakları saklıdır.',
    legal: ['Gizlilik Politikası', 'KVKK', 'Kullanım Koşulları', 'Çerez Politikası'],
  },
  cookie: {
    body: 'Deneyimi iyileştirmek ve site kullanımını ölçmek için analitik çerezler kullanabiliriz. Reklam çerezleri kullanılmaz. Tercihinizi dilediğiniz zaman değiştirebilirsiniz.',
    reject: 'Reddet',
    accept: 'Analitik çerezleri kabul et',
  },
}

export const content: Record<Lang, Content> = { en, tr }
export { contact }

// Prices from the original site's menu mock.
export const order = [
  { name: 'Lobster Bisque', qty: 1, price: 34 },
  { name: 'Pasta al Tartufo', qty: 1, price: 46 },
  { name: 'Wagyu Beef Steak', qty: 1, price: 89 },
]
