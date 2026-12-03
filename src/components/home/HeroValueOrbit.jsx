import Script from 'next/script';

export default function HeroValueOrbit() {
  return <div className="w-full min-w-0" style={{ maxWidth: 650 }}>
    <venmail-value-scene><p className="text-center text-lg font-semibold text-[#47382f]">Professional email. Faster replies. Better teamwork.</p></venmail-value-scene>
    <Script src="/hero-value-scene.js" strategy="afterInteractive" />
    <style jsx>{`venmail-value-scene:not(:defined) { display: grid; min-height: 380px; place-items: center; } @media (max-width: 640px) { venmail-value-scene:not(:defined) { min-height: 300px; } }`}</style>
  </div>;
}
