import { put, head } from "@vercel/blob";

export const BLOB_KEY = "ahp-measurements/measurements.xlsx";

/**
 * Fetch the current Excel file buffer from Vercel Blob.
 * Returns null if the blob does not exist yet.
 */
export async function fetchBlobBuffer(): Promise<Buffer | null> {
  try {
    // head() throws if blob doesn't exist
    const meta = await head(BLOB_KEY, {
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    const res = await fetch(meta.downloadUrl, { cache: "no-store" });
    if (!res.ok) return null;
    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  } catch {
    // Blob not found or token not set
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
