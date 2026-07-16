import { NextResponse } from "next/server";

export const runtime = "nodejs";

const requiredFields = ["company", "name", "phone", "email", "objectType", "service", "postal", "city", "area", "message", "privacy"] as const;
const acceptedFileTypes = new Set(["application/pdf", "image/jpeg", "image/png"]);

export async function POST(request: Request) {
  const formData = await request.formData();

  for (const field of requiredFields) {
    const value = formData.get(field);
    if (typeof value !== "string" || !value.trim()) {
      return NextResponse.json({ message: "Bitte füllen Sie alle Pflichtfelder aus." }, { status: 400 });
    }
  }

  const email = String(formData.get("email"));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }, { status: 400 });
  }

  const postal = String(formData.get("postal"));
  if (!/^\d{5}$/.test(postal)) {
    return NextResponse.json({ message: "Bitte geben Sie eine fünfstellige Postleitzahl ein." }, { status: 400 });
  }

  const attachment = formData.get("attachment");
  if (attachment instanceof File && attachment.size > 0) {
    if (attachment.size > 10 * 1024 * 1024 || !acceptedFileTypes.has(attachment.type)) {
      return NextResponse.json({ message: "Der Anhang muss PDF, JPG oder PNG sein und darf maximal 10 MB groß sein." }, { status: 400 });
    }
  }

  const webhookUrl = process.env.PROPER_FORM_WEBHOOK_URL;
  if (!webhookUrl) {
    if (process.env.NODE_ENV === "development") {
      return NextResponse.json({ ok: true, preview: true });
    }
    return NextResponse.json({ message: "Das Anfrageformular ist noch nicht mit dem Empfänger verbunden." }, { status: 503 });
  }

  formData.append("source", "proper.de Angebotsanfrage");
  formData.append("submittedAt", new Date().toISOString());

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(15_000),
    });

    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "Die Anfrage konnte momentan nicht übermittelt werden." }, { status: 502 });
  }
}
