import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const phone = clean(body.phone, 30);
    const type = clean(body.type, 30);
    const purpose = clean(body.purpose, 1500);
    const amount = Number(body.amount);
    const duration = Number(body.duration);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !purpose ||
        !["Personnel", "Professionnel"].includes(type) ||
        !Number.isFinite(amount) || amount < 100 || amount > 1_000_000 ||
        ![6,12,24,36,48,60,72].includes(duration) || body.consent !== "yes") {
      return NextResponse.json({ error: "Veuillez vérifier les champs obligatoires." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.LOAN_NOTIFICATION_EMAIL;
    const from = process.env.EMAIL_FROM;
    if (!apiKey || !to || !from) {
      return NextResponse.json({ error: "Le service e-mail n'est pas encore configuré. Contactez l'administrateur." }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const safe = (s: string) => s.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]!));
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Nouvelle demande de prêt ${type.toLowerCase()} — ${name}`,
      html: `<h2>Nouvelle demande sur Credit financier</h2>
        <p><b>Nom :</b> ${safe(name)}</p><p><b>E-mail :</b> ${safe(email)}</p>
        <p><b>Téléphone :</b> ${safe(phone)}</p><p><b>Type :</b> ${safe(type)}</p>
        <p><b>Montant :</b> ${amount.toLocaleString("fr-FR")} €</p><p><b>Durée :</b> ${duration} mois</p>
        <p><b>Objet :</b><br/>${safe(purpose).replace(/\n/g, "<br/>")}</p>
        <hr/><p>Demande reçue le ${new Date().toLocaleString("fr-FR")}.</p>`
    });
    if (result.error) {
      console.error("Resend error", result.error);
      return NextResponse.json({ error: "Impossible d'envoyer l'e-mail pour le moment." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Application API error", error);
    return NextResponse.json({ error: "Erreur serveur lors de l'envoi." }, { status: 500 });
  }
}
