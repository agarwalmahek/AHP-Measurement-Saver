import * as XLSX from "xlsx";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface ChannelData {
  channelNumber: number;
  wallHeight: number;
  wallWidth: number;
  channelQty: number;
  channelWidth: number;
}

export interface MeasurementEntry {
  date: string;
  clientName: string;
  clientAddress: string;
  phone: string;
  particular: string;
  channels: ChannelData[];
}

export type ExcelRow = {
  Date: string;
  "Client Name": string;
  "Client Address": string;
  Phone: string;
  Particular: string;
  "Channel #": number;
  "Wall Height (ft)": number;
  "Wall Width (ft)": number;
  "Channel Qty": number;
  "Channel Width": number;
};

// ── Constants ─────────────────────────────────────────────────────────────────

export const HEADERS: (keyof ExcelRow)[] = [
  "Date",
  "Client Name",
  "Client Address",
  "Phone",
  "Particular",
  "Channel #",
  "Wall Height (ft)",
  "Wall Width (ft)",
  "Channel Qty",
  "Channel Width",
];

const SAFFRON_GOLD = "C9A84C";
const HEADER_FONT_COLOR = "3B2A1A";

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Creates a new workbook with a styled header row.
 */
export function createNewWorkbook(): XLSX.WorkBook {
  const wb = XLSX.utils.book_new();
  const ws: XLSX.WorkSheet = {};

  // Write header row with styling
  HEADERS.forEach((header, colIdx) => {
    const cellRef = XLSX.utils.encode_cell({ r: 0, c: colIdx });
    ws[cellRef] = {
      v: header,
      t: "s",
      s: {
        font: { bold: true, color: { rgb: HEADER_FONT_COLOR }, sz: 12 },
        fill: { fgColor: { rgb: SAFFRON_GOLD }, patternType: "solid" },
        alignment: { horizontal: "center", vertical: "center", wrapText: true },
        border: {
          bottom: { style: "medium", color: { rgb: HEADER_FONT_COLOR } },
        },
      },
    };
  });

  ws["!ref"] = XLSX.utils.encode_range({ r: 0, c: 0 }, { r: 0, c: HEADERS.length - 1 });

  // Column widths
  ws["!cols"] = [
    { wch: 14 }, // Date
    { wch: 22 }, // Client Name
    { wch: 30 }, // Client Address
    { wch: 16 }, // Phone
    { wch: 24 }, // Particular
    { wch: 10 }, // Channel #
    { wch: 16 }, // Wall Height
    { wch: 15 }, // Wall Width
    { wch: 13 }, // Channel Qty
    { wch: 14 }, // Channel Width
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Measurements");
  return wb;
}

/**
 * Parses an existing workbook buffer into a WorkBook.
 */
export function parseWorkbook(buffer: Buffer | ArrayBuffer): XLSX.WorkBook {
  return XLSX.read(buffer, { type: "buffer", cellStyles: true });
}

/**
 * Appends measurement rows to an existing workbook and returns the modified workbook.
 */
export function appendMeasurement(wb: XLSX.WorkBook, entry: MeasurementEntry): XLSX.WorkBook {
  const sheetName = wb.SheetNames[0] ?? "Measurements";
  const ws = wb.Sheets[sheetName];

  const range = XLSX.utils.decode_range(ws["!ref"] ?? "A1:J1");
  let nextRow = range.e.r + 1;

  for (const ch of entry.channels) {
    const row: ExcelRow = {
      Date: entry.date,
      "Client Name": entry.clientName,
      "Client Address": entry.clientAddress,
      Phone: entry.phone,
      Particular: entry.particular,
      "Channel #": ch.channelNumber,
      "Wall Height (ft)": ch.wallHeight,
      "Wall Width (ft)": ch.wallWidth,
      "Channel Qty": ch.channelQty,
      "Channel Width": ch.channelWidth,
    };

    HEADERS.forEach((header, colIdx) => {
      const cellRef = XLSX.utils.encode_cell({ r: nextRow, c: colIdx });
      const value = row[header];
      ws[cellRef] = {
        v: value,
        t: typeof value === "number" ? "n" : "s",
        s: {
          alignment: { vertical: "center", wrapText: true },
          // Alternate row shading
          fill:
            nextRow % 2 === 0
              ? { fgColor: { rgb: "FFF8F0" }, patternType: "solid" }
              : { fgColor: { rgb: "FFFFFF" }, patternType: "solid" },
        },
      };
    });
    nextRow++;
  }

  // Update sheet range
  ws["!ref"] = XLSX.utils.encode_range(
    { r: 0, c: 0 },
    { r: nextRow - 1, c: HEADERS.length - 1 }
  );

  return wb;
}

/**
 * Serialises a workbook to a Buffer (xlsx format).
 */
export function workbookToBuffer(wb: XLSX.WorkBook): Buffer {
  const arrayBuffer = XLSX.write(wb, { type: "array", bookType: "xlsx", cellStyles: true });
  return Buffer.from(arrayBuffer);
}
