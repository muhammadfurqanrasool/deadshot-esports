import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type { Booking, BookingStatus } from "@/types/booking";

const ZONE_RATES: Record<
  string,
  { label: string; rate: number; venue: string }
> = {
  "pc-standard": {
    label: "PC Standard Zone (240Hz RTX 4070)",
    rate: 350,
    venue: "Bukhari Commercial, DHA Phase 6",
  },
  "pc-vip": {
    label: "VIP 5v5 Bootcamp Room (360Hz RTX 4080 Super)",
    rate: 550,
    venue: "Bukhari Commercial, DHA Phase 6",
  },
  "console-ps5": {
    label: "Console Arena Pod (PS5 Pro + 55\" OLED)",
    rate: 500,
    venue: "Ittehad Commercial, DHA Phase 6",
  },
};

const VALID_STATUSES: BookingStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

const globalForBookings = globalThis as typeof globalThis & {
  __deadshotBookings?: Booking[];
};
const memoryBookings = (globalForBookings.__deadshotBookings ??= []);

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function generateBookingId() {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `DS-${suffix}`;
}

function normalizePhone(raw: string) {
  return raw.replace(/[^\d+\-\s]/g, "").trim();
}

function mapDbRowToBooking(row: Record<string, unknown>): Booking {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    phone: String(row.phone),
    tierName: String(row.tier_name),
    hourlyRate: Number(row.hourly_rate),
    venue: String(row.venue),
    stations: Number(row.stations),
    durationHours: Number(row.duration_hours),
    preferredDate: String(row.preferred_date),
    startTime: String(row.start_time),
    specialRequests: row.special_requests ? String(row.special_requests) : "",
    status: (VALID_STATUSES.includes(row.status as BookingStatus)
      ? row.status
      : "pending") as BookingStatus,
    createdAt: String(row.created_at),
  };
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const statusParam = searchParams.get("status");
    const q = (searchParams.get("q") || "").trim().toLowerCase();

    const statusFilter =
      statusParam && VALID_STATUSES.includes(statusParam as BookingStatus)
        ? (statusParam as BookingStatus)
        : null;

    const supabase = getSupabaseAdmin();

    if (supabase) {
      let query = supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (statusFilter) {
        query = query.eq("status", statusFilter);
      }

      const { data, error } = await query;
      if (error) {
        console.error("GET /api/bookings supabase error:", error);
        return NextResponse.json(
          { error: "Failed to load bookings from database." },
          { status: 500 }
        );
      }

      let bookings = (data ?? []).map(mapDbRowToBooking);
      if (q) {
        bookings = bookings.filter(
          (b) =>
            b.fullName.toLowerCase().includes(q) ||
            b.phone.toLowerCase().includes(q) ||
            b.id.toLowerCase().includes(q) ||
            b.tierName.toLowerCase().includes(q)
        );
      }

      return NextResponse.json({ bookings });
    }

    // Local fallback
    let bookings = [...memoryBookings];
    if (statusFilter) {
      bookings = bookings.filter((b) => b.status === statusFilter);
    }
    if (q) {
      bookings = bookings.filter(
        (b) =>
          b.fullName.toLowerCase().includes(q) ||
          b.phone.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.tierName.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ bookings, storage: "memory" });
  } catch (err) {
    console.error("GET /api/bookings unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName ?? "").trim();
    const phone = normalizePhone(String(body.phone ?? ""));
    const preferredDate = String(body.preferredDate ?? "").trim();
    const startTime = String(body.startTime ?? "").trim();
    const specialRequests = String(body.specialRequests ?? "")
      .trim()
      .slice(0, 500);

    const stations = Number(body.stations ?? 1);
    const durationHours = Number(body.durationHours ?? 1);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Full name or gamer tag is required." },
        { status: 400 }
      );
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp or phone number." },
        { status: 400 }
      );
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      return NextResponse.json(
        { error: "Preferred date must be in YYYY-MM-DD format." },
        { status: 400 }
      );
    }
    if (!startTime) {
      return NextResponse.json(
        { error: "Start time is required." },
        { status: 400 }
      );
    }
    if (
      !Number.isInteger(stations) ||
      stations < 1 ||
      stations > 15 ||
      !Number.isInteger(durationHours) ||
      durationHours < 1 ||
      durationHours > 12
    ) {
      return NextResponse.json(
        { error: "Stations (1-15) and duration (1-12 hrs) are out of range." },
        { status: 400 }
      );
    }

    // Resolve tier & server-side pricing so client payloads cannot tamper with rates
    const zoneKey = String(body.zoneKey ?? "");
    const preset = ZONE_RATES[zoneKey];

    const tierName = preset
      ? preset.label
      : String(body.tierName ?? "PC Standard Zone (240Hz RTX 4070)").trim();
    const hourlyRate = preset ? preset.rate : 350;
    const venue = preset
      ? preset.venue
      : String(body.venue ?? "Bukhari Commercial, DHA Phase 6").trim();

    const estimatedTotal = hourlyRate * stations * durationHours;
    const id = generateBookingId();
    const createdAt = new Date().toISOString();

    const booking: Booking = {
      id,
      fullName,
      phone,
      tierName,
      hourlyRate,
      venue,
      stations,
      durationHours,
      preferredDate,
      startTime,
      specialRequests,
      status: "pending",
      createdAt,
    };

    const supabase = getSupabaseAdmin();

    if (supabase) {
      const { error } = await supabase.from("bookings").insert({
        id: booking.id,
        full_name: booking.fullName,
        phone: booking.phone,
        tier_name: booking.tierName,
        hourly_rate: booking.hourlyRate,
        venue: booking.venue,
        stations: booking.stations,
        duration_hours: booking.durationHours,
        preferred_date: booking.preferredDate,
        start_time: booking.startTime,
        special_requests: booking.specialRequests,
        estimated_total: estimatedTotal,
        status: booking.status,
        created_at: booking.createdAt,
      });

      if (error) {
        console.error("POST /api/bookings supabase error:", error);
        return NextResponse.json(
          { error: "Failed to save booking request." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { id: booking.id, estimatedTotal, booking },
        { status: 201 }
      );
    }

    // Local fallback when Supabase env vars are not configured
    memoryBookings.unshift(booking);
    return NextResponse.json(
      { id: booking.id, estimatedTotal, booking, storage: "memory" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/bookings unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}