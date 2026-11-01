import { z } from "zod";

/** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9. */
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => INDIAN_MOBILE.test(v), "Please enter a valid 10-digit mobile number"),
  sareeCode: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{2,32}$/, "Invalid saree code")
    .optional()
    .or(z.literal("")),
  reelUrl: z.url().max(300).optional().or(z.literal("")),
  sareeType: z.string().trim().max(60).optional(),
  occasion: z.string().trim().max(40).optional(),
  message: z.string().trim().max(1000).optional(),
  replyVia: z.enum(["whatsapp", "call"]).default("whatsapp"),
  consent: z.literal(true, "Please agree so we can reply to you"),
  /** Cloudflare Turnstile token (checked on the server when configured). */
  turnstileToken: z.string().max(2048).optional(),
  /** Honeypot: real people never fill this hidden field. */
  website: z.string().max(0).optional(),
  /** Page the enquiry came from, for the shop's reference. */
  sourcePath: z.string().max(200).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
