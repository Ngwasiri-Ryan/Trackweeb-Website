import JsBarcode from "jsbarcode";

export function generateBarcodeBlob(trackingCode: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    try {
      JsBarcode(canvas, trackingCode, {
        format: "CODE128",
        width: 2,
        height: 60,
        displayValue: false,
        margin: 8,
      });
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to generate barcode"));
      }, "image/png");
    } catch (err) {
      reject(err);
    }
  });
}

export function downloadBarcodePng(trackingCode: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${trackingCode}-barcode.png`;
  anchor.click();
  URL.revokeObjectURL(url);
}
