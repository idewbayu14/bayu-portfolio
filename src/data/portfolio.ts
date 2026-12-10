export type Lang = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectImage {
  url: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface PipelineStep {
  node: LocalizedText;
  sub: LocalizedText;
}

export interface Project {
  id: string;
  number: string;
  timeframe: string;
  title: LocalizedText;
  organization: string;
  role: LocalizedText;
  category: 'energy' | 'automation' | 'ml' | 'health' | 'edtech';
  categoryLabel: LocalizedText;
  impactMetric: LocalizedText;
  impactLabel: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  pipeline: PipelineStep[];
  highlights: LocalizedText[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  storeLinks?: { label: string; url: string; platform: 'Shopee' | 'Tokopedia' | 'TikTok Shop' }[];
  images: ProjectImage[];
}

export interface AdditionalBuild {
  title: LocalizedText;
  context: LocalizedText;
  stack: string;
  summary: LocalizedText;
}

export const PROFILE = {
  name: "I Dewa Nyoman Bayu Satria Wibawa, S.Kom., CADS",
  shortName: "Idew Bayu",
  role: {
    en: "Machine Learning and Software Systems Engineer",
    id: "Machine Learning dan Software Systems Engineer"
  },
  educationPeriod: "Sep 2022 to Sep 2026",
  institution: "Universitas Komputer Indonesia (UNIKOM)",
  gpa: "3.90 / 4.00",
  toeflScore: "467",
  email: "idewanyomanbayusw@gmail.com",
  linkedin: "https://www.linkedin.com/in/idewanyomanbayu",
  github: "https://github.com/idewbayu14",
  resumePdf: "/CV_Idew_Bayu.pdf",
  avatar: "/profile/idew-bayu.jpg",
  location: "Bandung, Indonesia",
  availability: {
    en: "Bandung, ID | Open to WFO (Bandung / Jakarta) & Remote | Ready Immediately",
    id: "Bandung, ID | Siap WFO (Bandung / Jakarta) & Remote | Siap Bergabung Segera"
  },
  valueHook: {
    en: "I build machine learning models, automation scripts, and web or mobile apps that cut down repetitive manual work.",
    id: "Saya membangun model machine learning, skrip otomatisasi, dan aplikasi web maupun mobile yang memangkas pekerjaan manual berulang."
  },
  bio: {
    en: "Informatics Engineering graduate from Universitas Komputer Indonesia (Sep 2022 to Sep 2026, IPK 3.90 / 4.00 Magna Cum Laude) and BNSP Certified Associate Data Scientist (CADS). Proven track record shipping solar IoT telemetry apps to Google Play Store at Batari Energy, leading Olsera POS & OCR automation at Zoom Petcare, and deploying deep learning NLP inference APIs at BRIN.",
    id: "Lulusan Teknik Informatika Universitas Komputer Indonesia (Sep 2022 s.d. Sep 2026, IPK 3.90 / 4.00 Magna Cum Laude) sekaligus pemegang sertifikasi nasional BNSP Associate Data Scientist (CADS). Berpengalaman merilis aplikasi telemetri surya ke Google Play Store di PT Batari Energy, memimpin migrasi data Olsera POS & otomatisasi OCR di Zoom Petcare, serta membangun API inferensi NLP di BRIN."
  },
  openRoles: [
    "AI and Machine Learning Engineer",
    "Data Scientist",
    "Data Analyst",
    "Software Engineer"
  ]
};

export const COMPOSE_EMAIL_URL = `mailto:${PROFILE.email}?subject=Career%20Opportunity%20%2F%20Project%20Inquiry%20Bayu%20Satria&body=Hi%20Bayu%2C%0A%0AWe%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss...%0A%0ABest%20regards%2C`;

export const IMPACT_STATS = [
  {
    value: "~80%",
    label: { en: "Logging Time Saved", id: "Efisiensi Waktu Pencatatan" },
    context: "Batari Energy | BySense IoT",
    desc: {
      en: "Automated periodic solar generation recording across national installations",
      id: "Otomatisasi pencatatan produksi panel surya berkala di instalasi nasional"
    }
  },
  {
    value: "~75%",
    label: { en: "Bookkeeping Reduced", id: "Waktu Pembukuan Terpangkas" },
    context: "Zoom Petcare | Financial OCR",
    desc: {
      en: "Automated grooming receipt extraction synced into Excel & Olsera POS ledgers",
      id: "Ekstraksi struk otomatis ke buku kas Excel serta sinkronisasi stok Olsera POS"
    }
  },
  {
    value: "600+",
    label: { en: "SKUs Standardized", id: "SKU Terstandardisasi" },
    context: "Multi-Marketplace & POS",
    desc: {
      en: "Unified inventory catalog across Olsera POS, Shopee, Tokopedia, and TikTok Shop",
      id: "Konsolidasi katalog produk lintas Olsera POS, Shopee, Tokopedia, dan TikTok Shop"
    }
  },
  {
    value: "94.2%",
    label: { en: "Neural Model Accuracy", id: "Akurasi Model Neural" },
    context: "BRIN | Autonomous Vehicles",
    desc: {
      en: "Deep learning sentiment classification operating with under 50ms latency",
      id: "Klasifikasi sentimen deep learning dengan latensi inferensi di bawah 50ms"
    }
  }
];

export const PROJECTS: Project[] = [
  {
    id: "batari-bysense",
    number: "01",
    timeframe: "Aug 2026 to Nov 2026",
    title: {
      en: "BySense: Photovoltaic Telemetry and Solar IoT Monitoring",
      id: "BySense: Telemetri Fotovoltaik dan Monitoring IoT Surya"
    },
    organization: "PT Batari Energy",
    role: {
      en: "Full-Stack and IoT Systems Engineer",
      id: "Full-Stack and IoT Systems Engineer"
    },
    category: "energy",
    categoryLabel: {
      en: "Industrial CleanTech Telemetry & Play Store App",
      id: "Telemetri CleanTech & Aplikasi Play Store"
    },
    impactMetric: { en: "80% Time Saved", id: "80% Hemat Waktu" },
    impactLabel: {
      en: "Web + Android Shipped to Google Play",
      id: "Web + Android Rilis di Google Play"
    },
    summary: {
      en: "Built the BySense web platform from the ground up and delivered the companion Android mobile application through testing, debugging, and production release on the Google Play Store.",
      id: "Merancang platform pemantauan web BySense dari nol sekaligus merampungkan pengujian dan perilisan aplikasi Android pendampingnya ke Google Play Store."
    },
    challenge: {
      en: "Commercial solar installations required manual on-site meter readings and weekly spreadsheet entry. Field operators lacked real-time sunlight irradiance benchmarks to verify panel performance, leading to delayed maintenance and undetected yield drops.",
      id: "Instalasi surya komersial sebelumnya masih mengandalkan pembacaan meter manual dan entri spreadsheet mingguan tanpa pembanding intensitas cahaya real-time."
    },
    solution: {
      en: "Engineered 5-second REST telemetry ingestion connecting inverter gateways and battery storage to an interactive GIS map and Android field app. Built early fault detection comparing solar irradiance (W/m²) with output (kW), plus a one-click PDF reporting engine.",
      id: "Membangun pengumpulan data telemetri 5 detik per interval yang terhubung ke peta GIS interaktif dan aplikasi Android, lengkap dengan deteksi anomali irradiansi surya (W/m²) terhadap daya (kW) dan generator laporan PDF otomatis."
    },
    pipeline: [
      {
        node: { en: "Inverter Gateways", id: "Gateway Inverter" },
        sub: { en: "5s REST Telemetry Poll", id: "Polling REST 5 Detik" }
      },
      {
        node: { en: "Irradiance Model", id: "Model Irradiansi" },
        sub: { en: "Open-Meteo + W/m² vs kW", id: "Open-Meteo + W/m² vs kW" }
      },
      {
        node: { en: "Web & Play Store App", id: "Web & Rilis Play Store" },
        sub: { en: "GIS Map + Field Android", id: "Peta GIS + Aplikasi Android" }
      }
    ],
    highlights: [
      {
        en: "Completed end-to-end UI and REST API backend integration for the BySense Android app, shipping to production on the Google Play Store.",
        id: "Menyelesaikan pengembangan UI dan integrasi backend API aplikasi Android BySense hingga rilis produksi resmi di Google Play Store."
      },
      {
        en: "Automated weekly, monthly, and annual solar panel logs, cutting manual admin recording time by around 80%.",
        id: "Mengotomatisasi log panel surya mingguan hingga tahunan dan memangkas waktu pencatatan admin sekitar 80%."
      },
      {
        en: "Built real-time fault detection by correlating live pyranometer sunlight intensity against actual kilowatt delivery.",
        id: "Membangun deteksi gangguan dini secara real-time dengan mengorelasikan intensitas cahaya piranometer terhadap keluaran kilowatt aktual."
      },
      {
        en: "Engineered a one-click automated PDF report generator turning hours of client presentation prep into seconds.",
        id: "Merancang generator laporan PDF satu klik yang memangkas persiapan presentasi klien dari hitungan jam menjadi detik."
      }
    ],
    stack: [
      "React",
      "TypeScript",
      "React Native (Google Play)",
      "Leaflet GIS",
      "Open-Meteo API",
      "Chart.js",
      "Tailwind CSS"
    ],
    liveUrl: "https://bysense.batarienergy.com/",
    liveLabel: "bysense.batarienergy.com",
    images: [
      {
        url: "/projects/bysense-map.jpg",
        title: { en: "Nationwide Solar Telemetry Map", id: "Peta Telemetri Surya Nasional" },
        caption: {
          en: "Centralized GIS monitoring view displaying geographical station pins, operational health indicators, and active generation outputs across Indonesia.",
          id: "Tampilan pemantauan GIS terpusat yang menampilkan lokasi stasiun, indikator kesehatan operasional, dan keluaran daya aktif di Indonesia."
        }
      },
      {
        url: "/projects/bysense-station-telemetry.jpg",
        title: { en: "Station Telemetry Dashboard", id: "Dasbor Telemetri Stasiun" },
        caption: {
          en: "High-frequency instrument view tracking 10.97 kW instantaneous solar output, 65% battery state-of-charge, building load, and daily energy total.",
          id: "Tampilan instrumen berfrekuensi tinggi yang memantau keluaran surya 10.97 kW, status baterai 65%, beban gedung, dan total energi harian."
        }
      },
      {
        url: "/projects/bysense-correlation.jpg",
        title: { en: "Irradiance vs. Generation Fault Detection", id: "Deteksi Anomali Irradiansi vs. Daya" },
        caption: {
          en: "Analytical regression model correlating pyranometer sunlight intensity (W/m²) with kilowatt output to automatically detect panel soiling and hardware clipping.",
          id: "Model regresi analitis yang membandingkan intensitas cahaya (W/m²) dengan keluaran kilowatt untuk mendeteksi kotoran panel atau clipping inverter."
        }
      },
      {
        url: "/projects/bysense-power.png",
        title: { en: "Diurnal Photovoltaic Generation Curve", id: "Kurva Produksi Fotovoltaik Harian" },
        caption: {
          en: "Continuous daylight generation tracking showing early morning solar ramp-up, midday peak yield, and inverter operational thresholds.",
          id: "Pemantauan generasi daya harian kontinu dari kenaikan energi pagi, puncak tengah hari, hingga ambang operasional inverter."
        }
      },
      {
        url: "/projects/bysense-cloud.png",
        title: { en: "Meteorological Weather Synchronization", id: "Sinkronisasi Cuaca Meteorologis" },
        caption: {
          en: "Real-time integration of ambient temperature and cloud cover via Open-Meteo API, preventing false maintenance alerts during overcast weather.",
          id: "Integrasi suhu lingkungan dan tutupan awan melalui Open-Meteo API untuk mencegah alarm pemeliharaan palsu saat mendung."
        }
      },
      {
        url: "/projects/bysense-metrics.jpg",
        title: { en: "Operational Performance and PR Indices", id: "Kinerja Operasional & Indeks PR" },
        caption: {
          en: "Summary view of cumulative kilowatt-hours generated, system performance ratio (PR), grid export balance, and operational stability.",
          id: "Ringkasan akumulasi kilowatt-jam, rasio performa sistem (PR), neraca ekspor jaringan, dan indeks kestabilan operasional."
        }
      }
    ]
  },
  {
    id: "zoom-petcare",
    number: "02",
    timeframe: "Mar 2026 to Sep 2026",
    title: {
      en: "Olsera POS Migration, Catalog Automation, and Financial OCR",
      id: "Migrasi Olsera POS, Otomatisasi Katalog, dan OCR Keuangan"
    },
    organization: "Zoom Petcare",
    role: {
      en: "Data Management Specialist & Automation Engineer",
      id: "Data Management Specialist & Automation Engineer"
    },
    category: "automation",
    categoryLabel: {
      en: "POS Migration & Computer Vision OCR",
      id: "Migrasi POS & Computer Vision OCR"
    },
    impactMetric: { en: "75% Bookkeeping Cut", id: "75% Pembukuan Terpangkas" },
    impactLabel: {
      en: "600+ SKUs Synced to Olsera & Stores",
      id: "600+ SKU Tersinkron ke Olsera & Toko"
    },
    summary: {
      en: "Led end-to-end inventory cleaning and migration to Olsera POS while building Python catalog indexing scripts for 600+ SKUs and a Tesseract OCR pipeline for automated retail accounting.",
      id: "Memimpin pembersihan data dan migrasi inventaris ke Olsera POS sekaligus membangun skrip indeks 600+ SKU serta pipeline Tesseract OCR untuk pembukuan ritel otomatis."
    },
    challenge: {
      en: "Migrating fragmented retail spreadsheets into Olsera POS and launching 600+ items across Shopee, Tokopedia, and TikTok Shop created pricing discrepancies and heavy manual bookkeeping backlogs from daily paper receipts.",
      id: "Migrasi data stok ke Olsera POS dan peluncuran ratusan SKU di Shopee, Tokopedia, serta TikTok Shop memicu selisih harga serta antrean pencatatan struk harian yang lambat."
    },
    solution: {
      en: "Executed database validation for Olsera POS to guarantee stock/price parity across physical registers and online marketplaces. Developed automated Python image standardization and an OpenCV + Tesseract OCR script generating reconciled Excel ledgers.",
      id: "Melakukan validasi database untuk migrasi ke Olsera POS agar harga serta stok seragam di kasir fisik maupun toko online, dibarengi skrip OpenCV + Tesseract OCR untuk menghasilkan buku kas Excel otomatis."
    },
    pipeline: [
      {
        node: { en: "POS & Receipt Raw Data", id: "Data Stok & Struk Fisik" },
        sub: { en: "Legacy Sheets + Scans", id: "Spreadsheet Lama + Scan" }
      },
      {
        node: { en: "Validation & OCR Engine", id: "Mesin Validasi & OCR" },
        sub: { en: "Python, OpenCV & Tesseract", id: "Python, OpenCV & Tesseract" }
      },
      {
        node: { en: "Unified Retail Stack", id: "Sistem Ritel Terpadu" },
        sub: { en: "Olsera POS + 3 Marketplaces", id: "Olsera POS + 3 Marketplace" }
      }
    ],
    highlights: [
      {
        en: "Executed full data cleaning, catalog standardization, and database validation for Zoom Petcare inventory migration to Olsera POS.",
        id: "Menuntaskan pembersihan data, standardisasi katalog, dan validasi database untuk migrasi inventaris ke Olsera POS."
      },
      {
        en: "Indexed over 600 standardized SKU assets across Shopee (5.0 rating), Tokopedia (2,300+ sales), and TikTok Shop Mall.",
        id: "Mengindeks lebih dari 600 SKU terstandardisasi di Shopee (rating 5.0), Tokopedia (2.300+ terjual), dan TikTok Shop Mall."
      },
      {
        en: "Built an automated pricing spreadsheet model and OCR-to-Excel pipeline cutting grooming bookkeeping time by roughly 75%.",
        id: "Membangun model kalkulasi harga otomatis dan pipeline OCR-to-Excel yang memangkas waktu pembukuan sekitar 75%."
      },
      {
        en: "Eliminated manual transcription errors and ensured consistent pricing across physical POS registers and online channels.",
        id: "Menghilangkan kesalahan input manual sekaligus menjaga keseragaman harga dan stok antara kasir toko dan toko daring."
      }
    ],
    stack: [
      "Python",
      "Olsera POS Migration",
      "Tesseract OCR",
      "OpenCV",
      "Pandas",
      "OpenPyXL",
      "Regex"
    ],
    liveUrl: "https://www.tokopedia.com/zoom-petcare/product",
    liveLabel: "tokopedia.com/zoom-petcare",
    storeLinks: [
      {
        platform: "Shopee",
        label: "Shopee Star Seller",
        url: "https://shopee.co.id/zoompetcare?entryPoint=ShopBySearch&searchKeyword=zoom%20petcare"
      },
      {
        platform: "Tokopedia",
        label: "Tokopedia Official",
        url: "https://www.tokopedia.com/zoom-petcare/product"
      },
      {
        platform: "TikTok Shop",
        label: "TikTok Shop Mall",
        url: "https://vt.tiktok.com/ZSpwd4QS7/?page=Mall"
      }
    ],
    images: [
      {
        url: "/projects/zoom-shopee-store.jpg",
        title: { en: "Shopee Verified Storefront (643 Products, 5.0)", id: "Toko Terverifikasi Shopee (643 Produk, 5.0)" },
        caption: {
          en: "Zoom Petcare Star Seller storefront on Shopee with 643 catalog items uploaded and indexed via automation scripts, achieving a 5.0 rating across 313 reviews.",
          id: "Etalase resmi Zoom Petcare Star Seller di Shopee berisi 643 produk terotomatisasi dengan penilaian 5.0 dari 313 ulasan."
        }
      },
      {
        url: "/projects/zoom-tokopedia-store.jpg",
        title: { en: "Tokopedia Verified Storefront (2,301+ Sold)", id: "Toko Terverifikasi Tokopedia (2.301+ Terjual)" },
        caption: {
          en: "Official Tokopedia store metrics demonstrating 2,301+ verified sales and 5.0 rating backed by standardized Olsera inventory assets.",
          id: "Halaman toko resmi Tokopedia dengan catatan 2.301+ penjualan dan rating 5.0 berkat katalog terstandardisasi Olsera POS."
        }
      },
      {
        url: "/projects/zoom-tokopedia-catalog.jpg",
        title: { en: "Tokopedia 86-Category Showcase Hierarchy", id: "Arsitektur 86 Etalase Tokopedia" },
        caption: {
          en: "Live inventory hierarchy spanning 86 structured showcase categories across pet nutrition, dermatology, and care supplies.",
          id: "Struktur 86 etalase produk terklasifikasi meliputi nutrisi hewan, perawatan kulit, dan perlengkapan."
        }
      },
      {
        url: "/projects/zoom-tiktok-store.jpg",
        title: { en: "TikTok Shop Mall Official Channel", id: "Kanal Resmi TikTok Shop Mall" },
        caption: {
          en: "TikTok Shop Mall official store page displaying verified authenticity badge, 4.8 rating, and synchronized product listings.",
          id: "Halaman resmi TikTok Shop Mall dengan lencana keaslian dan distribusi katalog produk terotomatisasi."
        }
      },
      {
        url: "/projects/zoom-tiktok-catalog.jpg",
        title: { en: "TikTok Shop Live Product Catalog", id: "Katalog Produk Live TikTok Shop" },
        caption: {
          en: "Active product listings synchronized across pet nutrition and care categories on TikTok Shop Mall.",
          id: "Daftar produk aktif yang tersinkronisasi untuk kategori makanan dan perawatan hewan di TikTok Shop Mall."
        }
      }
    ]
  },
  {
    id: "brin-autonomous",
    number: "03",
    timeframe: "Jul 2025 to Sep 2025",
    title: {
      en: "Autonomous Vehicle Sentiment Analysis Platform",
      id: "Platform Analisis Sentimen Kendaraan Otonom"
    },
    organization: "National Research and Innovation Agency (BRIN)",
    role: { en: "Machine Learning Engineer (NLP Intern)", id: "Machine Learning Engineer (Magang NLP)" },
    category: "ml",
    categoryLabel: { en: "Deep Learning NLP Inference", id: "Inferensi NLP Deep Learning" },
    impactMetric: { en: "94.2% Test Accuracy", id: "Akurasi Uji 94,2%" },
    impactLabel: { en: "92.1% F1-Score | Under 50ms Latency", id: "F1-Score 92,1% | Latensi < 50ms" },
    summary: {
      en: "Designed an end-to-end NLP sentiment inference pipeline and research web platform for BRIN to evaluate public perception toward Level 2 autonomous vehicles in Indonesia.",
      id: "Merancang pipeline inferensi sentimen NLP terpadu dan portal riset web untuk BRIN guna mengevaluasi persepsi publik terhadap kendaraan otonom Level 2."
    },
    challenge: {
      en: "Public discourse scraped across Reddit and YouTube contained severe class imbalance across 16,994 raw comments with subtle sarcasm and technical jargon that baseline RNNs failed to classify accurately.",
      id: "Sebanyak 16.994 komentar mentah dari Reddit dan YouTube mengalami ketimpangan kelas tajam, sarkasme kontekstual, dan istilah teknis yang gagal ditangkap oleh RNN konvensional."
    },
    solution: {
      en: "Implemented automated scraping via PRAW and YouTube Data API v3, yielding 7,206 curated comments. Applied hybrid labeling (VADER, TextBlob, domain keywords) and trained a Bidirectional LSTM (Bi-LSTM) with 100D GloVe embeddings and class-weighted loss, deployed as a fast REST inference API.",
      id: "Menerapkan pengumpulan data otomatis lewat PRAW & YouTube API v3 menjadi 7.206 komentar terkurasi, pelabelan hibrida, dan pelatihan Bi-LSTM berbasis 100D GloVe yang dirilis via API inferensi berlatensi rendah."
    },
    pipeline: [
      {
        node: { en: "16,994 Raw Comments", id: "16.994 Komentar Publik" },
        sub: { en: "Reddit PRAW + YouTube API", id: "Reddit PRAW + YouTube API" }
      },
      {
        node: { en: "Bi-LSTM + 100D GloVe", id: "Bi-LSTM + 100D GloVe" },
        sub: { en: "Class-Weighted Training", id: "Pelatihan Berbobot Kelas" }
      },
      {
        node: { en: "FastAPI Research Web", id: "Portal Riset FastAPI" },
        sub: { en: "<50ms Live Inference", id: "Inferensi Real-Time <50ms" }
      }
    ],
    highlights: [
      {
        en: "Scraped 16,994 comments across Reddit (3,994 via PRAW) and YouTube (13,000 via Data API v3).",
        id: "Mengumpulkan 16.994 komentar otomatis dari Reddit (3.994 lewat PRAW) dan YouTube (13.000 lewat Data API v3)."
      },
      {
        en: "Curated 7,206 training sequences using hybrid labeling (VADER, TextBlob, and domain keywords).",
        id: "Mengkurasi 7.206 data latih memakai pelabelan hibrida VADER, TextBlob, dan aturan kata kunci domain."
      },
      {
        en: "Benchmarked Simple RNN, LSTM, GRU, and Bi-LSTM using 100-dimensional GloVe word embeddings.",
        id: "Menguji perbandingan arsitektur Simple RNN, LSTM, GRU, hingga Bidirectional LSTM dengan embedding GloVe 100D."
      },
      {
        en: "Achieved 94.2% test accuracy and 92.1% F1-score with live REST inference latency under 50ms.",
        id: "Mencapai akurasi puncak 94,2% dan skor F1 92,1% dengan waktu respons API inferensi di bawah 50 milidetik."
      }
    ],
    stack: [
      "Python",
      "PyTorch",
      "Bi-LSTM",
      "100D GloVe",
      "PRAW API",
      "YouTube Data API v3",
      "FastAPI",
      "Next.js",
      "Tailwind CSS"
    ],
    liveUrl: "https://brin-project-kp.vercel.app/",
    liveLabel: "brin-project-kp.vercel.app",
    images: [
      {
        url: "/projects/brin-model-performance.png",
        title: { en: "Bi-LSTM Model Benchmark", id: "Evaluasi Benchmark Model Bi-LSTM" },
        caption: {
          en: "Performance metrics showing Bidirectional LSTM achieving peak 94.2% test accuracy and 92.1% balanced F1-score with 100D GloVe embeddings.",
          id: "Metrik kinerja yang menunjukkan Bidirectional LSTM mencapai akurasi uji 94,2% dan F1-score 92,1%."
        }
      },
      {
        url: "/projects/brin-data-collection.png",
        title: { en: "Multi-Platform Scraping (16,994 Comments)", id: "Penambangan Data Lintas Platform" },
        caption: {
          en: "Automated web scraping pipeline across Reddit (PRAW API, 23.5%) and YouTube (Data API v3, 76.5%) targeting autonomous vehicle discourse.",
          id: "Alur pengumpulan teks otomatis dari Reddit (23,5%) dan YouTube (76,5%) terkait diskusi mobil otonom."
        }
      },
      {
        url: "/projects/brin-methodology.png",
        title: { en: "NLP Preprocessing and Architecture Comparison", id: "Prapemrosesan NLP & Perbandingan Model" },
        caption: {
          en: "Text cleaning, tokenization, and comparative evaluation of Simple RNN, LSTM, GRU, and Bi-LSTM models using hybrid sentiment labeling.",
          id: "Tahap pembersihan teks, tokenisasi, serta komparasi arsitektur Simple RNN, LSTM, GRU, dan Bi-LSTM."
        }
      },
      {
        url: "/projects/brin-sentiment-distribution.png",
        title: { en: "Class Imbalance & Sentiment Distribution", id: "Penanganan Imbalance & Distribusi Sentimen" },
        caption: {
          en: "Distribution of 7,206 curated training comments (56.56% positive, 27.38% negative, 16.06% neutral) with class-weighted loss optimization.",
          id: "Distribusi 7.206 data latih (56,56% positif, 27,38% negatif, 16,06% netral) dengan optimasi class-weighted loss."
        }
      },
      {
        url: "/projects/brin-hero.png",
        title: { en: "BRIN Research Portal Interface", id: "Antarmuka Portal Riset BRIN" },
        caption: {
          en: "Web portal showing public discourse corpus navigation, dataset annotation distributions, and sentiment research documentation.",
          id: "Portal riset web menampilkan navigasi korpus publik, distribusi anotasi, dan dokumentasi penelitian."
        }
      },
      {
        url: "/projects/brin-analyzer.png",
        title: { en: "Real-Time Sentiment Inference Analyzer", id: "Analisis Sentimen Real-Time" },
        caption: {
          en: "Interactive neural inference dashboard demonstrating sentence-level classification, sentiment polarity probabilities, and confidence scoring.",
          id: "Dasbor inferensi interaktif yang mendemonstrasikan klasifikasi kalimat dan skor kepercayaan secara langsung."
        }
      }
    ]
  },
  {
    id: "nutrimood-recommender",
    number: "04",
    timeframe: "Feb 2025 to Jul 2025",
    title: {
      en: "NutriMood: Personalized Nutrition Decision Support",
      id: "NutriMood: Sistem Pendukung Keputusan Nutrisi"
    },
    organization: "Coding Camp Dicoding x DBS Foundation",
    role: { en: "Machine Learning and Full-Stack Developer", id: "Machine Learning & Full-Stack Developer" },
    category: "health",
    categoryLabel: { en: "Distinction ML Capstone", id: "Proyek Capstone ML Terbaik" },
    impactMetric: { en: "1,289 Food Profiles", id: "1.289 Profil Makanan" },
    impactLabel: { en: "DBS Foundation Distinction Award", id: "Penghargaan Distinction DBS Foundation" },
    summary: {
      en: "Developed an algorithmic nutrition recommendation web app matching psychological mood states and clinical metabolic constraints across authentic Indonesian cuisine.",
      id: "Mengembangkan sistem rekomendasi nutrisi algoritmik yang menyesuaikan kondisi suasana hati serta batasan klinis pada database kuliner khas Indonesia."
    },
    challenge: {
      en: "Standard nutritional apps overlook localized Indonesian diets and emotional eating patterns, making them impractical during community health screenings.",
      id: "Aplikasi nutrisi umum kerap mengabaikan pola makan lokal Indonesia serta faktor kondisi emosional pengguna saat skrining kesehatan lapangan."
    },
    solution: {
      en: "Constructed a multi-criteria hybrid filtering REST API over 1,289 curated Indonesian culinary profiles, integrating calorie caps, macronutrient targets, and mood parameters.",
      id: "Membangun mesin penyaringan hibrida berbasis REST API pada 1.289 profil masakan Indonesia dengan dukungan batasan kalori, makronutrien, dan parameter mood."
    },
    pipeline: [
      {
        node: { en: "Mood & Health Profile", id: "Profil Mood & Klinis" },
        sub: { en: "Caloric + Clinical Filters", id: "Target Kalori + Pantangan" }
      },
      {
        node: { en: "Hybrid Filtering API", id: "API Penyaringan Hibrida" },
        sub: { en: "1,289 Culinary Items", id: "1.289 Database Kuliner" }
      },
      {
        node: { en: "Daily Meal Plan", id: "Rekomendasi Menu Harian" },
        sub: { en: "Macros + Full Recipes", id: "Makronutrien + Resep" }
      }
    ],
    highlights: [
      {
        en: "Built a 3-step recommendation workflow mapping mood states to balanced Indonesian dishes.",
        id: "Merancang alur rekomendasi 3 langkah yang memetakan kondisi mood ke pilihan menu sehat lokal."
      },
      {
        en: "Structured 1,289 Indonesian food items with complete macronutrient tables and recipes.",
        id: "Menyusun 1.289 profil hidangan Indonesia lengkap dengan rincian kalori, makronutrien, dan resep."
      },
      {
        en: "Integrated clinical dietary constraints for diabetes, hypertension, and custom needs.",
        id: "Mengintegrasikan filter pembatas klinis untuk kondisi diabetes, hipertensi, dan preferensi diet."
      },
      {
        en: "Awarded Distinction in Coding Camp Dicoding x DBS Foundation and piloted in health screenings.",
        id: "Meraih predikat Distinction di program Coding Camp Dicoding x DBS Foundation."
      }
    ],
    stack: [
      "Python",
      "Scikit-Learn",
      "React",
      "REST APIs",
      "Tailwind CSS",
      "Vercel"
    ],
    liveUrl: "https://nutrimoodv.vercel.app/",
    liveLabel: "nutrimoodv.vercel.app",
    images: [
      {
        url: "/projects/nutrimood-workflow.jpg",
        title: { en: "3-Step Recommendation Workflow", id: "Alur Rekomendasi 3 Langkah" },
        caption: {
          en: "Workflow illustrating mood selection, machine learning feature extraction, and personalized curation of Indonesian dishes.",
          id: "Alur pemilihan suasana hati, ekstraksi fitur ML, dan kurasi menu hidangan Indonesia."
        }
      },
      {
        url: "/projects/nutrimood-features.png",
        title: { en: "Core Platform Architecture", id: "Arsitektur Platform NutriMood" },
        caption: {
          en: "Modular capabilities spanning AI mood prediction, 1,289 authentic culinary items, and clinical dietary constraints.",
          id: "Enam kapabilitas inti mencakup prediksi mood AI, 1.289 profil kuliner, analitik gizi, dan filter klinis."
        }
      },
      {
        url: "/projects/nutrimood-hero.jpg",
        title: { en: "NutriMood Application Landing", id: "Halaman Utama NutriMood" },
        caption: {
          en: "Health profiling, wellness onboarding, and objective configuration interface optimized for mobile and desktop.",
          id: "Antarmuka profil kesehatan dan penentuan target nutrisi yang responsif di desktop maupun ponsel."
        }
      },
      {
        url: "/projects/nutrimood-demo.jpg",
        title: { en: "Nutritional Recommendation Evaluation", id: "Evaluasi Hasil Rekomendasi" },
        caption: {
          en: "Interactive recommendation output presenting matched culinary selections and caloric breakdowns.",
          id: "Tampilan keluaran rekomendasi interaktif lengkap dengan perhitungan kalori serta kecocokan diet."
        }
      }
    ]
  },
  {
    id: "cimahi-battery",
    number: "05",
    timeframe: "2026",
    title: {
      en: "Cimahi Battery: Industrial Commercial Web Platform",
      id: "Cimahi Battery: Platform Web Komersial Industri"
    },
    organization: "PT Cimahi Battery Indonesia (CBI)",
    role: { en: "Frontend and Web Systems Engineer", id: "Frontend & Web Systems Engineer" },
    category: "automation",
    categoryLabel: { en: "Industrial Energy Storage Platform", id: "Platform Penyimpanan Energi" },
    impactMetric: { en: "100+ Cell SKUs", id: "100+ SKU Baterai" },
    impactLabel: { en: "Parametric Specification Engine", id: "Mesin Pencari Spesifikasi Parametrik" },
    summary: {
      en: "Built the enterprise web platform for PT Cimahi Battery Indonesia, enabling industrial engineers to filter LiFePO4 battery cells by voltage, capacity, and discharge rate.",
      id: "Membangun platform web korporat PT Cimahi Battery Indonesia yang memudahkan engineer memfilter sel baterai LiFePO4 berdasarkan voltase, kapasitas, dan rasio discharge."
    },
    challenge: {
      en: "Industrial solar and EV clients needed accurate technical datasheets and cycle-life specs, previously fragmented across static PDF catalogs.",
      id: "Klien energi surya maupun kendaraan listrik kesulitan mencari datasheet serta kurva umur pakai baterai karena sebelumnya terpecah dalam file PDF statis."
    },
    solution: {
      en: "Engineered a responsive parametric web catalog querying 100+ industrial battery SKUs with specification comparisons and direct technical inquiry workflows.",
      id: "Merancang katalog web parametrik berkecepatan tinggi untuk menyaring lebih dari 100 SKU baterai industri serta jalur permintaan teknis langsung."
    },
    pipeline: [
      {
        node: { en: "100+ LiFePO4 SKUs", id: "100+ SKU LiFePO4" },
        sub: { en: "Structured Cell Specs", id: "Spesifikasi Sel Terstruktur" }
      },
      {
        node: { en: "Parametric Query UI", id: "Filter Query Parametrik" },
        sub: { en: "Voltage / Ah / C-Rate", id: "Voltase / Ah / C-Rate" }
      },
      {
        node: { en: "B2B Spec Inquiry", id: "Permintaan Teknis B2B" },
        sub: { en: "Direct Engineering Lead", id: "Penyaluran Lead Teknik" }
      }
    ],
    highlights: [
      {
        en: "Built the enterprise web platform for PT Cimahi Battery Indonesia with parametric product filtering.",
        id: "Membangun platform perusahaan PT Cimahi Battery Indonesia lengkap dengan fitur penyaringan parametrik."
      },
      {
        en: "Simplified cell discovery across voltage, capacity, cycle life, and industrial discharge rates.",
        id: "Mempercepat pencarian spesifikasi sel industri berdasarkan voltase, kapasitas, siklus hidup, dan C-rate."
      },
      {
        en: "Integrated responsive B2B technical inquiry channels for commercial solar and EV deployments.",
        id: "Mengintegrasikan saluran permintaan spesifikasi B2B untuk proyek energi surya serta EV komersial."
      }
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Parametric Query Engine",
      "Vercel"
    ],
    liveUrl: "https://cimahibattery.com/",
    liveLabel: "cimahibattery.com",
    images: [
      {
        url: "/projects/cimahi-hero.jpg",
        title: { en: "Cimahi Battery Platform Landing", id: "Portal Utama Cimahi Battery" },
        caption: {
          en: "Official corporate portal highlighting commercial energy storage systems, battery chemistry, and engineering certifications.",
          id: "Portal resmi korporat yang menampilkan sistem penyimpanan energi komersial serta standar teknis baterai."
        }
      },
      {
        url: "/projects/cimahi-catalog.jpg",
        title: { en: "Prismatic Cell Specification Filter", id: "Direktori & Filter Sel Prismatik" },
        caption: {
          en: "Interactive catalog enabling parametric technical filtering by voltage, capacity, cycle life, and industrial form factor.",
          id: "Katalog interaktif untuk menyaring sel prismatik industri berdasarkan voltase, kapasitas, dan faktor bentuk."
        }
      }
    ]
  },
  {
    id: "calisfun-edtech",
    number: "06",
    timeframe: "Jan 2025 to Feb 2025",
    title: {
      en: "Calisfun: Early Literacy and Numeracy Platform (Baca Tulis Hitung)",
      id: "Calisfun: Platform Belajar Baca Tulis Hitung (Calistung)"
    },
    organization: "UNIKOM Team Project (Semester 5 PTI)",
    role: {
      en: "Team Full-Stack & Admin CMS Frontend Developer",
      id: "Tim Pengembang Full-Stack & Frontend Admin CMS"
    },
    category: "edtech",
    categoryLabel: {
      en: "EdTech Web App & Laravel 10 CMS",
      id: "Aplikasi EdTech & CMS Laravel 10"
    },
    impactMetric: { en: "Dual-App Platform", id: "Arsitektur 2 Aplikasi" },
    impactLabel: {
      en: "Gamified Learner UI + Laravel 10 Admin Portal",
      id: "Portal Belajar Siswa + Panel Admin Laravel 10"
    },
    summary: {
      en: "Collaborated with a university engineering team to build Calisfun (Membaca, Menulis, Menghitung), an interactive early learning platform. Built the Laravel 10, Blade, Tailwind CSS, and Alpine.js admin CMS frontend across courses, units, lessons, and multimedia challenges alongside the gamified learner app.",
      id: "Berkolaborasi membangun Calisfun (Membaca, Menulis, Menghitung), platform belajar interaktif untuk anak. Merancang antarmuka frontend CMS admin menggunakan Laravel 10, Blade, Tailwind CSS, dan Alpine.js untuk manajemen kursus, unit, materi, serta kuis bersama aplikasi siswa bergaya gamifikasi."
    },
    challenge: {
      en: "Keeping early childhood reading, writing, and arithmetic exercises engaging demanded playful game loops (XP rewards, hearts, difficulty tracks, and leaderboards) supported by a structured curriculum portal for managing lesson assets without editing database rows manually.",
      id: "Menjaga ketertarikan anak saat latihan membaca, menulis, dan berhitung membutuhkan mekanik belajar bergaya permainan (poin XP, sistem nyawa, jenjang soal, papan peringkat) serta panel admin terstruktur agar materi dan soal mudah dikelola."
    },
    solution: {
      en: "Paired a gamified learner web interface featuring tiered courses (Easy, Medium, Hard), interactive visual quizzes, daily XP missions, and Stripe Pro testing with an Admin-Calisfun Laravel 10 portal offering search, pagination, and Cloudinary image uploads.",
      id: "Memadukan antarmuka belajar siswa berjenjang (Mudah, Sedang, Sulit), kuis pilihan ganda visual, misi XP harian, dan uji coba langganan Pro dengan portal Admin-Calisfun Laravel 10 yang dilengkapi pencarian data, paginasi, serta unggah aset ke Cloudinary."
    },
    pipeline: [
      {
        node: { en: "Laravel 10 Admin CMS", id: "CMS Admin Laravel 10" },
        sub: { en: "Blade + Tailwind + Cloudinary", id: "Blade + Tailwind + Cloudinary" }
      },
      {
        node: { en: "Curriculum Graph", id: "Struktur Kurikulum" },
        sub: { en: "Course > Unit > Challenge", id: "Kursus > Unit > Soal" }
      },
      {
        node: { en: "Gamified Learner App", id: "Aplikasi Belajar Siswa" },
        sub: { en: "XP Quests, Quizzes & Ranks", id: "Misi XP, Kuis & Peringkat" }
      }
    ],
    highlights: [
      {
        en: "Built responsive Laravel 10 Blade views, search forms, and CRUD modals across Courses, Units, Lessons, Challenges, and Challenge Options (19 view & route files).",
        id: "Membangun tampilan responsif Blade Laravel 10, formulir pencarian, dan halaman CRUD lengkap untuk modul Kursus, Unit, Materi, dan Soal (19 berkas tampilan & rute)."
      },
      {
        en: "Integrated gamified progression loops: course difficulty tiers, interactive learning nodes, daily XP missions, heart mechanics, and community leaderboards.",
        id: "Mengintegrasikan mekanik gamifikasi belajar: pilihan tingkat kesulitan, peta unit interaktif, misi XP harian, indikator nyawa, serta papan peringkat."
      },
      {
        en: "Connected Cloudinary image asset storage and MySQL relational curriculum tables in Admin-Calisfun without requiring server CLI access.",
        id: "Menghubungkan unggahan media gambar via Cloudinary serta struktur relasi kurikulum MySQL pada portal Admin-Calisfun."
      },
      {
        en: "Documented full-stack local development across 9 interface screens covering student learning paths, instant quiz validation feedback, XP quests, reward shop, leaderboard, and progression completion.",
        id: "Mendokumentasikan keseluruhan antarmuka lokal melalui 9 tangkapan layar meliputi peta unit belajar, umpan balik kuis seketika, misi XP, toko nyawa, papan peringkat, hingga penyelesaian sesi."
      }
    ],
    stack: [
      "Laravel 10",
      "PHP 8.1",
      "Blade Templates",
      "Tailwind CSS",
      "Alpine.js",
      "Next.js",
      "Cloudinary"
    ],
    images: [
      {
        url: "/projects/calisfun-landing.jpg",
        title: { en: "Calisfun Landing Page", id: "Beranda Utama Calisfun" },
        caption: {
          en: "Introductory landing page presenting the Baca Tulis Hitung mission with illustrated mascot branding and direct play actions.",
          id: "Halaman beranda yang memperkenalkan pembelajaran membaca, menulis, dan berhitung bersama ilustrasi maskot Calisfun."
        }
      },
      {
        url: "/projects/calisfun-courses.jpg",
        title: { en: "Course Tier Selection", id: "Pilihan Tingkatan Kursus" },
        caption: {
          en: "Learner course selector splitting foundational curriculum into Easy (Mudah), Medium (Sedang), and Hard (Sulit) progression tracks.",
          id: "Halaman pemilihan tingkatan kursus yang membagi materi belajar ke jalur Mudah, Sedang, dan Sulit."
        }
      },
      {
        url: "/projects/calisfun-learn-path.jpg",
        title: { en: "Interactive Unit Path & XP Quests", id: "Alur Belajar & Misi Poin XP" },
        caption: {
          en: "Main learning roadmap tracking active lesson nodes, remaining hearts, daily XP targets, and tier upgrades.",
          id: "Peta belajar utama yang menampilkan progres unit aktif, sisa nyawa, target misi XP harian, serta tombol lanjut belajar."
        }
      },
      {
        url: "/projects/calisfun-quiz.jpg",
        title: { en: "Visual Arithmetic Exercise", id: "Latihan Soal Interaktif" },
        caption: {
          en: "Clean multi-card interactive arithmetic quiz designed for early learners with instant answer validation.",
          id: "Antarmuka latihan soal berhitung pilihan ganda visual dengan pemeriksaan jawaban seketika."
        }
      },
      {
        url: "/projects/calisfun-feedback.jpg",
        title: { en: "Instant Quiz Answer Feedback", id: "Umpan Balik Jawaban Seketika" },
        caption: {
          en: "Immediate visual validation banner confirming correct learner answers with encouraging transition prompts.",
          id: "Banner validasi visual langsung saat anak memilih jawaban benar sebelum melanjutkan soal."
        }
      },
      {
        url: "/projects/calisfun-quests.jpg",
        title: { en: "Daily XP Missions & Quests", id: "Misi Harian & Target Poin XP" },
        caption: {
          en: "Structured XP progression quests (20 XP to 10,000 XP milestones) tracking daily learning engagement.",
          id: "Daftar misi pencapaian poin XP harian dari 20 XP hingga 10.000 XP untuk menjaga konsistensi belajar."
        }
      },
      {
        url: "/projects/calisfun-shop.jpg",
        title: { en: "Hearts & Pro Reward Exchange Shop", id: "Toko Tukar Poin & Nyawa Pro" },
        caption: {
          en: "In-app exchange shop allowing learners to refill quiz hearts using earned points or upgrade to unlimited Pro tier.",
          id: "Halaman toko dalam aplikasi untuk menukar poin ke pengisian nyawa kuis atau peningkatan langganan Pro."
        }
      },
      {
        url: "/projects/calisfun-leaderboard.jpg",
        title: { en: "Community XP Leaderboard", id: "Papan Peringkat Poin XP" },
        caption: {
          en: "Global learner ranking board motivating daily practice streak and cumulative experience points.",
          id: "Papan peringkat pengguna berdasarkan akumulasi poin XP untuk mendorong konsistensi belajar harian."
        }
      },
      {
        url: "/projects/calisfun-complete.jpg",
        title: { en: "Lesson Completion Reward Screen", id: "Layar Penyelesaian Tes & Poin" },
        caption: {
          en: "End-of-session reward feedback summarizing earned XP points and remaining hearts with replay options.",
          id: "Tampilan penyelesaian sesi yang merangkum perolehan poin XP, sisa nyawa, serta opsi ulangi atau lanjutkan."
        }
      }
    ]
  }
];

export const ADDITIONAL_BUILDS: AdditionalBuild[] = [
  {
    title: {
      en: "Undergraduate Thesis: Imbalanced Indonesian Tweet Emotion Classification",
      id: "Skripsi S1: Klasifikasi Emosi Teks Indonesia pada Dataset Tidak Seimbang"
    },
    context: {
      en: "UNIKOM Informatics Final Research (2026)",
      id: "Penelitian Akhir Informatika UNIKOM (2026)"
    },
    stack: "Python · ADASYN · Maximum Entropy · NLP",
    summary: {
      en: "Addressed severe class skewness in Indonesian social discourse using Adaptive Synthetic (ADASYN) minority oversampling paired with Maximum Entropy classification.",
      id: "Menangani ketimpangan distribusi kelas pada teks emosi media sosial berbahasa Indonesia memakai metode resampling ADASYN dan klasifikasi Maximum Entropy."
    }
  },
  {
    title: {
      en: "E-Commerce Sales & Trend Analytics Dashboard",
      id: "Dasbor Analitik Penjualan & Tren E-Commerce"
    },
    context: {
      en: "Business Intelligence & Data Analytics",
      id: "Intelijen Bisnis & Analitik Data"
    },
    stack: "Python · Tableau · Exploratory Data Analysis",
    summary: {
      en: "Built an interactive commercial analytics dashboard tracking marketplace sales trajectories and customer purchasing patterns.",
      id: "Membangun dasbor analitik interaktif untuk memetakan performa penjualan serta pola pembelian pelanggan."
    }
  },
  {
    title: {
      en: "Flume-Based Text Data Ingestion Pipeline",
      id: "Pipeline Ingesti Data Teks Berbasis Apache Flume"
    },
    context: {
      en: "Data Engineering Workflow (Linux)",
      id: "Alur Rekayasa Data (Lingkungan Linux)"
    },
    stack: "Apache Flume · Linux Shell · Text Processing",
    summary: {
      en: "Implemented automated stream ingestion and preprocessing workflows on Linux feeding downstream sentiment classification pipelines.",
      id: "Mengimplementasikan alur pengambilan dan prapemrosesan aliran data teks di lingkungan Linux untuk analisis sentimen."
    }
  }
];

export const SKILL_GROUPS = [
  {
    title: {
      en: "Machine Learning and Data Intelligence",
      id: "Machine Learning dan Kecerdasan Data"
    },
    description: {
      en: "Model development, algorithmic resampling, and statistical analysis",
      id: "Pengembangan model, penyeimbangan dataset, dan analisis statistik"
    },
    tools: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "Tesseract OCR",
      "Tableau",
      "Pandas",
      "NumPy",
      "SQL",
      "ADASYN / SMOTE"
    ]
  },
  {
    title: {
      en: "Full-Stack and Mobile Development",
      id: "Pengembangan Full-Stack dan Mobile"
    },
    description: {
      en: "Interactive web applications, responsive frontends, and Android Play Store releases",
      id: "Aplikasi web interaktif, antarmuka responsif, dan rilis Android ke Play Store"
    },
    tools: [
      "React",
      "React Native (Android / Play Store)",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "Tailwind CSS",
      "Leaflet GIS",
      "HTML5 / CSS3"
    ]
  },
  {
    title: {
      en: "Data Pipelines, Cloud and Retail Operations",
      id: "Pipeline Data, Cloud, dan Operasional Ritel"
    },
    description: {
      en: "Automated ingestion engines, POS migrations, web scraping, and edge deployment",
      id: "Mesin pemroses data otomatis, migrasi POS, web scraping, dan deployment edge"
    },
    tools: [
      "Olsera POS Data Migration",
      "Apache Flume",
      "Web Scraping (Selenium / BS4)",
      "Automated PDF Generators",
      "Git and GitHub",
      "Vercel Edge Network",
      "Docker Containers",
      "Linux / Shell Automation"
    ]
  }
];

export const TOEFL_CREDENTIAL = {
  title: {
    en: "English Proficiency Test (TOEFL Equivalent)",
    id: "Sertifikat Kemampuan Bahasa Inggris (Setara TOEFL)"
  },
  institution: "Universitas Komputer Indonesia (UNIKOM) Language Center",
  certNumber: "11.25.05058",
  issuedDate: "November 10, 2025",
  validUntil: "November 10, 2027",
  totalScore: "467",
  sections: [
    { label: "Listening Comprehension", score: "50" },
    { label: "Structure & Written Expression", score: "41" },
    { label: "Reading Comprehension", score: "49" }
  ],
  imageUrl: "/credentials/unikom-toefl-ept.jpg"
};

export const UI_COPY = {
  nav: {
    overview: { en: "Overview", id: "Ringkasan" },
    impact: { en: "Impact", id: "Dampak" },
    projects: { en: "Projects", id: "Proyek" },
    skills: { en: "Capabilities", id: "Keahlian" },
    credentials: { en: "Credentials", id: "Kredensial" }
  },
  header: {
    contact: { en: "Get in Touch", id: "Hubungi Saya" }
  },
  hero: {
    available: { en: "Available for Full-Time Roles", id: "Terbuka untuk Posisi Full-Time" },
    focusRoles: { en: "Target Roles:", id: "Target Peran:" },
    exploreBtn: { en: "Explore Systems", id: "Lihat Sistem & Karya" },
    cvBtn: { en: "Download CV", id: "Unduh CV" }
  },
  impact: {
    heading: { en: "Measured Production Impact", id: "Dampak Produksi Terukur" },
    subtitle: {
      en: "Measured across production telemetry, POS migrations, OCR, and NLP deployments",
      id: "Terukur dari sistem telemetri surya, migrasi POS, OCR keuangan, dan API NLP"
    }
  },
  projects: {
    heading: { en: "Featured Systems and Case Studies", id: "Sistem Unggulan dan Studi Kasus" },
    subtitle: {
      en: "Architecture pipelines, verifiable proof snapshots, and engineering case breakdowns",
      id: "Alur arsitektur data, bukti tangkapan layar terverifikasi, dan rincian rekayasa"
    },
    storeNote: {
      en: "Note: Storefront links may require marketplace account or mobile app sign-in. Login-free verified snapshots appear directly below.",
      id: "Catatan: Tautan marketplace terkadang meminta login akun atau aplikasi. Bukti visual tanpa login tersedia langsung di bawah."
    },
    visitLive: { en: "Visit Live Platform", id: "Buka Platform Live" },
    clickInspect: { en: "Click snapshot to inspect full resolution", id: "Klik gambar untuk melihat resolusi penuh" },
    zoomGalleryTitle: {
      en: "Verified Storefront Snapshots (5), No Login Required",
      id: "Bukti Tangkapan Toko Terverifikasi (5), Tanpa Perlu Login"
    },
    regularGalleryTitle: {
      en: "Production Interface Snapshots",
      id: "Cuplikan Antarmuka Produksi"
    },
    challengeLabel: { en: "Context and Challenge", id: "Konteks & Tantangan" },
    solutionLabel: { en: "Engineering Solution", id: "Solusi Rekayasa" },
    deliverablesLabel: { en: "Key Deliverables and Outcomes", id: "Hasil Utama & Dampak" },
    hideArch: { en: "Hide Architecture Details", id: "Tutup Detail Arsitektur" },
    readArch: { en: "Read Technical Architecture", id: "Baca Arsitektur Teknis" },
    readArchPrefix: { en: "Read Architecture & View All", id: "Baca Arsitektur & Lihat" },
    snapshotsWord: { en: "Snapshots", id: "Gambar" },
    additionalHeading: { en: "Additional Thesis Research & Technical Builds", id: "Riset Skripsi & Proyek Teknis Pendukung" }
  },
  skills: {
    heading: { en: "Technical Tooling and Engineering Stack", id: "Keahlian Teknis & Tumpukan Teknologi" }
  },
  credentials: {
    heading: { en: "Education, Certifications and Language", id: "Pendidikan, Sertifikasi dan Bahasa" },
    subtitle: { en: "Click any verified document to inspect full scan", id: "Klik dokumen untuk memeriksa pindaian resmi" },
    degreeEyebrow: { en: "Academic Degree", id: "Gelar Akademik" },
    degreeTitle: { en: "Bachelor of Computer Science (S.Kom)", id: "Sarjana Ilmu Komputer (S.Kom)" },
    degreeDesc: {
      en: "Graduated with Magna Cum Laude honors (3.90 / 4.00 GPA) in Informatics Engineering. Final thesis researched imbalanced Indonesian tweet emotion classification using ADASYN and Maximum Entropy.",
      id: "Lulus dengan predikat Magna Cum Laude (IPK 3.90 / 4.00) dari jurusan Teknik Informatika. Skripsi meneliti klasifikasi emosi teks Indonesia pada dataset tidak seimbang memakai ADASYN dan Maximum Entropy."
    },
    inspectPhoto: { en: "Inspect Convocation Photo", id: "Lihat Foto Wisuda" },
    certEyebrow: { en: "National Certification", id: "Sertifikasi Nasional" },
    certTitle: { en: "Certified Associate Data Scientist (CADS)", id: "Ilmuwan Data Madya Bersertifikat (CADS)" },
    certDesc: {
      en: "Assessed across 9 core competency units covering data acquisition, cleansing, feature engineering, predictive modeling, and model evaluation.",
      id: "Diakui resmi di 9 unit kompetensi inti mencakup pengumpulan data, pembersihan, konstruksi fitur, pemodelan prediktif, hingga evaluasi model."
    },
    pagesCount: { en: "2 Pages (Front & Back)", id: "2 Halaman (Depan & Belakang)" },
    toeflEyebrow: { en: "Language Proficiency", id: "Kemampuan Bahasa" },
    toeflValid: { en: "Valid until Nov 2027", id: "Berlaku s.d. Nov 2027" },
    totalScore: { en: "Total Score", id: "Skor Total" },
    bnspPage1: { en: "Page 1: Competency Certificate (Front)", id: "Halaman 1: Sertifikat Kompetensi (Depan)" },
    bnspPage2: { en: "Page 2: 9 Competency Units (Back)", id: "Halaman 2: 9 Unit Kompetensi (Belakang)" }
  }
};
