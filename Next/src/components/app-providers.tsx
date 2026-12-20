"use client"

import * as React from "react"
import { AppProvider } from "@NamelessLiberty/eleuthia-lib/react"
import type { AppSettingsLoader } from "@NamelessLiberty/eleuthia-lib/react"

const settingsLoaders: Record<string, AppSettingsLoader> = {
  minerva: () => import("@NamelessLiberty/minerva-lib/settings"),
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <AppProvider settingsLoaders={settingsLoaders}>{children}</AppProvider>
}
