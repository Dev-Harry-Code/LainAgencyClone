import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import Topbar from "@/components/Topbar";
import OverlayMenu from "@/components/OverlayMenu";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "LAIN | Website, UI/UX & Branding Agency",
  description:
    "LAIN is a design and technology studio. Website design, UI/UX, branding, app and social media design for brands worldwide.",
  openGraph: {
    title: "LAIN | Website, UI/UX & Branding Agency",
    description:
      "LAIN is a design and technology studio. Website design, UI/UX, branding, app and social media design for brands worldwide.",
    images: ["https://lainagency.com/images/lain-og-image.png"],
    type: "website",
    locale: "en_US",
    siteName: "LAIN",
  },
  twitter: {
    card: "summary_large_image",
    title: "LAIN | Website, UI/UX & Branding Agency",
    description:
      "LAIN is a design and technology studio. Website design, UI/UX, branding, app and social media design for brands worldwide.",
    images: ["https://lainagency.com/images/lain-og-image.png"],
  },
  icons: {
    icon: "/favicons/favicon-32.png",
    apple: "/favicons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Topbar />
          <OverlayMenu />
          {children}
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
