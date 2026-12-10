import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10).max(5000),
  locale: z.enum(["fr","en","ar"]).default("fr"),
  category: z.string().trim().max(80).default("general"),
  consent: z.union([z.literal("on"), z.literal(true)]),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (url && key) {
      const supabase = createClient(url, key);
      const { error } = await supabase.from("contact_inquiries").insert({
        full_name: body.name,
        email: body.email,
        phone: body.phone || null,
        company: body.company || null,
        message: body.message,
        locale: body.locale,
        category: body.category,
      });
      if (error) throw error;
    } else {
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
      }
      console.info("Development inquiry received", { name: body.name, email: body.email, category: body.category });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid inquiry" }, { status: 400 });
    }
    console.error("Inquiry submission failed", error);
    return NextResponse.json({ error: "Unable to process inquiry" }, { status: 500 });
  }
}
