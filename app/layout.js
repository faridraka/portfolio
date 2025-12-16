import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata = {
  title: "Farid Raka | Software Engineer",
  description: "This my portfolio websie",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
        <div className="h-40 w-40 bg-rich-black-9 absolute -top-12 md:translate-x-130 rounded-full blur-[128px]"></div>
      </body>
    </html>
  );
}
