import { put, list } from "@vercel/blob";

export const BLOB_KEY = "ahp-measurements/measurements.xlsx";

/**
 * Fetch the current Excel file buffer from Vercel Blob.
 * Returns null if the blob does not exist yet.
 */
export async function fetchBlobBuffer(): Promise<Buffer | null> {
  try {
    const { blobs } = await list({
      prefix: BLOB_KEY,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    
    const blob = blobs.find(b => b.pathname === BLOB_KEY);
    if (!blob) {
      console.log(`[fetchBlobBuffer] Blob not found for pathname: ${BLOB_KEY}`);
      return null;
    }

    console.log(`[fetchBlobBuffer] Downloading from: ${blob.downloadUrl}`);
    const res = await fetch(`${blob.downloadUrl}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) {
      console.error(`[fetchBlobBuffer] Failed to download blob: ${res.statusText}`);
      return null;
    }
    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  } catch (err) {
    console.error("[fetchBlobBuffer] Error:", err);
    return null;
  }
}

/**
 * Upload (or overwrite) the Excel file buffer to Vercel Blob.
 */
export async function uploadBlobBuffer(buffer: Buffer): Promise<string> {
  const { url } = await put(BLOB_KEY, buffer, {
    access: "public",
    contentType:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    token: process.env.BLOB_READ_WRITE_TOKEN,
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return url;
}
