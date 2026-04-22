import QrScanner from 'qr-scanner';
import { useEffect, useRef } from 'react';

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

  useEffect(() => {
    if (videoRef.current && !scannerRef.current) {
      // Initialize the scanner with the video element
      scannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          setQrData(result.data);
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
  }, [setQrData]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full aspect-square bg-black overflow-hidden rounded-lg shadow-inner">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
      />
    </div>
  );
};
