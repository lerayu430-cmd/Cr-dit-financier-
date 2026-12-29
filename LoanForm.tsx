"use client";

import { FormEvent, useMemo, useState } from "react";

type Props = { mode: "simulation" | "application" };
const money = (n: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

export default function LoanForm({ mode }: Props) {
  const [amount, setAmount] = useState(mode === "simulation" ? "5000" : "5000");
  const [months, setMonths] = useState("24");
  const [rate, setRate] = useState("6");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const monthly = useMemo(() => {
    const p = Number(amount), n = Number(months), r = Number(rate) / 1200;
    if (!p || p <= 0 || !n || !Number.isFinite(r) || r < 0) return 0;
    return r === 0 ? p / n : p * r / (1 - Math.pow(1 + r, -n));
  }, [amount, months, rate]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode === "simulation") return;
    setBusy(true); setMessage(""); setError(false);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/applications", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "L'envoi a échoué.");
      setMessage("Votre demande a bien été transmise. Elle sera examinée par l'équipe de Credit financier.");
      form.reset(); setAmount("5000"); setMonths("24");
    } catch (err) {
      setError(true); setMessage(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally { setBusy(false); }
  }

  if (mode === "simulation") return <div className="grid">
    <div className="field"><label>Montant souhaité (€)</label><input type="number" min="100" max="1000000" value={amount} onChange={e=>setAmount(e.target.value)} /></div>
    <div className="field"><label>Durée</label><select value={months} onChange={e=>setMonths(e.target.value)}>{[6,12,24,36,48,60,72].map(x=><option key={x} value={x}>{x} mois</option>)}</select></div>
    <div className="field"><label>Taux annuel indicatif (%)</label><input type="number" min="0" max="50" step=".1" value={rate} onChange={e=>setRate(e.target.value)} /></div>
    <div className="result full"><span className="muted">Mensualité estimée</span><strong>{money(monthly)}</strong><span className="muted">Total estimé : {money(monthly*Number(months))} · hors frais et assurance éventuels.</span></div>
  </div>;

  return <form onSubmit={submit}>
    <div className="grid">
      <div className="field"><label>Nom complet *</label><input name="name" required maxLength={100} autoComplete="name"/></div>
      <div className="field"><label>E-mail *</label><input name="email" type="email" required maxLength={254} autoComplete="email"/></div>
      <div className="field"><label>Téléphone *</label><input name="phone" type="tel" required maxLength={30} autoComplete="tel"/></div>
      <div className="field"><label>Type de prêt *</label><select name="type" required><option value="Personnel">Prêt personnel</option><option value="Professionnel">Prêt professionnel</option></select></div>
      <div className="field"><label>Montant demandé (€) *</label><input name="amount" type="number" min="100" max="1000000" step="50" required value={amount} onChange={e=>setAmount(e.target.value)}/></div>
      <div className="field"><label>Durée souhaitée *</label><select name="duration" value={months} onChange={e=>setMonths(e.target.value)}>{[6,12,24,36,48,60,72].map(x=><option key={x} value={x}>{x} mois</option>)}</select></div>
      <div className="field full"><label>Objet du financement *</label><textarea name="purpose" required rows={4} maxLength={1500} placeholder="Décrivez votre projet en quelques lignes."/></div>
      <div className="field full"><label><input type="checkbox" name="consent" value="yes" required style={{width:"auto",marginRight:8}}/>J'accepte que mes informations soient utilisées pour traiter ma demande. *</label></div>
    </div>
    <div className="row"><button disabled={busy}>{busy ? "Envoi en cours…" : "Envoyer ma demande"}</button></div>
    {message && <div role="status" className={error ? "error" : "success"}>{message}</div>}
  </form>;
}
