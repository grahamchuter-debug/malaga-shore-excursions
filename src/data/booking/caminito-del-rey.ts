import schedule from "../imported-schedules/malaga.json";

/**
 * Public Caminito booking facts safe for customer pages and browser bundles.
 * Confidential commercial fields live in `caminito-del-rey.confidential.ts`
 * (ops / tests only — never import from client components).
 */

export const CAMINITO_PRODUCT = {
  slug: "caminito-del-rey",
  url: "https://malagashoreexcursions.com/shore-excursions/caminito-del-rey/",
  /** Operator disclosure: who sells the excursion. Not a supplier booking link. */
  supplierName: "Málaga South Experiences",
  resalePermission: "proceed_without_preferential_agreement" as const,
  livePaymentsOpen: true,
} as const;

export const CAMINITO_CUSTOMER_CANCELLATION =
  "Full refund if we cannot provide your excursion. If you cancel, the payment is not refunded.";

/** Public selling configuration only. */
export const CAMINITO_COMMERCIAL = {
  sellingStatus: "approved" as const,
  sellingApprovedBy: "Graham",
  sellingApprovedOn: "2026-12-06",
  proposedSellingCents: 9500,
  currency: "EUR" as const,
  minimumAge: 8,
  childPricePublished: false,
} as const;

const ARRIVAL_CUTOFF_MINUTES = 9 * 60;
const DEPARTURE_CUTOFF_MINUTES = 20 * 60;

type ScheduleCall = {
  date: string;
  ship: string;
  cruiseLine?: string;
  arrival?: string;
  departure?: string;
  timeInPort?: string;
  notes?: string;
};

export type CaminitoCall = {
  date: string;
  ship: string;
  cruiseLine: string;
  arrival: string;
  departure: string;
  timeInPort: string;
  compatible: boolean;
  reason: "compatible" | "missing_timings" | "arrives_after_0900" | "departs_before_2000";
};

function minutes(value: string | undefined): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec((value ?? "").trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function classify(call: ScheduleCall): CaminitoCall["reason"] {
  const note = (call.notes ?? "").toLowerCase();
  const arrival = minutes(call.arrival);
  const departure = minutes(call.departure);
  if (
    arrival == null ||
    departure == null ||
    note.includes("port time not found") ||
    note.includes("arrival only") ||
    note.includes("departure only")
  ) {
    return "missing_timings";
  }
  if (arrival > ARRIVAL_CUTOFF_MINUTES) return "arrives_after_0900";
  if (departure < DEPARTURE_CUTOFF_MINUTES) return "departs_before_2000";
  return "compatible";
}

/** 2027 calls. Compatible means a verified arrival by 09:00 and a verified departure at or after 20:00. */
export function caminito2027Calls(): CaminitoCall[] {
  return (schedule as ScheduleCall[])
    .filter((call) => call.date.startsWith("2027-"))
    .map((call) => {
      const reason = classify(call);
      return {
        date: call.date,
        ship: call.ship,
        cruiseLine: call.cruiseLine ?? "",
        arrival: call.arrival ?? "",
        departure: call.departure ?? "",
        timeInPort: call.timeInPort ?? "",
        compatible: reason === "compatible",
        reason,
      };
    });
}

export function caminitoCompatibleCalls(): CaminitoCall[] {
  return caminito2027Calls().filter((call) => call.compatible);
}

export function caminitoCompatibleKeys(): readonly string[] {
  return caminitoCompatibleCalls().map((call) => `${call.date}|${call.ship.trim().toLowerCase()}`);
}

export function caminitoBookingComHref(date: string, ship: string, campaign = "caminito-del-rey"): string {
  const query = new URLSearchParams({
    date,
    ship,
    source: "booking.com",
    campaign,
  });
  return `${CAMINITO_PRODUCT.url}?${query.toString()}`;
}

function csvCell(value: string | boolean): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function caminitoCompatibleCsv(): string {
  const header = ["date", "ship", "cruiseLine", "arrival", "departure", "timeInPort", "compatible", "reason"];
  const lines = caminitoCompatibleCalls().map((call) =>
    [call.date, call.ship, call.cruiseLine, call.arrival, call.departure, call.timeInPort, "yes", call.reason]
      .map(csvCell)
      .join(","),
  );
  return [header.join(","), ...lines].join("\n") + "\n";
}
