"use client";

import Script from "next/script";

/**
 * Google Analytics 4 + Cloudflare Web Analytics
 *
 * Measurement ID: G-HY3PW3N3TW (corrected March 18, 2026)
 */
export default function Analytics() {
  const gaId = "G-HY3PW3N3TW"; // Hardcoded correct Measurement ID
  const cfBeacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

  return (
    <>
      {/* Google Analytics 4 */}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                  page_title: document.title,
                  anonymize_ip: false,
                  allow_google_signals: true,
                  allow_ad_personalization_signals: true,
                });
              `,
            }}
          />
        </>
      )}

      {/* Cloudflare Web Analytics */}
      {cfBeacon && (
        <Script
          id="cf-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.CF_TOKEN='${cfBeacon}';`,
          }}
        />
      )}
    </>
  );
}
