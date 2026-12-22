"use client";

import { useState } from "react";
import {
  Crosshair,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Calculator,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/arenaData";

const RATES: Record<string, { label: string; rate: number; location: string }> = {
  "pc-standard": {
    label: "PC Standard Zone (240Hz RTX 4070)",
    rate: 350,
    location: "Bukhari Commercial, DHA Phase 6",
  },
  "pc-vip": {
    label: "VIP 5v5 Bootcamp Room (360Hz RTX 4080 Super)",
    rate: 550,
    location: "Bukhari Commercial, DHA Phase 6",
  },
  "console-ps5": {
    label: "Console Arena Pod (PS5 Pro + 55\" OLED)",
    rate: 500,
    location: "Ittehad Commercial, DHA Phase 6",
  },
};

export default function BookArenaPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState("pc-standard");
  const [stations, setStations] = useState(1);
  const [hours, setHours] = useState(2);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("18:00");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const selectedZone = RATES[zone];
  const estimatedTotal = selectedZone.rate * stations * hours;

  const buildWhatsAppLink = (refId?: string | null) => {
    const message = `Hello Deadshot Esports Arena! I want to book a session${refId ? ` (Ref: ${refId})` : ""}:
• Name: ${name || "Gamer"}
• Zone: ${selectedZone.label}
• Location: ${selectedZone.location}
• Stations/Pods: ${stations}
• Duration: ${hours} Hour(s)
• Date & Time: ${date || "Today"} at ${timeSlot}
• Estimated Total: PKR ${estimatedTotal.toLocaleString()}
${notes ? `• Notes: ${notes}` : ""}`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name.trim(),
          phone: phone.trim(),
          zoneKey: zone,
          tierName: selectedZone.label,
          hourlyRate: selectedZone.rate,
          venue: selectedZone.location,
          stations: Number(stations),
          durationHours: Number(hours),
          preferredDate: date,
          startTime: timeSlot,
          specialRequests: notes.trim(),
          estimatedTotal,
          status: "pending",
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Could not submit your booking request.");
      }

      setBookingRef(data.id ?? data.booking?.id ?? "LOGGED");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving your reservation."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold tracking-[0.25em] text-[#e8192c] uppercase">
          Lock Your Seat • DHA Phase 6
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-white uppercase sm:text-5xl">
          Book Your Gaming Station
        </h1>
        <p className="mt-3 text-zinc-400">
          Reserve your PC rig, 5v5 bootcamp booth, or PS5 Pro pod online, or confirm
          instantly with our front desk via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 space-y-6 rounded-xl border border-zinc-800 bg-[#111116] p-7"
        >
          {bookingRef && (
            <div className="flex items-start gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">
                  Reservation Request Logged{" "}
                  <span className="font-mono text-emerald-300">({bookingRef})</span>
                </p>
                <p className="text-emerald-300/90">
                  Your booking is now visible in the admin panel as{" "}
                  <span className="font-semibold">Pending</span>. Our desk will confirm
                  via SMS/WhatsApp shortly, or you can message us directly on the right.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBookingRef(null);
                    setName("");
                    setPhone("");
                    setNotes("");
                  }}
                  className="pt-1 text-xs font-semibold text-emerald-300 underline hover:text-white"
                >
                  Book another station
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Full Name / Gamer Tag *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Furqan / DeadshotPlayer"
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                WhatsApp / Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX-XXXXXXX"
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
              Select Arena & Tier *
            </label>
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
            >
              <option value="pc-standard">
                PC Arena — Standard 240Hz Zone (PKR 350/hr) • Bukhari Commercial
              </option>
              <option value="pc-vip">
                PC Arena — VIP 5v5 Bootcamp 360Hz (PKR 550/hr/PC) • Bukhari Commercial
              </option>
              <option value="console-ps5">
                Console Arena — PS5 Pro 55&quot; OLED Pod (PKR 500/hr) • Ittehad Commercial
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Number of Stations / Pods
              </label>
              <input
                type="number"
                min={1}
                max={15}
                value={stations}
                onChange={(e) => setStations(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Duration (Hours)
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={hours}
                onChange={(e) => setHours(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Preferred Date *
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Start Time *
              </label>
              <input
                type="time"
                required
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
              Game / Special Requests (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Side-by-side PCs for 5-stack Valorant, extra DualSense controller..."
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-[#e8192c] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#e8192c] py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-[#c81425] disabled:opacity-60 glow-red"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <Crosshair className="h-4 w-4" />
                Submit Booking Request
              </>
            )}
          </button>
        </form>

        {/* Live Estimate & Instant WhatsApp CTA Card */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#e8192c]/50 bg-[#131015] p-6 space-y-5">
            <div className="flex items-center gap-2 text-[#e8192c]">
              <Calculator className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold uppercase">
                Live Booking Summary
              </h2>
            </div>

            <div className="space-y-2.5 text-sm border-y border-zinc-800 py-4">
              <div className="flex justify-between">
                <span className="text-zinc-400">Selected Tier:</span>
                <span className="font-semibold text-white text-right max-w-[180px]">
                  {selectedZone.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Stations × Hours:</span>
                <span className="font-semibold text-white">
                  {stations} × {hours} hr(s)
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 pt-1">
                <span className="text-zinc-400 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#e8192c]" /> Venue:
                </span>
                <span className="text-xs text-zinc-200 text-right">
                  {selectedZone.location}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Estimated Total
              </span>
              <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                PKR {estimatedTotal.toLocaleString()}
              </span>
            </div>

            <a
              href={buildWhatsAppLink(bookingRef)}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-emerald-500 px-2"
            >
              <MessageCircle className="h-5 w-5" />
              Book Instantly via WhatsApp
            </a>
            <p className="text-center text-xs text-zinc-500">
              No advance payment required for standard hourly bookings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}