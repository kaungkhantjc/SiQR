import { Camera, Image as ImageIcon, ScanQrCode, Text } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

// UI Components
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Domain Components
import { CameraScanner } from '@/components/CameraScanner';
import { FontSelector, applyFontToDocument, ensureFontFaceLoaded, getPersistedFontId } from '@/components/FontSelector';
import { ImagePicker } from '@/components/ImagePicker';
import { QrStyleEditor, getPersistedQrStyle, type QrStyleOptions } from '@/components/QrStyleEditor';
import { ResultCard } from '@/components/ResultCard';
import { ResultPlaceholder } from '@/components/ResultPlaceholder';
import { TextInput } from '@/components/TextInput';

// Lib
import { starsPromise } from '@/lib/github';

/**
 * Main Application Component
 * Handles the orchestration of QR scanning, style customization, and high-fidelity output.
 */
function App() {
  // --- State ---
  const [qrData, setQrData] = useState<string>('');
  const [licensePlate, setLicensePlate] = useState<string>('');
  const [vehicleName, setVehicleName] = useState<string>('');
  const [stars, setStars] = useState<number | null>(null);
  const [persistedFontId] = useState(getPersistedFontId);
  const [qrStyle, setQrStyle] = useState<QrStyleOptions>(getPersistedQrStyle);

  // --- Sticky Pane Logic ---
  const rightPaneRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState("5rem");

  /**
   * Dynamically calculates the sticky 'top' offset.
   * If the content is taller than the viewport, it sticks to the bottom edge.
   */
  useEffect(() => {
    const node = rightPaneRef.current;
    if (!node) return;

    const calculateTop = () => {
      const height = node.offsetHeight;
      const vh = window.innerHeight;

      // Threshold check: if taller than (viewport - header area)
      if (height > vh - 80) {
        setStickyTop(`${vh - height - 42}px`);
      } else {
        setStickyTop("5rem");
      }
    };

    const observer = new ResizeObserver(() => calculateTop());
    observer.observe(node);
    window.addEventListener("resize", calculateTop);
    calculateTop();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", calculateTop);
    };
  }, []);

  // --- Initial Mount / Hydration ---
  useEffect(() => {
    // 1. Restore persisted font preference
    const fontId = getPersistedFontId();
    if (fontId !== "__system__") {
      const family = ensureFontFaceLoaded(fontId);
      if (family) applyFontToDocument(family);
    }

    // 2. Load GitHub stars
    starsPromise.then(setStars);
  }, []);

  // --- Handlers ---
  const handleFontChange = useCallback((family: string) => {
    applyFontToDocument(family);
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-primary/10">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto max-w-6xl px-4 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <ScanQrCode className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">SiQR</span>
          </div>

          <Button variant="outline" size="sm" asChild className="gap-2 font-medium">
            <a href="https://github.com/kaungkhantjc/SiQR" target="_blank" rel="noopener noreferrer">
              <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current">
                <title>GitHub</title>
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span>Star on GitHub</span>
              <span className="h-4 w-px bg-border mx-0.5" />
              <span className="font-mono text-xs tabular-nums text-muted-foreground min-w-4 flex justify-center">
                {stars === null ? <Spinner className="size-3" /> : stars}
              </span>
            </a>
          </Button>
        </div>
      </header>

      {/* Page Content */}
      <main className="mx-auto max-w-6xl px-4 md:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lg:items-start">

          {/* Left Column: Configuration & Inputs */}
          <section className="space-y-6">

            {/* 1. Data Input Strategy */}
            <Card className="overflow-hidden">
              <CardHeader className="bg-muted/30">
                <CardTitle className="text-lg text-foreground">QR Code ထည့်ရန်</CardTitle>
                <CardDescription>ဓာတ်ပုံ၊ ကင်မရာ (သို့) စာသား ဖြင့် QR ဒေတာ ထည့်ပါ။</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Tabs defaultValue="image" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="image" className="text-xs sm:text-sm">
                      <ImageIcon className="mr-2 h-4 w-4" />ဓာတ်ပုံဖြင့်
                    </TabsTrigger>
                    <TabsTrigger value="camera" className="text-xs sm:text-sm">
                      <Camera className="mr-2 h-4 w-4" />Camera ဖြင့်
                    </TabsTrigger>
                    <TabsTrigger value="text" className="text-xs sm:text-sm">
                      <Text className="mr-2 h-4 w-4" />စာသားဖြင့်
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="image" className="mt-0 ring-offset-background focus-visible:outline-none">
                    <ImagePicker setQrData={setQrData} />
                  </TabsContent>
                  <TabsContent value="camera" className="mt-0 ring-offset-background focus-visible:outline-none">
                    <CameraScanner setQrData={setQrData} />
                  </TabsContent>
                  <TabsContent value="text" className="mt-0 ring-offset-background focus-visible:outline-none">
                    <TextInput qrData={qrData} setQrData={setQrData} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* 2. Vehicle Metadata */}
            <Card>
              <CardContent className="space-y-5 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="licensePlate" className="font-semibold text-foreground">လိုင်စင်နံပတ်</Label>
                  <Input
                    id="licensePlate"
                    placeholder="ဥပမာ -12W/12345"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    className="bg-muted/30 focus:bg-background h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleName" className="font-semibold text-foreground">မော်တော်ယဥ် အမျိုးအစား</Label>
                  <Input
                    id="vehicleName"
                    placeholder="ဥပမာ - DAYANG 110"
                    value={vehicleName}
                    onChange={(e) => setVehicleName(e.target.value)}
                    className="bg-muted/30 focus:bg-background h-11"
                  />
                </div>
              </CardContent>
            </Card>

            {/* 3. Global Typography Preference */}
            <Card>
              <CardContent className="space-y-3 pt-6">
                <Label htmlFor="fontSelector" className="font-semibold text-foreground">ဖောင့်ရွေးချယ်ရန်</Label>
                <FontSelector defaultValue={persistedFontId} onFontChange={handleFontChange} />
              </CardContent>
            </Card>

            {/* 4. QR Visual Styling */}
            <QrStyleEditor value={qrStyle} onChange={setQrStyle} />

            {/* Mobile-only Preview (below input forms) */}
            <div className="lg:hidden">
              {qrData
                ? <ResultCard qrData={qrData} licensePlate={licensePlate} vehicleName={vehicleName} qrStyle={qrStyle} />
                : <ResultPlaceholder />
              }
            </div>
          </section>

          {/* Right Column: Live Preview & Export */}
          <aside className="hidden lg:flex lg:self-stretch flex-col">
            <div ref={rightPaneRef} className="sticky transition-[top] duration-300" style={{ top: stickyTop }}>
              {qrData
                ? <ResultCard qrData={qrData} licensePlate={licensePlate} vehicleName={vehicleName} qrStyle={qrStyle} />
                : <ResultPlaceholder />
              }
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default App;
