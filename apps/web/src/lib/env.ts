/**
 * Typed access to environment variables plus feature flags.
 * Each integration switches on only when its keys are present, so the site
 * runs locally with zero configuration (sample data, enquiries logged).
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-10-01",
};

export const features = {
  sanity: Boolean(sanityEnv.projectId),
  supabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
  email: Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_NOTIFY_EMAIL),
  turnstile: Boolean(process.env.TURNSTILE_SECRET_KEY),
  instagramSync: Boolean(process.env.INSTAGRAM_ACCESS_TOKEN && process.env.SANITY_API_WRITE_TOKEN),
  payments: Boolean(process.env.RAZORPAY_WEBHOOK_SECRET),
};

export const isProduction = process.env.NODE_ENV === "production";
