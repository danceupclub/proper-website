import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  for (const key of ["role","firstName","lastName","startDate","drivingLicence","experience","email","phone","privacy"]) {
    const value=form.get(key); if(typeof value!=="string" || !value.trim()) return NextResponse.json({message:"Bitte füllen Sie alle Pflichtfelder aus."},{status:400});
  }
  const cv=form.get("cv");
  if(cv instanceof File && cv.size > 2*1024*1024) return NextResponse.json({message:"Der Lebenslauf darf maximal 2 MB groß sein."},{status:400});
  const webhook=process.env.PROPER_APPLICATION_WEBHOOK_URL;
  if(!webhook) return process.env.NODE_ENV === "development" ? NextResponse.json({ok:true,preview:true}) : NextResponse.json({message:"Das Bewerbungsformular ist noch nicht mit dem Empfänger verbunden."},{status:503});
  form.append("submittedAt",new Date().toISOString());
  try { const response=await fetch(webhook,{method:"POST",body:form,signal:AbortSignal.timeout(15000)}); if(!response.ok) throw new Error(); return NextResponse.json({ok:true}); }
  catch { return NextResponse.json({message:"Die Bewerbung konnte momentan nicht übermittelt werden."},{status:502}); }
}
