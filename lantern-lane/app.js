'use strict';

(function () {
  const byId = (id) => document.getElementById(id);

  const COPY = {
    en: {
      banner: 'Interactive preview · Live campaigns and messages are not connected.',
      brandStatus: 'Restaurant marketing pilots',
      navFunnel: 'Funnel',
      navConcepts: 'Video Concepts',
      navPackages: 'Packages',
      navFaq: 'FAQ',
      navDemo: 'Try the sample plan',
      heroEyebrow: 'KUALA LUMPUR & JAKARTA · INDEPENDENT F&B & LOCAL SHOPS',
      heroTitle: 'Turn short-video attention into <em>trackable</em> shop enquiries.',
      heroIntro: 'Built for busy owners who want real group bookings, catering leads, and gift-box orders—not vanity likes. We connect tactile short-video creative, a clear conversion page, Meta lead campaigns, and structured enquiry handoff into one low-effort system.',
      heroPrimaryCta: 'Explore a sample pilot',
      heroSecondaryCta: 'See packages and costs',
      trust1: 'Meta ad spend paid directly to Meta',
      trust2: '4-week bounded pilot before scaling',
      trust3: 'Human review on quotes & capacity',
      cardTitle: 'One Coherent Funnel',
      cardBadge: 'Pilot Blueprint',
      tagCreative: 'Ad & Short Video',
      ownerClientAgency: 'Client footage + Agency edit',
      step1Title: 'Tactile 15–25s vertical hook',
      step1Desc: 'Real food, pouring, or venue atmosphere—never dated flat graphics.',
      tagLanding: 'Landing & Instant Form',
      ownerAgency: 'Agency setup',
      step2Title: 'Single-offer conversion page',
      step2Desc: 'Menu highlights, capacity, pricing anchor, and one clear enquiry path.',
      tagIntake: 'Qualification & Triage',
      ownerAuto: 'Structured auto-intake',
      step3Title: 'Date, headcount & budget captured',
      step3Desc: 'Filters incomplete DMs before they interrupt kitchen or counter staff.',
      tagHandoff: 'Confirmation & Ledger',
      ownerHuman: 'Human review gate',
      step4Title: 'Staff confirms & logs paid visit',
      step4Desc: 'Measure cost per qualified enquiry vs. actual verified revenue.',
      cardFoot: 'Blueprint illustration only. Live Meta, WhatsApp, and payment integrations remain unconnected in this review build.',
      funnelEyebrow: 'OPERATIONAL CLARITY',
      funnelHeading: 'What you supply, what runs automatically, and what stays human.',
      funnelLead: 'Automation handles intake structure and reminders—not final pricing, capacity promises, or real food photography. Every boundary is explicit before launch.',
      col1Kicker: 'CLIENT SUPPLIES',
      col1Title: 'Your real product & capacity',
      col1Li1: 'Authentic venue, dish, or service clips (we provide a 15-min smartphone shot-list).',
      col1Li2: 'Actual package scope, minimum spend, blackout dates, and seating limits.',
      col1Li3: 'Client-owned Meta Business Manager & direct ad billing method.',
      col2Kicker: 'AUTOMATED STRUCTURE',
      col2Title: 'Consistent intake & routing',
      col2Li1: 'Instant acknowledgement + structured 4-question enquiry checklist.',
      col2Li2: 'Rule-based tagging (High-Fit / Needs Clarification / Out-of-Scope).',
      col2Li3: 'Clean daily summary digest so the owner checks leads in one 15-min window.',
      col3Kicker: 'HUMAN REVIEW GATE',
      col3Title: 'Protected margins & honesty',
      col3Li1: 'Staff confirms table/kitchen availability and signs off custom quotes.',
      col3Li2: 'Owner approves ad copy, AI-concept disclosures, and pause/stop rules.',
      col3Li3: 'Manual/POS cross-check verifies arrived guests & paid invoices—never guessed ROI.',
      conceptsEyebrow: 'CREATIVE EXAMPLES',
      conceptsHeading: 'Three short-video concepts built for appetite and action.',
      conceptsLead: 'Three storyboard directions for food, venue and catering offers. These are concepts to review, not finished campaign videos.',
      c1Tag: 'CONCEPT 01 · STORYBOARD ONLY',
      c1Spec: '9:16 Vertical · 15–20s · 3200K Macro',
      c1Title: 'Pour, Steam, Tap',
      hookPrefix: 'Hook (0–2s):',
      c1Hook: 'Backlit espresso pour & rising steam—zero text clutter.',
      c1Desc: 'Camera glides from cup texture to the shop\'s qualifying group-table or catering package page (8–25 guests), ending on a clean date-check enquiry tap.',
      c1Status: 'Storyboard example · Production follows agreed scope.',
      c2Tag: 'CONCEPT 02 · STORYBOARD ONLY',
      c2Spec: '9:16 Vertical · 20–25s · Group / Catering',
      c2Title: 'The Group Table',
      hookPrefix2: 'Hook (0–2s):',
      c2Hook: 'Shared platters landing on a warm wooden table for 8–25 guests.',
      c2Desc: 'Designed for KL private dining and Jakarta Paket Kumpul / Arisan packages—shows portion clarity, transparent per-pax anchor, and date check CTA.',
      c2Status: 'Requires real client dish clips; no synthetic dish claims.',
      c3Tag: 'CONCEPT 03 · STORYBOARD ONLY',
      c3Spec: '9:16 Vertical · 15–20s · Funnel Proof',
      c3Title: 'From DM to Confirmed Table',
      hookPrefix3: 'Hook (0–2s):',
      c3Hook: 'Evening counter light + clean 3-question enquiry card on screen.',
      c3Desc: 'Demonstrates how a prospect selects headcount, date, and offer in 20 seconds instead of endless back-and-forth DMs.',
      c3Status: 'Disclosed as design walkthrough; no live CRM screenshot.',
      pkgEyebrow: 'BOUNDED OFFERS & CUSTOM PATH',
      pkgHeading: 'Start with a 4-week pilot. Expand only when numbers justify it.',
      pkgLead: 'All figures below are unapproved illustrative pilot estimates for review. Setup fees, monthly management, third-party messaging/AI usage, and client-paid Meta ad spend are always billed separately.',
      pkg1Badge: 'RECOMMENDED ENTRY',
      pkg1Title: '4-Week Pilot Launch',
      pkg1Price: 'Illustrative: RM 1,500 setup + RM 950 / 4 wks',
      pkg1AltPrice: '(Jakarta est.: IDR 5.2M setup + IDR 3.3M / 4 wks)',
      pkg1Li1: '1 venue · 1 high-margin offer (events, catering, or gift boxes)',
      pkg1Li2: '1 responsive conversion landing page (EN or ID)',
      pkg1Li3: '2 vertical creative edits from client footage + caption copy',
      pkg1Li4: '1 Meta Leads / Instant Form campaign setup & stop rules',
      pkg1Li5: 'Structured intake template + 4-week paid-visit ledger',
      pkg1Bounds: 'Bounds: Max 2 revision rounds · Client pays Meta spend directly · No API/POS integration.',
      pkg2Badge: 'ONGOING FUNNEL',
      pkg2Title: 'Growth Funnel Retainer',
      pkg2Price: 'Illustrative: RM 1,950 / month',
      pkg2AltPrice: '(Jakarta est.: IDR 6.7M / month · RM 0 setup after pilot)',
      pkg2Li1: 'Up to 2 active Meta campaigns & creative rotation (2–4 cuts/mo)',
      pkg2Li2: 'Landing page A/B copy & seasonal offer updates',
      pkg2Li3: 'Qualification triage rules + staff handoff & follow-up templates',
      pkg2Li4: 'Weekly cost-per-qualified-enquiry & margin attribution report',
      pkg2Li5: 'Optional third-party WhatsApp/AI API usage passed through at cost',
      pkg2Bounds: 'Bounds: Excludes on-site film crew · 30-day notice cancellation after month 1.',
      pkg3Badge: 'MULTI-OFFER',
      pkg3Title: 'Multi-Offer & Bilingual System',
      pkg3Price: 'Illustrative: RM 2,600 setup + RM 2,400 / mo',
      pkg3AltPrice: '(Jakarta est.: IDR 9.0M setup + IDR 8.3M / mo)',
      pkg3Li1: 'Up to 3 concurrent offers (dine-in groups, corporate catering, hampers)',
      pkg3Li2: 'Bilingual EN + ID landing flows & UTM source tracking',
      pkg3Li3: 'External handoff to client\'s existing booking calendar (where supported)',
      pkg3Li4: '4–6 monthly short-video edits + bi-weekly creative refresh',
      pkg3Li5: 'Monthly commercial review & offer margin ranking',
      pkg3Bounds: 'Bounds: Real-time table locking requires verified backend capacity API.',
      customEyebrow: 'CUSTOM PROJECT PATH',
      customTitle: 'Need multi-outlet rollout, guided shooting, or custom booking logic?',
      customDesc: 'QUOTE_ONLY after a paid or structured diagnostic (indicative KL floor: from RM 3,800 setup + from RM 2,600/mo, ex-SST/APIs). Includes clear milestone sign-off, overrun guardrails, and explicit client-side dependencies.',
      customCta: 'Draft Custom Scope Below',
      demoEyebrow: 'SYNTHETIC INTERACTIVE ENQUIRY DEMO',
      demoHeading: 'Preview a tailored pilot plan for your shop.',
      demoLead: 'Select fictional business parameters below to inspect how Lantern Lane Digital structures an enquiry before a human ever steps in.',
      demoPrivacy: '<strong>Synthetic Browser Demo Only:</strong> Do NOT enter personal names, phone numbers, emails, or real customer records. Nothing is submitted, stored remotely, or sent to WhatsApp/Meta.',
      lblBusiness: 'Business Type',
      lblCity: 'Target Market',
      lblObjective: 'Primary Offer / Objective',
      lblBudget: 'Client Meta Media Budget (Direct to Meta)',
      lblAssets: 'Current Media & Channels',
      lblNote: 'Optional Synthetic Scope Note (No real contact info)',
      optBizCafe: 'Independent Cafe / Specialty Coffee',
      optBizRest: 'Restaurant / Group Dining',
      optBizBakery: 'Bakery / Catering / Gift Boxes',
      optBizLocal: 'Local Hospitality / Workshop Studio',
      optCityKl: 'Kuala Lumpur (English)',
      optCityJkt: 'Jakarta (Bahasa Indonesia)',
      optCityTpe: 'Taipei / Taiwan (Traditional Chinese)',
      optObjEvents: 'Private Events & Group Tables',
      optObjCatering: 'Corporate Catering / Bulk Orders',
      optObjHampers: 'Seasonal Gift Boxes / Hampers',
      optObjBooking: 'Appointment / Workshop Slots',
      optBudStarter: 'Starter Test (RM 600–1,000 / IDR 2M–3.5M per 4 wks)',
      optBudStandard: 'Balanced Pilot (RM 1,200–1,500 / IDR 4M–5M per 4 wks)',
      optBudUnsure: 'Not decided yet (requires unit-economics check)',
      optAssetReady: 'Have real dish/venue photos & short clips',
      optAssetShotlist: 'Need smartphone shot-list (no footage yet)',
      optAssetExisting: 'Already have IG + website/booking link',
      notePlaceholder: 'e.g. Weekend private room for 15–25 pax, halal-friendly menu',
      btnGenerate: 'Update Draft Plan',
      btnDownload: 'Download Local Draft (.txt)',
      outHandoff: 'HUMAN REVIEW REQUIRED · NOT CONNECTED',
      dtPackage: 'Recommended Path',
      dtCreative: '2 Ad Angles (Storyboard Spec)',
      dtFunnel: 'Capture & Qualification',
      dtClient: 'Client Supplies & Guardrail',
      checklistTitle: 'Human Handoff Gate Before Launch:',
      faqEyebrow: 'CLEAR BOUNDARIES',
      faqHeading: 'Questions owners ask before a pilot.',
      faq1Q: 'Why is Meta ad spend billed separately from your service fee?',
      faq1A: 'Your business owns the Meta Business Manager and pays Meta directly. That keeps your ad history, pixel data, and budget under your control, with zero hidden media markups.',
      faq2Q: 'Do you guarantee a specific number of bookings or ROAS?',
      faq2A: 'No. Anyone promising guaranteed sales before testing creative, local demand, and your actual closing rate is guessing. We commit to building a clean funnel, transparent tracking, and clear stop rules.',
      faq3Q: 'What if we do not have professional video footage yet?',
      faq3A: 'We send a 15-minute smartphone shot-list tailored to natural window light. We never disguise AI concept graphics as your actual food or venue.',
      faq4Q: 'Does automated customer service replace our staff?',
      faq4A: 'No. Automation collects the date, group size, and offer preference so your staff receives an organized summary rather than fragmented DMs. Staff always confirm real capacity and payments.',
      faq5Q: 'What are the revision limits and cancellation terms?',
      faq5A: "DRAFT FOR OWNER REVIEW, not an accepted contract. Up to 2 structured revision rounds per deliverable; extras RM 200 per round only by written change order. Before build starts, Pilot setup refund is 80% with a fixed 20% admin/diagnostic deduction. Once the draft page and 2 creatives are delivered, setup is non-refundable; unused management weeks are pro-rated if cancelled before launch. Retainers cancel with 30-day written notice after month 1. Clients pay Meta directly; agency holds/refunds no Meta ad spend.",
      faq6Q: "Is the free preview live, and how does the optional RM 200 diagnosis work?",
      faq6A: "We first qualify your target customer, offer and business goal. The private sales demo stays under our control; no free website, code, domain, hosting or account is handed over. Paid deliverable ownership/export needs a separate written agreement; client brand/photo rights stay unchanged. The separate synthetic localhost sales demo is built and tested; the agency site remains separate from that demo. It is a private local demonstration only: no public prospect hosting, live channels or production service. DRAFT FOR OWNER REVIEW, not an accepted contract/payment request. Optional RM 200 diagnosis: full refund on cancellation before work starts, cancellation before the agreed one-page diagnostic is delivered, or agency failure; no deductions, refund within 5 business days of request/failure confirmation. Start work only after written consent. Only delivery of the agreed one-page diagnostic converts the amount into a RM 200 fee, non-refundable after delivery unless agency failed the agreed scope. Credit 100% to a Pilot signed within 30 calendar days of diagnostic delivery. Disclose before consent/collection. Refundable money does not guarantee profit or remove wasted labour.",
      footerNote: 'Candidate brand & private review build. Name registration, trademark, domain, and social handles remain unverified. No live tracking, checkout, or external API connections.',
      footerScope: 'Target Pilot: Kuala Lumpur (EN) & Jakarta (ID)',
      footerVersion: 'Private preview · Not a live service',
      navProcess: 'How We Work',
      procEyebrow: 'WORKING ACROSS BORDERS, CLEARLY',
      procHeading: 'An overseas team you can check at every step.',
      procLead: 'Distance only works when the process is visible. Here is the proposed way a pilot runs, from first conversation to verified paid visits.',
      proc1Title: 'One named handoff contact',
      proc1Desc: 'You know exactly who answers for your pilot, agreed in writing before any work begins.',
      proc2Title: 'Written scope first',
      proc2Desc: 'Deliverables, revision rounds, timing and fees are set out on paper before you commit.',
      proc3Title: 'Your ad account, your billing',
      proc3Desc: 'Ads run in your own Meta account and media spend is billed by Meta directly to you.',
      proc4Title: 'Qualified private preview',
      proc4Desc: 'After we agree the target customer and goal, review a private, agency-owned sales demo. Any paid website delivery and ownership are defined separately in the contract.',
      proc5Title: 'Small, measured pilot',
      proc5Desc: 'One offer, four weeks, clear stop rules. Expand only if the numbers earn it.',
      proc6Title: 'Your staff confirm the results',
      proc6Desc: 'Your team confirms availability and records paid visits, so results come from your own counter.',
      procNote: 'Proposed working process for owner review. Not a credential, contract or record of past client results.'
    },
    id: {
      banner: 'Pratinjau interaktif · Kampanye aktif dan pesan belum terhubung.',
      brandStatus: 'Uji coba pemasaran restoran',
      navFunnel: 'Alur',
      navConcepts: 'Konsep Video',
      navPackages: 'Paket',
      navFaq: 'FAQ',
      navDemo: 'Coba contoh rencana',
      heroEyebrow: 'KUALA LUMPUR & JAKARTA · KULINER INDEPENDEN & USAHA LOKAL',
      heroTitle: 'Ubah perhatian video pendek menjadi <em>permintaan</em> yang terlacak.',
      heroIntro: 'Dirancang untuk pemilik usaha yang menginginkan reservasi grup, katering, dan pesanan hampers nyata—bukan sekadar likes. Kami menyatukan video pendek, halaman konversi, iklan Meta, dan penyaringan pertanyaan dalam satu alur hemat waktu.',
      heroPrimaryCta: 'Jelajahi contoh uji coba',
      heroSecondaryCta: 'Lihat paket dan biaya',
      trust1: 'Biaya iklan Meta dibayar langsung ke Meta',
      trust2: 'Uji coba terbatas 4 minggu sebelum skala',
      trust3: 'Tinjauan manusia untuk harga & kapasitas',
      cardTitle: 'Satu Alur Terpadu',
      cardBadge: 'Cetak Biru Pilot',
      tagCreative: 'Iklan & Video Pendek',
      ownerClientAgency: 'Rekaman toko + Edit agensi',
      step1Title: 'Hook vertikal 15–25 detik yang nyata',
      step1Desc: 'Tekstur makanan, kopi, dan suasana toko asli—bukan grafis datar usang.',
      tagLanding: 'Halaman & Instant Form',
      ownerAgency: 'Pengaturan agensi',
      step2Title: 'Halaman konversi satu penawaran',
      step2Desc: 'Sorotan menu, kapasitas, patokan harga, dan satu tombol tanya yang jelas.',
      tagIntake: 'Kualifikasi & Triase',
      ownerAuto: 'Penyaringan terstruktur',
      step3Title: 'Tanggal, jumlah tamu & anggaran tercatat',
      step3Desc: 'Menyaring chat tidak lengkap agar tidak mengganggu tim dapur atau kasir.',
      tagHandoff: 'Konfirmasi & Catatan',
      ownerHuman: 'Gerbang tinjauan manusia',
      step4Title: 'Staf mengonfirmasi & mencatat pembayaran',
      step4Desc: 'Mengukur biaya per pertanyaan layak vs. pendapatan terverifikasi.',
      cardFoot: 'Ilustrasi alur saja. Integrasi Meta, WhatsApp, dan pembayaran belum tersambung pada pratinjau ini.',
      funnelEyebrow: 'KEJELASAN OPERASIONAL',
      funnelHeading: 'Apa yang Anda sediakan, apa yang otomatis, dan apa yang tetap ditinjau staf.',
      funnelLead: 'Otomatisasi menangani struktur pertanyaan awal dan pengingat—bukan janji kapasitas atau foto makanan palsu. Semua batas disepakati sebelum mulai.',
      col1Kicker: 'DISIAPKAN KLIEN',
      col1Title: 'Produk & kapasitas asli toko',
      col1Li1: 'Klip asli hidangan atau ruangan (kami kirim panduan rekam HP 15 menit).',
      col1Li2: 'Detail paket, minimal pemesanan, tanggal tutup, dan batas kursi.',
      col1Li3: 'Akun Meta Business Manager milik klien & metode bayar iklan langsung.',
      col2Kicker: 'STRUKTUR OTOMATIS',
      col2Title: 'Pencatatan & penyaringan rapi',
      col2Li1: 'Balasan awal cepat + daftar 4 pertanyaan terstruktur untuk calon tamu.',
      col2Li2: 'Label otomatis (Cocok / Perlu Klarifikasi / Di Luar Lingkup).',
      col2Li3: 'Ringkasan harian ringkas agar pemilik cukup memeriksa 15 menit per hari.',
      col3Kicker: 'GERBANG TINJAUAN MANUSIA',
      col3Title: 'Menjaga margin & kejujuran',
      col3Li1: 'Staf memeriksa ketersediaan meja/dapur dan menyetujui penawaran khusus.',
      col3Li2: 'Pemilik menyetujui naskah iklan, pengungkapan konsep AI, dan aturan jeda.',
      col3Li3: 'Pencocokan manual/POS atas kunjungan & pembayaran—tanpa klaim ROI fiktif.',
      conceptsEyebrow: 'CONTOH KREATIF',
      conceptsHeading: 'Tiga konsep video pendek yang menggugah selera dan jelas langkahnya.',
      conceptsLead: 'Tiga arah storyboard untuk penawaran makanan, tempat, dan katering. Ini adalah konsep untuk ditinjau, bukan video kampanye yang sudah selesai.',
      c1Tag: 'KONSEP 01 · STORYBOARD SAJA',
      c1Spec: '9:16 Vertikal · 15–20d · Makro 3200K',
      c1Title: 'Tuang, Uap, Ketuk',
      hookPrefix: 'Hook (0–2d):',
      c1Hook: 'Tuangan espresso cahaya hangat & uap kopi—tanpa teks penuh.',
      c1Desc: 'Kamera bergeser dari tekstur cangkir ke halaman paket meja grup atau katering pilihan toko (8–25 tamu), diakhiri satu ketukan cek tanggal.',
      c1Status: 'Contoh storyboard · Produksi mengikuti ruang lingkup yang disepakati.',
      c2Tag: 'KONSEP 02 · STORYBOARD SAJA',
      c2Spec: '9:16 Vertikal · 20–25d · Grup / Katering',
      c2Title: 'Meja Kumpul Grup',
      hookPrefix2: 'Hook (0–2d):',
      c2Hook: 'Hidangan berbagi tersaji di meja kayu hangat untuk 8–25 tamu.',
      c2Desc: 'Dirancang untuk Paket Kumpul / Arisan Jakarta & makan grup KL—menunjukkan porsi jelas, patokan harga per orang, dan cek tanggal.',
      c2Status: 'Memerlukan klip hidangan asli klien; tanpa klaim visual palsu.',
      c3Tag: 'KONSEP 03 · STORYBOARD SAJA',
      c3Spec: '9:16 Vertikal · 15–20d · Alur Tanya',
      c3Title: 'Dari Chat ke Meja Pasti',
      hookPrefix3: 'Hook (0–2d):',
      c3Hook: 'Suasana meja kasir sore + kartu 3 pertanyaan ringkas di layar.',
      c3Desc: 'Memperlihatkan calon tamu memilih tanggal, jumlah orang, dan paket dalam 20 detik tanpa chat bolak-balik.',
      c3Status: 'Ditampilkan sebagai simulasi desain; bukan tangkapan CRM aktif.',
      pkgEyebrow: 'PAKET TERBATAS & PROYEK KHUSUS',
      pkgHeading: 'Mulai dengan pilot 4 minggu. Perluas hanya jika hasilnya masuk akal.',
      pkgLead: 'Seluruh angka adalah estimasi ilustrasi yang belum disetujui final. Biaya setup, pengelolaan bulanan, pemakaian pesan pihak ketiga, dan anggaran iklan Meta dipisahkan secara transparan.',
      pkg1Badge: 'REKOMENDASI AWAL',
      pkg1Title: 'Uji Coba Pilot 4 Minggu',
      pkg1Price: 'Ilustrasi: IDR 5,2 jt setup + IDR 3,3 jt / 4 mgg',
      pkg1AltPrice: '(Estimasi KL: RM 1.500 setup + RM 950 / 4 mgg)',
      pkg1Li1: '1 toko · 1 penawaran margin tinggi (acara, katering, atau hampers)',
      pkg1Li2: '1 halaman konversi responsif (ID atau EN)',
      pkg1Li3: '2 edit video vertikal dari klip asli klien + teks keterangan',
      pkg1Li4: '1 pengaturan kampanye Meta Leads / Instant Form & aturan jeda',
      pkg1Li5: 'Templat penyaringan pertanyaan + catatan kunjungan terbayar 4 minggu',
      pkg1Bounds: 'Batas: Maks 2 kali revisi · Biaya iklan Meta dibayar klien langsung · Tanpa integrasi POS.',
      pkg2Badge: 'ALUR BERKELANJUTAN',
      pkg2Title: 'Pengelolaan Bulanan Growth',
      pkg2Price: 'Ilustrasi: IDR 6,7 jt / bulan',
      pkg2AltPrice: '(Estimasi KL: RM 1.950 / bulan · setup RM 0 pasca-pilot)',
      pkg2Li1: 'Hingga 2 kampanye Meta aktif & rotasi materi (2–4 video/bln)',
      pkg2Li2: 'Pembaruan naskah halaman & penawaran musiman',
      pkg2Li3: 'Penyesuaian aturan triase & templat tindak lanjut staf',
      pkg2Li4: 'Laporan mingguan biaya per pertanyaan layak & atribusi margin',
      pkg2Li5: 'Pemakaian API WhatsApp/AI pihak ketiga ditagih terpisah sesuai pakai',
      pkg2Bounds: 'Batas: Tidak termasuk kru syuting lokasi · Pemberitahuan berhenti 30 hari setelah bulan ke-1.',
      pkg3Badge: 'MULTI-PENAWARAN',
      pkg3Title: 'Sistem Multi-Penawaran & Dwibahasa',
      pkg3Price: 'Ilustrasi: IDR 9,0 jt setup + IDR 8,3 jt / bln',
      pkg3AltPrice: '(Estimasi KL: RM 2.600 setup + RM 2.400 / bln)',
      pkg3Li1: 'Hingga 3 penawaran berjalan (grup dine-in, katering kantor, hampers)',
      pkg3Li2: 'Alur halaman dwibahasa ID + EN & pelacakan sumber UTM',
      pkg3Li3: 'Tautan keluar ke kalender reservasi yang sudah dimiliki klien',
      pkg3Li4: '4–6 edit video pendek/bulan + penyegaran materi tiap 2 minggu',
      pkg3Li5: 'Tinjauan komersial bulanan & peringkat margin tiap penawaran',
      pkg3Bounds: 'Batas: Penguncian kursi otomatis hanya jika backend klien memiliki API kapasitas terverifikasi.',
      customEyebrow: 'JALUR PROYEK KHUSUS',
      customTitle: 'Butuh beberapa cabang, arahan syuting lokal, atau logika reservasi khusus?',
      customDesc: 'QUOTE_ONLY setelah diagnosis terstruktur (patokan KL: mulai RM 3.800 setup + mulai RM 2.600/bln, belum termasuk pajak/API). Mencakup persetujuan milestone, batas revisi, dan ketergantungan teknis yang jelas.',
      customCta: 'Susun Draf Lingkup di Bawah',
      demoEyebrow: 'DEMO PERTANYAAN INTERAKTIF SINTETIS',
      demoHeading: 'Simulasikan draf rencana pilot untuk usaha Anda.',
      demoLead: 'Pilih skenario fiktif di bawah untuk melihat bagaimana Lantern Lane Digital menyaring pertanyaan sebelum diteruskan ke tim Anda.',
      demoPrivacy: '<strong>Demo Browser Sintetis Saja:</strong> JANGAN masukkan nama asli, nomor telepon, email, atau data pelanggan nyata. Tidak ada data yang dikirim atau tersambung ke WhatsApp/Meta.',
      lblBusiness: 'Jenis Usaha',
      lblCity: 'Pasar Tujuan',
      lblObjective: 'Penawaran / Tujuan Utama',
      lblBudget: 'Anggaran Iklan Meta Klien (Langsung ke Meta)',
      lblAssets: 'Materi & Kanal Saat Ini',
      lblNote: 'Catatan Skenario Sintetis (Tanpa kontak asli)',
      optBizCafe: 'Kafe Independen / Kopi Spesialti',
      optBizRest: 'Restoran / Makan Grup',
      optBizBakery: 'Toko Roti / Katering / Hampers',
      optBizLocal: 'Jasa Lokal / Studio Workshop',
      optCityKl: 'Kuala Lumpur (Bahasa Inggris)',
      optCityJkt: 'Jakarta (Bahasa Indonesia)',
      optCityTpe: 'Taipei / Taiwan (Bahasa Mandarin Tradisional)',
      optObjEvents: 'Acara Privat & Reservasi Grup',
      optObjCatering: 'Katering Kantor & Pesanan Massal',
      optObjHampers: 'Paket Hadiah & Hampers Musiman',
      optObjBooking: 'Jadwal Kunjungan & Kelas Workshop',
      optBudStarter: 'Uji Awal (RM 600–1.000 / IDR 2 jt–3,5 jt per 4 mgg)',
      optBudStandard: 'Pilot Seimbang (RM 1.200–1.500 / IDR 4 jt–5 jt per 4 mgg)',
      optBudUnsure: 'Belum ditentukan (perlu cek unit-ekonomi dulu)',
      optAssetReady: 'Sudah punya foto/klip hidangan & ruangan asli',
      optAssetShotlist: 'Perlu panduan rekam HP (belum ada rekaman)',
      optAssetExisting: 'Sudah punya IG + situs/tautan reservasi',
      notePlaceholder: 'mis. Ruang privat akhir pekan 15–25 orang, menu ramah halal',
      btnGenerate: 'Perbarui Draf Rencana',
      btnDownload: 'Unduh Draf Lokal (.txt)',
      outHandoff: 'PERLU TINJAUAN MANUSIA · BELUM TERSAMBUNG',
      dtPackage: 'Jalur Rekomendasi',
      dtCreative: '2 Sudut Iklan (Spesifikasi Storyboard)',
      dtFunnel: 'Penangkapan & Kualifikasi',
      dtClient: 'Disiapkan Klien & Batasan',
      checklistTitle: 'Syarat Persetujuan Manusia Sebelum Tayang:',
      faqEyebrow: 'BATASAN YANG JELAS',
      faqHeading: 'Pertanyaan pemilik usaha sebelum memulai pilot.',
      faq1Q: 'Mengapa biaya iklan Meta dibayar terpisah dari biaya jasa Anda?',
      faq1A: 'Usaha Anda memegang kendali penuh atas Meta Business Manager dan membayar Meta secara langsung. Riwayat iklan dan anggaran Anda tetap transparan tanpa markup tersembunyi.',
      faq2Q: 'Apakah Anda menjamin jumlah reservasi atau ROAS tertentu?',
      faq2A: 'Tidak. Menjanjikan hasil sebelum menguji materi, permintaan area, dan tingkat konversi staf adalah tebakan. Kami berkomitmen pada alur yang rapi, pelacakan jujur, dan aturan jeda iklan.',
      faq3Q: 'Bagaimana jika kami belum punya video profesional?',
      faq3A: 'Kami berikan panduan rekam HP 15 menit dengan cahaya alami. Kami tidak pernah menyamarkan visual konsep AI sebagai foto makanan asli toko Anda.',
      faq4Q: 'Apakah layanan pelanggan otomatis menggantikan staf kami?',
      faq4A: 'Tidak. Otomatisasi mencatat tanggal, jumlah orang, dan pilihan paket agar staf menerima ringkasan rapi. Staf tetap mengonfirmasi kapasitas dan pembayaran.',
      faq5Q: 'Bagaimana batas revisi dan ketentuan pembatalan?',
      faq5A: "DRAF UNTUK TINJAUAN PEMILIK, bukan kontrak yang diterima. Maksimal 2 putaran revisi terstruktur per materi; tambahan RM 200 per putaran hanya setelah perubahan tertulis disetujui. Sebelum pekerjaan dimulai, 80% biaya setup Pilot dikembalikan dengan potongan tetap 20% untuk admin/diagnosis. Setelah draf halaman dan 2 video diserahkan, setup tidak dapat dikembalikan; sisa minggu pengelolaan dihitung pro-rata jika dibatalkan sebelum iklan tayang. Retainer berhenti dengan pemberitahuan tertulis 30 hari setelah bulan 1. Klien membayar Meta langsung; agensi tidak menyimpan/mengembalikan dana iklan Meta.",
      faq6Q: "Apakah pratinjau gratis sudah aktif, dan bagaimana diagnosis opsional RM 200?",
      faq6A: "Kami menyepakati target pelanggan, penawaran, dan tujuan bisnis terlebih dahulu. Demo penjualan privat tetap dalam kendali kami; tidak ada situs, kode, domain, hosting atau akun gratis yang diserahkan. Hak/ekspor hasil berbayar diatur dalam perjanjian tertulis terpisah; hak merek/foto klien tetap. Demo penjualan sintetis localhost terpisah sudah dibangun dan diuji; situs agensi tetap terpisah dari demo. Hanya demonstrasi lokal privat: belum ada hosting prospek publik, saluran aktif atau layanan produksi. DRAF UNTUK TINJAUAN PEMILIK, bukan kontrak/permintaan pembayaran. Diagnosis opsional RM 200 dikembalikan penuh jika dibatalkan sebelum pekerjaan dimulai, sebelum diagnosis satu halaman yang disepakati diserahkan, atau jika agensi gagal. Refund tanpa potongan dalam 5 hari kerja sejak permintaan/konfirmasi kegagalan. Pekerjaan dimulai hanya setelah persetujuan tertulis. Jumlah baru menjadi biaya RM 200 setelah diagnosis satu halaman diserahkan; sesudahnya tidak dapat dikembalikan kecuali agensi gagal memenuhi lingkup. Seluruh RM 200 dikreditkan ke Pilot yang ditandatangani dalam 30 hari kalender setelah diagnosis diserahkan. Sampaikan semua syarat sebelum persetujuan/penagihan.",
      footerNote: 'Merek kandidat & pratinjau internal. Pendaftaran nama, merek dagang, domain, dan akun media sosial belum diverifikasi. Tanpa pelacakan aktif, pembayaran, atau koneksi API eksternal.',
      footerScope: 'Target Pilot: Kuala Lumpur (EN) & Jakarta (ID)',
      footerVersion: 'Pratinjau privat · Bukan layanan aktif',
      navProcess: 'Cara Kerja',
      procEyebrow: 'KERJA LINTAS NEGARA, TETAP JELAS',
      procHeading: 'Tim luar negeri yang bisa Anda periksa di setiap langkah.',
      procLead: 'Jarak hanya berhasil jika prosesnya terlihat. Berikut usulan jalannya pilot, dari percakapan pertama hingga kunjungan terbayar yang terverifikasi.',
      proc1Title: 'Satu kontak serah terima bernama',
      proc1Desc: 'Anda tahu persis siapa yang bertanggung jawab atas pilot Anda, disepakati tertulis sebelum pekerjaan dimulai.',
      proc2Title: 'Lingkup tertulis lebih dulu',
      proc2Desc: 'Hasil kerja, putaran revisi, jadwal, dan biaya dituliskan sebelum Anda berkomitmen.',
      proc3Title: 'Akun iklan dan tagihan milik Anda',
      proc3Desc: 'Iklan berjalan di akun Meta Anda sendiri dan biaya media ditagih Meta langsung kepada Anda.',
      proc4Title: 'Pratinjau privat setelah kualifikasi',
      proc4Desc: 'Setelah kita menyepakati target pelanggan dan tujuan, tinjau demo penjualan privat milik agensi. Penyerahan situs web berbayar dan kepemilikannya ditetapkan secara terpisah dalam kontrak.',
      proc5Title: 'Pilot kecil yang terukur',
      proc5Desc: 'Satu penawaran, empat minggu, aturan berhenti yang jelas. Perluas hanya jika angkanya layak.',
      proc6Title: 'Staf Anda yang mengonfirmasi hasil',
      proc6Desc: 'Tim Anda mengonfirmasi ketersediaan dan mencatat kunjungan terbayar, jadi hasil berasal dari kasir Anda sendiri.',
      procNote: 'Usulan proses kerja untuk tinjauan pemilik. Bukan kredensial, kontrak, atau catatan hasil klien sebelumnya.'
    },
    zh: {
      banner: '互動預覽示範 · 尚未連接真實廣告帳戶與即時通訊。',
      brandStatus: '餐飲與在地小店獲客試點',
      navFunnel: '轉換漏斗',
      navConcepts: '短片分鏡概念',
      navPackages: '方案與費用',
      navFaq: '常見問題',
      navDemo: '試算店家專屬草案',
      heroEyebrow: '台灣（台北·台中·高雄）· 吉隆坡 · 雅加達 ｜ 獨立餐飲與在地品牌',
      heroTitle: '把短片觀看熱度，轉化為<em>可追蹤</em>的高毛利預約與詢價。',
      heroIntro: '專為沒空研究複雜後台、不想再亂按「加強推廣貼文」燒冤枉錢的店主設計。我們將 15–25 秒質感直式短片、單一高毛利方案落地頁、Meta（FB / IG / Threads）名單型廣告與結構化詢價分流整合成一套省力系統。',
      heroPrimaryCta: '預覽 4 週試點藍圖',
      heroSecondaryCta: '查看方案與費用分拆',
      trust1: 'Meta 廣告費由店家直付官方（零差價）',
      trust2: '先跑 4 週有界試點，看真實數字再決定續約',
      trust3: '座位產能與最終報價皆由店員真人覆核',
      cardTitle: '四步閉環轉換架構',
      cardBadge: '試點藍圖',
      tagCreative: '短片與廣告素材',
      ownerClientAgency: '店家實拍片段 + 團隊剪輯',
      step1Title: '15–25 秒自然光質感直式短片',
      step1Desc: '呈現真實餐點、沖煮細節與空間氛圍——拒絕廉價罐頭圖卡與虛假 AI 菜色。',
      tagLanding: '單一方案落地頁 & 表單',
      ownerAgency: '團隊建置設定',
      step2Title: '聚焦單一高毛利方案的手機轉換頁',
      step2Desc: '清楚列出包場聚餐、外燴或節慶禮盒規格與價格錨點，不再讓客人迷失私訊。',
      tagIntake: '預篩與詢價分流',
      ownerAuto: '結構化自動收單',
      step3Title: '自動收齊日期、人數與預算需求',
      step3Desc: '先過濾只傳「請問多少錢」的無效私訊，減少外場與櫃檯人員來回問答負擔。',
      tagHandoff: '真人確認與實付對帳',
      ownerHuman: '店員審核把關',
      step4Title: '店員確認檔期並核對實際收銀入帳',
      step4Desc: '以「每筆合格詢價成本（CPQL）」對照店內實際到店結帳金額，絕不虛報成效。',
      cardFoot: '此為架構藍圖示範；本預覽頁尚未連接真實 Meta、LINE / WhatsApp 或金流。',
      funnelEyebrow: '權責與邊界透明化',
      funnelHeading: '哪些由店家提供、哪些自動運作、哪些維持真人把關。',
      funnelLead: '自動化只負責收齊詢價欄位與每日摘要——絕不擅自承諾滿座檔期，也不拿合成假圖冒充店內餐點。',
      col1Kicker: '店家提供',
      col1Title: '真實產品與接待產能',
      col1Li1: '店內真實餐點、製作過程或空間手機片段（我們提供 15 分鐘窗光拍攝清單）。',
      col1Li2: '實際方案內容、低消門檻、公休滿檔日期與人數上限。',
      col1Li3: '店家自有的 Meta 企業管理平台帳號與直付信用卡。',
      col2Kicker: '自動化結構',
      col2Title: '整齊收單與初步分級',
      col2Li1: '即時收單回執 + 4 題結構化詢價清單（日期／人數／方案／備註）。',
      col2Li2: '規則式標籤分類（高匹配／需補問／超出服務範圍）。',
      col2Li3: '每日整齊摘要清單，店主每天只需花 15 分鐘集中查看跟進。',
      col3Kicker: '真人覆核把關',
      col3Title: '守護毛利與誠實商譽',
      col3Li1: '由店員確認實際座位／廚房產能並核發正式報價與訂金資訊。',
      col3Li2: '店主事前審批廣告文案、素材標示與明確的止損暫停規則。',
      col3Li3: '與店內 POS／收銀帳本人工核對實際成交，絕不拿按讚數充當營收。',
      conceptsEyebrow: '短片分鏡概念示例',
      conceptsHeading: '三款專為勾起食慾與行動而設計的直式短片架構。',
      conceptsLead: '適用於聚餐包場、企業外燴與節慶伴手禮盒的分鏡方向（此為提案腳本示例，非完稿廣告片）。',
      c1Tag: '概念 01 · 分鏡腳本示例',
      c1Spec: '9:16 直式 · 15–20 秒 · 3200K 暖光特寫',
      c1Title: '傾注、蒸氣、一鍵查檔期',
      hookPrefix: '前 2 秒鉤子：',
      c1Hook: '窗邊逆光濃縮咖啡傾注與蒸氣升起——前兩秒零文字干擾。',
      c1Desc: '鏡頭由杯口質感平滑過渡至店家「8–25 人聚餐／包場方案」手機頁，點擊即可查詢指定日期空位。',
      c1Status: '分鏡概念示例 · 實際製作依雙方確認範疇執行。',
      c2Tag: '概念 02 · 分鏡腳本示例',
      c2Spec: '9:16 直式 · 20–25 秒 · 聚餐／企業外燴',
      c2Title: '澎湃聚餐長桌方案',
      hookPrefix2: '前 2 秒鉤子：',
      c2Hook: '暖色木桌上擺滿適合 8–25 人分享的招牌主菜與飲品。',
      c2Desc: '專為部門聚餐、慶生包場與團體訂位設計——清楚呈現份量、每人預算基準與快速查位入口。',
      c2Status: '須使用店家真實菜色片段，絕不混用 AI 合成餐點。',
      c3Tag: '概念 03 · 分鏡腳本示例',
      c3Spec: '9:16 直式 · 15–20 秒 · 減少私訊流失',
      c3Title: '告別來回私訊，20 秒完成詢價',
      hookPrefix3: '前 2 秒鉤子：',
      c3Hook: '傍晚吧台柔和景深 + 乾淨的 3 步禮盒／外燴詢價畫面。',
      c3Desc: '示範客人如何在 20 秒內選好日期、盒數與配送區域，不必在 IG／LINE 來回等小編回覆。',
      c3Status: '標明為介面流程示範，非虛構後台業績截圖。',
      pkgEyebrow: '有界試點方案 & 客製路徑',
      pkgHeading: '先從 4 週小規模試點開始，有真實效益再擴大。',
      pkgLead: '以下金額為內部審閱用之參考估算。建置費、月管理費、第三方訊息／API 用量與店家直付 Meta 的廣告費一律透明分列。',
      pkg1Badge: '首選入門試點',
      pkg1Title: '4 週獲客漏斗試點',
      pkg1Price: '參考估算：NT$11,500 設定 + NT$7,300 / 4 週',
      pkg1AltPrice: '（吉隆坡參考：RM 1,500 設定 + RM 950 / 4 週）',
      pkg1Li1: '1 間門市 · 1 項高毛利方案（包場聚餐、企業外燴或節慶禮盒）',
      pkg1Li2: '1 頁高轉換手機落地頁（繁中、EN 或 ID）',
      pkg1Li3: '2 支 9:16 直式短片剪輯（由店家實拍素材製作）+ 廣告文案',
      pkg1Li4: '1 組 Meta（FB / IG / Threads）名單廣告設定與止損暫停規則',
      pkg1Li5: '結構化詢價分流範本 + 4 週實付成交對帳表',
      pkg1Bounds: '邊界：最多 2 輪修改 · Meta 廣告費由店家直付官方 · 不含 POS 串接。',
      pkg2Badge: '持續穩定獲客',
      pkg2Title: 'Growth 成長月管方案',
      pkg2Price: '參考估算：NT$14,800 / 月',
      pkg2AltPrice: '（試點後轉續免收設定費 · 首月後提前 30 日通知即可退訂）',
      pkg2Li1: '最多 2 組在線 Meta 獲客活動與素材輪替（每月 2–4 支短片剪輯）',
      pkg2Li2: '落地頁季節檔期（中秋／春節／母親節）與文案更新',
      pkg2Li3: '合格詢價分流微調 + 店員跟進話術範本',
      pkg2Li4: '每週合格詢價成本（CPQL）與實付毛利對帳週報',
      pkg2Li5: '如需串接第三方 LINE / WhatsApp API，官方訊息費實報實銷',
      pkg2Bounds: '邊界：不含外派攝影團隊 · 首月後無長約綁死（30 日書面通知取消）。',
      pkg3Badge: '多方案／雙語版',
      pkg3Title: '多品項與雙語轉換系統',
      pkg3Price: '參考估算：NT$19,800 設定 + NT$18,200 / 月',
      pkg3AltPrice: '（吉隆坡參考：RM 2,600 設定 + RM 2,400 / 月）',
      pkg3Li1: '最多 3 項並行高毛利方案（包場聚餐、企業下午茶外燴、節慶禮盒）',
      pkg3Li2: '雙語落地頁流程與完整 UTM 廣告來源追蹤',
      pkg3Li3: '銜接店家既有訂位日曆或 LINE 官方帳號導流入口',
      pkg3Li4: '每月 4–6 支短片剪輯 + 每雙週素材優化更新',
      pkg3Li5: '每月各品項毛利貢獻檢討與預算配置建議',
      pkg3Bounds: '邊界：即時自動鎖位須視店家既有訂位系統是否開放 API。',
      customEyebrow: '客製專案路徑',
      customTitle: '需要多門市導入、拍攝指導或特殊預約邏輯？',
      customDesc: '先進行結構化範疇診斷後單獨報價（QUOTE_ONLY）。清楚列明里程碑驗收條件、修改上限與第三方系統依賴。',
      customCta: '於下方試算客製草案',
      demoEyebrow: '瀏覽器本地合成試算示範',
      demoHeading: '預覽您店家的 4 週短片與廣告試點草案。',
      demoLead: '在下方選擇情境參數，即時查看我們如何在店員介入前先幫您篩出高品質詢價。',
      demoPrivacy: '<strong>純瀏覽器本地模擬示範：</strong>請勿輸入真實姓名、電話、Email 或客戶個資。所有內容僅在您的瀏覽器本地運算，不會傳送至任何伺服器或 Meta。',
      lblBusiness: '店家類型',
      lblCity: '目標市場',
      lblObjective: '主打高毛利方案',
      lblBudget: '店家直付 Meta 廣告預算（4 週）',
      lblAssets: '現有素材與渠道狀況',
      lblNote: '選填情境備註（請勿填寫真實聯絡方式）',
      optBizCafe: '獨立咖啡廳／甜點工作室',
      optBizRest: '特色餐廳／聚餐包場空間',
      optBizBakery: '烘焙伴手禮／企業外燴／節慶禮盒',
      optBizLocal: '在地生活服務／美學／手作體驗教室',
      optCityKl: '吉隆坡（英文 English）',
      optCityJkt: '雅加達（印尼文 Bahasa Indonesia）',
      optCityTpe: '台灣 · 台北/台中/高雄（繁體中文）',
      optObjEvents: '包場活動與 8–25 人團體聚餐',
      optObjCatering: '企業會議外燴／團體訂餐',
      optObjHampers: '節慶伴手禮盒／彌月企業贈禮',
      optObjBooking: '高單價預約時段／小班體驗課',
      optBudStarter: '小額測試（約 NT$4,500–7,500 / RM 600–1,000 每 4 週）',
      optBudStandard: '標準試點（約 NT$9,000–12,000 / RM 1,200–1,500 每 4 週）',
      optBudUnsure: '尚未決定（先做客單毛利回本試算）',
      optAssetReady: '已有店內真實餐點／空間照片與短片片段',
      optAssetShotlist: '尚無影片（需要 15 分鐘手機窗光拍攝清單）',
      optAssetExisting: '已有 IG 粉專 + LINE 官方帳號或訂位連結',
      notePlaceholder: '例：週末 12–20 人包廂聚餐、中秋企業伴手禮盒早鳥預購',
      btnGenerate: '更新試點草案',
      btnDownload: '下載本地草案 (.txt)',
      outHandoff: '須經真人覆核 · 尚未連接外部系統',
      dtPackage: '建議切入方案',
      dtCreative: '2 組短片切角（分鏡規格）',
      dtFunnel: '收單與預篩機制',
      dtClient: '店家準備事項與保護邊界',
      checklistTitle: '正式開跑前真人把關檢核點：',
      faqEyebrow: '清楚透明的合作邊界',
      faqHeading: '店主在啟動試點前最常問的問題。',
      faq1Q: '為什麼 Meta 廣告費跟你們的服務費要分開計算？',
      faq1A: '廣告在您自有的 Meta 企業管理平台內投放，由您直接刷卡付給 Meta。這樣像素資料、受眾資產與帳單 100% 歸您掌握，絕無隱藏代投匯差或抽成。',
      faq2Q: '你們保證一定會有多少筆訂位或保證 ROAS 嗎？',
      faq2A: '不保證。在尚未實測素材點擊、在地半徑需求與店內實際成交率之前，任何「保證爆單／保證 ROAS」都是話術。我們承諾的是乾淨的轉換漏斗、誠實對帳與嚴格的止損暫停規則。',
      faq3Q: '我們沒有專業攝影師拍的影片怎麼辦？',
      faq3A: '我們會提供一份「15 分鐘手機自然光拍攝清單」，用 iPhone／高階手機在窗邊拍 5–6 段真實畫面即可。我們絕不拿 AI 假食物圖冒充貴店餐點投放廣告。',
      faq4Q: '自動化收單會取代我們店裡的店員或小編嗎？',
      faq4A: '不會。自動化負責在第一時間幫您問清楚「日期、人數／盒數、預算方案」，整理成清楚摘要交給店員；實際確認空位與收訂金仍由貴店人員把關。',
      faq5Q: '修改次數上限與取消退費規則是什麼？',
      faq5A: '此為待審閱草案而非正式合約：每項交付物含最多 2 輪結構化修改；超額修改須經書面同意按次加購。開工前取消可退還 80% 設定費（扣 20% 診斷行政成本）；初版落地頁與 2 支短片交付後設定費不退，未執行的管理週數按比例退還。月管方案滿首月後提前 30 日書面通知即可取消。Meta 廣告費由店家直付官方。',
      faq6Q: '付款前可以先看我們店家的專屬預覽嗎？',
      faq6A: '我們會先與您確認主打的高毛利品項（如包場、外燴或禮盒）與回本門檻；合資格店家可先檢視由我們託管的售前流程示範，看清楚預期動線再決定是否啟動 4 週試點。免費售前示範階段不移交原始碼、網域或帳號所有權。',
      footerNote: '品牌候選與內部審閱預覽版。無外部追蹤碼、無線上刷卡結帳或即時 API 連線。',
      footerScope: '目標試點市場：台灣（繁中）· 吉隆坡（EN）· 雅加達（ID）',
      footerVersion: '公開互動作品預覽 · 非即時收單主機',
      navProcess: '合作流程',
      procEyebrow: '跨區遠端協作，每一步都透明可查',
      procHeading: '不靠口頭承諾，每一個環節都白紙黑字看得見。',
      procLead: '遠端合作要安心，流程就必須完全透明。從第一次對齊毛利目標到核對收銀實付訂單，我們按這 6 步推進：',
      proc1Title: '單一具名對接窗口',
      proc1Desc: '開工前書面確認專責窗口，不會簽約後找不到人。',
      proc2Title: '先列清書面範疇再開工',
      proc2Desc: '交付物、修改輪數、時程與費用邊界在付款前白紙黑字寫清楚。',
      proc3Title: '您自己的廣告帳號與帳單',
      proc3Desc: '廣告跑在您自有的 Meta 帳號內，廣告費由 Meta 直接向您請款。',
      proc4Title: '先對齊目標再看專屬示範',
      proc4Desc: '確認主打高毛利方案合適後，先檢視售前漏斗示範；正式網站交付與碼權依付費合約另訂。',
      proc5Title: '4 週小步試點與止損線',
      proc5Desc: '單一方案、4 週驗證、預設止損暫停線，算得過帳才談長期擴張。',
      proc6Title: '由您的收銀台驗證真實成果',
      proc6Desc: '由貴店人員確認檔期並記錄實際付費到店客人，成效以您自家帳本為準。',
      procNote: '以上為標準合作流程藍圖，不構成保證業績承諾。'
    }
  };

  const BUSINESS_LABELS = {
    en: {
      cafe: 'Independent Cafe / Specialty Coffee',
      restaurant: 'Restaurant / Group Dining',
      bakery: 'Bakery / Catering / Gift Boxes',
      local: 'Local Hospitality / Workshop Studio'
    },
    id: {
      cafe: 'Kafe Independen / Kopi Spesialti',
      restaurant: 'Restoran / Makan Grup',
      bakery: 'Toko Roti / Katering / Hampers',
      local: 'Jasa Lokal / Studio Workshop'
    },
    zh: {
      cafe: '獨立咖啡廳／甜點工作室',
      restaurant: '特色餐廳／聚餐包場空間',
      bakery: '烘焙伴手禮／企業外燴／節慶禮盒',
      local: '在地生活服務／美學／體驗教室'
    }
  };

  const OBJECTIVE_PLANS = {
    events: {
      enTitle: 'Private Events & Group Tables Pilot',
      idTitle: 'Pilot Acara Privat & Reservasi Grup',
      zhTitle: '包場活動與 8–25 人團體聚餐試點',
      enAngles: 'Angle A: Warm table atmosphere + transparent per-pax minimum; Angle B: Hassle-free group menu & date-check link.',
      idAngles: 'Sudut A: Suasana kumpul hangat + patokan harga per orang yang jelas; Sudut B: Cek tanggal & paket grup tanpa chat berulang.',
      zhAngles: '切角 A：暖光聚餐氛圍 + 清楚的每人低消基準；切角 B：免來回私訊、30 秒查看包場菜單與指定日期空位。',
      enFunnel: 'Meta Instant Form / Landing -> Capture preferred date, pax count (8–25), budget range -> Tag High-Fit if >= min spend.',
      idFunnel: 'Meta Instant Form / Landing -> Catat tanggal, jumlah tamu (8–25), estimasi anggaran -> Label Cocok jika memenuhi minimal order.',
      zhFunnel: 'Meta 名單表單／專屬落地頁 -> 收齊預計日期、人數（8–25 人）與預算區間 -> 達低消門檻自動標記「高匹配」轉交店員確認。'
    },
    catering: {
      enTitle: 'Corporate Catering & Bulk Order Pilot',
      idTitle: 'Pilot Katering Kantor & Pesanan Massal',
      zhTitle: '企業會議外燴與團體訂餐試點',
      enAngles: 'Angle A: Fresh kitchen prep macro + delivery timing reliability; Angle B: Sample box menu options for 15–50 pax.',
      idAngles: 'Sudut A: Proses dapur segar + ketepatan waktu kirim; Sudut B: Pilihan paket kotak untuk rapat 15–50 porsi.',
      zhAngles: '切角 A：出餐備料特寫 + 準時配送承諾；切角 B：15–50 人企業下午茶／會議餐盒組合一覽。',
      enFunnel: 'Landing conversion page -> Capture delivery area, pax count, dietary notes -> Route to owner quote sheet.',
      idFunnel: 'Halaman konversi -> Catat area antar, jumlah porsi, catatan halal/diet -> Teruskan ke lembar penawaran pemilik.',
      zhFunnel: '單一外燴落地頁 -> 收齊配送行政區、份數、送達時段與飲食備註 -> 彙整至店主報價單核發訂金連結。'
    },
    hampers: {
      enTitle: 'Seasonal Gift Boxes & Hampers Pilot',
      idTitle: 'Pilot Paket Hadiah & Hampers Musiman',
      zhTitle: '節慶伴手禮盒與企業贈禮試點',
      enAngles: 'Angle A: Tactile unboxing + packaging craft in 3200K light; Angle B: Early-bird corporate batch customization.',
      idAngles: 'Sudut A: Tekstur kemasan & unboxing cahaya hangat 3200K; Sudut B: Pesanan korporat awal dengan kartu ucapan khusus.',
      zhAngles: '切角 A：3200K 暖光開箱與包裝細節質感；切角 B：企業大宗訂購早鳥階梯優惠與客製賀卡服務。',
      enFunnel: 'Landing showcase -> Capture quantity tier, delivery window, custom card request -> Manual deposit invoice after stock check.',
      idFunnel: 'Halaman katalog mini -> Catat jumlah paket, jendela kirim, kartu ucapan -> Invoice DP manual setelah cek stok.',
      zhFunnel: '禮盒專屬落地頁 -> 收齊訂購盒數級距、出貨檔期與客製小卡需求 -> 店員核對產能後發送訂金確認。'
    },
    booking: {
      enTitle: 'Appointment & Workshop Slot Pilot',
      idTitle: 'Pilot Jadwal Kunjungan & Kelas Workshop',
      zhTitle: '高單價預約服務與小班體驗課試點',
      enAngles: 'Angle A: Real hands-on process (zero stock clichés); Angle B: Small-group seat clarity & quick slot enquiry.',
      idAngles: 'Sudut A: Proses nyata di studio (tanpa klise stok); Sudut B: Kejelasan kuota kursi terbatas & cek jadwal cepat.',
      zhAngles: '切角 A：工作室真實施作／教學過程特寫（零罐頭素材）；切角 B：清楚呈現小班名額與快速時段詢價。',
      enFunnel: 'Click-to-form -> Capture preferred day/time slot + group size -> Staff confirms seat availability manually.',
      idFunnel: 'Formulir singkat -> Catat hari/jam pilihan + jumlah peserta -> Staf konfirmasi ketersediaan kursi secara manual.',
      zhFunnel: '精簡預約詢價表 + LINE 分流 -> 收齊偏好時段與人數 -> 店員人工核對名額後完成預約確認。'
    }
  };

  let currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = (lang === 'id' || lang === 'zh') ? lang : 'en';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant' : currentLang;
    document.title = currentLang === 'id'
      ? 'Lantern Lane Digital — Pilot Video Pendek & Alur Tanya (Kandidat)'
      : currentLang === 'zh'
        ? 'Lantern Lane Digital — 短片與高毛利詢價轉換漏斗試點（台・馬・印三語版）'
        : 'Lantern Lane Digital — Short-Video & Enquiry Funnel Pilot (Review Candidate)';
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });
    const dict = COPY[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.hasOwn(dict, key)) {
        if (key === 'heroTitle' || key === 'demoPrivacy') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (Object.hasOwn(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
    renderDraftPlan();
  }

  function buildPlanData() {
    const biz = byId('f-business').value;
    const city = byId('f-city').value;
    const obj = byId('f-objective').value;
    const budget = byId('f-budget').value;
    const assets = byId('f-assets').value;
    const note = byId('f-note').value.trim();

    const isId = currentLang === 'id';
    const isZh = currentLang === 'zh';
    const objPlan = OBJECTIVE_PLANS[obj] || OBJECTIVE_PLANS.events;
    const bizLabel = (BUSINESS_LABELS[currentLang] && BUSINESS_LABELS[currentLang][biz]) || biz;
    const marketText = city === 'jkt'
      ? (isId ? 'Jakarta · Bahasa Indonesia' : isZh ? '雅加達 · 印尼語市場' : 'Jakarta · Indonesian Market')
      : city === 'tpe'
        ? (isZh ? '台灣（台北·台中·高雄）· 繁體中文' : isId ? 'Taiwan · Bahasa Mandarin Tradisional' : 'Taiwan · Traditional Chinese Market')
        : (isId ? 'Kuala Lumpur · Bahasa Inggris' : isZh ? '吉隆坡 · 英語／華語市場' : 'Kuala Lumpur · English Market');
    const cleanNote = note.replace(/[\r\n\t]+/g, ' ').trim();
    const needsCustomCheck = /\b(custom|multi|pos|apis?|outlets?|cabang|franchises?|integrations?|integrasi)\b|多店|分店|串接/i.test(cleanNote);

    let pkgText = isId
      ? 'Paket Uji Coba 4 Minggu (1 Penawaran · 2 Materi Video · 1 Halaman Konversi)'
      : isZh
        ? '4 週獲客漏斗試點（1 項主打高毛利方案 · 2 支直式短片 · 1 頁轉換落地頁）'
        : '4-Week Pilot Launch (1 Offer · 2 Video Edits · 1 Conversion Page)';
    if (needsCustomCheck) {
      pkgText = isId
        ? 'Jalur Proyek Khusus (Memerlukan diagnosis lingkup & API sebelum penawaran harga)'
        : isZh
          ? '客製專案路徑（須先完成系統範疇與 API 診斷後單獨報價）'
          : 'Custom Scope Path (Requires structured scope & API diagnostic before quoting)';
    } else if (budget === 'standard' && assets === 'existing') {
      pkgText = isId
        ? 'Paket Uji Coba 4 Minggu (Siap lanjut ke Pengelolaan Bulanan Growth setelah uji coba)'
        : isZh
          ? '4 週獲客漏斗試點（第 4 週對帳達標後可無縫轉入 Growth 月管方案）'
          : '4-Week Pilot Launch (Pre-aligned for Growth Funnel Retainer after Week 4 gate)';
    } else if (budget === 'unsure') {
      pkgText += isId
        ? ' — Mulai dengan Pemeriksaan Unit-Ekonomi sebelum isi saldo iklan Meta.'
        : isZh
          ? ' — 開跑前先完成「客單毛利回本門檻試算」，再決定 Meta 廣告儲值金額。'
          : ' — Run unit-economics margin check before funding Meta ad spend.';
    }

    let assetText = '';
    if (assets === 'ready') {
      assetText = isId
        ? 'Gunakan klip asli toko Anda; agensi menyusun potong ulang 9:16 + teks keterangan + pengungkapan AI jika ada.'
        : isZh
          ? '採用貴店真實餐點／空間片段；團隊負責 9:16 節奏剪輯、字幕設計與合規邊界把關。'
          : 'Use your real venue/dish clips; agency handles 9:16 editing, captions, and scope guardrails.';
    } else if (assets === 'shotlist') {
      assetText = isId
        ? 'Klien merekam 6 klip singkat memakai panduan rekam HP 15 menit (cahaya jendela alami).'
        : isZh
          ? '由店家依「15 分鐘窗邊自然光手機拍攝清單」錄製 6 段短素材後即可開剪。'
          : 'Client films 6 raw clips via our 15-min natural-light smartphone shot-list before ad build.';
    } else {
      assetText = isId
        ? 'Pertahankan IG/tautan reservasi yang ada; tambahkan halaman penawaran fokus + pelacakan sumber UTM.'
        : isZh
          ? '保留既有 IG 粉專與 LINE 官方帳號，外加單一高毛利方案轉換頁與完整 UTM 廣告來源追蹤。'
          : 'Keep existing IG/booking tool; wrap with one dedicated offer landing page and UTM source tracking.';
    }

    const gates = isId
      ? [
          'Verifikasi kepemilikan Meta Business Manager & batas anggaran iklan harian langsung.',
          'Konfirmasi kapasitas nyata, tanggal libur, dan harga minimal oleh pemilik toko.',
          'Tinjauan manual atas halaman, naskah iklan, dan templat balasan WhatsApp/Form.'
        ]
      : isZh
        ? [
            '確認店家自有的 Meta 企業管理平台權限與每日廣告預算上限設定。',
            '店主書面確認實際接待人數上限、公休滿檔日與方案最低消費門檻。',
            '人工審閱落地頁文案、廣告止損暫停線與 LINE／表單店員接手話術。'
          ]
        : [
            'Verify client-owned Meta Business Manager access and daily ad spend cap.',
            'Owner sign-off on real seating/kitchen capacity, blackout dates, and minimum spend.',
            'Human review of landing copy, creative disclosures, and staff handoff templates.'
          ];

    if (needsCustomCheck) {
      gates.push(isId
        ? 'Pemeriksaan khusus: validasi dokumentasi API/POS atau kebutuhan multi-cabang sebelum harga final.'
        : isZh
          ? '客製範疇把關：正式報價前先核實 POS／訂位 API 文件或多門市獨立分流需求。'
          : 'Custom-scope gate: verify documented POS/booking API or multi-outlet requirements before final quote.');
    }

    return {
      marketText,
      title: `${bizLabel} — ${isId ? objPlan.idTitle : isZh ? objPlan.zhTitle : objPlan.enTitle}`,
      summary: isId
        ? `Rencana sintetis untuk ${marketText}. Fokus pada pertanyaan berkualitas yang siap ditindaklanjuti staf tanpa menjanjikan hasil otomatis.`
        : isZh
          ? `針對 ${marketText} 設計之試點藍圖：專注收集店員可直接跟進的高品質詢價，不作誇大 ROAS 承諾。`
          : `Synthetic pilot blueprint for ${marketText}. Built to capture structured, staff-ready enquiries with clear cost and capacity guardrails.`,
      pkgText,
      angles: isId ? objPlan.idAngles : isZh ? objPlan.zhAngles : objPlan.enAngles,
      funnel: isId ? objPlan.idFunnel : isZh ? objPlan.zhFunnel : objPlan.enFunnel,
      guardrail: `${assetText}${cleanNote ? (isId ? ` Catatan skenario: "${cleanNote}".` : isZh ? ` 情境備註：「${cleanNote}」。` : ` Scenario note: "${cleanNote}".`) : ''}`,
      gates
    };
  }

  function renderDraftPlan() {
    const plan = buildPlanData();
    byId('out-market').textContent = plan.marketText;
    byId('out-title').textContent = plan.title;
    byId('out-summary').textContent = plan.summary;
    byId('out-package').textContent = plan.pkgText;
    byId('out-angles').textContent = plan.angles;
    byId('out-funnel').textContent = plan.funnel;
    byId('out-guardrail').textContent = plan.guardrail;

    const gateList = byId('out-gates');
    gateList.replaceChildren(
      ...plan.gates.map((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      })
    );
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = (btn.dataset.lang === 'id' || btn.dataset.lang === 'zh') ? btn.dataset.lang : 'en';
      byId('f-city').value = targetLang === 'id' ? 'jkt' : targetLang === 'zh' ? 'tpe' : 'kl';
      applyLanguage(targetLang);
    });
  });

  byId('f-city').addEventListener('change', (e) => {
    applyLanguage(e.target.value === 'jkt' ? 'id' : e.target.value === 'tpe' ? 'zh' : 'en');
  });

  ['f-business', 'f-objective', 'f-budget', 'f-assets'].forEach((id) => {
    byId(id).addEventListener('change', renderDraftPlan);
  });

  byId('demo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    renderDraftPlan();
    byId('demo-feedback').textContent = currentLang === 'id'
      ? 'Draf sintetis diperbarui di browser lokal. Tidak ada data yang dikirim.'
      : 'Synthetic draft plan updated locally in browser. No data transmitted.';
  });

  byId('btn-download').addEventListener('click', () => {
    const plan = buildPlanData();
    const isId = currentLang === 'id';
    const lines = (isId
      ? [
          'LANTERN LANE DIGITAL — DRAF PILOT SINTETIS (EKSPOR LOKAL SAJA)',
          'Status: DRAF_SAJA_PERLU_TINJAUAN_MANUSIA (Meta/WhatsApp BELUM tersambung)',
          `Pasar Tujuan: ${plan.marketText}`,
          `Skenario: ${plan.title}`,
          `Jalur Rekomendasi: ${plan.pkgText}`,
          `Sudut Kreatif: ${plan.angles}`,
          `Penangkapan & Kualifikasi: ${plan.funnel}`,
          `Disiapkan Klien & Batasan: ${plan.guardrail}`,
          '',
          'Syarat Persetujuan Manusia:',
          ...plan.gates.map((g, i) => `${i + 1}. ${g}`),
          '',
          'Catatan: Cetak biru pilot ilustrasi saja. Biaya iklan Meta dibayar langsung ke Meta oleh klien. Tidak ada jaminan ROAS atau reservasi.'
        ]
      : [
          'LANTERN LANE DIGITAL — SYNTHETIC PILOT DRAFT (LOCAL EXPORT ONLY)',
          'Status: DRAFT_ONLY_REQUIRES_HUMAN_REVIEW (Meta/WhatsApp NOT connected)',
          `Target Market: ${plan.marketText}`,
          `Scenario: ${plan.title}`,
          `Recommended Path: ${plan.pkgText}`,
          `Creative Angles: ${plan.angles}`,
          `Capture & Qualification: ${plan.funnel}`,
          `Client Supplies & Guardrail: ${plan.guardrail}`,
          '',
          'Human Handoff Gates:',
          ...plan.gates.map((g, i) => `${i + 1}. ${g}`),
          '',
          'Disclaimer: Illustrative pilot blueprint only. Meta ad spend is paid directly to Meta by the client. No guaranteed ROAS or bookings.'
        ]
    ).join('\n');

    const blob = new Blob(['\uFEFF' + lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lantern-lane-digital-pilot-draft.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    byId('demo-feedback').textContent = currentLang === 'id'
      ? 'Berkas teks lokal diunduh. Tidak ada koneksi ke server atau Meta.'
      : 'Local draft text file generated. Nothing was sent to any server or Meta.';
  });

  renderDraftPlan();
})();
