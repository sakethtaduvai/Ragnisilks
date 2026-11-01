import { describe, expect, it } from "vitest";
import { enquirySchema, formatIndianPhone, whatsappUrl } from "@ragni/shared";

const valid = { name: "Lakshmi", phone: "+91 98765 43210", consent: true };

describe("enquirySchema", () => {
  it("accepts a minimal valid enquiry and normalises the phone", () => {
    const r = enquirySchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.phone).toBe("+919876543210");
      expect(r.data.replyVia).toBe("whatsapp");
    }
  });

  it.each(["12345", "5876543210", "+1 415 555 0100"])("rejects phone %s", (phone) => {
    expect(enquirySchema.safeParse({ ...valid, phone }).success).toBe(false);
  });

  it("requires consent", () => expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false));

  it("rejects a filled honeypot", () => {
    const r = enquirySchema.safeParse({ ...valid, website: "http://spam" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0]?.path[0]).toBe("website");
  });

  it("rejects an unsafe saree code", () =>
    expect(enquirySchema.safeParse({ ...valid, sareeCode: "<script>" }).success).toBe(false));
});

describe("phone helpers", () => {
  it("formats Indian numbers", () => expect(formatIndianPhone("+919849291614")).toBe("+91 98492 91614"));
  it("builds a wa.me link with an encoded message", () =>
    expect(whatsappUrl("919849291614", "Hi & hello")).toBe("https://wa.me/919849291614?text=Hi%20%26%20hello"));
});
