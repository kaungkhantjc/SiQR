import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { RotateCcw, X } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

// --- Types ---

type DotType = "square" | "dots" | "rounded" | "extra-rounded" | "classy" | "classy-rounded"
type CornerSquareType = "square" | "dot" | "extra-rounded"
type CornerDotType = "square" | "dot"
type ErrorCorrectionLevel = "L" | "M" | "Q" | "H"

export interface QrStyleOptions {
  dotsType: DotType
  dotsColor: string
  cornersSquareType: CornerSquareType | null
  cornersSquareColor: string | null
  cornersDotType: CornerDotType | null
  cornersDotColor: string | null
  errorCorrectionLevel: ErrorCorrectionLevel
}

// --- Defaults ---

export const DEFAULT_QR_STYLE: QrStyleOptions = {
  dotsType: "rounded",
  dotsColor: "#000000",
  cornersSquareType: null,
  cornersSquareColor: null,
  cornersDotType: null,
  cornersDotColor: null,
  errorCorrectionLevel: "L",
}

// --- Persistence ---

const STORAGE_KEY = "siqr-qr-style"

export function getPersistedQrStyle(): QrStyleOptions {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_QR_STYLE
    return { ...DEFAULT_QR_STYLE, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_QR_STYLE
  }
}

function persistQrStyle(style: QrStyleOptions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(style))
  } catch {
    // Storage unavailable — silently ignore
  }
}

// --- Select option labels ---

const DOT_STYLE_OPTIONS: { value: DotType; label: string }[] = [
  { value: "square", label: "Square" },
  { value: "dots", label: "Dots" },
  { value: "rounded", label: "Rounded" },
  { value: "extra-rounded", label: "Extra Rounded" },
  { value: "classy", label: "Classy" },
  { value: "classy-rounded", label: "Classy Rounded" },
]

const CORNER_SQUARE_OPTIONS: { value: string; label: string }[] = [
  { value: "__none__", label: "None" },
  { value: "square", label: "Square" },
  { value: "dot", label: "Dot" },
  { value: "extra-rounded", label: "Extra Rounded" },
]

const CORNER_DOT_OPTIONS: { value: string; label: string }[] = [
  { value: "__none__", label: "None" },
  { value: "square", label: "Square" },
  { value: "dot", label: "Dot" },
]

const ERROR_LEVELS: { value: ErrorCorrectionLevel; label: string }[] = [
  { value: "L", label: "Low" },
  { value: "M", label: "Medium" },
  { value: "Q", label: "Quartile" },
  { value: "H", label: "High" },
]

// --- Color swatch (only commits on change, not while picking) ---

function ColorSwatch({
  value,
  onCommit,
}: {
  value: string
  onCommit: (color: string) => void
}) {
  const [localValue, setLocalValue] = useState(value)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Sync local value when prop changes (e.g. reset)
  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setLocalValue(newValue)

    // Clear previous timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    // Debounce the update to the parent state
    timeoutRef.current = setTimeout(() => {
      onCommit(newValue)
    }, 250)
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <input
      type="color"
      value={localValue}
      onChange={handleChange}
      className="w-9 h-9 shrink-0 rounded-md border border-input p-0.5 cursor-pointer bg-muted/30"
    />
  )
}

// --- Main Component ---

interface QrStyleEditorProps {
  value: QrStyleOptions
  onChange: (value: QrStyleOptions) => void
}

export function QrStyleEditor({ value, onChange }: QrStyleEditorProps) {
  const update = useCallback(
    (patch: Partial<QrStyleOptions>) => {
      const next = { ...value, ...patch }
      persistQrStyle(next)
      onChange(next)
    },
    [value, onChange]
  )

  const handleReset = useCallback(() => {
    persistQrStyle(DEFAULT_QR_STYLE)
    onChange(DEFAULT_QR_STYLE)
  }, [onChange])

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle>QR Code ပုံစံရွေးချယ်ရန်</CardTitle>
        <CardAction>
          <Button type="button" variant="ghost" size="sm" onClick={handleReset} className="gap-1.5 text-xs text-muted-foreground">
            <RotateCcw className="w-3 h-3" />
            Reset
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {/* ── Dots Options ── */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Dots</p>
            <div className="flex items-center gap-2">
              <NativeSelect
                className="flex-1"
                value={value.dotsType}
                onChange={(e) => update({ dotsType: e.target.value as DotType })}
              >
                {DOT_STYLE_OPTIONS.map(opt => (
                  <NativeSelectOption key={opt.value} value={opt.value}>
                    {opt.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <ColorSwatch
                value={value.dotsColor}
                onCommit={(color) => update({ dotsColor: color })}
              />
            </div>
          </div>

          {/* ── Corners Square Options ── */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Corners Square</p>
            <div className="flex items-center gap-2">
              <NativeSelect
                className="flex-1"
                value={value.cornersSquareType ?? "__none__"}
                onChange={(e) =>
                  update({ cornersSquareType: e.target.value === "__none__" ? null : (e.target.value as CornerSquareType) })
                }
              >
                {CORNER_SQUARE_OPTIONS.map(opt => (
                  <NativeSelectOption key={opt.value} value={opt.value}>
                    {opt.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <ColorSwatch
                value={value.cornersSquareColor ?? value.dotsColor}
                onCommit={(color) => update({ cornersSquareColor: color })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => update({ cornersSquareColor: null })}
                disabled={value.cornersSquareColor === null}
                className="h-9 w-9 shrink-0"
                title="Reset to dots color"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* ── Corners Dot Options ── */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Corners Dot</p>
            <div className="flex items-center gap-2">
              <NativeSelect
                className="flex-1"
                value={value.cornersDotType ?? "__none__"}
                onChange={(e) =>
                  update({ cornersDotType: e.target.value === "__none__" ? null : (e.target.value as CornerDotType) })
                }
              >
                {CORNER_DOT_OPTIONS.map(opt => (
                  <NativeSelectOption key={opt.value} value={opt.value}>
                    {opt.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <ColorSwatch
                value={value.cornersDotColor ?? value.dotsColor}
                onCommit={(color) => update({ cornersDotColor: color })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => update({ cornersDotColor: null })}
                disabled={value.cornersDotColor === null}
                className="h-9 w-9 shrink-0"
                title="Reset to dots color"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* ── Error Correction Level ── */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Error Correction</p>
            <ToggleGroup
              type="single"
              variant="outline"
              className="w-full grid grid-cols-4"
              value={value.errorCorrectionLevel}
              onValueChange={(v) => {
                if (v) update({ errorCorrectionLevel: v as ErrorCorrectionLevel })
              }}
            >
              {ERROR_LEVELS.map(lvl => (
                <ToggleGroupItem key={lvl.value} value={lvl.value} className="text-xs">
                  {lvl.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
