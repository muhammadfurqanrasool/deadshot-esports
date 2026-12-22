"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  MessageCircle,
  Calendar,
  Monitor,
  MapPin,
  Users,
  Eye,
  X,
  TrendingUp,
  Lock,
  LogOut,
} from "lucide-react";

type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

interface Booking {
  id: string;
  fullName: string;
  phone: string;
  tierName: string;
  hourlyRate: number;
  venue: string;
  stations: number;
  durationHours: number;
  preferredDate: string;
  startTime: string;
  specialRequests?: string;
  status: BookingStatus;
  createdAt: string;
}

const ADMIN_PASSCODE = process.env.NEXT_PUBLIC_ADMIN_PASSCODE || "deadshot123";
const SESSION_KEY = "deadshot_admin_unlocked";

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  completed: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

function formatWhatsAppLink(booking: Booking) {
  const digits = booking.phone.replace(/\D/g, "");
  const pkNumber = digits.startsWith("0") ? `92${digits.slice(1)}` : digits;
  const total = booking.stations * booking.durationHours * booking.hourlyRate;
  const message = encodeURIComponent(
    `Hi ${booking.fullName}, your Deadshot Esports booking (${booking.id}) for ${booking.stations}x ${booking.tierName} on ${booking.preferredDate} at ${booking.startTime} (${booking.durationHours} hrs, PKR ${total.toLocaleString()}) is ${booking.status.toUpperCase()}!`
  );
  return `https://wa.me/${pkNumber}?text=${message}`;
}

