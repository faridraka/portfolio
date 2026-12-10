export type AppLocale = "en" | "id" | "ja";

type L<T> = Record<AppLocale, T>;
type Localized<T> = T | L<T>;

export type ProjectRole =
  | "cloud"
  | "fullstack"
  | "backend"
  | "frontend"
  | "mobile"
  | "data";

interface ProjectSource {
  id: string;
  role: ProjectRole;
  icon: string;
  year: string;
  title: Localized<string>;
  shortDescription: Localized<string>;
  overview: Localized<string>;
  techStack: string[];
  /**
   * Google Drive file IDs or absolute image URLs.
   * Drive IDs are converted to thumbnail and view links automatically.
   */
  images: string[];
  whatIDid: Localized<string[]>;
  outcomes: Localized<string[]>;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectImage {
  src: string;
  full: string;
  alt: string;
}

export interface Project {
  id: string;
  role: ProjectRole;
  icon: string;
  year: string;
  title: string;
  shortDescription: string;
  overview: string;
  techStack: string[];
  images: ProjectImage[];
  whatIDid: string[];
  outcomes: string[];
  repoUrl?: string;
  liveUrl?: string;
}

const l = <T>(en: T, id: T, ja: T): L<T> => ({ en, id, ja });

function driveLink(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`;
}

function driveThumbnail(fileId: string) {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
}

function isExternal(value: string) {
  return /^https?:\/\//i.test(value);
}

function imageSource(value: string) {
  return isExternal(value) ? value : driveThumbnail(value);
}

function imageLink(value: string) {
  return isExternal(value) ? value : driveLink(value);
}

const data: ProjectSource[] = [
  {
    id: "cloud-observability-stack",
    role: "cloud",
    icon: "i-lucide-cloud",
    year: "2026",
    title: l(
      "Cloud Observability Stack",
      "Stack Observabilitas Cloud",
      "クラウド可観測性スタック",
    ),
    shortDescription: l(
      "Provisioned a monitoring stack that collects metrics, logs, and alerts across containerized services.",
      "Menyediakan stack monitoring untuk mengumpulkan metrik, log, dan alert di seluruh layanan tercontainerisasi.",
      "コンテナ化されたサービス全体でメトリクス・ログ・アラートを収集する監視スタックを構築しました。",
    ),
    overview: l(
      "A personal infrastructure project focused on making distributed systems observable. The stack runs on AWS with Terraform-managed resources, Prometheus for metrics, Loki for logs, and Grafana dashboards for a single operational view.",
      "Proyek infrastruktur pribadi yang berfokus pada observabilitas sistem terdistribusi. Stack ini berjalan di AWS dengan resource yang dikelola Terraform, Prometheus untuk metrik, Loki untuk log, dan dashboard Grafana sebagai satu tampilan operasional.",
      "分散システムを可観測にすることを目的とした個人インフラプロジェクトです。Terraformで管理するAWSリソース上に、メトリクス用のPrometheus、ログ用のLoki、統合ビュー用のGrafanaダッシュボードを構築しました。",
    ),
    techStack: ["AWS", "Terraform", "Docker", "Prometheus", "Grafana", "Loki"],
    images: [
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Cloud+Observability+1",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Cloud+Observability+2",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Cloud+Observability+3",
    ],
    whatIDid: l(
      [
        "Designed the infrastructure as reusable Terraform modules for networking, compute, and monitoring.",
        "Deployed Prometheus, Loki, and Grafana with persistent storage and secure internal access.",
        "Built dashboards and alert rules for service health, CPU and memory pressure, and error rates.",
      ],
      [
        "Merancang infrastruktur sebagai modul Terraform yang dapat digunakan ulang untuk jaringan, komputasi, dan monitoring.",
        "Men-deploy Prometheus, Loki, dan Grafana dengan penyimpanan persisten dan akses internal yang aman.",
        "Membuat dashboard dan aturan alert untuk kesehatan layanan, tekanan CPU dan memori, serta tingkat error.",
      ],
      [
        "ネットワーク、コンピューティング、監視用の再利用可能なTerraformモジュールとしてインフラを設計しました。",
        "永続ストレージと安全な内部アクセスを備えたPrometheus、Loki、Grafanaをデプロイしました。",
        "サービス健全性、CPU・メモリ負荷、エラー率のためのダッシュボードとアラートルールを構築しました。",
      ],
    ),
    outcomes: l(
      [
        "Reduced incident triage time by keeping metrics and logs in one dashboard.",
        "Made the infrastructure reproducible from code in under 15 minutes.",
        "Documented runbooks for common alerts and recovery steps.",
      ],
      [
        "Mempersingkat waktu triage insiden dengan menyatukan metrik dan log dalam satu dashboard.",
        "Membuat infrastruktur dapat direproduksi dari kode dalam waktu kurang dari 15 menit.",
        "Mendokumentasikan runbook untuk alert umum dan langkah pemulihan.",
      ],
      [
        "メトリクスとログを1つのダッシュボードに集約し、インシデントの切り分け時間を短縮しました。",
        "コードから15分以内にインフラを再現できるようにしました。",
        "一般的なアラートと復旧手順のランブックを文書化しました。",
      ],
    ),
  },
  {
    id: "portfolio-platform",
    role: "fullstack",
    icon: "i-lucide-layers",
    year: "2026",
    title: l(
      "Portfolio Platform",
      "Platform Portofolio",
      "ポートフォリオプラットフォーム",
    ),
    shortDescription: l(
      "A multilingual portfolio with a dashboard, achievement timeline, and project case studies.",
      "Portofolio multibahasa dengan dashboard, linimasa pencapaian, dan studi kasus proyek.",
      "ダッシュボード、実績タイムライン、プロジェクト事例を備えた多言語ポートフォリオです。",
    ),
    overview: l(
      "Built with Nuxt 4, Nuxt UI, and Tailwind CSS. Content is localized in English, Indonesian, and Japanese, while a small analytics API and a Drizzle-backed database power the dashboard.",
      "Dibangun dengan Nuxt 4, Nuxt UI, dan Tailwind CSS. Konten dilokalisasi dalam bahasa Inggris, Indonesia, dan Jepang, sementara API analitik kecil dan database berbasis Drizzle menggerakkan dashboard.",
      "Nuxt 4、Nuxt UI、Tailwind CSSで構築しました。コンテンツは英語・インドネシア語・日本語に対応し、小規模な分析APIとDrizzleベースのデータベースがダッシュボードを支えています。",
    ),
    techStack: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Nuxt UI",
      "Tailwind CSS",
      "Drizzle ORM",
      "Neon",
    ],
    images: [
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Portfolio+Platform+1",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Portfolio+Platform+2",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Portfolio+Platform+3",
    ],
    whatIDid: l(
      [
        "Created a reusable design system with shared header, card, and filter components.",
        "Localized navigation and content into three languages.",
        "Added SEO metadata, motion preferences, and accessible interactions.",
      ],
      [
        "Membuat design system yang dapat digunakan ulang dengan komponen header, card, dan filter bersama.",
        "Melokalisasi navigasi dan konten ke dalam tiga bahasa.",
        "Menambahkan metadata SEO, preferensi motion, dan interaksi yang aksesibel.",
      ],
      [
        "共通のヘッダー、カード、フィルターコンポーネントを備えた再利用可能なデザインシステムを作成しました。",
        "ナビゲーションとコンテンツを3言語にローカライズしました。",
        "SEOメタデータ、モーション設定、アクセシブルなインタラクションを追加しました。",
      ],
    ),
    outcomes: l(
      [
        "Achieved a consistent experience across routes and languages.",
        "Kept pages fast with static content and lightweight client-side motion.",
        "Simplified publishing new projects and achievements through typed data sources.",
      ],
      [
        "Menghasilkan pengalaman yang konsisten di seluruh halaman dan bahasa.",
        "Menjaga halaman tetap cepat dengan konten statis dan animasi client-side yang ringan.",
        "Mempermudah publikasi proyek dan pencapaian baru melalui sumber data yang bertipe.",
      ],
      [
        "ルートと言語をまたいで一貫した体験を実現しました。",
        "静的コンテンツと軽量なクライアントサイドモーションでページを高速に保ちました。",
        "型付きデータソースにより、新しいプロジェクトや実績の公開を簡素化しました。",
      ],
    ),
  },
  {
    id: "seeds-backend-api",
    role: "backend",
    icon: "i-lucide-server",
    year: "2026",
    title: l(
      "Seeds Backend API",
      "API Backend Seeds",
      "Seeds バックエンド API",
    ),
    shortDescription: l(
      "Extended a Go backend for financial products with gRPC endpoints and cleaner service boundaries.",
      "Mengembangkan backend Go untuk produk finansial dengan endpoint gRPC dan batas layanan yang lebih rapi.",
      "金融プロダクト向けのGoバックエンドを、gRPCエンドポイントと整理されたサービス境界で拡張しました。",
    ),
    overview: l(
      "Worked on an existing backend built with Go, gRPC, PostgreSQL, and Bun ORM. The project focused on adding product features, refactoring hard-to-maintain endpoints, and improving reliability in production.",
      "Bekerja pada backend yang sudah ada dengan Go, gRPC, PostgreSQL, dan Bun ORM. Proyek ini berfokus pada penambahan fitur produk, refactoring endpoint yang sulit dipelihara, dan peningkatan keandalan di production.",
      "Go、gRPC、PostgreSQL、Bun ORMで構築された既存バックエンドに取り組みました。プロダクト機能の追加、保守しにくいエンドポイントのリファクタリング、本番環境の信頼性向上に注力しました。",
    ),
    techStack: ["Go", "gRPC", "PostgreSQL", "Bun ORM", "Docker"],
    images: [
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Seeds+Backend+API+1",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Seeds+Backend+API+2",
    ],
    whatIDid: l(
      [
        "Implemented new API features and extended existing endpoints based on product requirements.",
        "Refactored legacy handlers into smaller, testable services.",
        "Debugged production issues and reviewed changes with the engineering team.",
      ],
      [
        "Mengimplementasikan fitur API baru dan memperluas endpoint yang ada berdasarkan kebutuhan produk.",
        "Melakukan refactoring handler legacy menjadi layanan yang lebih kecil dan mudah diuji.",
        "Men-debug masalah production dan meninjau perubahan bersama tim engineering.",
      ],
      [
        "プロダクト要件に基づいて新しいAPI機能を実装し、既存エンドポイントを拡張しました。",
        "レガシーなハンドラーを小さくテストしやすいサービスにリファクタリングしました。",
        "本番環境の問題をデバッグし、エンジニアリングチームと変更をレビューしました。",
      ],
    ),
    outcomes: l(
      [
        "Delivered features that supported new product requirements.",
        "Improved readability and maintainability of the backend codebase.",
        "Reduced time spent tracing recurring production issues.",
      ],
      [
        "Menyampaikan fitur yang mendukung kebutuhan produk baru.",
        "Meningkatkan keterbacaan dan kemudahan pemeliharaan basis kode backend.",
        "Mengurangi waktu penelusuran masalah production yang berulang.",
      ],
      [
        "新しいプロダクト要件を支える機能を提供しました。",
        "バックエンドコードベースの可読性と保守性を向上させました。",
        "繰り返し発生する本番環境の問題の調査時間を短縮しました。",
      ],
    ),
  },
  {
    id: "event-registration-platform",
    role: "fullstack",
    icon: "i-lucide-layers",
    year: "2025",
    title: l(
      "Event Registration Platform",
      "Platform Registrasi Acara",
      "イベント登録プラットフォーム",
    ),
    shortDescription: l(
      "An end-to-end registration flow for campus events with ticketing, email confirmations, and admin reporting.",
      "Alur registrasi menyeluruh untuk acara kampus dengan tiket, konfirmasi email, dan laporan admin.",
      "チケット、メール確認、管理者レポートを備えたキャンパスイベント向けの登録フローです。",
    ),
    overview: l(
      "A fullstack project that handles event publishing, attendee registration, ticket generation, and check-in. The frontend is built with Vue and the API runs on Node.js with PostgreSQL.",
      "Proyek fullstack yang menangani publikasi acara, registrasi peserta, pembuatan tiket, dan check-in. Frontend dibangun dengan Vue dan API berjalan di Node.js dengan PostgreSQL.",
      "イベント公開、参加者登録、チケット生成、チェックインを扱うフルスタックプロジェクトです。フロントエンドはVue、APIはNode.jsとPostgreSQLで動作します。",
    ),
    techStack: [
      "Vue 3",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
    ],
    images: [
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Event+Registration+1",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Event+Registration+2",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Event+Registration+3",
    ],
    whatIDid: l(
      [
        "Designed the database schema for events, tickets, and attendance.",
        "Built the registration and check-in flow with validation and email notifications.",
        "Created an admin dashboard for capacity, attendance, and export reports.",
      ],
      [
        "Merancang skema database untuk acara, tiket, dan kehadiran.",
        "Membangun alur registrasi dan check-in dengan validasi dan notifikasi email.",
        "Membuat dashboard admin untuk kapasitas, kehadiran, dan laporan ekspor.",
      ],
      [
        "イベント、チケット、出席のためのデータベーススキーマを設計しました。",
        "バリデーションとメール通知を備えた登録・チェックインフローを構築しました。",
        "定員、出席状況、エクスポートレポートの管理者ダッシュボードを作成しました。",
      ],
    ),
    outcomes: l(
      [
        "Replaced manual spreadsheets with a single registration workflow.",
        "Gave organizers real-time visibility into capacity and attendance.",
        "Reduced duplicate registrations through server-side validation.",
      ],
      [
        "Menggantikan spreadsheet manual dengan satu alur registrasi.",
        "Memberikan penyelenggara visibilitas real-time atas kapasitas dan kehadiran.",
        "Mengurangi registrasi ganda melalui validasi di sisi server.",
      ],
      [
        "手作業のスプレッドシートを単一の登録ワークフローに置き換えました。",
        "主催者が定員と出席状況をリアルタイムで把握できるようにしました。",
        "サーバーサイドバリデーションにより重複登録を削減しました。",
      ],
    ),
  },
  {
    id: "finance-dashboard",
    role: "frontend",
    icon: "i-lucide-monitor",
    year: "2025",
    title: l(
      "Personal Finance Dashboard",
      "Dashboard Keuangan Pribadi",
      "個人財務ダッシュボード",
    ),
    shortDescription: l(
      "A responsive dashboard for tracking spending, budgets, and monthly trends with clear visualizations.",
      "Dashboard responsif untuk melacak pengeluaran, anggaran, dan tren bulanan dengan visualisasi yang jelas.",
      "支出、予算、月次トレンドをわかりやすく可視化するレスポンシブなダッシュボードです。",
    ),
    overview: l(
      "A frontend-focused project exploring data visualization and interaction design. It turns transaction data into budget progress, category breakdowns, and monthly trends.",
      "Proyek yang berfokus pada frontend untuk mengeksplorasi visualisasi data dan desain interaksi. Data transaksi diubah menjadi progres anggaran, rincian kategori, dan tren bulanan.",
      "データ可視化とインタラクションデザインを探求するフロントエンド中心のプロジェクトです。取引データを予算の進捗、カテゴリ別内訳、月次トレンドに変換します。",
    ),
    techStack: ["Vue 3", "TypeScript", "Chart.js", "Tailwind CSS", "Pinia"],
    images: [
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Finance+Dashboard+1",
      "https://placehold.co/1600x900/18181b/ffffff/png?text=Finance+Dashboard+2",
    ],
    whatIDid: l(
      [
        "Designed the information hierarchy and responsive layout for desktop and mobile.",
        "Built reusable chart and summary components with accessible labels.",
        "Added local-first persistence and import/export for transaction data.",
      ],
      [
        "Merancang hierarki informasi dan tata letak responsif untuk desktop dan mobile.",
        "Membangun komponen chart dan ringkasan yang dapat digunakan ulang dengan label aksesibel.",
        "Menambahkan penyimpanan local-first serta impor/ekspor data transaksi.",
      ],
      [
        "デスクトップとモバイル向けの情報階層とレスポンシブレイアウトを設計しました。",
        "アクセシブルなラベルを備えた再利用可能なチャートとサマリーコンポーネントを構築しました。",
        "ローカルファーストの永続化と取引データのインポート・エクスポートを追加しました。",
      ],
    ),
    outcomes: l(
      [
        "Made monthly spending patterns understandable at a glance.",
        "Kept the interface usable on small screens without losing data density.",
        "Created a reusable component set for future data-heavy pages.",
      ],
      [
        "Membuat pola pengeluaran bulanan mudah dipahami dalam sekali lihat.",
        "Menjaga antarmuka tetap nyaman digunakan di layar kecil tanpa mengurangi kepadatan data.",
        "Membuat set komponen yang dapat digunakan ulang untuk halaman berat data berikutnya.",
      ],
      [
        "月々の支出パターンを一目で理解できるようにしました。",
        "データ密度を保ちながら、小さな画面でも使いやすいインターフェースを維持しました。",
        "今後のデータ中心ページ向けに再利用可能なコンポーネントセットを作成しました。",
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

function toProject(source: ProjectSource, locale: AppLocale): Project {
  const title = pick(source.title, locale);

  return {
    id: source.id,
    role: source.role,
    icon: source.icon,
    year: source.year,
    title,
    shortDescription: pick(source.shortDescription, locale),
    overview: pick(source.overview, locale),
    techStack: source.techStack,
    images: source.images.map((image, index) => ({
      src: imageSource(image),
      full: imageLink(image),
      alt: `${title} — ${index + 1}`,
    })),
    whatIDid: pick(source.whatIDid, locale),
    outcomes: pick(source.outcomes, locale),
    repoUrl: source.repoUrl,
    liveUrl: source.liveUrl,
  };
}

export function getProjects(locale: string): Project[] {
  const activeLocale = resolveLocale(locale);

  return data
    .map((item) => toProject(item, activeLocale))
    .sort(
      (a, b) =>
        b.year.localeCompare(a.year) || a.title.localeCompare(b.title),
    );
}

export function getProject(id: string, locale: string): Project | undefined {
  const activeLocale = resolveLocale(locale);
  const item = data.find((entry) => entry.id === id);
  return item ? toProject(item, activeLocale) : undefined;
}
