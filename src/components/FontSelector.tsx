import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
import { fontCatalog, allFonts, getCdnFontUrl } from "@/data/fontCatalog"
import { useCallback } from "react"

const SYSTEM_DEFAULT_VALUE = "__system__"
const STORAGE_KEY = "siqr-font"

// Track which fonts have already had their @font-face injected (module-level singleton)
const loadedFonts = new Set<string>()

/**
 * Injects a @font-face rule into the document for a given font ID.
 * Each font is loaded at most once per session.
 */
export function ensureFontFaceLoaded(fontId: string): string | null {
  const font = allFonts.find(f => f.id === fontId)
  if (!font) return null

  if (!loadedFonts.has(fontId)) {
    const url = getCdnFontUrl(font.filePath)
    const style = document.createElement("style")
    style.textContent = `@font-face { font-family: "${font.cssFamily}"; src: local('${font.displayName}'), url('${url}') format('truetype'); }`
    document.head.appendChild(style)
    loadedFonts.add(fontId)
  }

  return font.cssFamily
}

/**
 * Applies the given font family to the document root via CSS custom properties,
 * ensuring it cascades through --font-sans and --font-heading.
 */
export function applyFontToDocument(fontFamily: string) {
  const root = document.documentElement
  if (fontFamily) {
    const value = `"${fontFamily}", sans-serif`
    root.style.fontFamily = value
    root.style.setProperty("--font-sans", value)
    root.style.setProperty("--font-heading", value)
  } else {
    root.style.fontFamily = ""
    root.style.removeProperty("--font-sans")
    root.style.removeProperty("--font-heading")
  }
}

/** Read persisted font ID from localStorage. */
export function getPersistedFontId(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? SYSTEM_DEFAULT_VALUE
  } catch {
    return SYSTEM_DEFAULT_VALUE
  }
}

/** Persist font ID to localStorage. */
function persistFontId(fontId: string) {
  try {
    if (fontId === SYSTEM_DEFAULT_VALUE) {
      localStorage.removeItem(STORAGE_KEY)
    } else {
      localStorage.setItem(STORAGE_KEY, fontId)
    }
  } catch {
    // Storage unavailable — silently ignore
  }
}

interface FontSelectorProps {
  defaultValue?: string
  onFontChange: (fontFamily: string) => void
}

export function FontSelector({ defaultValue = SYSTEM_DEFAULT_VALUE, onFontChange }: FontSelectorProps) {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value

    if (value === SYSTEM_DEFAULT_VALUE) {
      persistFontId(value)
      onFontChange("")
      return
    }

    const family = ensureFontFaceLoaded(value)
    if (family) {
      persistFontId(value)
      onFontChange(family)
    }
  }, [onFontChange])

  return (
    <NativeSelect className="w-full" defaultValue={defaultValue} onChange={handleChange}>
      <NativeSelectOption value={SYSTEM_DEFAULT_VALUE}>
        System Default
      </NativeSelectOption>

      {fontCatalog.map(category => (
        <NativeSelectOptGroup key={category.key} label={category.title}>
          {category.fonts.map(font => (
            <NativeSelectOption key={font.id} value={font.id}>
              {font.displayName}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  )
}
