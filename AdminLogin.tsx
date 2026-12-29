"use client";

import { FormEvent, useState } from "react";

export default function AdminLogin() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");
    try {const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Connexion impossible");window.location.href="/professionnel";}
    catch(err){setError(err instanceof Error?err.message:"Erreur");}finally{setBusy(false);}
  }
  return <><header className="top"><div className="brand">◈ <span>Credit</span> financier</div><a href="/">Retour au site</a></header><main className="auth"><section className="card"><h2>Espace professionnel</h2><p className="sub">Connexion réservée à l'administrateur.</p><form onSubmit={submit}><div className="field"><label>E-mail administrateur</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></div><div className="field" style={{marginTop:14}}><label>Mot de passe</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></div><div className="row"><button disabled={busy}>{busy?"Connexion…":"Se connecter"}</button></div>{error&&<p className="error">{error}</p>}</form><p className="muted">Identifiants définis dans le fichier d'environnement du serveur.</p></section></main></>;
}
