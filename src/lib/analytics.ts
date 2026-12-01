declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      eventParams: Record<string, string | number | boolean>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  eventParams: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", eventName, {
    ...eventParams,
    page_path: window.location.pathname,
    transport_type: "beacon"
  });
}

export function trackWhatsAppClick(ctaLocation: string) {
  trackEvent("whatsapp_click", {
    cta_location: ctaLocation,
    link_domain: "wa.me"
  });
}
