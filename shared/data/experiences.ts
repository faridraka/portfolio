export type AppLocale = "en" | "id" | "ja";

type L10n = Record<AppLocale, string>;

interface ExperiencePointSource {
  label: L10n;
  text: L10n;
}

interface ExperienceSource {
  icon: string;
  role: L10n;
  company: L10n;
  location: L10n;
  period: L10n;
  type: L10n;
  points: ExperiencePointSource[];
}

export interface ExperiencePoint {
  label: string;
  text: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  icon: string;
  points: ExperiencePoint[];
}

const data: ExperienceSource[] = [
  {
    icon: "i-lucide-server-cog",
    role: {
      en: "Backend Engineer (Internship)",
      id: "Backend Engineer (Magang)",
      ja: "バックエンドエンジニア（インターン）",
    },
    company: {
      en: "PT Benih Investasi Teknologi",
      id: "PT Benih Investasi Teknologi",
      ja: "PT Benih Investasi Teknologi",
    },
    location: {
      en: "Jakarta, Indonesia · Remote",
      id: "Jakarta, Indonesia · Remote",
      ja: "インドネシア、ジャカルタ · リモート",
    },
    period: {
      en: "April 2026 – July 2026",
      id: "April 2026 – Juli 2026",
      ja: "2026年4月 – 2026年7月",
    },
    type: { en: "Internship", id: "Magang", ja: "インターン" },
    points: [
      {
        label: {
          en: "API Development",
          id: "Pengembangan API",
          ja: "API開発",
        },
        text: {
          en: "Product requirements called for new backend capabilities, so I was assigned to develop features and extend existing endpoints. I built them in Golang using gRPC, PostgreSQL, and Bun ORM, which delivered features that supported product needs and improved system functionality.",
          id: "Kebutuhan produk menuntut kemampuan backend baru, sehingga saya ditugaskan mengembangkan fitur dan memperluas endpoint yang ada. Saya membangunnya dengan Golang, gRPC, PostgreSQL, dan Bun ORM, sehingga fitur yang dihasilkan mendukung kebutuhan produk dan meningkatkan fungsionalitas sistem.",
          ja: "プロダクト要件により新しいバックエンド機能が必要となり、機能開発と既存エンドポイントの拡張を担当しました。Golang、gRPC、PostgreSQL、Bun ORMで実装し、プロダクトのニーズを支えるとともにシステムの機能向上に貢献しました。",
        },
      },
      {
        label: {
          en: "Code Refactoring",
          id: "Refactoring Kode",
          ja: "コードのリファクタリング",
        },
        text: {
          en: "Existing API endpoints were hard to read and maintain, so I refactored them with a cleaner structure and clearer logic. This improved readability, maintainability, and backend performance.",
          id: "Endpoint API yang ada sulit dibaca dan dipelihara, sehingga saya melakukan refactoring dengan struktur yang lebih rapi dan logika yang lebih jelas. Hasilnya, keterbacaan, kemudahan pemeliharaan, dan performa backend meningkat.",
          ja: "既存のAPIエンドポイントは読みにくく保守しづらかったため、構造を整理しロジックを明確にしてリファクタリングしました。その結果、可読性、保守性、バックエンドの性能が向上しました。",
        },
      },
      {
        label: {
          en: "Debugging & Collaboration",
          id: "Debugging & Kolaborasi",
          ja: "デバッグと協働",
        },
        text: {
          en: "Production issues needed fast, reliable fixes, so I worked with the engineering team on debugging and code reviews. By tracing root causes and reviewing implementation details together, we delivered dependable backend solutions.",
          id: "Masalah di production membutuhkan perbaikan yang cepat dan andal, sehingga saya bekerja sama dengan tim engineering dalam debugging dan code review. Dengan menelusuri akar masalah dan meninjau detail implementasi bersama, kami menghasilkan solusi backend yang dapat diandalkan.",
          ja: "本番環境の問題には迅速で確実な修正が求められたため、エンジニアリングチームとデバッグやコードレビューに取り組みました。根本原因の調査と実装内容の確認を共同で行い、信頼できるバックエンドソリューションを提供しました。",
        },
      },
    ],
  },
  {
    icon: "i-lucide-folder-code",
    role: {
      en: "Self-Directed Developer",
      id: "Developer Mandiri",
      ja: "独学の開発者",
    },
    company: {
      en: "Independent Projects (Full Stack)",
      id: "Proyek Independen (Full Stack)",
      ja: "個人プロジェクト（フルスタック）",
    },
    location: { en: "Indonesia", id: "Indonesia", ja: "インドネシア" },
    period: {
      en: "November 2025 – February 2026",
      id: "November 2025 – Februari 2026",
      ja: "2025年11月 – 2026年2月",
    },
    type: { en: "Personal", id: "Pribadi", ja: "個人" },
    points: [
      {
        label: {
          en: "Backend Security",
          id: "Keamanan Backend",
          ja: "バックエンドセキュリティ",
        },
        text: {
          en: "I wanted to learn production-grade API practices, so I built a Subscription Management System API with Node.js, Express.js, MongoDB, and JWT. It includes rate limiting and bot protection (Arcjet, Upstash), automated email reminders, global error handling, and Swagger UI documentation.",
          id: "Saya ingin mempelajari praktik API tingkat production, sehingga saya membangun API Subscription Management System dengan Node.js, Express.js, MongoDB, dan JWT. API ini mencakup rate limiting dan perlindungan bot (Arcjet, Upstash), pengingat email otomatis, penanganan error global, dan dokumentasi Swagger UI.",
          ja: "本番水準のAPIの実践を学ぶため、Node.js、Express.js、MongoDB、JWTでサブスクリプション管理システムのAPIを構築しました。レート制限とボット対策（Arcjet、Upstash）、メールの自動リマインダー、グローバルなエラーハンドリング、Swagger UIドキュメントを備えています。",
        },
      },
      {
        label: {
          en: "AI Integration",
          id: "Integrasi AI",
          ja: "AI連携",
        },
        text: {
          en: "I aimed to automate UI design workflows, so I built UIUXMock, an AI-powered mockup generator using Next.js, TypeScript, the OpenAI API, Drizzle ORM on Neon DB, and Clerk authentication. It includes route protection and free/paid access control.",
          id: "Saya ingin mengotomatiskan alur kerja desain UI, sehingga saya membangun UIUXMock, generator mockup berbasis AI dengan Next.js, TypeScript, OpenAI API, Drizzle ORM di Neon DB, dan autentikasi Clerk. Aplikasi ini mencakup proteksi route dan kontrol akses gratis/berbayar.",
          ja: "UIデザインのワークフローを自動化するため、Next.js、TypeScript、OpenAI API、Neon DB上のDrizzle ORM、Clerk認証を使い、AIによるモックアップ生成ツールUIUXMockを構築しました。ルート保護と無料・有料のアクセス制御を備えています。",
        },
      },
      {
        label: {
          en: "Mobile Development",
          id: "Pengembangan Mobile",
          ja: "モバイル開発",
        },
        text: {
          en: "To practice scalable front-end architecture, I built MovieFlix with React Native, Expo Router, Appwrite, and the TMDB API. It uses reusable components and custom data-fetching hooks.",
          id: "Untuk melatih arsitektur front-end yang skalabel, saya membangun MovieFlix dengan React Native, Expo Router, Appwrite, dan TMDB API. Aplikasi ini menggunakan komponen yang dapat dipakai ulang dan custom hook untuk pengambilan data.",
          ja: "拡張性のあるフロントエンド設計を実践するため、React Native、Expo Router、Appwrite、TMDB APIでMovieFlixを構築しました。再利用可能なコンポーネントとデータ取得用のカスタムフックを使用しています。",
        },
      },
    ],
  },
  {
    icon: "i-lucide-network",
    role: {
      en: "Network Engineer (Internship)",
      id: "Network Engineer (Magang)",
      ja: "ネットワークエンジニア（インターン）",
    },
    company: {
      en: "PT. Buana Visualnet Sentra",
      id: "PT. Buana Visualnet Sentra",
      ja: "PT. Buana Visualnet Sentra",
    },
    location: {
      en: "Jambi, Indonesia",
      id: "Jambi, Indonesia",
      ja: "インドネシア、ジャンビ",
    },
    period: {
      en: "January 2023 – March 2023",
      id: "Januari 2023 – Maret 2023",
      ja: "2023年1月 – 2023年3月",
    },
    type: { en: "Internship", id: "Magang", ja: "インターン" },
    points: [
      {
        label: {
          en: "Fiber Optic Installation",
          id: "Instalasi Fiber Optik",
          ja: "光ファイバーの敷設",
        },
        text: {
          en: "Fiber to the Home (FTTH) work needed efficient, high-quality connections, so I carried out cable splicing consistently with splicing tools. This improved operational efficiency by up to 70%.",
          id: "Pekerjaan Fiber to the Home (FTTH) membutuhkan koneksi yang efisien dan berkualitas, sehingga saya melakukan penyambungan kabel secara konsisten dengan alat splicing. Hal ini meningkatkan efisiensi operasional hingga 70%.",
          ja: "FTTH（Fiber to the Home）の作業では効率的で高品質な接続が求められたため、融着工具を用いたケーブルの融着接続を一貫して行いました。これにより作業効率が最大70%向上しました。",
        },
      },
      {
        label: {
          en: "Network Analysis",
          id: "Analisis Jaringan",
          ja: "ネットワーク分析",
        },
        text: {
          en: "Signal loss was a concern in setups using splitters, so I analyzed optical fiber attenuation in those configurations. The analysis helped identify the causes of signal degradation.",
          id: "Kehilangan sinyal menjadi perhatian pada konfigurasi yang memakai splitter, sehingga saya menganalisis atenuasi serat optik pada konfigurasi tersebut. Analisis ini membantu mengidentifikasi penyebab penurunan sinyal.",
          ja: "スプリッターを使用する構成で信号損失が懸念されたため、その構成における光ファイバーの減衰を分析しました。この分析により、信号劣化の原因の特定に役立ちました。",
        },
      },
      {
        label: {
          en: "Troubleshooting",
          id: "Troubleshooting",
          ja: "トラブルシューティング",
        },
        text: {
          en: "Technical faults threatened service quality, so I identified, diagnosed, and resolved them. This kept network performance and reliability at an optimal level.",
          id: "Gangguan teknis mengancam kualitas layanan, sehingga saya mengidentifikasi, mendiagnosis, dan menyelesaikannya. Hal ini menjaga performa dan keandalan jaringan tetap optimal.",
          ja: "技術的な障害がサービス品質を脅かしていたため、障害の特定、診断、解決を行いました。これによりネットワークの性能と信頼性を最適な状態に保ちました。",
        },
      },
    ],
  },
];

export function getExperiences(locale: string): Experience[] {
  const l: AppLocale = locale === "id" || locale === "ja" ? locale : "en";

  return data.map((item) => ({
    icon: item.icon,
    role: item.role[l],
    company: item.company[l],
    location: item.location[l],
    period: item.period[l],
    type: item.type[l],
    points: item.points.map((p) => ({
      label: p.label[l],
      text: p.text[l],
    })),
  }));
}
