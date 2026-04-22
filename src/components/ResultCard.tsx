import { type QrStyleOptions } from '@/components/QrStyleEditor';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download } from 'lucide-react';
import { domToPng } from 'modern-screenshot';
import QRCodeStyling from 'qr-code-styling';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ResultCardProps {
  qrData: string;
  licensePlate: string;
  vehicleName: string;
  qrStyle: QrStyleOptions;
}

/**
 * Renders the final high-fidelity QR image with vehicle info and provides download functionality.
 */
export const ResultCard = ({ qrData, licensePlate, vehicleName, qrStyle }: ResultCardProps) => {
  const qrRef = useRef<HTMLDivElement>(null);
  const resultCardRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  /**
   * Initializes and updates the high-quality QR code instance.
   */
  useEffect(() => {
    if (!qrRef.current) return;

    if (!qrCode.current) {
      qrCode.current = new QRCodeStyling({
        width: 1280,
        height: 1280,
        backgroundOptions: {
          color: "transparent"
        },
      });
    }

    qrCode.current.update({
      data: qrData,
      dotsOptions: {
        type: qrStyle.dotsType,
        color: qrStyle.dotsColor,
      },
      cornersSquareOptions: {
        type: qrStyle.cornersSquareType ?? undefined,
        color: qrStyle.cornersSquareColor ?? undefined,
      },
      cornersDotOptions: {
        type: qrStyle.cornersDotType ?? undefined,
        color: qrStyle.cornersDotColor ?? undefined,
      },
      qrOptions: {
        errorCorrectionLevel: qrStyle.errorCorrectionLevel,
      },
    });

    // Clear previous canvas and append the new high-res version
    qrRef.current.innerHTML = "";
    qrCode.current.append(qrRef.current);
  }, [qrData, qrStyle]);

  /**
   * Captures the entire card as a high-resolution PNG for offline use.
   */
  const handleDownload = useCallback(async () => {
    if (!resultCardRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await domToPng(resultCardRef.current, {
        scale: 4,
        quality: 1,
        backgroundColor: "#ffffff",
      });

      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const datetime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

      const link = document.createElement('a');
      link.download = `SiQR__${datetime}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image:', err);
    } finally {
      setIsDownloading(false);
    }
  }, []);

  if (!qrData) return null;

  const plate = licensePlate || "--W/-----";
  const vehicle = vehicleName || "----";

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      <div className="p-1 border-2 rounded-lg border-dashed bg-white">
        <div ref={resultCardRef} className="p-4">
          <Card className="border-border/50 shadow-none overflow-hidden p-5 bg-white">
            <div className="bg-white flex flex-col items-center justify-center">
              <h2 className="text-md font-bold tracking-wider text-black whitespace-nowrap uppercase">
                {plate}
              </h2>

              <div
                ref={qrRef}
                className="mt-3 w-full max-w-75 aspect-square flex items-center justify-center [&>canvas]:max-w-full [&>canvas]:h-auto [&>svg]:max-w-full [&>svg]:h-auto"
              />

              <p className="mt-5 text-md font-bold text-black whitespace-nowrap uppercase">
                {vehicle}
              </p>

              <div className="mt-1 flex flex-col items-center text-sm/relaxed select-none">
                <p className="text-red-600 text-center whitespace-nowrap">
                  ဤ QR code သည် ယဥ်ပိုင်မှုနှင့် သက်ဆိုင်မှုမရှိပါ။
                </p>
                <p className="text-red-600 text-center whitespace-nowrap">
                  ဆီဖြည့်ရန်အတွက်သာ အသုံးပြုရန်။
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Button
        onClick={handleDownload}
        disabled={isDownloading}
        className="w-full"
        size="lg"
      >
        <Download className="size-4 mr-2" />
        {isDownloading ? "Saving..." : "ဓာတ်ပုံအဖြစ် သိမ်းဆည်းရန်"}
      </Button>
    </div>
  );
};
