import { supabase } from "./supabase";

export interface ContactFormPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  honeypot?: string;
}

export interface SubmitResult {
  ok: boolean;
  mode: "supabase" | "endpoint" | "demo";
  message: string;
}

/**
 * Submits the ZORIQ inquiry form securely.
 * Supports:
 * 1. Supabase (`contact_inquiries` table) when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are set.
 * 2. Custom endpoint (Formspree/Web3Forms) when VITE_FORM_ENDPOINT is set.
 * 3. Safe local preview fallback when no backend env vars are configured yet.
 */
export async function submitContactInquiry(
  payload: ContactFormPayload
): Promise<SubmitResult> {
  // Honeypot spam protection
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      ok: true,
      mode: "demo",
      message: "Thank you. Your inquiry has been received.",
    };
  }

  if (supabase) {
    const { error } = await supabase.from("contact_inquiries").insert([
      {
        full_name: payload.fullName.trim(),
        business_name: payload.businessName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        service: payload.service,
        budget: payload.budget,
        message: payload.description.trim(),
      },
    ]);

    if (error) {
      throw new Error(error.message || "Failed to save inquiry to database.");
    }

    return {
      ok: true,
      mode: "supabase",
      message:
        "Your project inquiry has been received by the ZORIQ team. We will get back to you shortly.",
    };
  }

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        businessName: payload.businessName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        service: payload.service,
        budget: payload.budget,
        description: payload.description.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to submit inquiry right now. Please try again.");
    }

    return {
      ok: true,
      mode: "endpoint",
      message:
        "Your project inquiry has been sent. Our strategists will review your brief and respond soon.",
    };
  }

  // Simulated network delay for preview / pre-backend configuration
  await new Promise((resolve) => setTimeout(resolve, 900));

  return {
    ok: true,
    mode: "demo",
    message:
      "Inquiry validated and recorded in preview mode. Connect Supabase or VITE_FORM_ENDPOINT in .env to enable live delivery.",
  };
}
