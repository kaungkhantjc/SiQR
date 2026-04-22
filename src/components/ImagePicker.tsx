import { Image as ImageIcon } from 'lucide-react';
import QrScanner from 'qr-scanner';
import { useState, type ChangeEvent } from 'react';

interface ImagePickerProps {
  /** Callback to update the scanned QR data string */
  setQrData: (val: string) => void;
}

/**
 * Component for selecting an image from the gallery and scanning it for QR codes.
 */
export const ImagePicker = ({ setQrData }: ImagePickerProps) => {
  const [error, setError] = useState<string>("");

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Attempt to scan the selected image file
      const result = await QrScanner.scanImage(file, { returnDetailedScanResult: true });
      setQrData(result.data);
    } catch (err) {
      setError("No QR code found in the image. Please try another one.");
      console.warn("QR Scan Error:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg bg-muted/50 relative overflow-hidden transition-colors hover:bg-muted/80">
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="absolute inset-0 opacity-0 cursor-pointer z-10"
        aria-label="Upload QR image"
      />
      <ImageIcon className="w-8 h-8 mb-2 opacity-50 pointer-events-none" />
      <p className="text-sm pointer-events-none text-center font-medium">
        Gallery မှ QR ဓာတ်ပုံကို ရွေးပါ
      </p>
      {error && (
        <p className="text-destructive text-xs mt-2 text-center relative z-20 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};
