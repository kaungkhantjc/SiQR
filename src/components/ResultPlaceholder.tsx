import { ScanQrCode } from "lucide-react";

/**
 * Placeholder component shown when no QR data is available.
 */
export const ResultPlaceholder = () => (
  <div className="flex flex-col items-center justify-center min-h-64 rounded-xl border-2 border-dashed text-muted-foreground gap-3 p-8 bg-muted/20 animate-in fade-in duration-500">
    <ScanQrCode className="w-12 h-12" />
    <p className="text-sm font-medium text-center">
      QR Code ရလဒ် ဤနေရာတွင် ပေါ်လာပါမည်။
    </p>
  </div>
);
