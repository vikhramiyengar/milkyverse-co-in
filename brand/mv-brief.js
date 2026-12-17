(() => {
  if (window.__MV_BRIEF_INIT) return;
  window.__MV_BRIEF_INIT = true;

  const ENDPOINT = "https://formsubmit.co/ajax/506e9fdf6145256fc0058f0023fef1d3";
  const path = location.pathname.toLowerCase();
  const defaultService =
    path.startsWith("/cro") ? "Shopify CRO & Storefront" :
    path.startsWith("/performance") ? "Performance Marketing (Meta / Google)" :
    path.startsWith("/ai") ? "Production AI & Automation" :
    path.startsWith("/3d") ? "3D / CGI & Hardware Look-Dev" :
    "Website / App / Full-Stack Build";

  // Persist UTM or referrer attribution across session
  let source = "direct";
  try {
    const qs = new URLSearchParams(location.search);
    const utm = qs.get("utm_source");
    if (utm) {
      source = [utm, qs.get("utm_medium"), qs.get("utm_campaign")].filter(Boolean).join(" / ");
      sessionStorage.setItem("mv-source", source);
    } else {
      const saved = sessionStorage.getItem("mv-source");
      if (saved) source = saved;
      else if (document.referrer) {
        const host = new URL(document.referrer).hostname;
        if (host && host !== location.hostname) source = host;
      }
    }
  } catch {}

  // Lightweight tracking dispatcher (fires into GA4 / Meta Pixel / LinkedIn when IDs are configured)
  const track = (ev, data) => {
    try {
      if (typeof window.gtag === "function") window.gtag("event", ev, data || {});
      if (typeof window.fbq === "function") window.fbq("trackCustom", ev, data || {});
      if (typeof window.lintrk === "function" && ev === "brief_sent") window.lintrk("track", { conversion_id: 31307012 });
    } catch {}
  };
  window.__MV_TRACK = track;

  const css = `
    #mv-brief-dialog{position:fixed;inset:0;margin:auto;width:min(540px,calc(100vw - 28px));max-height:calc(100vh - 32px);overflow:auto;padding:0;border:1px solid rgba(255,255,255,.14);border-radius:18px;background:#0a0b0f;color:#f4f3ef;box-shadow:0 32px 96px rgba(0,0,0,.78);font-family:"Hanken Grotesk",-apple-system,BlinkMacSystemFont,sans-serif;z-index:99999}
    #mv-brief-dialog::backdrop{background:rgba(3,4,7,.76);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
    .mvb-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:24px 26px 14px;border-bottom:1px solid rgba(255,255,255,.08)}
    .mvb-eyebrow{font-family:"Space Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#e89b3c;margin-bottom:6px}
    .mvb-title{font-family:"Archivo",sans-serif;font-size:24px;font-weight:700;letter-spacing:-.03em;margin:0;color:#f4f3ef}
    .mvb-close{appearance:none;background:rgba(255,255,255,.05);color:#f4f3ef;border:1px solid rgba(255,255,255,.14);border-radius:999px;width:34px;height:34px;font-size:18px;line-height:1;cursor:pointer;flex-shrink:0}
    .mvb-close:hover{border-color:#e89b3c;color:#e89b3c}
    .mvb-body{padding:20px 26px 24px;display:flex;flex-direction:column;gap:13px}
    .mvb-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    @media(max-width:520px){.mvb-row{grid-template-columns:1fr}}
    .mvb-field{display:flex;flex-direction:column;gap:5px}
    .mvb-field label{font-family:"Space Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:rgba(244,243,239,.62)}
    .mvb-field input,.mvb-field select,.mvb-field textarea{width:100%;padding:11px 13px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:#11131a;color:#f4f3ef;font:inherit;font-size:14px;outline:none}
    .mvb-field input:focus,.mvb-field select:focus,.mvb-field textarea:focus{border-color:#e89b3c}
    .mvb-field textarea{min-height:92px;resize:vertical}
    .mvb-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:4px}
    .mvb-submit{appearance:none;cursor:pointer;padding:12px 22px;border-radius:999px;border:0;background:#f4f3ef;color:#050507;font-family:"Archivo",sans-serif;font-weight:700;font-size:14px;letter-spacing:-.01em;transition:background .18s}
    .mvb-submit:hover{background:#e89b3c}
    .mvb-submit:disabled{opacity:.55;cursor:wait}
    .mvb-alt{font-size:12.5px;color:rgba(244,243,239,.6)}
    .mvb-alt a{color:#e89b3c;text-decoration:underline}
    .mvb-status{font-size:13px;min-height:18px;color:#e89b3c}
    #mv-brief-fab{position:fixed;right:20px;bottom:20px;z-index:9998;display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;border:1px solid rgba(232,155,60,.45);background:rgba(10,11,15,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f4f3ef;font-family:"Space Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;box-shadow:0 12px 32px rgba(0,0,0,.45);transition:transform .18s,border-color .18s,background .18s}
    #mv-brief-fab:hover{transform:translateY(-2px);border-color:#e89b3c;background:#14161e}
    #mv-brief-fab i{width:7px;height:7px;border-radius:50%;background:#e89b3c;display:inline-block}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const dlg = document.createElement("dialog");
  dlg.id = "mv-brief-dialog";
  dlg.setAttribute("aria-label", "Start a project brief with Milkyverse");
  dlg.innerHTML = `
    <div class="mvb-head">
      <div>
        <div class="mvb-eyebrow">MILKYVERSE · MUMBAI · 24H REPLY</div>
        <h2 class="mvb-title">Start a brief<span style="color:#e89b3c">.</span></h2>
      </div>
      <button type="button" class="mvb-close" aria-label="Close">×</button>
    </div>
    <form class="mvb-body" id="mv-brief-form">
      <input type="text" name="botcheck" tabindex="-1" autocomplete="off" style="display:none" />
      <div class="mvb-row">
        <div class="mvb-field">
          <label for="mvb-name">Your name *</label>
          <input id="mvb-name" name="name" type="text" required placeholder="Rohan Mehta" />
        </div>
        <div class="mvb-field">
          <label for="mvb-email">Work email *</label>
          <input id="mvb-email" name="email" type="email" required placeholder="rohan@brand.com" />
        </div>
      </div>
      <div class="mvb-row">
        <div class="mvb-field">
          <label for="mvb-phone">WhatsApp / Phone</label>
          <input id="mvb-phone" name="phone" type="tel" placeholder="+91 98..." />
        </div>
        <div class="mvb-field">
          <label for="mvb-service">Practice</label>
          <select id="mvb-service" name="service">
            <option>3D / CGI &amp; Hardware Look-Dev</option>
            <option>Website / App / Full-Stack Build</option>
            <option>Shopify CRO &amp; Storefront</option>
            <option>Performance Marketing (Meta / Google)</option>
            <option>Production AI &amp; Automation</option>
          </select>
        </div>
      </div>
      <div class="mvb-field">
        <label for="mvb-brief">What are we building or scaling? *</label>
        <textarea id="mvb-brief" name="brief" required placeholder="Share your URL, timeline, or target metric. We reply within one working day."></textarea>
      </div>
      <div class="mvb-status" id="mvb-status" role="status" aria-live="polite"></div>
      <div class="mvb-actions">
        <button type="submit" class="mvb-submit" id="mvb-submit">Send brief ↗</button>
        <div class="mvb-alt">Or email <a href="mailto:connect@milkyverse.co.in" data-mv-direct="1">connect@milkyverse.co.in</a></div>
      </div>
    </form>
  `;
  document.body.appendChild(dlg);

  const sel = dlg.querySelector("#mvb-service");
  if (sel) sel.value = defaultService;

  const fab = document.createElement("button");
  fab.id = "mv-brief-fab";
  fab.type = "button";
  fab.innerHTML = '<i></i> Start a brief ↗';
  document.body.appendChild(fab);

  const openModal = (serviceOverride) => {
    if (serviceOverride && sel) {
      for (const opt of sel.options) {
        if (opt.value.toLowerCase().includes(serviceOverride.toLowerCase())) { sel.value = opt.value; break; }
      }
    }
    if (!dlg.open) dlg.showModal();
    track("brief_open", { page: location.pathname, source });
  };

  fab.addEventListener("click", () => openModal());
  dlg.querySelector(".mvb-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  window.addEventListener("milkyverse:brief", () => openModal());

  // Intercept mailto:connect@milkyverse.co.in CTAs (except direct fallback inside dialog)
  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:connect@milkyverse.co.in"]') : null;
    if (!a || a.dataset.mvDirect === "1") return;
    e.preventDefault();
    openModal();
  });

  const form = dlg.querySelector("#mv-brief-form");
  const statusEl = dlg.querySelector("#mvb-status");
  const submitBtn = dlg.querySelector("#mvb-submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get("botcheck")) return;
    submitBtn.disabled = true;
    statusEl.textContent = "Sending brief…";
    try {
      const svc = fd.get("service") || defaultService;
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New brief — ${svc} — ${fd.get("name")}`,
          _template: "table",
          _autoresponse: "Thanks, your brief reached Milkyverse. We read every one and reply within one working day. — Milkyverse, Mumbai",
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone") || "not given",
          service: svc,
          message: fd.get("brief"),
          source,
          page: location.pathname,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "send failed");
      track("brief_sent", { service: svc, page: location.pathname, source });
      form.reset();
      if (sel) sel.value = defaultService;
      statusEl.textContent = "Brief received — we will reply within one working day.";
    } catch {
      statusEl.textContent = "Could not send right now — please email connect@milkyverse.co.in directly.";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
