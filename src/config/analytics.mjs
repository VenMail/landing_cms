const measurementId = "G-18DJTP5FYM";

export const analyticsScriptUrl = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;

export const analyticsBootstrap = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${measurementId}');
  (window.__venmailPendingEvents || []).forEach(function(event) { gtag('event', event[0], event[1]); });
  window.__venmailPendingEvents = [];
`;
