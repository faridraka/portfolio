import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata = {
  title: "Farid Raka | Software Engineer",
  description:
    "Farid Raka is a Software Engineer specializing in Frontend and Fullstack development. Explore projects, skills, and experience in modern web technologies.",
  keywords: [
    "Farid Raka",
    "Software Engineer",
    "Frontend Developer",
    "Fullstack Developer",
    "Next.js Portfolio",
    "React Developer",
    "Web Developer Indonesia",
  ],
  metadataBase: new URL("https://faridraka.dev"),
  openGraph: {
    title: "Farid Raka | Software Engineer",
    description:
      "Software Engineer portfolio showcasing projects, skills, and experience.",
    url: "https://faridraka.dev",
    siteName: "Farid Raka Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Farid Raka Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farid Raka | Software Engineer",
    description:
      "Software Engineer portfolio showcasing modern web development projects.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
        <div className="h-40 w-40 bg-rich-black-9 absolute -top-12 md:translate-x-130 rounded-full blur-[128px]"></div>
      </body>
    </html>
  );
}
