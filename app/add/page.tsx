"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface ChannelRow {
  id: number;
  wallHeight: string;
  wallWidth: string;
  channelQty: string;
  channelWidth: string;
}

const today = () => new Date().toISOString().split("T")[0];

function Toast({ message, type }: { message: string; type: "success" | "error" }) {
  return (
    <div
      className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-warm-lg font-lato text-sm font-bold flex items-center gap-3 animate-fade-in-down ${
        type === "success"
          ? "bg-green-50 text-green-800 border border-green-200"
          : "bg-red-50 text-red-800 border border-red-200"
      }`}
    >
      {type === "success" ? (
        <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
      {message}
    </div>
  );
}

let channelCounter = 1;

export default function AddMeasurementPage() {
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [particular, setParticular] = useState("");
  const [date, setDate] = useState(today());
  const [channels, setChannels] = useState<ChannelRow[]>([
    { id: channelCounter++, wallHeight: "", wallWidth: "", channelQty: "", channelWidth: "" },
  ]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const addChannel = useCallback(() => {
    setChannels((prev) => [
      ...prev,
      { id: channelCounter++, wallHeight: "", wallWidth: "", channelQty: "", channelWidth: "" },
    ]);
  }, []);

  const removeChannel = useCallback((id: number) => {
    setChannels((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateChannel = useCallback((id: number, field: keyof ChannelRow, value: string) => {
    setChannels((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  }, []);

  const handleSave = async () => {
    // Basic validation
    if (!clientName.trim()) return showToast("Client name is required.", "error");
    if (!particular.trim()) return showToast("Particular / Item name is required.", "error");
    if (channels.length === 0) return showToast("Add at least one channel measurement.", "error");

    for (let i = 0; i < channels.length; i++) {
      const c = channels[i];
      if (!c.wallHeight || !c.wallWidth) {
        return showToast(`Channel ${i + 1}: Wall Height and Width are required.`, "error");
      }
    }

    setSaving(true);
    try {
      const payload = {
        date,
        clientName: clientName.trim(),
        clientAddress: clientAddress.trim(),
        phone: phone.trim(),
        particular: particular.trim(),
        channels: channels.map((c, idx) => ({
          channelNumber: idx + 1,
          wallHeight: parseFloat(c.wallHeight) || 0,
          wallWidth: parseFloat(c.wallWidth) || 0,
          channelQty: parseFloat(c.channelQty) || 0,
          channelWidth: parseFloat(c.channelWidth) || 0,
        })),
      };

      const res = await fetch("/api/save-measurement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to save");

      showToast("Measurement saved successfully! ✓", "success");

      // Reset form
      setClientName("");
      setClientAddress("");
      setPhone("");
      setParticular("");
      setDate(today());
      setChannels([{ id: channelCounter++, wallHeight: "", wallWidth: "", channelQty: "", channelWidth: "" }]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      showToast(message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {toast && <Toast message={toast.message} type={toast.type} />}
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10">
        {/* Page Title */}
        <div className="mb-8 flex items-center gap-4">
          <Link href="/" className="text-saffron hover:text-saffron-dark transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h2 className="font-playfair text-3xl font-bold text-deep-brown">Add New Measurement</h2>
            <p className="text-medium-brown text-sm font-lato mt-1">Fill in client and channel details below</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Client Information Card */}
          <div className="card border border-saffron/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-saffron/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-playfair text-xl font-bold text-deep-brown">Client Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="label" htmlFor="clientName">Client Name *</label>
                <input
                  id="clientName"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Ramesh Sharma"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>
              <div>
                <label className="label" htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="text"
                  className="input-field"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label className="label" htmlFor="clientAddress">Client Address</label>
                <textarea
                  id="clientAddress"
                  className="input-field resize-none"
                  rows={2}
                  placeholder="e.g. 12 MG Road, Bistupur, Jamshedpur"
                  value={clientAddress}
                  onChange={(e) => setClientAddress(e.target.value)}
                />
              </div>
              <div>
                <label className="label" htmlFor="particular">Particular / Item Name *</label>
                <input
                  id="particular"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Living Room Blinds"
                  value={particular}
                  onChange={(e) => setParticular(e.target.value)}
                />
              </div>
              <div>
                <label className="label" htmlFor="date">Date</label>
                <input
                  id="date"
                  type="date"
                  className="input-field"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Channel Measurements Card */}
          <div className="card border border-saffron/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-saffron/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-playfair text-xl font-bold text-deep-brown">Channel Measurements</h3>
              </div>
              <span className="text-xs bg-saffron/10 text-saffron font-bold px-3 py-1 rounded-full border border-saffron/20">
                {channels.length} channel{channels.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Column Headers (desktop) */}
            <div className="hidden md:grid md:grid-cols-[2rem_1fr_1fr_1fr_1fr_2rem] gap-3 mb-3 px-1">
              <span />
              <span className="label mb-0 text-center">Wall Height (ft)</span>
              <span className="label mb-0 text-center">Wall Width (ft)</span>
              <span className="label mb-0 text-center">Channel Qty</span>
              <span className="label mb-0 text-center">Channel Width</span>
              <span />
            </div>

            {/* Channel Rows */}
            <div className="space-y-3">
              {channels.map((ch, idx) => (
                <div
                  key={ch.id}
                  className="bg-cream rounded-xl p-4 border border-cream-dark"
                >
                  {/* Mobile label */}
                  <div className="flex items-center justify-between mb-3 md:hidden">
                    <span className="text-saffron font-bold text-sm font-lato">Channel {idx + 1}</span>
                    {channels.length > 1 && (
                      <button
                        onClick={() => removeChannel(ch.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-[2rem_1fr_1fr_1fr_1fr_2rem] gap-3 items-center">
                    {/* Channel number (desktop) */}
                    <span className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-saffron text-deep-brown text-xs font-bold font-lato flex-shrink-0">
                      {idx + 1}
                    </span>

                    {/* Wall Height */}
                    <div className="col-span-1">
                      <label className="label md:hidden">Wall Height (ft)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="input-field text-center"
                        placeholder="0.00"
                        value={ch.wallHeight}
                        onChange={(e) => updateChannel(ch.id, "wallHeight", e.target.value)}
                      />
                    </div>

                    {/* Wall Width */}
                    <div className="col-span-1">
                      <label className="label md:hidden">Wall Width (ft)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="input-field text-center"
                        placeholder="0.00"
                        value={ch.wallWidth}
                        onChange={(e) => updateChannel(ch.id, "wallWidth", e.target.value)}
                      />
                    </div>

                    {/* Channel Qty */}
                    <div className="col-span-1">
                      <label className="label md:hidden">Channel Qty</label>
                      <input
                        type="number"
                        step="1"
                        min="0"
                        className="input-field text-center"
                        placeholder="0"
                        value={ch.channelQty}
                        onChange={(e) => updateChannel(ch.id, "channelQty", e.target.value)}
                      />
                    </div>

                    {/* Channel Width */}
                    <div className="col-span-1">
                      <label className="label md:hidden">Channel Width</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="input-field text-center"
                        placeholder="0.00"
                        value={ch.channelWidth}
                        onChange={(e) => updateChannel(ch.id, "channelWidth", e.target.value)}
                      />
                    </div>

                    {/* Delete (desktop) */}
                    <div className="hidden md:flex items-center justify-center">
                      {channels.length > 1 && (
                        <button
                          onClick={() => removeChannel(ch.id)}
                          className="text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Channel Button */}
            <button
              onClick={addChannel}
              className="mt-4 w-full border-2 border-dashed border-saffron/40 hover:border-saffron/70 text-saffron hover:text-saffron-dark rounded-xl py-3 font-lato font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 hover:bg-saffron/5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Another Channel
            </button>
          </div>

          {/* Save Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
            <Link href="/" className="btn-secondary w-full sm:w-auto text-center">
              ← Back to Home
            </Link>
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-3 text-lg px-10"
            >
              {saving ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  SAVE Measurement
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      <Footer />

      <style jsx global>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
