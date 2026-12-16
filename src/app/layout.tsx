import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StickySurveyBar } from "@/components/StickySurveyBar";
import { GlobalpathAssistant } from "@/components/GlobalpathAssistant";
import { SITE } from "@/data/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B3B5F",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Globalpath Telecom — Fast, reliable Internet Services in Uganda",
    template: "%s · Globalpath Telecom",
  },
  description: SITE.description,
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  verification: {
    google: "dBNELDMb6AM4pBKpEMw16RFpFeRq_fqnZ7agOaaAnSE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <StickySurveyBar />
        <GlobalpathAssistant />
      </body>
    </html>
  );
}
