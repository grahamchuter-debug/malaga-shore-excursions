import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  CAMINITO_COMMERCIAL,
  CAMINITO_PRODUCT,
  caminito2027Calls,
  caminitoBookingComHref,
  caminitoCompatibleCalls,
  caminitoCompatibleCsv,
} from "./caminito-del-rey";
import {
  CAMINITO_CONFIDENTIAL,
  CAMINITO_INDICATIVE_CONTRIBUTION_CENTS,
} from "./caminito-del-rey.confidential";

test("the 2027 Caminito window is 40 bookable calls and payment is open", () => {
  const calls = caminito2027Calls();
  const compatible = caminitoCompatibleCalls();
  assert.equal(calls.length, 323);
  assert.equal(compatible.length, 40);
  assert.equal(calls.filter((call) => call.reason === "missing_timings").length, 113);
  assert.equal(calls.filter((call) => call.reason === "arrives_after_0900").length, 15);
  assert.equal(calls.filter((call) => call.reason === "departs_before_2000").length, 155);
  assert.equal(compatible[0]?.date, "2027-01-13");
  assert.equal(compatible[0]?.ship, "AIDAmar");
  assert.equal(CAMINITO_COMMERCIAL.sellingStatus, "approved");
  assert.equal(CAMINITO_PRODUCT.livePaymentsOpen, true);
  assert.equal(CAMINITO_COMMERCIAL.minimumAge, 8);
  assert.equal(CAMINITO_COMMERCIAL.proposedSellingCents, 9500);
  assert.equal(CAMINITO_CONFIDENTIAL.commissionRate, 0);
  assert.equal(CAMINITO_CONFIDENTIAL.publishedFromCostCents, 6700);
  assert.equal(CAMINITO_INDICATIVE_CONTRIBUTION_CENTS, 2800);
  assert.equal(
    caminitoBookingComHref("2027-01-13", "AIDAmar"),
    "https://malagashoreexcursions.com/shore-excursions/caminito-del-rey/?date=2027-01-13&ship=AIDAmar&source=booking.com&campaign=caminito-del-rey",
  );
  assert.equal(
    readFileSync(new URL("./caminito-2027-compatible-calls.csv", import.meta.url), "utf8"),
    caminitoCompatibleCsv(),
  );
});

test("public Caminito module does not embed supplier cost fields", () => {
  const publicSource = readFileSync(new URL("./caminito-del-rey.ts", import.meta.url), "utf8");
  assert.doesNotMatch(publicSource, /maxSupplierCostCents|publishedFromCostCents|6700|commissionRate/);
  assert.doesNotMatch(publicSource, /INDICATIVE_CONTRIBUTION|FULFILMENT/);
});
