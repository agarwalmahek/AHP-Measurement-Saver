import { NextResponse } from "next/server";
import { fetchBlobBuffer } from "@/lib/blob";
import { createNewWorkbook, workbookToBuffer } from "@/lib/excel";

export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Attempt to fetch the saved Excel from Blob
    let buffer = await fetchBlobBuffer();

    // If no file exists yet, return a blank workbook with headers
    if (!buffer) {
      const wb = createNewWorkbook();
      buffer = workbookToBuffer(wb);
    }

    // NextResponse requires BodyInit (Uint8Array, not Node.js Buffer)
    const uint8 = new Uint8Array(buffer);

    return new NextResponse(uint8, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="AHP_Measurements.xlsx"',
        "Content-Length": String(uint8.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch (err: unknown) {
    console.error("[download-excel] Error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
