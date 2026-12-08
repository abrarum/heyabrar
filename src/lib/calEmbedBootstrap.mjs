export const CAL_EMBED_BOOTSTRAP = String.raw`
(() => {
  const bookingUrl = "https://cal.com/aifantry/20min";
  const calLink = "aifantry/20min";
  if (window.__heyAbrarCalInstalled) return;
  window.__heyAbrarCalInstalled = true;
  const initialized = new Set();

  function track(namespace, action, placement) {
    const detail = { event: namespace + "_cal_" + action, placement };
    window.dataLayer?.push(detail);
    window.dispatchEvent(new CustomEvent("cal-booking-event", { detail }));
  }

  function loadCal(namespace) {
    if (initialized.has(namespace)) return window.Cal.ns[namespace];
    initialized.add(namespace);

    (function(C, A, L) {
      const push = (queue, args) => queue.q.push(args);
      const document = C.document;
      C.Cal = C.Cal || function() {
        const cal = C.Cal;
        const args = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = document.createElement("script");
          script.src = A;
          document.head.appendChild(script);
          cal.loaded = true;
        }
        if (args[0] === L) {
          const api = function() { push(api, arguments); };
          const namespace = args[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            push(cal.ns[namespace], args);
            push(cal, ["initNamespace", namespace]);
          } else {
            push(cal, args);
          }
          return;
        }
        push(cal, args);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    window.Cal("init", namespace, { origin: "https://cal.com" });
    const cal = window.Cal.ns[namespace];
    cal("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: {
        light: { "cal-brand": "#660033" },
        dark: { "cal-brand": "#efbf04" }
      }
    });

    ["bookerViewed", "bookerReady", "linkFailed", "bookingSuccessfulV2"].forEach((action) => {
      cal("on", {
        action,
        callback: () => {
          track(namespace, action, "embed");
          if (action === "bookerViewed") {
            window.clearTimeout(window.__heyAbrarCalFallbackTimer);
          }
          if (action === "linkFailed") {
            window.location.assign(window.__heyAbrarCalFallbackUrl || bookingUrl);
          }
        }
      });
    });

    const embedScript = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
    embedScript?.addEventListener("load", () => {
      window.__heyAbrarCalScriptReady = true;
    }, { once: true });
    embedScript?.addEventListener("error", () => {
      if (window.__heyAbrarCalFallbackUrl) {
        window.location.assign(window.__heyAbrarCalFallbackUrl);
      }
    }, { once: true });

    cal("preload", { calLink });
    return cal;
  }

  function findBookingLink(target) {
    return target instanceof Element ? target.closest("[data-cal-link]") : null;
  }

  document.addEventListener("pointerover", (event) => {
    const link = findBookingLink(event.target);
    if (link) loadCal(link.dataset.calNamespace);
  }, { passive: true });

  document.addEventListener("focusin", (event) => {
    const link = findBookingLink(event.target);
    if (link) loadCal(link.dataset.calNamespace);
  });

  document.addEventListener("click", (event) => {
    const link = findBookingLink(event.target);
    if (!link) return;

    let config = {};
    try {
      config = JSON.parse(link.dataset.calConfig || "{}");
    } catch {}

    const namespace = link.dataset.calNamespace;
    const cal = loadCal(namespace);
    track(namespace, "ctaClicked", config.utm_content || namespace);
    window.__heyAbrarCalFallbackUrl = link.href;
    if (window.__heyAbrarCalScriptReady) return;

    event.preventDefault();
    cal("modal", { calLink, config });
    window.clearTimeout(window.__heyAbrarCalFallbackTimer);
    window.__heyAbrarCalFallbackTimer = window.setTimeout(() => {
      window.location.assign(link.href);
    }, 8000);
  }, true);

  window.addEventListener("load", () => {
    if (document.querySelector('[data-cal-namespace="shopify"]')) {
      window.setTimeout(() => loadCal("shopify"), 12000);
    }
  }, { once: true });
})();
`
