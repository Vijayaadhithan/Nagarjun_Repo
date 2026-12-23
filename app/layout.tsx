import "./site.css";
import "./guides.css";
import "./intro.css";
import type { Metadata } from "next";
const demo = process.env.DEMO_BUILD === "1";
export const metadata: Metadata = {
  robots: demo ? { index: false, follow: false } : undefined,
  metadataBase: new URL(
    demo ? "https://nagarjun.querix.co" : "https://nakarjun.com",
  ),
  title: { default: "Nakarjun & Co.", template: "%s | Nakarjun & Co." },
  description:
    "Building plan approval, architectural and structural design, land approvals, property valuation and civil construction in Udumalpet, Tamil Nadu.",
};
// Set the flag before paint. Default to an unobstructed page without JS or storage.
const introSetup = `(function(){
 try{
   if(!['/','/ta/','/ta'].includes(location.pathname)||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches||(sessionStorage.getItem('nakarjun.intro')&&new URLSearchParams(location.search).get('intro')!=='replay'))return;
   sessionStorage.setItem('nakarjun.intro','seen');
   const root=document.documentElement;
   root.setAttribute('data-opening','');
   root.setAttribute('data-first-view','');
   const release=()=>root.removeAttribute('data-opening');
   setTimeout(release,3800);
 }catch{}
})()`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introSetup }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
