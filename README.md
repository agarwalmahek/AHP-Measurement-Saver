# Aakarshan Home Plus – Measurement Saver

A professional Next.js 14 web application for recording and managing client measurement data (curtains, blinds, channels) and exporting to Excel (.xlsx).

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (with custom brand tokens)
- **SheetJS / xlsx** — Excel file creation and manipulation
- **Vercel Blob Storage** — persistent cloud storage for the Excel file
- **Google Fonts** — Playfair Display + Lato

---

## Setup & Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your Vercel Blob token:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token_here
```

> **How to get the token:**  
> Vercel Dashboard → Your Project → Storage → Connect a Blob Store → Copy the `BLOB_READ_WRITE_TOKEN`.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment on Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Import on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
2. Vercel auto-detects Next.js — no extra config needed.

### 3. Add Blob Storage

1. In your Vercel project → **Storage** tab → **Create** → **Blob**.
2. Connect it to your project — Vercel auto-injects `BLOB_READ_WRITE_TOKEN`.

### 4. Deploy

```bash
vercel deploy
```

Or push to `main` for automatic deployments.

---

## Project Structure

```
ahp-measurements/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles + Google Fonts
│   └── add/
│       └── page.tsx            # Add Measurement form
│   └── api/
│       ├── save-measurement/
│       │   └── route.ts        # POST: saves measurement to Excel
│       └── download-excel/
│           └── route.ts        # GET: downloads the .xlsx file
├── components/
│   ├── Header.tsx              # Shared header with logo + contact
│   └── Footer.tsx              # Shared footer
├── lib/
│   ├── excel.ts                # Excel workbook utilities (SheetJS)
│   └── blob.ts                 # Vercel Blob fetch/upload helpers
├── public/
│   └── logo.png                # Brand logo
├── tailwind.config.ts          # Brand color tokens
├── vercel.json                 # Vercel deployment config
└── .env.local.example          # Environment variable template
```

---

## Excel File Structure

| Column | Description |
|--------|-------------|
| Date | Entry date |
| Client Name | Customer name |
| Client Address | Customer address |
| Phone | Contact number |
| Particular | Item name (e.g. Living Room Blinds) |
| Channel # | Channel index (1, 2, 3…) |
| Wall Height (ft) | Measured wall height |
| Wall Width (ft) | Measured wall width |
| Channel Qty | Number of channels |
| Channel Width | Width of each channel |

- **One row per channel** — client info is repeated across rows
- **Headers** are styled with saffron-gold background (#C9A84C)
- **Never deleted** — only ever appended

---

## Brand Info

- **Address:** Maharaja Mansion, Kharkai Link Road, Bistupur - 831001
- **Phone:** 8986655533 / 9334800533
- **Email:** aakarshanhomeplus@gmail.com
- **GST:** 20ABQFA9712L1Z8
- **UDYAM:** UDYAM-JH-06-0026526
