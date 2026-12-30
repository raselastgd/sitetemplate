// The exported pages contain their own initial React data. Only the interactive
// filters and dialogs need additional reads from the local JSON snapshots.
(() => {
  "use strict";
  const homepage = document.currentScript.hasAttribute("data-homepage");
  const icons = new Set(["cloudflare", "elasticsearch", "php", "pwa", "redis"]);

  function navigate(path, action) {
    const url = new URL(path, location.href);
    if (!["http:", "https:"].includes(url.protocol)) return;
    if (action === "replace") location.replace(url.href);
    else location.assign(url.href);
  }

  function dialog(title, message) {
    const panel = document.createElement("dialog");
    const heading = document.createElement("h2");
    const copy = document.createElement("p");
    const close = document.createElement("button");
    heading.textContent = title;
    copy.textContent = message;
    close.textContent = "Close";
    panel.style.cssText = "margin:auto;padding:28px;max-width:min(92vw,460px);background:white;color:#161619;border-radius:24px;box-shadow:0 22px 100px #0004";
    heading.style.cssText = "font:600 24px/1.2 'Clash Grotesk',sans-serif";
    copy.style.cssText = "margin:14px 0 22px;font:15px/1.6 Geist,sans-serif";
    close.style.cssText = "border-radius:32px;background:#111;color:white;padding:9px 24px;cursor:pointer";
    close.onclick = () => panel.close();
    panel.onclose = () => panel.remove();
    panel.append(heading, copy, close);
    document.body.append(panel);
    panel.showModal();
  }

  async function query(path, options) {
    const { pathname, searchParams } = new URL(path, location.origin);
    if ((options.method || "GET").toUpperCase() !== "GET") {
      if (pathname === "/api/v1/chatbot/message") {
        return Response.json({ data: {
          reply: "Live chat is unavailable in this local preview. You can explore the project estimate form below.",
          showContactCta: true
        } });
      }
      const message = "This local preview cannot send messages. Your details have stayed on this device.";
      dialog("Local preview", message);
      return Response.json({ message }, { status: 503 });
    }
    const policy = pathname.startsWith("/api/v1/policies/");
    const file = policy ? "/api/v1/policies" : pathname;
    const response = await fetch(file + ".json", { signal: options.signal });
    if (!response.ok) return response;
    if (policy) {
      const { data } = await response.json();
      return Response.json({ data: data.find(item => pathname.endsWith("/" + item.slug)) });
    }
    if (pathname !== "/api/v1/blogs") return response;

    const result = await response.json();
    const category = searchParams.get("category");
    const industries = searchParams.getAll("industry");
    const term = searchParams.get("search")?.toLowerCase();
    result.data.blogs = result.data.blogs.filter(post => {
      if (category && post.category !== category) return false;
      if (industries.length && !industries.includes(post.industry)) return false;
      return !term || [post.title, post.subtitle, post.summary, ...(post.tags || [])]
        .some(value => value?.toLowerCase().includes(term));
    });
    return Response.json(result);
  }

  window.probeyLocal = Object.freeze({
    navigate, query,
    icon: name => icons.has(name) ? "/icons/" + name + ".svg" : null,
    newsletter: () => dialog("Local preview", "Newsletter sign-up is unavailable in this preview."),
    review: item => dialog(item.name, item.quote || item.description)
  });

  const hidePopups = () => {
    document.querySelectorAll("[class*='fixed'], [style*='fixed'], [role='dialog']").forEach(el => {
      const t = (el.textContent || "").toLowerCase();
      if (t.includes("we value your privacy") || t.includes("talk about your project") || t.includes("probey ai")) {
        const closeBtn = el.querySelector("button[aria-label='Close popup']");
        if (closeBtn) closeBtn.click();
        el.style.setProperty("display", "none", "important");
        document.body.style.removeProperty("overflow");
        document.documentElement.style.removeProperty("overflow");
      }
    });
  };
  const replaceBrand = () => {
    if (document.title && /probey/i.test(document.title)) {
      document.title = document.title.replace(/probey\s*services(\s*private\s*limited)?/gi, "ASTGD").replace(/probey/gi, "ASTGD");
    }
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (/@|https?:\/\//i.test(node.nodeValue)) continue;
      if (/probey|2016|Noida|designs, builds and runs/i.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue
          .replace(/probey\s*services(\s*private\s*limited)?/gi, "ASTGD")
          .replace(/probeyservices/gi, "ASTGD")
          .replace(/probey/gi, "ASTGD")
          .replace(/SOFTWARE DEVELOPMENT COMPANY · SINCE 2016/gi, "ADVANCE SOFTWARE TECHNOLOGY & GAMING DEVELOPMENT · SINCE 2013")
          .replace(/SINCE 2016/g, "SINCE 2013")
          .replace(/since 2016/gi, "since 2013")
          .replace(/^2016$/g, "2013")
          .replace(/designs, builds and runs Software, Web and Apps for companies in 30\+ countries\. You get a fixed quote before we start, and you own all the code\./gi, "delivers Your Future Solution — Custom ERP, Web, Mobile, AI, and enterprise software from USA & Bangladesh since 2013.")
          .replace(/Noida, India/gi, "Rajshahi, Bangladesh");
      }
    }
  };
  const astgdProducts = [
    { name: "Valid Email Verifier", desc: "High-throughput desktop tool to verify, clean, and validate email lists with precision." },
    { name: "Email Sorter Ultimate", desc: "Fast email sorting, deduplication, and domain-based filtering for marketing teams." },
    { name: "Extract Any Mail Ultimate", desc: "Automated email extraction and lead discovery across web and local sources." },
    { name: "Rapid Email Sender", desc: "High-volume bulk email campaign and SMTP delivery software built for scale." },
    { name: "Custom ERP & Accounting", desc: "Enterprise resource planning, inventory, billing, and accounting management suite." },
    { name: "Hospital & Pharmacy Suite", desc: "Complete healthcare, patient records, and pharmacy operations management system." }
  ];
  const replaceSectionImages = () => {
    document.querySelectorAll("section").forEach(sec => {
      const t = (sec.textContent || "").toLowerCase();
      if (t.includes("real projects") || t.includes("our products · astgd")) {
        sec.querySelectorAll("h3, h4").forEach((el, i) => {
          if (astgdProducts[i] && el.textContent !== astgdProducts[i].name) {
            el.textContent = astgdProducts[i].name;
            const p = el.parentElement?.querySelector("p");
            if (p && p.textContent !== astgdProducts[i].desc) p.textContent = astgdProducts[i].desc;
          }
        });
      }
      if (t.includes("real projects") || t.includes("our products · astgd") || t.includes("ai that ships") || t.includes("step-by-step process")) {
        sec.querySelectorAll("img").forEach(img => {
          if (!img.src.includes("astgd-team.jpg")) {
            img.src = "/images/astgd-team.jpg";
            img.removeAttribute("srcset");
          }
        });
      }
    });
  };
  const replaceHeroWithAstgd = () => {
    if (homepage) return;
    const hero = document.querySelector("section:has(h1)");
    if (!hero || hero.dataset.astgdHero === "1" || hero.querySelector("section")) return;
    hero.dataset.astgdHero = "1";
    hero.innerHTML = `
      <div style="max-width:1480px;margin:0 auto;padding:72px 32px 64px;display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));align-items:center;gap:48px;position:relative;z-index:2;">
        <div style="text-align:left;">
          <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:9999px;border:1px solid #BFDBFE;background:#ECF3FF;color:#2563EB;font-size:13px;font-weight:600;margin-bottom:24px;">
            <span>✦</span><span>19 years of software craftsmanship</span>
          </div>
          <h1 style="font-size:clamp(2.4rem,4.5vw,4rem);font-weight:700;line-height:1.12;letter-spacing:-0.025em;color:#0F172A;margin:0 0 20px;">
            Software that moves your<br/>
            <span style="display:inline-block;margin-top:8px;padding:2px 18px 6px;border-radius:14px;background:linear-gradient(90deg,#2563EB 0%,#0EA5E9 100%);color:#ffffff;">team in sync</span>
          </h1>
          <p style="max-width:560px;margin:0 0 32px;font-size:17px;line-height:1.65;color:#475569;">
            From battle-tested email marketing tools to complete business and education platforms — we design, build, and ship software that teams rely on every day.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:14px;margin-bottom:48px;">
            <a href="/solutions" style="display:inline-flex;align-items:center;gap:8px;padding:13px 28px;border-radius:9999px;background:linear-gradient(135deg,#2563EB 0%,#0EA5E9 100%);color:#ffffff;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 8px 24px rgba(37,99,235,0.28);">
              Explore our products →
            </a>
            <a href="/contact" style="display:inline-flex;align-items:center;padding:13px 28px;border-radius:9999px;background:#ffffff;border:1px solid #CBD5E1;color:#0F172A;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 2px 8px rgba(15,23,42,0.04);">
              Start a project
            </a>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;border-top:1px solid #E2E8F0;padding-top:28px;">
            <div><div style="font-size:28px;font-weight:700;color:#0F172A;">19+</div><div style="font-size:12px;color:#64748B;margin-top:4px;">Years of experience</div></div>
            <div><div style="font-size:28px;font-weight:700;color:#0F172A;">25+</div><div style="font-size:12px;color:#64748B;margin-top:4px;">Products shipped</div></div>
            <div><div style="font-size:28px;font-weight:700;color:#0F172A;">500+</div><div style="font-size:12px;color:#64748B;margin-top:4px;">Happy customers</div></div>
            <div><div style="font-size:28px;font-weight:700;color:#0F172A;">40+</div><div style="font-size:12px;color:#64748B;margin-top:4px;">Team members</div></div>
          </div>
        </div>
        <div style="display:flex;justify-content:center;align-items:center;">
          <svg viewBox="0 0 600 440" style="width:100%;max-width:620px;height:auto;overflow:visible;" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#2563EB"/></linearGradient>
              <linearGradient id="gPurple" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#6366F1"/></linearGradient>
              <linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F97316"/><stop offset="100%" stop-color="#DC2626"/></linearGradient>
              <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.9"/><stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.6"/></linearGradient>
              <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#0F172A" flood-opacity="0.14"/></filter>
            </defs>
            <g filter="url(#softShadow)">
              <circle cx="290" cy="220" r="115" fill="url(#gGlass)" stroke="#7DD3FC" stroke-width="2"/>
              <ellipse cx="165" cy="235" rx="34" ry="88" transform="rotate(-18 165 235)" fill="url(#gBlue)"/>
              <ellipse cx="205" cy="295" rx="95" ry="30" transform="rotate(-22 205 295)" fill="url(#gPurple)"/>
              <rect x="315" y="165" width="150" height="34" rx="10" transform="rotate(-24 390 182)" fill="url(#gPurple)"/>
              <polygon points="445,85 515,125 515,215 445,255 375,215 375,125" transform="rotate(-14 445 170)" fill="url(#gRed)"/>
            </g>
            <g font-family="monospace" font-size="11" font-weight="600" fill="#334155">
              <line x1="165" y1="145" x2="165" y2="85" stroke="#94A3B8" stroke-dasharray="3 3"/>
              <rect x="161" y="80" width="8" height="8" rx="2" fill="#2563EB"/>
              <text x="176" y="88">CUSTOM ERP</text>
              <line x1="445" y1="95" x2="445" y2="45" stroke="#94A3B8" stroke-dasharray="3 3"/>
              <rect x="441" y="40" width="8" height="8" rx="2" fill="#DC2626"/>
              <text x="456" y="48">AI &amp; CLOUD</text>
              <line x1="340" y1="305" x2="340" y2="365" stroke="#94A3B8" stroke-dasharray="3 3"/>
              <rect x="336" y="361" width="8" height="8" rx="2" fill="#6366F1"/>
              <text x="351" y="369">DESKTOP SUITE</text>
            </g>
          </svg>
        </div>
      </div>
    `;
    const canvas = document.getElementById("astgd-hero-3d");
    if (canvas && !canvas.dataset.init) {
      canvas.dataset.init = "1";
      const ctx = canvas.getContext("2d");
      let w, h, mx = 0, my = 0, rx = 0, ry = 0;
      const pts = Array.from({ length: 68 }, (_, i) => {
        const phi = Math.acos(1 - 2 * (i + 0.5) / 68);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return { x: Math.sin(phi) * Math.cos(theta), y: Math.sin(phi) * Math.sin(theta), z: Math.cos(phi) };
      });
      const resize = () => { w = canvas.width = hero.clientWidth; h = canvas.height = hero.clientHeight; };
      resize();
      window.addEventListener("resize", resize);
      hero.addEventListener("mousemove", e => {
        const r = hero.getBoundingClientRect();
        mx = ((e.clientX - r.left) / w - 0.5) * 0.6;
        my = ((e.clientY - r.top) / h - 0.5) * 0.6;
      });
      const draw = t => {
        ctx.clearRect(0, 0, w, h);
        rx += (my - rx) * 0.05 + 0.0025;
        ry += (mx - ry) * 0.05 + 0.004;
        const cx = w * 0.5, cy = h * 0.46, R = Math.min(w, h) * 0.42;
        const proj = pts.map(p => {
          const x1 = p.x * Math.cos(ry) - p.z * Math.sin(ry);
          const z1 = p.x * Math.sin(ry) + p.z * Math.cos(ry);
          const y2 = p.y * Math.cos(rx) - z1 * Math.sin(rx);
          const z2 = p.y * Math.sin(rx) + z1 * Math.cos(rx);
          const s = 2.4 / (3.2 - z2);
          return { x: cx + x1 * R * s, y: cy + y2 * R * s, z: z2, s };
        });
        ctx.lineWidth = 1;
        for (let i = 0; i < proj.length; i++) {
          for (let j = i + 1; j < proj.length; j++) {
            const dx = proj[i].x - proj[j].x, dy = proj[i].y - proj[j].y;
            const d = Math.hypot(dx, dy);
            if (d < R * 0.52) {
              const alpha = (1 - d / (R * 0.52)) * 0.22;
              ctx.strokeStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
              ctx.beginPath(); ctx.moveTo(proj[i].x, proj[i].y); ctx.lineTo(proj[j].x, proj[j].y); ctx.stroke();
            }
          }
          const a = 0.25 + (proj[i].z + 1) * 0.25;
          ctx.fillStyle = i % 3 === 0 ? `rgba(14, 165, 233, ${a})` : `rgba(99, 102, 241, ${a})`;
          ctx.beginPath(); ctx.arc(proj[i].x, proj[i].y, 2.2 * proj[i].s, 0, Math.PI * 2); ctx.fill();
        }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }
  };
  const astgdStats = [
    { num: "500+", title: "Happy Customers", desc: "Trusted by businesses, institutions, and enterprises worldwide since 2013." },
    { num: "25+", title: "Products Shipped", desc: "Desktop email tools, Custom ERP, Hospital, Pharmacy & Education suites." },
    { num: "100%", title: "IP & Source Ownership", desc: "Complete source-code, deployment, and full ownership handover." },
    { num: "2", title: "Global Offices", desc: "Operating from Wyoming (USA) and Hi-Tech Park, Rajshahi (Bangladesh)." },
    { num: "40+", title: "Team Members", desc: "Engineers, designers, QA, and support specialists on our team." },
    { num: "2013", title: "Building Software Since", desc: "Registered BASIS member & BTCL partner delivering Your Future Solution." }
  ];
  const replaceNumbersSection = () => {
    document.querySelectorAll("section").forEach(sec => {
      const t = (sec.textContent || "").toLowerCase();
      if (t.includes("numbers you can") && sec.dataset.astgdStats !== "1") {
        const cards = sec.querySelectorAll(".card-gradient");
        if (cards.length >= 6) {
          sec.dataset.astgdStats = "1";
          cards.forEach((card, i) => {
            if (!astgdStats[i]) return;
            const leaves = Array.from(card.querySelectorAll("*")).filter(el => el.children.length === 0 && el.textContent.trim().length > 0);
            if (leaves[0]) leaves[0].textContent = astgdStats[i].num;
            if (leaves[1]) leaves[1].textContent = astgdStats[i].title;
            if (leaves[2]) leaves[2].textContent = astgdStats[i].desc;
          });
        }
      }
    });
  };
  // The exported React runtime inserts the streamed sections and controls
  // the visibility of each panel. Leave that markup intact during hydration.
  function updatePreview() {
    hidePopups();
    replaceBrand();
    replaceSectionImages();
    replaceNumbersSection();
  }
  function startPreview() {
    updatePreview();
    new MutationObserver(updatePreview).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (homepage) {
    // Next owns the streamed sections, menus and animated values. Avoid
    // rewriting them on every DOM update or forcing hidden panels open.
    window.addEventListener("astgd:homepage-ready", replaceBrand, { once: true });
    return;
  }
  // On linked pages the layout mounts before the streamed content. Wait
  // for a section to start rendering client updates before editing its text.
  const waitForContent = new MutationObserver(records => {
    if (!records.some(({ target }) => target.closest?.("section"))) return;
    waitForContent.disconnect();
    startPreview();
  });
  window.addEventListener("navbarVisibilityChange", () => {
    waitForContent.observe(document.body, {
      subtree: true, childList: true, attributeFilter: ["style", "class"]
    });
  }, { once: true });
  const s = document.createElement("style");
  s.textContent = `.max-w-8xl:not(section:has(h1) *){max-width:1480px !important;margin-left:auto !important;margin-right:auto !important;}
  [class*="text-[#F4784B" i],[class*="text-orange"],[class*="text-amber"],.brand-gradient-text{color:#0EA5E9 !important;-webkit-text-fill-color:#0EA5E9 !important;background-image:none !important;}
  [class*="bg-[#F4784B" i],[class*="bg-orange"]:not(.astgd-menu *){background-color:#2563EB !important;}
  [class*="bg-[#FAF6F0" i],[style*="FAF6F0" i]{background-color:#ECF3FF !important;}
  [class*="bg-[#f7f4ee" i],[style*="f7f4ee" i]{background-color:#FAFAFA !important;}
  [class*="from-[#FAF6F0" i]{--tw-gradient-from:#ECF3FF !important;--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to,rgb(236 243 255 / 0)) !important;}
  .card-gradient{background:linear-gradient(180deg,#E5F3FF 0%,#F8FAFC 100%) !important;border:1px solid #DBEAFE !important;box-shadow:0 4px 20px rgba(37,99,235,0.06) !important;transition:transform 0.25s ease,box-shadow 0.25s ease !important;}
  .card-gradient:hover{transform:translateY(-4px) !important;box-shadow:0 12px 28px rgba(37,99,235,0.12) !important;}
  .card-gradient:nth-child(2){background:linear-gradient(180deg,#EEF2FF 0%,#FFFFFF 100%) !important;border-color:#C7D2FE !important;}
  .card-gradient:nth-child(3){background:linear-gradient(180deg,#E0F2FE 0%,#FFFFFF 100%) !important;border-color:#BAE6FD !important;}
  .card-gradient:nth-child(4){background:linear-gradient(180deg,#F0F9FF 0%,#FFFFFF 100%) !important;border-color:#BAE6FD !important;}
  section:not(:has(h1)) > div[class*="left-1/2"][class*="-translate-x-1/2"][class*="absolute"],section:not(:has(h1)) > svg[class*="left-1/2"][class*="-translate-x-1/2"][class*="absolute"]{display:none !important;}
  header{background:rgba(255,255,255,0.9) !important;backdrop-filter:blur(16px) !important;-webkit-backdrop-filter:blur(16px) !important;border-bottom:1px solid #E2E8F0 !important;box-shadow:0 2px 16px rgba(15,23,42,0.05) !important;}
  header > div{height:72px !important;}
  header > div > div[class*="left-1/2"]{top:0 !important;height:72px !important;display:flex !important;align-items:center !important;padding-top:0 !important;padding-bottom:0 !important;}
  header svg.pointer-events-none,header div[class*="rounded-b-"] > svg,header > div > div > svg{display:none !important;}
  header a:has(img[data-logo]){background:transparent !important;padding:0 !important;border-radius:0 !important;box-shadow:none !important;}
  header nav,header div.bg-black,header div[class*="rounded-b-"]{background:transparent !important;border:none !important;box-shadow:none !important;}
  header nav{margin-top:18px !important;}
  header nav a,header nav button,header div.bg-black a,header div.bg-black button{color:#0F172A !important;}
  header nav a:hover,header nav button:hover{color:#0EA5E9 !important;}
  header button.btn-skew-fill-dark{background:linear-gradient(135deg,#2563EB 0%,#0EA5E9 100%) !important;color:#ffffff !important;border-radius:9999px !important;box-shadow:0 4px 14px rgba(37,99,235,0.3) !important;}
  section[data-astgd-hero]{margin-top:-16px !important;border-top-left-radius:0 !important;border-top-right-radius:0 !important;background-color:#FAFAFA !important;background-image:radial-gradient(ellipse 70% 50% at 50% 0%,rgba(236,243,255,0.95),transparent),radial-gradient(ellipse 50% 40% at 85% 20%,rgba(14,165,233,0.08),transparent) !important;background-size:100% 100%,100% 100% !important;}
  @keyframes astgdFadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  section[data-astgd-hero] > div > *{animation:astgdFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;}
  section[data-astgd-hero] a{transition:transform 0.25s cubic-bezier(0.16,1,0.3,1),box-shadow 0.25s ease,background 0.25s ease !important;}
  section[data-astgd-hero] a:hover{transform:translateY(-2px) !important;box-shadow:0 12px 28px rgba(79,70,229,0.45) !important;}`;
  document.head.appendChild(s);
})();
