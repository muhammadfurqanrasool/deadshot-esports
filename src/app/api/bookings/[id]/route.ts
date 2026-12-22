import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type { BookingStatus } from "@/types/booking";

const VALID_STATUSES: BookingStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json().catch(() => ({}));
  const status = body.status as BookingStatus;

  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to update booking." },
        { status: 500 }
      );
    }
    return NextResponse.json({ booking: data });
  }

  const store = (globalThis as { __deadshotBookings?: Array<{ id: string; status: BookingStatus }> })
    .__deadshotBookings;
  const match = store?.find((b) => b.id === id);
  if (!match) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }
  match.status = status;
  return NextResponse.json({ booking: match });
}