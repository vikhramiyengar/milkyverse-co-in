(() => {
  if (window.__MV_TRACK_LOADED) return;
  window.__MV_TRACK_LOADED = true;

  const GA4_ID = "G-FZWKC57X7M";
  const LI_PARTNER_ID = "10647620";
  const META_PIXEL_ID = ""; // Set once Milkyverse Web Dataset is created past Meta 2FA

  // 1. Google Analytics 4 (gtag.js)
  if (GA4_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { send_page_view: true });
    const gs = document.createElement("script");
    gs.async = true;
    gs.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    document.head.appendChild(gs);
  }

  // 2. LinkedIn Insight Tag
  if (LI_PARTNER_ID) {
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(LI_PARTNER_ID);
    if (!window.lintrk) {
      window.lintrk = function(a, b) { window.lintrk.q.push([a, b]); };
      window.lintrk.q = [];
    }
    const ls = document.createElement("script");
    ls.type = "text/javascript";
    ls.async = true;
    ls.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
    document.head.appendChild(ls);
  }

  // 3. Meta Pixel (activates automatically as soon as META_PIXEL_ID is populated)
  if (META_PIXEL_ID && !window.fbq) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  // Unified event dispatcher (also mirrors window.va calls from Next.js homepage brief modal)
  const track = (name, data) => {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, data || {});
      if (typeof window.fbq === "function") {
        window.fbq(name === "brief_sent" ? "track" : "trackCustom", name === "brief_sent" ? "Lead" : name, data || {});
      }
      if (typeof window.lintrk === "function" && name === "brief_sent") window.lintrk("track", {});
    } catch {}
  };
  window.__MV_TRACK = track;
  if (typeof window.va !== "function") {
    window.va = function(cmd, payload) {
      if (cmd === "event" && payload && payload.name) track(payload.name, payload.data || {});
    };
  }
})();
