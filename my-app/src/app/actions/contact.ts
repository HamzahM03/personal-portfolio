"use server";

import { Resend } from "resend";
import { parseContact } from "../../lib/parseContact";

export type FormState = {
  success: boolean;
  message?: string;
  error?: string;
};

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    // Parse + trim + validate
    const parsed = parseContact({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      const first = parsed.error.issues[0]?.message ?? "Invalid form data";
      return { success: false, error: first };
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const recipient = process.env.CONTACT_TO?.trim();
    if (!apiKey || !recipient) {
      return {
        success: false,
        error: "The contact form is unavailable right now. Please try again later.",
      };
    }

    const { name, email, message } = parsed.data;
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [recipient],
      subject: `New message from ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      return { success: false, error: "Failed to send email. Try again." };
    }

    return { success: true, message: "Message sent! I’ll get back to you soon." };
  } catch {
    return { success: false, error: "Server error. Please try again." };
  }
}
