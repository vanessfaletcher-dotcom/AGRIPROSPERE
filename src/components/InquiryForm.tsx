"use client";

import { useState } from "react";

export function InquiryForm({ locale = "fr", category = "general" }: { locale?: "fr"|"en"|"ar"; category?: string }) {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  const copy = {
    fr: ["Prénom et nom","Adresse e-mail","Téléphone","Organisation","Votre demande","Envoyer la demande","Merci. Votre demande a été enregistrée.","L’envoi a échoué. Veuillez réessayer."],
    en: ["Full name","Email address","Telephone","Organisation","Your request","Send request","Thank you. Your request has been recorded.","Submission failed. Please try again."],
    ar: ["الاسم الكامل","البريد الإلكتروني","الهاتف","المؤسسة","طلبك","إرسال الطلب","شكراً لك. تم تسجيل طلبك.","تعذر الإرسال. يرجى المحاولة مرة أخرى."],
  }[locale];

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("sending");
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, locale, category }),
      });
      if (!response.ok) { setStatus("error"); return; }
      formElement.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <div className="content-card" role="status">{copy[6]}</div>;
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div className="field"><label htmlFor="name">{copy[0]} *</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={160} /></div>
      <div className="field"><label htmlFor="email">{copy[1]} *</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className="field"><label htmlFor="phone">{copy[2]}</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={80} /></div>
      <div className="field"><label htmlFor="company">{copy[3]}</label><input id="company" name="company" autoComplete="organization" maxLength={200} /></div>
      <div className="field full"><label htmlFor="message">{copy[4]} *</label><textarea id="message" name="message" required minLength={10} maxLength={10000} /></div>
      <div className="field full">
        <label><input type="checkbox" name="consent" required /> {locale === "fr" ? "J’accepte que ces informations soient utilisées pour répondre à ma demande." : locale === "en" ? "I consent to my information being used to respond to this request." : "أوافق على استخدام هذه المعلومات للرد على طلبي."}</label>
      </div>
      {status === "error" && <div className="field full" role="alert">{copy[7]}</div>}
      <button className="cta cta-dark" type="submit" disabled={status === "sending"} aria-live="polite">{status === "sending" ? (locale === "fr" ? "Envoi..." : locale === "en" ? "Sending..." : "جارٍ الإرسال...") : copy[5]}</button>
    </form>
  );
}
