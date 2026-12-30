import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import "./ludigo.css";
import {BusinessContext} from "./components/BusinessContext";

const bodyFont = DM_Sans({variable:"--font-body",subsets:["latin"],display:"swap"});
const headingFont = Manrope({variable:"--font-heading",subsets:["latin"],display:"swap"});
export const metadata: Metadata = {
  title: "LÜDIGO – Campingplätze & Mobilheime in Europa",
  description: "Entdecke Campingplätze und Mobilheime in Europa. Beschreibe deinen Campingurlaub und finde passende Angebote bei Campingpartnern.",
  robots: process.env.VERCEL_ENV === "production" ? {index:true,follow:true} : {index:false,follow:false},
};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="de" className={`${bodyFont.variable} ${headingFont.variable}`}><body><BusinessContext preview={process.env.VERCEL_ENV!=='production'}>{process.env.VERCEL_ENV !== 'production' && <div className="preview-bar"><span><span className="status-dot"/> Camping-Testversion – die Live-Seite bleibt unverändert</span><a href="/intern/partner">Interner Partnerbereich <span aria-hidden="true">↗</span></a></div>}{children}</BusinessContext></body></html>;
}
