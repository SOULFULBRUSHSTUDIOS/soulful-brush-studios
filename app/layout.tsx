import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Soulful Brush Studios — Art that feels like home.",
  description: "Abstracts, emotive figures, and dreamy celestial pieces by Kathy Bobeck.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* GA4 (replace G-XXXXXXXXXX) */}
        <Script id="ga4" strategy="afterInteractive">
          {`
            (function(){
              if (typeof window === 'undefined') return;
              if (!window.localStorage.getItem('cookie-consent')) return;
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            })();
          `}
        </Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive" />
        {/* Cookie Banner */}
        <div id="cookie-banner" style={{position:'fixed',bottom:16,left:16,right:16,background:'#111',border:'1px solid #333',borderRadius:12,padding:'12px 16px',display:'none',zIndex:1000}}>
          <div style={{display:'flex',gap:12,justifyContent:'space-between',alignItems:'center',flexWrap:'wrap'}}>
            <span style={{color:'#ddd',fontSize:14}}>We use cookies for basic analytics. By clicking Accept, you consent.</span>
            <div style={{display:'flex',gap:8}}>
              <button id="cookie-accept" style={{background:'#f59e0b',color:'#000',borderRadius:8,padding:'8px 12px',fontWeight:600}}>Accept</button>
              <button id="cookie-decline" style={{background:'#222',color:'#ddd',border:'1px solid #444',borderRadius:8,padding:'8px 12px'}}>Decline</button>
            </div>
          </div>
        </div>
        <Script id="cookie-banner-logic" strategy="afterInteractive">
          {`
            (function(){
              try {
                var banner = document.getElementById('cookie-banner');
                var accepted = window.localStorage.getItem('cookie-consent');
                if (!accepted) { banner.style.display = 'block'; }
                var acc = document.getElementById('cookie-accept');
                var dec = document.getElementById('cookie-decline');
                if (acc) acc.onclick = function(){ window.localStorage.setItem('cookie-consent','yes'); banner.style.display='none'; window.location.reload(); };
                if (dec) dec.onclick = function(){ window.localStorage.setItem('cookie-consent','no'); banner.style.display='none'; };
              } catch(e){}
            })();
          `}
        </Script>
      </body>
    </html>
  );
}