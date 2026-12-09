/**
 * Server / ops only. Never import from `"use client"` modules or public pages.
 * Customer feeds and browser bundles must use the public allowlist only.
 */
import { CAMINITO_COMMERCIAL } from "./caminito-del-rey";

export const CAMINITO_CONFIDENTIAL = {
  maxSupplierCostCents: 6700,
  publishedFromCostCents: 6700,
  costStatus: "intended_maximum_supplier_cost" as const,
  commissionRate: 0,
  supplierBookingUrl: "https://malagasouthexperiences.com/en/product/el-caminito-del-rey-entrada/",
} as const;

/** €95 selling price minus the €67 intended maximum supplier cost. Not a confirmed invoice. */
export const CAMINITO_INDICATIVE_CONTRIBUTION_CENTS =
  CAMINITO_COMMERCIAL.proposedSellingCents - CAMINITO_CONFIDENTIAL.publishedFromCostCents;

export const CAMINITO_SUPPLIER_CANCELLATION = {
  checkedOn: "2026-12-06",
  source: "https://malagasouthexperiences.com/terminos-y-condiciones/",
  dayTripRefund:
    "One published clause refunds a day trip in full when the customer cancels 10 days or more before the date, and refunds nothing inside 10 days. The customer must email.",
  conflictingClause:
    "Another clause says day trips are not refunded except when the company cancels or changes the excursion for justified force majeure.",
  weather:
    "The terms say Málaga South Experiences does not refund cancellations caused by weather. The product page says the walk is cancelled only when the Caminito authority says it cannot be done safely, and that the customer is told. It does not promise a refund.",
  recommendation:
    "Checked again on 2026-12-06. The published terms still say both that a day trip cancelled 10 days or more ahead is refunded in full, and that day trips are not refunded except when the company cancels for justified force majeure. Weather cancellations are stated as non-refundable. Do not promise the customer a free cancellation. If we cannot provide the excursion, refund the payment in full.",
} as const;

export const CAMINITO_FULFILMENT = [
  "Do not send the customer to the supplier website and do not include the supplier cost in the customer email.",
  "Book the same party with Málaga South Experiences promptly after payment. Payment received is not supplier confirmation. If they cannot take it, check the fallback only for an equivalent day with places and an acceptable cost, then refund in full if neither can provide it.",
  "Every participant must be at least 8. Each person needs a seat and a ticket. There is no separate child price on the supplier page.",
  "Meeting point: Málaga Town Hall, Avenida de Cervantes 4, at 10:30. There is no cruise-terminal pickup.",
  "The coach returns to Málaga at about 17:00–18:00. Do not tell the customer this guarantees the ship.",
  "Do not mention the fallback supplier or the expected supplier cost to the customer.",
] as const;
