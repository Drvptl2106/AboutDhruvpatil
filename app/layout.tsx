import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drvptl2106.github.io/AboutDhruvpatil/";
const title = "Dhruv Patil | Business and Data Analyst";
const description =
  "Dhruv Patil, business and data analyst in Newcastle upon Tyne. Selected work, experience and education.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", url: siteUrl, title, description, siteName: "Dhruv Patil", images: ["og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["og.png"] },
};

// Lets the page use the full screen on phones with a notch / home bar.
export const viewport: Viewport = { viewportFit: "cover" };

// Applies the saved theme before first paint so there's no flash.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

// The greeting intro plays once per browser session; hide it before first
// paint on later loads (see components/Intro.tsx).
const introScript = `try{if(sessionStorage.getItem("intro-seen"))document.documentElement.classList.add("intro-skip")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="intro-running font-sans">{children}</body>
    </html>
  );
}
