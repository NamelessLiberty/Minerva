"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function MinervaGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Minerva Settings</CardTitle>
        <CardDescription>Configure preferences for Minerva.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Minerva-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

function MinervaNotificationsSettings() {
  return <AppNotificationsSettings appId="minerva" appName="Minerva" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: MinervaGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: MinervaNotificationsSettings,
  },
]

export default settingsTabs
