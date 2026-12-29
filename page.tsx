import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import AdminLogin from "@/components/AdminLogin";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export default async function ProfessionalPage() {
  const authenticated = await isAdmin();
  if (!authenticated) return <AdminLogin />;
  return <><header className="top"><div className="brand">◈ <span>Credit</span> financier</div><a href="/">Voir le site public</a></header>
    <main className="wrap"><section className="card">
      <div className="adminHead"><div><h2>Espace professionnel</h2><p className="sub">Espace privé de gestion.</p></div><LogoutButton /></div>
      <div className="success">Connexion administrateur active.</div>
      <h3 style={{marginTop:24}}>Réception des demandes</h3>
      <p>Chaque nouvelle demande envoyée depuis le formulaire public est transmise à l'adresse configurée dans <code>LOAN_NOTIFICATION_EMAIL</code>. Vous pouvez répondre directement au client depuis votre messagerie : son adresse est définie comme adresse de réponse.</p>
      <p>Pour consulter les demandes, utilisez la boîte de réception de cette adresse e-mail. Pensez à vérifier également les courriers indésirables.</p>
      <div className="notice"><b>Sécurité :</b> cette page est protégée par un mot de passe serveur. Ne partagez jamais vos variables secrètes. Pour une exploitation réelle, ajoutez une protection anti-spam / limitation de débit, une politique de confidentialité et un stockage sécurisé si vous devez conserver des dossiers clients.</div>
    </section></main><footer className="footer">Espace professionnel — Credit financier</footer></>;
}
