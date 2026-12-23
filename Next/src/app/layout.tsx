import { readFileSync } from "node:fs"
import { Suspense } from "react"
import type { Metadata } from "next"
import { AppMenu, UserMenu } from "@NamelessLiberty/eleuthia-lib/react"
import { AppProviders } from "../components/app-providers"
import { AppSidebar, AppSidebarProvider, LanguageProvider, SidebarInset, ThemeProvider } from "@NamelessLiberty/hephaestus"
import { sidebarConfig } from "../config/sidebar"
import "./globals.css"

const appConfig = JSON.parse(readFileSync("../minerva.json", "utf-8")) as {
  next: { port: number }
}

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
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="amoled" suppressHydrationWarning className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <LanguageProvider>
            <AppProviders isDev={Bun.env.BUN_ENV === "development"}>
              <AppSidebarProvider initialConfig={sidebarConfig}>
                <Suspense>
                  <AppSidebar
                    header={<AppMenu currentAppId="minerva" />}
                    footer={<UserMenu />}
                    hiddenRoutes={["/login", "/register", "/oauth"]}
                  />
                </Suspense>
                <SidebarInset>{children}</SidebarInset>
              </AppSidebarProvider>
            </AppProviders>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
