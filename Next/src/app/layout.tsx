import type { Metadata } from "next";
import appConfig from "../../../minerva.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Minerva",
    template: "Minerva | %s",
  },
  description: "Self hosted data collection",
  applicationName: "Minerva",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Minerva",
    description: "Self hosted data collection",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Minerva" }],
  },
  twitter: {
    card: "summary",
    title: "Minerva",
    description: "Self hosted data collection",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
