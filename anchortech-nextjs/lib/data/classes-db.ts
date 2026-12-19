import { supabaseAdmin } from "@/lib/supabase/admin";
import type { ScheduledClass } from "@/lib/data/classes";

// The scheduled class list lives in the public.classes table now, the one
// list the website, the Connect app, and the class-register function all
// read. Adding a class is adding a row. These getters run server side with
// the service-role client. Each row carries its own price and payment link,
// so the defaults in lib/data/classes.ts only serve as the reminder
// route's fallback when a class has passed or been cancelled.

type ClassRow = {
  slug: string;
  title: string;
  description: string;
  learn: string[];
  venue: string;
  room: string | null;
  address: string;
  date_iso: string;
  date_label: string;
  time_label: string;
  capacity: number;
  price_label: string;
  payment_link: string;
};

const COLUMNS =
  "slug, title, description, learn, venue, room, address, date_iso, date_label, time_label, capacity, price_label, payment_link";

function todayEastern(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function rowToClass(row: ClassRow): ScheduledClass {
  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    learn: row.learn ?? [],
    venue: row.venue,
    room: row.room ?? undefined,
    address: row.address,
    dateISO: row.date_iso,
    dateLabel: row.date_label,
    timeLabel: row.time_label,
    capacity: row.capacity,
    priceLabel: row.price_label,
    paymentLink: row.payment_link,
  };
}

export async function getScheduledClasses(): Promise<ScheduledClass[]> {
  const { data } = await supabaseAdmin
    .from("classes")
    .select(COLUMNS)
    .eq("status", "scheduled")
    .gte("date_iso", todayEastern())
    .order("date_iso", { ascending: true });
  return ((data ?? []) as ClassRow[]).map(rowToClass);
}

export async function getScheduledClass(
  slug: string
): Promise<ScheduledClass | undefined> {
  const { data } = await supabaseAdmin
    .from("classes")
    .select(COLUMNS)
    .eq("slug", slug)
    .eq("status", "scheduled")
    .gte("date_iso", todayEastern())
    .maybeSingle();
  return data ? rowToClass(data as ClassRow) : undefined;
}
