import { afterEach, expect, it, vi } from "vitest";

afterEach(() => vi.unstubAllEnvs());

it("returns a form error when Resend is not configured", async () => {
  vi.stubEnv("RESEND_API_KEY", undefined);
  vi.stubEnv("CONTACT_TO", "portfolio@example.com");
  const { submitContactForm } = await import("./contact");
  const formData = new FormData();
  formData.set("name", "Example Visitor");
  formData.set("email", "visitor@example.com");
  formData.set("message", "Hello from the contact form.");

  await expect(submitContactForm({ success: false }, formData)).resolves.toEqual({
    success: false,
    error: "The contact form is unavailable right now. Please try again later.",
  });
});
