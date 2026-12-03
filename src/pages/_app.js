import "@/styles/globals.css";
import MainLayout from "@/components/layout/MainLayout";
import Script from "next/script";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { ABTestProvider } from "@/contexts/ABTestContext";
import SeoDefaults from '@/components/SeoDefaults';
import { PRICING_PREVIEW } from '@/config/pricing.mjs';

export default function App({ Component, pageProps }) {
  return (
    <CurrencyProvider>
      <ABTestProvider>
        <SeoDefaults />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-18DJTP5FYM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-18DJTP5FYM');
            (window.__venmailPendingEvents || []).forEach(function(event) { gtag('event', event[0], event[1]); });
            window.__venmailPendingEvents = [];
          `}
        </Script>
        <MainLayout>
          {PRICING_PREVIEW && <div role="status" className="bg-amber-100 px-4 py-3 text-center text-sm font-semibold text-amber-950">Staging preview: new pricing checkout is not enabled. Do not make payments.</div>}
          <Component {...pageProps} />
        </MainLayout>
      </ABTestProvider>
    </CurrencyProvider>
  );
}
