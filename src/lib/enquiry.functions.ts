import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "./bindings.server";

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const enquirySchema = z.object({
  service: z.string().min(1).max(80),
  name: z.string().min(2).max(120),
  email: z.string().regex(emailPattern).max(160),
  brand: z.string().max(140).optional(),
  brief: z.string().min(10).max(4000),
  budget: z.string().max(60).optional(),
  timeline: z.string().max(60).optional(),
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) {
      return { ok: false as const, reason: "storage-unavailable" as const };
    }

    try {
      await DB.prepare(
        `INSERT INTO enquiries (service, name, email, brand, brief, budget, timeline, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
        .bind(
          data.service,
          data.name.trim(),
          data.email.trim(),
          (data.brand ?? "").trim(),
          data.brief.trim(),
          (data.budget ?? "").trim(),
          (data.timeline ?? "").trim(),
          new Date().toISOString(),
        )
        .run();
      return { ok: true as const };
    } catch {
      return { ok: false as const, reason: "write-failed" as const };
    }
  });

export const listEnquiries = createServerFn({ method: "POST" })
  .validator(z.object({ passcode: z.string().max(160) }))
  .handler(async ({ data }) => {
    const { DB, ENQUIRY_PASSCODE } = bindings();
    if (!DB || !ENQUIRY_PASSCODE) {
      return { ok: false as const, reason: "unavailable" as const };
    }
    if (data.passcode !== ENQUIRY_PASSCODE) {
      return { ok: false as const, reason: "denied" as const };
    }

    const result = await DB.prepare(
      `SELECT service, name, email, brand, brief, budget, timeline, created_at
       FROM enquiries ORDER BY created_at DESC LIMIT 200`,
    ).all<{
      service: string;
      name: string;
      email: string;
      brand: string | null;
      brief: string;
      budget: string | null;
      timeline: string | null;
      created_at: string;
    }>();

    return { ok: true as const, rows: result.results ?? [] };
  });
