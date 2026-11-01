import { describe, expect, it } from "vitest";
import { auditEnv } from "@/lib/security/env-audit";
import { assertJsonContentType, assertSameOrigin, readJsonBody } from "@/lib/security/request-guard";
import { AppError } from "@/server/exceptions/errors";

const req = (headers: Record<string, string>, body = "{}") =>
  new Request("https://ragnisilks.example/api/v1/enquiries", { method: "POST", headers, body });

const status = (fn: () => unknown) => {
  try {
    fn();
    return 200;
  } catch (e) {
    return e instanceof AppError ? e.statusCode : 500;
  }
};

describe("assertSameOrigin", () => {
  const host = { host: "ragnisilks.example" };
  it("allows same-origin browser posts", () =>
    expect(status(() => assertSameOrigin(req({ ...host, origin: "https://ragnisilks.example", "sec-fetch-site": "same-origin" })))).toBe(200));
  it("blocks cross-site by Sec-Fetch-Site", () =>
    expect(status(() => assertSameOrigin(req({ ...host, "sec-fetch-site": "cross-site" })))).toBe(403));
  it("blocks a foreign Origin", () =>
    expect(status(() => assertSameOrigin(req({ ...host, origin: "https://evil.example" })))).toBe(403));
  it("blocks a malformed Origin", () => expect(status(() => assertSameOrigin(req({ ...host, origin: "null" })))).toBe(403));
});

describe("assertJsonContentType", () => {
  it("accepts JSON", () => expect(status(() => assertJsonContentType(req({ "content-type": "application/json; charset=utf-8" })))).toBe(200));
  it.each(["text/plain", "application/x-www-form-urlencoded", "multipart/form-data"])("rejects %s (CSRF-able types)", (t) =>
    expect(status(() => assertJsonContentType(req({ "content-type": t })))).toBe(415));
});

describe("readJsonBody", () => {
  it("refuses a body over the limit", async () => {
    await expect(readJsonBody(req({}, JSON.stringify({ m: "x".repeat(200) })), 100)).rejects.toMatchObject({ statusCode: 413 });
  });
  it("refuses a lying content-length up front", async () => {
    await expect(readJsonBody(req({ "content-length": "999999" }), 100)).rejects.toMatchObject({ statusCode: 413 });
  });
  it("refuses invalid JSON", async () => {
    await expect(readJsonBody(req({}, "{oops"), 100)).rejects.toMatchObject({ statusCode: 400 });
  });
});

describe("auditEnv", () => {
  const base = {
    NEXT_PUBLIC_SITE_URL: "https://ragnisilks.example",
    SUPABASE_URL: "https://x.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY: "k",
    UPSTASH_REDIS_REST_URL: "u",
    UPSTASH_REDIS_REST_TOKEN: "t",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "s",
    TURNSTILE_SECRET_KEY: "s",
  };
  const errors = (env: Record<string, string>) => auditEnv(env, true).filter((f) => f.level === "error");

  it("passes a complete production config", () => expect(auditEnv(base, true)).toEqual([]));
  it("flags a secret exposed as NEXT_PUBLIC_", () =>
    expect(auditEnv({ NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY: "x" }, false)[0]?.level).toBe("error"));
  it("flags missing Supabase in production", () =>
    expect(errors({ ...base, SUPABASE_SERVICE_ROLE_KEY: "" }).length).toBe(1));
  it("flags a weak webhook secret", () => expect(errors({ ...base, CRON_SECRET: "short" }).length).toBe(1));
  it("flags http site URL", () => expect(errors({ ...base, NEXT_PUBLIC_SITE_URL: "http://x" }).length).toBe(1));
});