export default function AdminBookingsPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");
  const [selected, setSelected] = useState<Booking | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "true") {
      setUnlocked(true);
    }
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    if (!unlocked) return;

    let cancelled = false;
    async function loadBookings() {
      setLoading(true);
      try {
        const res = await fetch("/api/bookings", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled && res.ok && Array.isArray(data.bookings)) {
          setBookings(data.bookings);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBookings();
    return () => {
      cancelled = true;
    };
  }, [unlocked]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setUnlocked(true);
      setAuthError("");
      setPasscode("");
    } else {
      setAuthError("Invalid admin passcode.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setUnlocked(false);
    setSelected(null);
  };

  const updateStatus = async (id: string, nextStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b))
    );
    if (selected?.id === id) {
      setSelected({ ...selected, status: nextStatus });
    }

    await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
  };

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === "all" || b.status === statusFilter;
      const matchesSearch =
        !q ||
        b.fullName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.tierName.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, statusFilter]);

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const totalRevenue = bookings
      .filter((b) => b.status === "confirmed" || b.status === "completed")
      .reduce((acc, b) => acc + b.stations * b.durationHours * b.hourlyRate, 0);
    return { total: bookings.length, pending, confirmed, totalRevenue };
  }, [bookings]);

  if (!authChecked) {
    return <div className="min-h-screen bg-[#0a0a0c]" />;
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0c] px-4 text-zinc-100">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-5 rounded-xl border border-zinc-800 bg-[#121215] p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#ff2a3c]/40 bg-[#ff2a3c]/10 text-[#ff2a3c]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-wider text-white uppercase">
                Deadshot Admin
              </h1>
              <p className="text-xs text-zinc-400">Enter passcode to view bookings</p>
            </div>
          </div>

          <div>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Admin passcode"
              className="w-full rounded-lg border border-zinc-800 bg-[#0a0a0c] px-3.5 py-2.5 text-sm text-white focus:border-[#ff2a3c] focus:outline-none"
            />
            {authError && (
              <p className="mt-2 text-xs text-red-400">{authError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#ff2a3c] py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#e01e30]"
          >
            Unlock Console
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#0a0a0c]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded border border-[#ff2a3c]/40 bg-[#ff2a3c]/10 font-black text-[#ff2a3c]">
              DS
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-wider text-white sm:text-base">
                DEADSHOT <span className="text-[#ff2a3c]">ADMIN</span>
              </h1>
              <p className="text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                Arena Booking Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#ff2a3c]" />
              DHA Phase 6
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#121215] px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#ff2a3c] uppercase">
            Live Operations
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
            STATION BOOKINGS
          </h2>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Requests"
            value={stats.total}
            icon={<Users className="h-4 w-4 text-zinc-400" />}
          />
          <StatCard
            label="Pending Approval"
            value={stats.pending}
            accent="text-amber-400"
            icon={<Clock className="h-4 w-4 text-amber-400" />}
          />
          <StatCard
            label="Confirmed Seats"
            value={stats.confirmed}
            accent="text-emerald-400"
            icon={<CheckCircle2 className="h-4 w-4 text-emerald-400" />}
          />
          <StatCard
            label="Projected Revenue"
            value={`PKR ${stats.totalRevenue.toLocaleString()}`}
            accent="text-[#ff2a3c]"
            icon={<TrendingUp className="h-4 w-4 text-[#ff2a3c]" />}
          />
        </section>

        <section className="flex flex-col gap-3 rounded-xl border border-zinc-800/80 bg-[#121215] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gamer tag, phone, ID, or tier..."
              className="w-full rounded-lg border border-zinc-800 bg-[#0a0a0c] py-2 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#ff2a3c] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition ${
                    statusFilter === status
                      ? "border-[#ff2a3c] bg-[#ff2a3c]/15 text-white"
                      : "border-zinc-800 bg-[#0a0a0c] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-zinc-800/80 bg-[#121215]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800/80 bg-[#0f0f12] text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                <tr>
                  <th className="px-4 py-3">Booking</th>
                  <th className="px-4 py-3">Gamer / Contact</th>
                  <th className="px-4 py-3">Arena & Tier</th>
                  <th className="px-4 py-3">Schedule</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-sm text-zinc-400"
                    >
                      Loading bookings...
                    </td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-sm text-zinc-500"
                    >
                      No bookings match your current filter.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((b) => {
                    const total = b.stations * b.durationHours * b.hourlyRate;
                    return (
                      <tr
                        key={b.id}
                        className="transition hover:bg-zinc-800/30"
                      >
                        <td className="px-4 py-4 font-mono text-xs text-zinc-400">
                          {b.id}
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-semibold text-white">
                            {b.fullName}
                          </div>
                          <div className="text-xs text-zinc-400">{b.phone}</div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 font-medium text-zinc-200">
                            <Monitor className="h-3.5 w-3.5 text-[#ff2a3c]" />
                            {b.tierName}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {b.stations} station(s) × {b.durationHours} hr(s)
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-zinc-200">
                            <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                            {b.preferredDate}
                          </div>
                          <div className="text-xs text-zinc-400">
                            {b.startTime}
                          </div>
                        </td>

                        <td className="px-4 py-4 font-bold text-white">
                          PKR {total.toLocaleString()}
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLES[b.status]}`}
                          >
                            {b.status}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-1.5">
                            {b.status === "pending" && (
                              <button
                                onClick={() => updateStatus(b.id, "confirmed")}
                                title="Confirm booking"
                                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-1.5 text-emerald-400 transition hover:bg-emerald-500/20"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </button>
                            )}
                            {b.status !== "cancelled" &&
                              b.status !== "completed" && (
                                <button
                                  onClick={() => updateStatus(b.id, "cancelled")}
                                  title="Cancel booking"
                                  className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-400 transition hover:bg-red-500/20"
                                >
                                  <XCircle className="h-4 w-4" />
                                </button>
                              )}
                            <a
                              href={formatWhatsAppLink(b)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Message on WhatsApp"
                              className="rounded-lg border border-[#10b981]/30 bg-[#10b981]/15 p-1.5 text-[#10b981] transition hover:bg-[#10b981]/25"
                            >
                              <MessageCircle className="h-4 w-4" />
                            </a>
                            <button
                              onClick={() => setSelected(b)}
                              title="View details"
                              className="rounded-lg border border-zinc-700 bg-zinc-800/60 p-1.5 text-zinc-300 transition hover:bg-zinc-700"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-zinc-800 bg-[#121215] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <p className="font-mono text-xs text-[#ff2a3c]">
                  {selected.id}
                </p>
                <h3 className="text-xl font-bold text-white">
                  {selected.fullName}
                </h3>
                <p className="text-sm text-zinc-400">{selected.phone}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <DetailRow label="Tier" value={selected.tierName} />
              <DetailRow label="Venue" value={selected.venue} />
              <DetailRow
                label="Stations × Hours"
                value={`${selected.stations} × ${selected.durationHours} hr(s)`}
              />
              <DetailRow
                label="Date & Time"
                value={`${selected.preferredDate} at ${selected.startTime}`}
              />
              <DetailRow
                label="Estimated Total"
                value={`PKR ${(
                  selected.stations *
                  selected.durationHours *
                  selected.hourlyRate
                ).toLocaleString()}`}
              />
              <div className="pt-2">
                <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Game / Special Requests
                </p>
                <p className="mt-1 rounded-lg border border-zinc-800 bg-[#0a0a0c] p-3 text-zinc-200">
                  {selected.specialRequests || "None provided."}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
              <select
                value={selected.status}
                onChange={(e) =>
                  updateStatus(selected.id, e.target.value as BookingStatus)
                }
                className="rounded-lg border border-zinc-700 bg-[#0a0a0c] px-3 py-2 text-xs font-semibold text-white uppercase focus:border-[#ff2a3c] focus:outline-none"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <a
                href={formatWhatsAppLink(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#10b981] px-4 py-2 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#0ea572]"
              >
                <MessageCircle className="h-4 w-4" />
                Reply via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  accent = "text-white",
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
          {label}
        </p>
        {icon}
      </div>
      <p className={`mt-2 text-2xl font-black ${accent}`}>{value}</p>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-zinc-400">{label}</span>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  );
}