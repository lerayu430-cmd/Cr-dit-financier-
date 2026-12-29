"use client";
export default function LogoutButton(){async function logout(){await fetch("/api/admin/logout",{method:"POST"});window.location.href="/professionnel";}return <button className="secondary" onClick={logout}>Se déconnecter</button>}
