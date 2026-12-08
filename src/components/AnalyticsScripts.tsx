"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureUtmFromUrl } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";
const NAVER_WCS_ID = process.env.NEXT_PUBLIC_NAVER_WCS_ID?.trim() || "";

export function AnalyticsScripts() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtmFromUrl();
    if (typeof window === "undefined") return;

    if (GA_ID && typeof window.gtag === "function") {
      window.gtag("config", GA_ID, { page_path: pathname });
    }
    if (META_PIXEL_ID && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
    if (NAVER_WCS_ID && typeof window.wcs_do === "function") {
      window.wcs_do();
    }
  }, [pathname]);

  return (
    <>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      {META_PIXEL_ID && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
      )}

      {NAVER_WCS_ID && (
        <>
          <Script
            src="https://wcs.naver.net/wcslog.js"
            strategy="afterInteractive"
            onLoad={() => {
              if (!window.wcs_add) window.wcs_add = {};
              window.wcs_add["wa"] = NAVER_WCS_ID;
              if (window.wcs?.inflow) window.wcs.inflow();
              if (window.wcs_do) window.wcs_do();
            }}
          />
        </>
      )}
    </>
  );
}
