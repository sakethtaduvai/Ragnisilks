import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/v1/enquiries/route";

/** Calls the route handler directly. Each test uses its own IP so the rate limiter doesn't interfere. */
let n = 0;
function post(body: unknown, headers: Record<string, string> = {}) {
  n += 1;
  return POST(
    new Request("http://localhost:3000/api/v1/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json", host: "localhost:3000", "x-real-ip": `10.0.0.${n}`, ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    undefined,
  );
}

describe("POST /api/v1/enquiries", () => {
  it("201 + success envelope for a valid enquiry (dev: no database)", async () => {
    const res = await post({ name: "Lakshmi", phone: "9876543210", sareeCode: "KP-MEE-001", consent: true });
    expect(res.status).toBe(201);
    expect(await res.json()).toMatchObject({ success: true, data: { received: true }, error: null });
  });

  it("422 with per-field messages", async () => {
    const res = await post({ name: "A", phone: "1", consent: false });
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.success).toBe(false);
    expect(Object.keys(body.error.fields)).toEqual(expect.arrayContaining(["name", "phone", "consent"]));
  });

  it("pretends success for a bot that fills the honeypot", async () => {
    const res = await post({ name: "Bot", phone: "9876543210", consent: true, website: "spam" });
    expect(res.status).toBe(200);
    expect((await res.json()).success).toBe(true);
  });

  it("403 for a cross-site post", async () => {
    const res = await post({}, { origin: "https://evil.example" });
    expect(res.status).toBe(403);
  });

  it("400 for invalid JSON", async () => {
    expect((await post("{not json")).status).toBe(400);
  });

  it("415 for a form-encoded post (blocks cross-site HTML forms)", async () => {
    expect((await post("name=x", { "content-type": "application/x-www-form-urlencoded" })).status).toBe(415);
  });

  it("never caches API responses", async () => {
    const res = await post({ name: "A", phone: "1", consent: false });
    expect(res.headers.get("cache-control")).toBe("no-store");
  });

  it("does not leak internals on errors", async () => {
    const body = await (await post({}, { origin: "https://evil.example" })).json();
    expect(body).toEqual({ success: false, message: "Forbidden", data: null, error: null });
  });

  it("429 after 5 enquiries in 10 minutes from one visitor", async () => {
    const ip = { "x-real-ip": "10.9.9.9" };
    const codes: number[] = [];
    for (let i = 0; i < 6; i++) codes.push((await post({}, ip)).status);
    expect(codes.slice(0, 5).every((c) => c === 422)).toBe(true);
    expect(codes[5]).toBe(429);
  });
});
