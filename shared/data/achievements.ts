export type AppLocale = "en" | "id" | "ja";

type L<T> = Record<AppLocale, T>;
type Localized<T> = T | L<T>;

export type AchievementCategory =
  | "certification"
  | "course"
  | "competition"
  | "internship"
  | "event"
  | "award"
  ;

interface AchievementSource {
  id: string;
  category: AchievementCategory;
  fileId: string;
  icon: string;
  name: Localized<string>;
  institute?: Localized<string>;
  /** YYYY, YYYY-MM, or YYYY-MM-DD. Hanya diisi jika tertulis di sertifikat. */
  issuedISO?: string;
  description: Localized<string>;
  topics?: Localized<string[]>;
  credentialId?: string;
  verifyUrl?: string;
}

export interface Achievement {
  id: string;
  category: AchievementCategory;
  fileId: string;
  link: string;
  thumbnail: string;
  icon: string;
  name: string;
  institute: string;
  issued: string;
  issuedISO: string;
  description: string;
  skills: string[];
  topics: string[];
  tools: string[];
  outcomes: string[];
  credentialId?: string;
  verifyUrl?: string;
}

const l = <T>(en: T, id: T, ja: T): L<T> => ({ en, id, ja });

function driveLink(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`;
}

function driveThumbnail(fileId: string) {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
}

const idn = (certId: string) =>
  `https://lms.idn.id/?p=1065&certificate_id=${certId}`;
const dicoding = (certId: string) =>
  `https://www.dicoding.com/certificates/${certId}`;

const data: AchievementSource[] = [
  // ───────────── 2026 ─────────────
  {
    id: "seeds-backend-internship",
    category: "internship",
    fileId: "1LomJSP8RrXpQkZ7cbmemz7aYTw8gQMGu",
    icon: "i-lucide-server-cog",
    name: l(
      "Back End Internship",
      "Magang Back End",
      "バックエンドインターンシップ",
    ),
    institute: "Seeds (Seeds Finance Play and Learn)",
    issuedISO: "2026-07-08",
    description: l(
      "Certificate of internship for completing the Back End internship (8 April – 7 July 2026), awarded in appreciation of performance that exceeded expectations and professional conduct.",
      "Sertifikat magang atas penyelesaian magang Back End (8 April – 7 Juli 2026), diberikan sebagai apresiasi atas kinerja yang melampaui harapan dan sikap profesional.",
      "バックエンドのインターンシップ（2026年4月8日〜7月7日）修了証。期待を上回る成果とプロフェッショナルな姿勢が評価されて授与されました。",
    ),
  },
  {
    id: "dts-network-administrator",
    category: "course",
    fileId: "1lAt8YSRQQMnE4yLDoyvQr23qqjK6CN00",
    icon: "i-lucide-network",
    name: "Fundamental of Associate Network Administrator",
    institute: "Digital Talent Scholarship (Komdigi)",
    issuedISO: "2026-03-30",
    description: l(
      "Training certificate from Digital Talent Scholarship 2026 (Nasional Digital Talent Academy), organized by Pusat Pengembangan Talenta Digital. Training period 3 March – 31 December 2026, 12 training hours.",
      "Sertifikat pelatihan Digital Talent Scholarship 2026 (Nasional Digital Talent Academy) yang diselenggarakan oleh Pusat Pengembangan Talenta Digital. Periode pelatihan 3 Maret – 31 Desember 2026, 12 jam pelatihan.",
      "Digital Talent Scholarship 2026（Nasional Digital Talent Academy）の研修修了証。主催は Pusat Pengembangan Talenta Digital。研修期間は2026年3月3日〜12月31日、研修時間は12時間です。",
    ),
    topics: l(
      [
        "Designing network addressing",
        "Installing wireless networks",
        "Installing network devices into a network system",
        "Configuring switches on a network",
        "Configuring routing on network devices within one autonomous system (AS)",
      ],
      [
        "Merancang pengalamatan jaringan",
        "Memasang jaringan nirkabel",
        "Memasang perangkat jaringan ke dalam sistem jaringan",
        "Mengkonfigurasi switch pada jaringan",
        "Mengkonfigurasi routing pada perangkat jaringan dalam satu autonomous system (AS)",
      ],
      [
        "ネットワークアドレッシングの設計",
        "無線ネットワークの構築",
        "ネットワーク機器のネットワークシステムへの設置",
        "ネットワーク上のスイッチの設定",
        "単一の自律システム（AS）内のネットワーク機器のルーティング設定",
      ],
    ),
    credentialId: "21212087840-3110/DTA/BLSDM.Komdigi/2026",
  },
  {
    id: "idn-basic-cisco",
    category: "course",
    fileId: "1WzyA7QFhuiFdgiUVydXe-ssm_xMGbKs5",
    icon: "i-lucide-network",
    name: l("Basic Cisco", "Cisco Dasar", "Cisco基礎"),
    institute: "ID-Networkers",
    description: l(
      "Course completion certificate from the ID-Networkers LMS. Valid until 2 September 2029.",
      "Sertifikat penyelesaian kursus dari LMS ID-Networkers. Berlaku sampai 2 September 2029.",
      "ID-Networkers LMSのコース修了証。有効期限は2029年9月2日です。",
    ),
    credentialId: "IDN-1788332743-184-81212",
    verifyUrl: idn("IDN-1788332743-184-81212"),
  },
  {
    id: "idn-basic-networking",
    category: "course",
    fileId: "1YW8T4UH5RIt7E5uIkDymbdQW4AiFJQf7",
    icon: "i-lucide-network",
    name: l(
      "Basic Computer Networking",
      "Jaringan Komputer Dasar",
      "コンピュータネットワーク基礎",
    ),
    institute: "ID-Networkers",
    description: l(
      "Course completion certificate from the ID-Networkers LMS. Valid until 2 September 2029.",
      "Sertifikat penyelesaian kursus dari LMS ID-Networkers. Berlaku sampai 2 September 2029.",
      "ID-Networkers LMSのコース修了証。有効期限は2029年9月2日です。",
    ),
    credentialId: "IDN-1788324956-180-81212",
    verifyUrl: idn("IDN-1788324956-180-81212"),
  },
  {
    id: "idn-learn-linux",
    category: "course",
    fileId: "13nNmxdCxTtychqVZzLRD8BIxpLpc34qa",
    icon: "i-lucide-terminal",
    name: l("Learn Linux from Scratch", "Belajar Linux dari Nol", "Linuxをゼロから学ぶ"),
    institute: "ID-Networkers",
    description: l(
      "Course completion certificate from the ID-Networkers LMS. Valid until 3 September 2029.",
      "Sertifikat penyelesaian kursus dari LMS ID-Networkers. Berlaku sampai 3 September 2029.",
      "ID-Networkers LMSのコース修了証。有効期限は2029年9月3日です。",
    ),
    credentialId: "IDN-1788426244-11033-81212",
    verifyUrl: idn("IDN-1788426244-11033-81212"),
  },

  // ───────────── 2025 ─────────────
  {
    id: "hackerrank-python-basic",
    category: "certification",
    fileId: "1GDfo9JeUG5tBIBiMsx8DIVZo13_XOD1A",
    icon: "i-lucide-code-xml",
    name: "Python (Basic)",
    institute: "HackerRank",
    issuedISO: "2025-10-12",
    description: l(
      "Passed the HackerRank skill certification test for Python (Basic).",
      "Lulus tes sertifikasi keterampilan HackerRank untuk Python (Basic).",
      "HackerRankのスキル認定テスト「Python (Basic)」に合格しました。",
    ),
    credentialId: "3A95B0A262D6",
  },
  {
    id: "dicoding-generative-ai",
    category: "course",
    fileId: "1zE5-NX8FV0-BXKJN-LtId3dEQe9dKEVT",
    icon: "i-lucide-sparkles",
    name: l(
      "Learn to Use Generative AI",
      "Belajar Penggunaan Generative AI",
      "生成AIの活用を学ぶ",
    ),
    institute: "Dicoding Academy",
    issuedISO: "2025-05-24",
    description: l(
      "Class completion certificate (15 hours), part of the AI Opportunity Fund: Asia Pacific program in collaboration with AVPN and supported by Google.org and the Asian Development Bank. Final evaluation: class exam. Valid until 24 May 2028.",
      "Sertifikat kelulusan kelas (15 jam), bagian dari program AI Opportunity Fund: Asia Pacific bekerja sama dengan AVPN dan didukung oleh Google.org serta Asian Development Bank. Evaluasi: ujian akhir kelas. Berlaku hingga 24 Mei 2028.",
      "クラス修了証（15時間）。AVPNとの協力、Google.orgおよびアジア開発銀行の支援によるAI Opportunity Fund: Asia Pacificプログラムの一環です。最終評価：クラス修了試験。有効期限は2028年5月24日です。",
    ),
    topics: l(
      [
        "Generative AI for Everyone",
        "Understanding Large Language Models (LLMs)",
        "AI Ethics",
        "Working Smarter with Gemini in Google Workspace",
      ],
      [
        "Generative AI untuk Semua",
        "Mengenal Large Language Model (LLM)",
        "Etika Penggunaan AI",
        "Bekerja Lebih Cerdas dengan Gemini di Google Workspace",
      ],
      [
        "すべての人のための生成AI",
        "大規模言語モデル（LLM）を知る",
        "AI利用の倫理",
        "Google WorkspaceのGeminiで賢く働く",
      ],
    ),
    credentialId: "KEXL7R0V0XG2",
    verifyUrl: dicoding("KEXL7R0V0XG2"),
  },
  {
    id: "dicoding-ai-productivity",
    category: "course",
    fileId: "1z59UcvsQxlBopImxTOJWfitZBSv5Y-9H",
    icon: "i-lucide-sparkles",
    name: l(
      "Practical AI for Productivity",
      "AI Praktis untuk Produktivitas",
      "生産性向上のための実践AI",
    ),
    institute: "Dicoding Academy",
    issuedISO: "2025-05-23",
    description: l(
      "Class completion certificate (18 hours), part of the AI Opportunity Fund: Asia Pacific program in collaboration with AVPN and supported by Google.org and the Asian Development Bank. Final evaluation: class exam. Valid until 23 May 2028.",
      "Sertifikat kelulusan kelas (18 jam), bagian dari program AI Opportunity Fund: Asia Pacific bekerja sama dengan AVPN dan didukung oleh Google.org serta Asian Development Bank. Evaluasi: ujian akhir kelas. Berlaku hingga 23 Mei 2028.",
      "クラス修了証（18時間）。AVPNとの協力、Google.orgおよびアジア開発銀行の支援によるAI Opportunity Fund: Asia Pacificプログラムの一環です。最終評価：クラス修了試験。有効期限は2028年5月23日です。",
    ),
    topics: l(
      [
        "Introduction to AI",
        "Maximizing Productivity with AI Tools",
        "Discovering the Art of Prompt Engineering",
        "When AI Is Not Perfect",
        "Staying Ahead in the AI Era",
      ],
      [
        "Pengenalan AI",
        "Maksimalkan Produktivitas dengan Alat AI",
        "Temukan Seni dalam Prompt Engineering",
        "Ketika AI Tidak Sempurna",
        "Tetap Unggul di Era AI",
      ],
      [
        "AI入門",
        "AIツールで生産性を最大化する",
        "プロンプトエンジニアリングの技を知る",
        "AIが完璧でないとき",
        "AI時代に優位を保つ",
      ],
    ),
    credentialId: "2VX3KQ15JXYQ",
    verifyUrl: dicoding("2VX3KQ15JXYQ"),
  },
  {
    id: "dicoding-frontend-beginner",
    category: "course",
    fileId: "1z0zIwQZKKGDl4iXmTM-JVWgl1Boo4-aO",
    icon: "i-lucide-globe",
    name: l(
      "Learn to Build Front-End Web for Beginners",
      "Belajar Membuat Front-End Web untuk Pemula",
      "初心者向けフロントエンドWeb制作を学ぶ",
    ),
    institute: "Dicoding Academy",
    issuedISO: "2025-05-22",
    description: l(
      "Class completion certificate (45 hours). Final evaluation: a submission project building a website that applies DOM manipulation and web storage. Valid until 22 May 2028.",
      "Sertifikat kelulusan kelas (45 jam). Evaluasi akhir: submission proyek membuat website yang menerapkan manipulasi DOM dan web storage. Berlaku hingga 22 Mei 2028.",
      "クラス修了証（45時間）。最終評価：DOM操作とWebストレージを用いたウェブサイトを作成する課題提出。有効期限は2028年5月22日です。",
    ),
    topics: l(
      [
        "Browser Object Model and Document Object Model",
        "Interactivity with Events",
        "Data Storage with Web Storage",
      ],
      [
        "Browser Object Model dan Document Object Model",
        "Interaktif dengan Event",
        "Penyimpanan Data dengan Web Storage",
      ],
      [
        "ブラウザオブジェクトモデルとドキュメントオブジェクトモデル",
        "イベントによるインタラクション",
        "Webストレージによるデータ保存",
      ],
    ),
    credentialId: "KEXL7R3Q0XG2",
    verifyUrl: dicoding("KEXL7R3Q0XG2"),
  },
  {
    id: "dicoding-javascript-basics",
    category: "course",
    fileId: "1tztbzz3-8BeNM8V9aQ9ZPJBftnQ091Dz",
    icon: "i-lucide-code-xml",
    name: l(
      "Learn JavaScript Programming Basics",
      "Belajar Dasar Pemrograman JavaScript",
      "JavaScriptプログラミングの基礎を学ぶ",
    ),
    institute: "Dicoding Academy",
    issuedISO: "2025-05-16",
    description: l(
      "Class completion certificate (46 hours). Final evaluation: class exam and submission. Valid until 16 May 2028.",
      "Sertifikat kelulusan kelas (46 jam). Evaluasi akhir: ujian akhir kelas dan submission. Berlaku hingga 16 Mei 2028.",
      "クラス修了証（46時間）。最終評価：クラス修了試験と課題提出。有効期限は2028年5月16日です。",
    ),
    topics: l(
      [
        "Running JavaScript with a runtime environment (browser, Node.js, Bun, or Deno)",
        "Syntax, variables, data types, and operators",
        "Functions",
        "Data structures: Object, Array, Map, and Set",
        "Conditionals, loops, and error handling",
        "Modularization with ECMAScript Modules",
        "Object-Oriented Programming",
        "Functional Programming",
        "Asynchronous processes: callbacks, Promises, and async-await",
        "Code quality",
      ],
      [
        "Menjalankan JavaScript dengan runtime environment (browser, Node.js, Bun, atau Deno)",
        "Sintaks, variabel, tipe data, dan operator",
        "Fungsi",
        "Struktur data: Object, Array, Map, dan Set",
        "Kondisional, looping, dan penanganan error",
        "Modularisasi dengan ECMAScript Module",
        "Object-Oriented Programming",
        "Functional Programming",
        "Proses asynchronous: callback, Promise, dan async-await",
        "Kualitas kode",
      ],
      [
        "ランタイム環境（ブラウザ、Node.js、Bun、Deno）でのJavaScript実行",
        "構文、変数、データ型、演算子",
        "関数",
        "データ構造：Object、Array、Map、Set",
        "条件分岐、ループ、エラー処理",
        "ECMAScriptモジュールによるモジュール化",
        "オブジェクト指向プログラミング",
        "関数型プログラミング",
        "非同期処理：コールバック、Promise、async-await",
        "コード品質",
      ],
    ),
    credentialId: "JLX19872NP72",
    verifyUrl: dicoding("JLX19872NP72"),
  },
  {
    id: "dicoding-web-basics",
    category: "course",
    fileId: "1mGo6-OWLAFvfoZ1MsOB29hXr-iiK6T8k",
    icon: "i-lucide-globe",
    name: l(
      "Learn Web Programming Basics",
      "Belajar Dasar Pemrograman Web",
      "Webプログラミングの基礎を学ぶ",
    ),
    institute: "Dicoding Academy",
    issuedISO: "2025-05-14",
    description: l(
      "Class completion certificate (41 hours). Final evaluation: a submission project building a web page using semantic HTML and layouting. Valid until 14 May 2028.",
      "Sertifikat kelulusan kelas (41 jam). Evaluasi akhir: submission proyek membuat halaman website menggunakan semantic HTML dan layouting. Berlaku hingga 14 Mei 2028.",
      "クラス修了証（41時間）。最終評価：セマンティックHTMLとレイアウト技法でWebページを作成する課題提出。有効期限は2028年5月14日です。",
    ),
    topics: l(
      [
        "Introduction to websites, servers, clients, and tools",
        "Introduction to HTML",
        "Advanced HTML",
        "Introduction to CSS",
        "Advanced CSS",
        "Responsive layout with Flexbox",
        "Closing project",
      ],
      [
        "Pengenalan website, server dan client, serta tools",
        "Pengenalan HTML",
        "Pendalaman HTML",
        "Pengenalan CSS",
        "Pendalaman CSS",
        "Layout responsif dengan Flexbox",
        "Proyek penutup",
      ],
      [
        "ウェブサイト、サーバーとクライアント、ツールの紹介",
        "HTMLの基礎",
        "HTMLの応用",
        "CSSの基礎",
        "CSSの応用",
        "Flexboxによるレスポンシブレイアウト",
        "総仕上げのプロジェクト",
      ],
    ),
    credentialId: "KEXL7K9W0XG2",
    verifyUrl: dicoding("KEXL7K9W0XG2"),
  },
  {
    id: "dicoding-financial-literacy",
    category: "course",
    fileId: "1xbT_U-lr0FkE57vwvwXA8bHu3SOpuWcS",
    icon: "i-lucide-wallet",
    name: "Financial Literacy 101",
    institute: "Dicoding Academy",
    issuedISO: "2025-05-02",
    description: l(
      "Class completion certificate (5 hours) for students of Coding Camp powered by DBS Foundation 2025. Final evaluation: class exam. Valid until 2 May 2028.",
      "Sertifikat kelulusan kelas (5 jam) untuk siswa Coding Camp powered by DBS Foundation 2025. Evaluasi akhir: ujian akhir kelas. Berlaku hingga 2 Mei 2028.",
      "Coding Camp powered by DBS Foundation 2025の受講生向けクラス修了証（5時間）。最終評価：クラス修了試験。有効期限は2028年5月2日です。",
    ),
    topics: l(
      [
        "Decoding Your Financial Future: a guide to navigating your finances",
        "Investing for Your Future",
      ],
      [
        "Decoding Your Financial Future: panduan mengelola keuangan",
        "Investing for Your Future",
      ],
      [
        "Decoding Your Financial Future：家計管理のガイド",
        "Investing for Your Future",
      ],
    ),
    credentialId: "MRZMN1DM3PYQ",
    verifyUrl: dicoding("MRZMN1DM3PYQ"),
  },

  // ───────────── 2024 ─────────────
  {
    id: "myskill-frontend-html",
    category: "course",
    fileId: "1xrn4e7A4EDAqwgujn10yrdBKH2Nk_llP",
    icon: "i-lucide-code-xml",
    name: l(
      "Certificate of Skill Specialization: Frontend – HTML",
      "Sertifikat Spesialisasi Keterampilan: Frontend – HTML",
      "スキル専門認定：フロントエンド – HTML",
    ),
    institute: "MySkill",
    issuedISO: "2024-12-05",
    description: l(
      "Completed a full topic with specialization in Frontend – HTML (12 hours, 12 courses) in the Website Development learning path on MySkill e-learning.",
      "Menyelesaikan satu topik penuh dengan spesialisasi Frontend – HTML (12 jam, 12 kursus) pada learning path Website Development di e-learning MySkill.",
      "MySkillのeラーニングで、Website Developmentラーニングパスのフロントエンド – HTML（12時間、12コース）の専門トピックを修了しました。",
    ),
    credentialId: "MS-5/12/2024-3cwQ7aAtzZj7JCoEzy2G",
  },
  {
    id: "hackerrank-javascript-intermediate",
    category: "certification",
    fileId: "1-iCFVRAsHPU2FJaMIOyY2MevJBVbiuqw",
    icon: "i-lucide-code-xml",
    name: "JavaScript (Intermediate)",
    institute: "HackerRank",
    issuedISO: "2024-10-04",
    description: l(
      "Passed the HackerRank skill certification test for JavaScript (Intermediate).",
      "Lulus tes sertifikasi keterampilan HackerRank untuk JavaScript (Intermediate).",
      "HackerRankのスキル認定テスト「JavaScript (Intermediate)」に合格しました。",
    ),
    credentialId: "352C0611DBCC",
  },
  {
    id: "hackerrank-javascript-basic",
    category: "certification",
    fileId: "1BGWo0AqAY_xAehpkg6VrK9TRiHtLajwG",
    icon: "i-lucide-code-xml",
    name: "JavaScript (Basic)",
    institute: "HackerRank",
    issuedISO: "2024-10-03",
    description: l(
      "Passed the HackerRank skill certification test for JavaScript (Basic).",
      "Lulus tes sertifikasi keterampilan HackerRank untuk JavaScript (Basic).",
      "HackerRankのスキル認定テスト「JavaScript (Basic)」に合格しました。",
    ),
    credentialId: "716D7DCC05A8",
  },
  {
    id: "hackerrank-frontend-react",
    category: "certification",
    fileId: "1eVdCM6Lyvloq4us8Ps2-hkK8yv5CZQMh",
    icon: "i-lucide-atom",
    name: "Frontend Developer (React)",
    institute: "HackerRank",
    issuedISO: "2024-10-01",
    description: l(
      "Passed the HackerRank role certification test for Frontend Developer (React).",
      "Lulus tes sertifikasi peran HackerRank untuk Frontend Developer (React).",
      "HackerRankのロール認定テスト「Frontend Developer (React)」に合格しました。",
    ),
    credentialId: "167AB2A41C90",
  },
  {
    id: "iitc-web-design",
    category: "competition",
    fileId: "1Ko018iY0Rqn5-3o3PKKWcp-oHI2OfY8A",
    icon: "i-lucide-trophy",
    name: l(
      "Web Design Competition (Participant): Intermedia Information Technology Competition X",
      "Lomba Web Design (Peserta): Intermedia Information Technology Competition X",
      "Webデザインコンテスト（参加者）：Intermedia Information Technology Competition X",
    ),
    institute: "UKM Intermedia, Universitas Amikom Purwokerto",
    issuedISO: "2024",
    description: l(
      "Certificate as a participant in the web design competition at the Intermedia Information Technology Competition X Rumah Web, organized by UKM Intermedia, Universitas Amikom Purwokerto, in 2024.",
      "Sertifikat sebagai peserta lomba web design pada Intermedia Information Technology Competition X Rumah Web yang diselenggarakan oleh UKM Intermedia Universitas Amikom Purwokerto pada tahun 2024.",
      "2024年にUKM Intermedia（アミコム・プルウォクルト大学）が主催したIntermedia Information Technology Competition X Rumah Webのウェブデザイン部門参加証です。",
    ),
  },
  {
    id: "smk-competency-assessment",
    category: "certification",
    fileId: "1I3aauPiWRcDHbRYhAcTH3J27NbFE8kjU",
    icon: "i-lucide-badge-check",
    name: l(
      "Competency Assessment Certificate: Computer and Network Engineering",
      "Sertifikat Uji Kompetensi: Teknik Komputer dan Jaringan",
      "技能検定証：コンピュータ・ネットワーク工学",
    ),
    issuedISO: "2024-04-30",
    description: l(
      'Passed the competency assessment with the predicate "Very Competent" (Sangat Kompeten). Assignment: Designing Wired and Wireless Networks with VLAN and Routing. Valid for 3 years.',
      'Mengikuti uji kompetensi keahlian dengan predikat "Sangat Kompeten". Judul penugasan: Merancang Jaringan Berbasis Kabel dan Nirkabel dengan VLAN dan Routing. Berlaku 3 (tiga) tahun.',
      "技能検定に「非常に有能（Sangat Kompeten）」の評価で合格しました。課題：VLANとルーティングを用いた有線・無線ネットワークの設計。有効期間は3年です。",
    ),
    topics: l(
      [
        "Collecting network equipment data with suitable technology",
        "Preparing network cables",
        "Installing network cables",
        "Determining network device specifications",
        "Installing wireless networks",
        "Designing network addressing",
        "Configuring switches on a network",
        "Configuring routing on network devices within one autonomous system",
        "Monitoring security and user account settings in a computer network",
        "Replacing network devices according to new requirements",
      ],
      [
        "Mengumpulkan data peralatan jaringan dengan teknologi yang sesuai",
        "Menyiapkan kabel jaringan",
        "Memasang kabel jaringan",
        "Menentukan spesifikasi perangkat jaringan",
        "Memasang jaringan nirkabel",
        "Merancang pengalamatan jaringan",
        "Mengkonfigurasi switch pada jaringan",
        "Mengkonfigurasi routing pada perangkat jaringan dalam satu autonomous system",
        "Memonitor keamanan dan pengaturan akun pengguna dalam jaringan komputer",
        "Mengganti perangkat jaringan sesuai dengan kebutuhan baru",
      ],
      [
        "適切な技術によるネットワーク機器データの収集",
        "ネットワークケーブルの準備",
        "ネットワークケーブルの敷設",
        "ネットワーク機器の仕様の決定",
        "無線ネットワークの構築",
        "ネットワークアドレッシングの設計",
        "ネットワーク上のスイッチの設定",
        "単一の自律システム内のネットワーク機器のルーティング設定",
        "コンピュータネットワークのセキュリティとユーザーアカウント設定の監視",
        "新しい要件に応じたネットワーク機器の交換",
      ],
    ),
    credentialId: "12/BC/IV/2024",
  },

  // ───────────── 2023 ─────────────
  {
    id: "se-jpn-n5-2",
    category: "course",
    fileId: "1xAmxb0ybV54lgd8y3illUOLSlTHQjlY-",
    icon: "i-lucide-languages",
    name: l(
      "Japanese Language Course: Level N5-2",
      "Kursus Bahasa Jepang: Level N5-2",
      "日本語コース：N5-2レベル",
    ),
    institute: "One Third Consulting & Abroad",
    issuedISO: "2023-06",
    description: l(
      'Completed the Japanese language course at One Third Consulting & Abroad and achieved excellent grades and scores ("Excellent").',
      'Menyelesaikan kursus bahasa Jepang di One Third Consulting & Abroad dengan nilai dan skor yang sangat baik ("Excellent").',
      "One Third Consulting & Abroadの日本語コースを修了し、優れた成績とスコア（良くできました／Excellent）を達成しました。",
    ),
  },
  {
    id: "itbox-fullstack-advanced",
    category: "course",
    fileId: "13LcvKxWZEHfgQsLeI4ExKjcTeFvHL9Td",
    icon: "i-lucide-layers",
    name: l(
      "Learn to Become a Full Stack JavaScript Web Developer: Advanced Level",
      "Belajar Menjadi Full Stack JavaScript Web Developer Tingkat Mahir",
      "フルスタックJavaScript Webデベロッパーになるための学習：上級",
    ),
    institute: "ITBOX",
    issuedISO: "2023-06-07",
    description: l(
      "Course completion certificate for the advanced level.",
      "Sertifikat penyelesaian kursus tingkat mahir.",
      "上級レベルのコース修了証です。",
    ),
    credentialId: "1333C205B-1335AC931-36D4F9B",
  },
  {
    id: "gamelab-css-bootstrap-webinar",
    category: "event",
    fileId: "1zeXIDjN28hQBBQEwajQfbUZ8q96Q34rN",
    icon: "i-lucide-presentation",
    name: l(
      "GLOW#84 Online Webinar Programming: Build Cool Website Looks with CSS and Bootstrap",
      "GLOW#84 Webinar Online Programming: Buat Tampilan Website Keren tanpa Ribet dengan CSS dan Bootstrap",
      "GLOW#84 オンラインプログラミングウェビナー：CSSとBootstrapでかっこいいサイトを作る",
    ),
    institute: "Gamelab Indonesia",
    issuedISO: "2023-06-08",
    description: l(
      "Certificate of participation as an attendee of the webinar held on 5 June 2023 via Google Meet.",
      "Sertifikat partisipasi sebagai peserta webinar yang dilaksanakan pada 5 Juni 2023 melalui Google Meet.",
      "2023年6月5日にGoogle Meetで開催されたウェビナーの参加証です。",
    ),
    credentialId: "GL3086986270",
    verifyUrl: "https://gamelab.id/certificate/GL3086986270",
  },
  {
    id: "itbox-fullstack-intermediate",
    category: "course",
    fileId: "1XJWNkOgp0i1CzSBQ0voh6pUkPccjvkAV",
    icon: "i-lucide-layers",
    name: l(
      "Learn to Become a Full Stack JavaScript Web Developer: Intermediate Level",
      "Belajar Menjadi Full Stack JavaScript Web Developer Tingkat Menengah",
      "フルスタックJavaScript Webデベロッパーになるための学習：中級",
    ),
    institute: "ITBOX",
    issuedISO: "2023-05-30",
    description: l(
      "Course completion certificate for the intermediate level.",
      "Sertifikat penyelesaian kursus tingkat menengah.",
      "中級レベルのコース修了証です。",
    ),
    credentialId: "1333C205B-1335AA349-36D4F9B",
  },
  {
    id: "gamelab-visual-studio-code",
    category: "course",
    fileId: "1ItsI2MKANOzc-vYnnw3CEib18z9n1CJN",
    icon: "i-lucide-code-xml",
    name: l(
      "Skilled at Using Visual Studio Code",
      "Terampil Menggunakan Visual Studio Code",
      "Visual Studio Codeを使いこなす",
    ),
    institute: "Gamelab Indonesia",
    issuedISO: "2023-05-14",
    description: l(
      "Passed the competency improvement program class with a score of 80. The certificate was valid until 14 May 2026.",
      "Lulus program peningkatan kompetensi pada kelas ini dengan nilai 80. Sertifikat berlaku hingga 14 Mei 2026.",
      "スコア80でスキル向上プログラムのクラスに合格しました。証明書の有効期限は2026年5月14日でした。",
    ),
    credentialId: "GL5905648002",
    verifyUrl: "https://gamelab.id/certificate/GL5905648002",
  },
  {
    id: "itbox-fullstack-beginner",
    category: "course",
    fileId: "14NxbUE4EUo52qN-GmPrLyHGVpuzhLlD3",
    icon: "i-lucide-layers",
    name: l(
      "Learn to Become a Full Stack JavaScript Web Developer: Beginner Level",
      "Belajar Menjadi Full Stack JavaScript Web Developer Tingkat Pemula",
      "フルスタックJavaScript Webデベロッパーになるための学習：初級",
    ),
    institute: "ITBOX",
    issuedISO: "2023-05-09",
    description: l(
      "Course completion certificate for the beginner level.",
      "Sertifikat penyelesaian kursus tingkat pemula.",
      "初級レベルのコース修了証です。",
    ),
    credentialId: "1333C205B-1335A7CFD-36D4F9B",
  },
  {
    id: "bvs-field-work-practice",
    category: "internship",
    fileId: "1RkBRsLMyYFBPN_Us5nQFS6bT9XDDmC0B",
    icon: "i-lucide-network",
    name: l(
      "Field Work Practice (PKL) Certificate",
      "Sertifikat Praktik Kerja Lapangan (PKL)",
      "実地研修（PKL）修了証",
    ),
    institute: "Buana Visualnet Sentra Muara Bulian",
    issuedISO: "2023-03-17",
    description: l(
      "Field work practice (PKL) under the Dual System Education (PSG) program, completed as a Computer and Network Engineering student at SMK Negeri 1 Batanghari. Average score: 90 (Very Good).",
      "Praktik Kerja Lapangan (PKL) dalam rangka Pendidikan Sistem Ganda (PSG), diselesaikan sebagai siswa Teknik Komputer dan Jaringan SMK Negeri 1 Batanghari. Nilai rata-rata: 90 (Amat Baik).",
      "デュアルシステム教育（PSG）の一環として、SMK Negeri 1 Batanghariのコンピュータ・ネットワーク工学科の生徒として実施した実地研修（PKL）です。平均点：90（非常に良い）。",
    ),
    topics: l(
      [
        "Basic Computer and Networking",
        "Applied Computing",
        "Network Service Technology",
        "Network System Administration",
        "Network Infrastructure Administration",
      ],
      [
        "Komputer dan Jaringan Dasar",
        "Komputer Terapan",
        "Teknologi Layanan Jaringan",
        "Administrasi Sistem Jaringan",
        "Administrasi Infrastruktur Jaringan",
      ],
      [
        "コンピュータとネットワークの基礎",
        "応用コンピュータ",
        "ネットワークサービス技術",
        "ネットワークシステム管理",
        "ネットワークインフラ管理",
      ],
    ),
  },
  {
    id: "kursusdigital-rest-api",
    category: "course",
    fileId: "1aqr3IeixIDMSFEi9ZB6kmeLDkHJPjfQJ",
    icon: "i-lucide-server",
    name: l(
      "Basic REST API with Express (NodeJS) and MongoDB",
      "Kelas Dasar REST API dengan Express (NodeJS) dan MongoDB",
      "Express（NodeJS）とMongoDBによるREST API基礎",
    ),
    institute: "Kursus Digital",
    description: l(
      "Class completion certificate on the Kursus Digital online learning platform.",
      "Sertifikat penyelesaian kelas pembelajaran online di platform Kursus Digital.",
      "オンライン学習プラットフォームKursus Digitalのクラス修了証です。",
    ),
    topics: l(
      [
        "Understanding what REST API, Express JS, and MongoDB are",
        "Building REST APIs with Express JS (NodeJS) and MongoDB",
        "How Express JS and MongoDB work",
      ],
      [
        "Memahami apa itu REST API, Express JS, dan MongoDB",
        "Membuat REST API dengan Express JS (NodeJS) dan MongoDB",
        "Memahami cara kerja Express JS dan MongoDB",
      ],
      [
        "REST API、Express JS、MongoDBとは何かを理解する",
        "Express JS（NodeJS）とMongoDBでREST APIを作る",
        "Express JSとMongoDBの仕組みを理解する",
      ],
    ),
  },
];

function resolveLocale(locale: string): AppLocale {
  return locale === "id" || locale === "ja" ? locale : "en";
}

function isLocalized<T>(value: Localized<T>): value is L<T> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pick<T>(value: Localized<T>, locale: AppLocale): T {
  return isLocalized(value) ? value[locale] : value;
}

/** Format tanggal mengikuti presisi yang tertulis di sertifikat. */
function formatIssued(iso: string | undefined, locale: AppLocale) {
  if (!iso) return "";

  const parts = iso.split("-").length;
  const normalized =
    parts === 1 ? `${iso}-01-01` : parts === 2 ? `${iso}-01` : iso;
  const options: Intl.DateTimeFormatOptions =
    parts === 1
      ? { year: "numeric" }
      : parts === 2
        ? { year: "numeric", month: "long" }
        : { year: "numeric", month: "long", day: "numeric" };

  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(
    new Date(`${normalized}T00:00:00Z`),
  );
}

function toAchievement(
  source: AchievementSource,
  locale: AppLocale,
): Achievement {
  return {
    id: source.id,
    category: source.category,
    fileId: source.fileId,
    link: driveLink(source.fileId),
    thumbnail: driveThumbnail(source.fileId),
    icon: source.icon,
    name: pick(source.name, locale),
    institute: source.institute ? pick(source.institute, locale) : "",
    issued: formatIssued(source.issuedISO, locale),
    issuedISO: source.issuedISO ?? "",
    description: pick(source.description, locale),
    skills: [],
    topics: source.topics ? pick(source.topics, locale) : [],
    tools: [],
    outcomes: [],
    credentialId: source.credentialId,
    verifyUrl: source.verifyUrl,
  };
}

export function getAchievements(locale: string): Achievement[] {
  const l = resolveLocale(locale);
  return data
    .map((item) => toAchievement(item, l))
    .sort((a, b) => b.issuedISO.localeCompare(a.issuedISO));
}

export function getAchievement(
  id: string,
  locale: string,
): Achievement | undefined {
  const l = resolveLocale(locale);
  const item = data.find((entry) => entry.id === id);
  return item ? toAchievement(item, l) : undefined;
}
