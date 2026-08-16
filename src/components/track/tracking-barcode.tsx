import { Download, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { downloadBarcodePng, generateBarcodeBlob } from "@/lib/barcode";

export function TrackingBarcode({ trackingCode }: { trackingCode: string }) {
  const [barcodeSrc, setBarcodeSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    setLoading(true);
    setFailed(false);
    setBarcodeSrc(null);

    generateBarcodeBlob(trackingCode)
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setBarcodeSrc(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [trackingCode]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const blob = await generateBarcodeBlob(trackingCode);
      downloadBarcodePng(trackingCode, blob);
    } catch {
      setFailed(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mt-4 rounded-lg border border-border bg-secondary/50 p-4">
      <p className="text-center text-[0.65rem] font-semibold tracking-widest text-muted-foreground uppercase">
        Shipment barcode
      </p>

      <div className="mt-3 flex min-h-[72px] items-center justify-center rounded-md border border-border/80 bg-background px-3 py-2">
        {loading && <Loader2 className="size-6 animate-spin text-muted-foreground" aria-hidden />}
        {!loading && failed && (
          <p className="text-xs text-muted-foreground">Barcode unavailable</p>
        )}
        {!loading && !failed && barcodeSrc && (
          <img
            src={barcodeSrc}
            alt={`Barcode for ${trackingCode}`}
            className="max-h-14 w-full max-w-[280px] object-contain"
          />
        )}
      </div>

      <p className="mt-2 text-center font-mono text-xs font-semibold tracking-wider text-foreground">
        {trackingCode}
      </p>
      <p className="mt-1 text-center text-[0.65rem] text-muted-foreground">
        Scan to look up this shipment
      </p>

      {!failed && barcodeSrc && (
        <button
          type="button"
          onClick={() => void handleDownload()}
          disabled={downloading}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent disabled:opacity-60"
        >
          {downloading ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Download className="size-3.5" />
          )}
          Download barcode
        </button>
      )}
    </div>
  );
}
