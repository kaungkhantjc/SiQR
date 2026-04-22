import { Textarea } from "@/components/ui/textarea";

interface TextInputProps {
  /** Current value of the QR data */
  qrData: string;
  /** Callback to update the QR data string */
  setQrData: (val: string) => void;
}

/**
 * Component for manual entry of QR code contents.
 */
export const TextInput = ({ qrData, setQrData }: TextInputProps) => (
  <div className="flex flex-col space-y-2">
    <Textarea
      placeholder="Paste or type QR content here..."
      value={qrData}
      onChange={(e) => setQrData(e.target.value)}
      className="min-h-37.5"
      aria-label="QR text input"
    />
  </div>
);
