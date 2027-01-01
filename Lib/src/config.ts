declare const process: { env?: Record<string, string | undefined> }

/**
 * Client-safe metadata allow-listed from root `minerva.json` and inlined via `NEXT_PUBLIC_APP_CONFIG`.
 */
export interface PublicAppMeta {
  id: string
  name: string
  shortName: string
  version: string
  description: string
  gradient: string
}

const fallbackMeta: PublicAppMeta = {
  id: "minerva",
  name: "Minerva",
  shortName: "Mnrv",
  version: "0.1.0",
  description: "Self hosted data collection",
  gradient: "linear-gradient(135deg, #FFF7E6 0%, #F0D084 20%, #C9A227 38%, #5E8A6A 52%, #0F6E7A 64%, #0A3D4D 82%, #051B26 100%)",
}

function readAppMeta(): PublicAppMeta {
  const raw = typeof process !== "undefined" ? process.env?.NEXT_PUBLIC_APP_CONFIG : undefined
  if (!raw) return fallbackMeta
  try {
    const parsed = JSON.parse(raw) as Partial<PublicAppMeta>
    if (parsed.id && parsed.id !== fallbackMeta.id) return fallbackMeta
    return {
      id: parsed.id ?? fallbackMeta.id,
      name: parsed.name ?? fallbackMeta.name,
      shortName: parsed.shortName ?? fallbackMeta.shortName,
      version: parsed.version ?? fallbackMeta.version,
      description: parsed.description ?? fallbackMeta.description,
      gradient: parsed.gradient ?? fallbackMeta.gradient,
    }
  } catch {
    return fallbackMeta
  }
}

export const appMeta: PublicAppMeta = readAppMeta()
