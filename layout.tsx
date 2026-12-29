import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Credit financier | Demande de financement",
  description: "Simulation et demande de financement personnel ou professionnel."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
