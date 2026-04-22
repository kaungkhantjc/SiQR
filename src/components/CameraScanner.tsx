import { ScanQrCode } from 'lucide-react';
import QrScanner from 'qr-scanner';
import { useEffect, useRef, useState } from 'react';

interface CameraScannerProps {
  /** Callback to update the scanned QR data string */
  setQrData: (val: string) => void;
}

/**
 * Live camera scanning component that uses the device camera to read QR codes.
 */
export const CameraScanner = ({ setQrData }: CameraScannerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scannerRef = useRef<QrScanner | null>(null);
  const [isScanned, setIsScanned] = useState(false);

  useEffect(() => {
    if (videoRef.current && !scannerRef.current && !isScanned) {
      // Initialize the scanner with the video element
      scannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          setQrData(result.data);
          setIsScanned(true);
          // Stop and destroy scanner immediately after detection
          scannerRef.current?.stop();
          scannerRef.current?.destroy();
          scannerRef.current = null;
        },
        {
          returnDetailedScanResult: true,
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      );

      // Start camera stream
      scannerRef.current.start().catch((err) => {
        console.error("Camera start error:", err);
      });
    }

    // Cleanup: Stop the scanner and release the camera when the component unmounts
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop();
        scannerRef.current.destroy();
        scannerRef.current = null;
      }
    };
  }, [setQrData, isScanned]);

  return (
    <>
      {!isScanned ? (
        <div className="relative flex flex-col items-center justify-center w-full aspect-square bg-black overflow-hidden rounded-lg shadow-inner">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            muted
            playsInline
          />
        </div>
      ) : (
        <div className="relative flex flex-col items-center justify-center w-full aspect-video">
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/10 animate-in fade-in duration-700">
            <div className="p-3 rounded-full bg-primary/10 text-primary mb-3">
              <ScanQrCode className="w-8 h-8" />
            </div>
            <p className="text-sm font-medium text-foreground/80">Scan ဖတ်ပြီးပါပြီ။</p>
          </div>
        </div>
      )}
    </>
  );
};
