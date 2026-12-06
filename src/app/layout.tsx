import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Yusuf Demirci | Yazılım Mühendisi",
  description:
    "Yusuf Demirci; web ve mobil uygulama geliştirme ile test otomasyonu alanlarında çalışan yazılım mühendisi.",
  keywords:
    "yazılım mühendisi, web geliştirme, mobil uygulama geliştirme, test otomasyonu, React, Next.js, React Native, Selenium, Appium, Postman",
  authors: [{ name: "Yusuf Demirci" }],
  creator: "Yusuf Demirci",
  publisher: "Yusuf Demirci",
  robots: "index, follow",
  // Google Search Console verification
  verification: {
    google: "googleb16400e2a5218364",
  },
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Yusuf Demirci | Yazılım Mühendisi",
    description:
      "Web ve mobil uygulama geliştirme ile test otomasyonu alanlarında çalışan yazılım mühendisi",
    url: siteUrl,
    siteName: "Yusuf Demirci Portfolio",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Yusuf Demirci | Yazılım Mühendisi",
    description: "Web ve mobil uygulama geliştirme, test otomasyonu",
    creator: "@yusufdemirci",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export function generateViewport() {
  return {
    width: "device-width",
    initialScale: 1,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))}catch{}` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Yusuf Demirci",
              url: siteUrl,
              jobTitle: "Yazılım Mühendisi",
              worksFor: {
                "@type": "Organization",
                name: "Freelance",
              },
              knowsAbout: [
                "Software Testing",
                "Test Automation",
                "Web Development",
                "Mobile Application Development",
                "React",
                "Next.js",
                "TypeScript",
                "Selenium",
                "Cypress",
              ],
              sameAs: [
                "https://linkedin.com/in/yusufdemirci",
                "https://github.com/yusufdmrc",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${display.variable} antialiased min-h-screen transition-colors duration-300`}
      >
        <div className="relative flex min-h-screen flex-col">
          <a className="skip-link" href="#main">İçeriğe geç</a>
          <Navigation />
          <main className="flex-1" id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
