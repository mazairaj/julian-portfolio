"use client";

import dynamic from "next/dynamic";

// Client-side loader for the interactive demos. Each demo is its own chunk, fetched only by the page that shows it.
const DEMOS = {
  "work-1-b": dynamic(() => import("./Work1Compare")),
  "work-1-d": dynamic(() => import("./Work1Board")),
  "work-2-a": dynamic(() => import("./Work2Demo")),
  "work-3-a": dynamic(() => import("./Work3Board")),
  "work-3-c": dynamic(() => import("./Work3Slice")),
  "work-4-b": dynamic(() => import("./DocToForm")),
  "work-4-d": dynamic(() => import("./ComplianceReview")),
  "work-4-e": dynamic(() => import("./TicketSuggest")),
};

export default function Interactive({ id, alt }) {
  const Demo = DEMOS[id];
  return Demo ? <Demo alt={alt} /> : null;
}
