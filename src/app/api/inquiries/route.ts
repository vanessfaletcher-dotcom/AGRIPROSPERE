import { Resend } from "resend";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const schema = z.object({
  name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(80).optional(),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10).max(10_000),
  locale: z.enum(["fr", "en", "ar"]).default("en"),
  category: z.enum(["general", "partnership", "investment"]).default("general"),
  consent: z.union([z.literal("on"), z.literal(true)]),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !key) {
      return NextResponse.json(
        { error: "Inquiry storage is not configured." },
        { status: 503 },
      );
    }

    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const inquiryType =
      body.category === "partnership"
        ? "partnership"
        : body.category === "investment"
          ? "investment"
          : "contact";

    const { error } = await supabase.from("inquiries").insert({
      inquiry_type: inquiryType,
      full_name: body.name,
      email: body.email,
      phone: body.phone || null,
      organization: body.company || null,
      message: body.message,
      locale: body.locale,
      privacy_consent: true,
    });

    if (error) {
      console.error("Inquiry storage failed", {
        code: error.code,
        message: error.message,
      });
      return NextResponse.json(
        { error: "Unable to save your inquiry." },
        { status: 500 },
      );
    }

    let notification = "not_configured";
    const resendKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.INQUIRY_NOTIFICATION_EMAIL;
    if (resendKey && from && to) {
      try {
        const resend = new Resend(resendKey);
        const result = await resend.emails.send({
          from,
          to,
          subject: `New AGRIPROSPÈRE inquiry — ${inquiryType}`,
          text: [
            `Name: ${body.name}`,
            `Email: ${body.email}`,
            `Phone: ${body.phone || "Not provided"}`,
            `Organisation: ${body.company || "Not provided"}`,
            `Category: ${inquiryType}`,
            `Language: ${body.locale}`,
            "",
            "Message:",
            body.message,
          ].join("\n"),
        });
        if (result.error) {
          console.error("Inquiry notification failed", { name: result.error.name, message: result.error.message });
          notification = "failed";
        } else {
          notification = "sent";
        }
      } catch (emailError) {
        console.error("Inquiry notification request failed", emailError);
        notification = "failed";
      }
    }

    return NextResponse.json({ ok: true, notification }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid inquiry" }, { status: 400 });
    }
    console.error("Inquiry submission failed", error);
    return NextResponse.json(
      { error: "Unable to process inquiry" },
      { status: 500 },
    );
  }
}
