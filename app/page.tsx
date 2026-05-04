"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function HomePage() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await fetch("/api/download-excel");
      if (!response.ok) throw new Error("Download failed");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "AHP_Measurements.xlsx";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("Could not download the file. It may not exist yet.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* Decorative top accent */}
        <div className="w-16 h-1 bg-saffron rounded-full mb-8" />

        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-deep-brown text-center mb-4 leading-tight">
          Measurement{" "}
          <span className="text-saffron">Saver</span>
        </h2>
        <p className="text-medium-brown text-center max-w-md mb-12 font-lato text-lg leading-relaxed">
          Record, store, and download client measurement data in a structured Excel sheet — instantly.
        </p>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          {/* Add Measurement Card */}
          <Link href="/add" className="group">
            <div className="card border border-saffron/20 hover:border-saffron/60 transition-all duration-300 hover:shadow-warm-lg cursor-pointer group-hover:-translate-y-1 h-full">
              <div className="flex flex-col items-center text-center gap-4 py-4">
                <div className="w-16 h-16 rounded-2xl bg-saffron/10 flex items-center justify-center group-hover:bg-saffron/20 transition-colors">
                  <svg className="w-8 h-8 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-bold text-deep-brown mb-2">Add New Measurement</h3>
                  <p className="text-medium-brown text-sm font-lato">Record a new client&apos;s window or blind measurements</p>
                </div>
                <span className="btn-primary w-full mt-2 text-center block">
                  Start Measuring
                </span>
              </div>
            </div>
          </Link>

          {/* Download Excel Card */}
          <div
            className="card border border-saffron/20 hover:border-saffron/60 transition-all duration-300 hover:shadow-warm-lg cursor-pointer hover:-translate-y-1 h-full"
            onClick={handleDownload}
          >
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <div className="w-16 h-16 rounded-2xl bg-saffron/10 flex items-center justify-center hover:bg-saffron/20 transition-colors">
                <svg className="w-8 h-8 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold text-deep-brown mb-2">View Excel Sheet</h3>
                <p className="text-medium-brown text-sm font-lato">Download the complete measurements spreadsheet</p>
              </div>
              <button
                className="btn-secondary w-full mt-2 flex items-center justify-center gap-2"
                disabled={downloading}
              >
                {downloading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Downloading...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download .xlsx
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats hint */}
        <div className="mt-12 flex items-center gap-2 text-medium-brown/60 text-sm font-lato">
          <svg className="w-4 h-4 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          All data is stored persistently and never lost
        </div>
      </main>

      <Footer />
    </div>
  );
}
