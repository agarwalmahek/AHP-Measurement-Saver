import { NextRequest, NextResponse } from "next/server";
import {
  createNewWorkbook,
  parseWorkbook,
  appendMeasurement,
  workbookToBuffer,
  MeasurementEntry,
} from "@/lib/excel";
import { fetchBlobBuffer, uploadBlobBuffer } from "@/lib/blob";

export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as MeasurementEntry;

    // Validate required fields
    if (!body.clientName || !body.particular || !Array.isArray(body.channels) || body.channels.length === 0) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: clientName, particular, channels" },
        { status: 400 }
      );
    }

    // 1. Try to fetch the existing Excel file from Blob storage
    const existingBuffer = await fetchBlobBuffer();

    // 2. Parse or create workbook
    const wb = existingBuffer
      ? parseWorkbook(existingBuffer)
      : createNewWorkbook();

    // 3. Append new measurement rows
    const updatedWb = appendMeasurement(wb, body);

    // 4. Serialize to buffer
    const buffer = workbookToBuffer(updatedWb);

    // 5. Upload back to Blob storage
    await uploadBlobBuffer(buffer);

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("[save-measurement] Error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
