export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  fullName: string; // e.g. "Furqan / DeadshotPlayer"
  phone: string; // e.g. "0300-1234567"
  tierName: string; // e.g. "PC Standard Zone (240Hz RTX 4070)"
  hourlyRate: number; // e.g. 350
  venue: string; // e.g. "Bukhari Commercial, DHA Phase 6"
  stations: number;
  durationHours: number;
  preferredDate: string; // YYYY-MM-DD
  startTime: string; // e.g. "06:00 PM"
  specialRequests?: string;
  status: BookingStatus;
  createdAt: string;
}