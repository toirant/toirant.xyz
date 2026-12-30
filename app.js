(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  var projects = [
    {
      id: "redbiro",
      title: "RedBiro",
      status: "Live · Chrome web app",
      cats: ["ai", "product"],
      tone: "redbiro",
      image: "images/redbiro.jpg",
      alt: "Screenshot of RedBiro: mark a whole class of handwritten scripts offline on your laptop, with Rubric, Mark, Review and Re-teach steps",
      copy: "A Chrome web app that marks handwritten tests with Gemini Nano, right on the laptop. A teacher's question becomes one-point checks, a whole class of handwritten scripts is marked on-device, and it builds a class report showing what to re-teach. Student work stays on the device. The cloud only ever sees the rubric and anonymous totals.",
      tags: ["AI", "On-device", "Education", "Gemini Nano"],
      links: [
        { href: "https://redbiro.vercel.app", label: "Open RedBiro ↗", primary: true, external: true },
        { href: "https://www.youtube.com/watch?v=VV8ALToC-tY", label: "Watch the demo ↗", external: true }
      ]
    },
    {
      id: "veripact",
      title: "VeriPact",
      status: "Live · Base Sepolia testnet",
      cats: ["web3"],
      tone: "veripact",
      image: "images/veripact.jpg",
      alt: "Screenshot of VeriPact: trust work, not people, with an escrow dashboard showing AI reviewed milestones",
      copy: "AI-powered escrow for freelancers and clients. Smart contracts hold the funds and release USDC milestone by milestone, only when the work is approved, so neither side has to trust the other first. Wallet connect, milestone flow, live on Base Sepolia.",
      tags: ["Solidity", "Base", "USDC", "Escrow"],
      links: [
        { href: "https://veripact.lovable.app", label: "View live site ↗", primary: true, external: true },
        { href: "#contact", label: "Build something like this", service: "Smart Contract Development" }
      ]
    },
    {
      id: "audit",
      title: "Independent Security Audit",
      status: "Completed · Responsibly disclosed",
      cats: ["web3"],
      tone: "audit",
      art: "audit",
      copy: "Audited Lorenzo Protocol's TGE and vesting contracts on BNB Smart Chain. 8 issues found, 2 of them high severity, all responsibly disclosed.",
      tags: ["Solidity", "BNB Smart Chain", "Audit"],
      links: [
        { href: "#contact", label: "Request a review", service: "Smart Contract Development" }
      ]
    },
    {
      id: "slowroast",
      title: "Slow Roast Coffee Club",
      status: "Live · Demo and live modes",
      cats: ["product"],
      tone: "slowroast",
      image: "images/slowroast.jpg",
      alt: "Screenshot of Slow Roast Coffee Club: brew a better morning, one fresh roast at a time, with subscription and single bag options beside a photo of coffee being poured",
      copy: "A customizable coffee subscription storefront platform for independent micro-roasters. A subscription builder with grind and cadence options, a single-bag shop with cart, an interactive origin traceability map, a roast matching quiz, brew school guides, and a live brew timer. It ships with switchable demo and live modes: demo for trying it with simulated checkout, live mode for real orders.",
      tags: ["E-commerce", "Subscriptions", "Interactive"],
      links: [
        { href: "https://slowroast.ai.studio/", label: "Visit Slow Roast ↗", primary: true, external: true },
        { href: "#contact", label: "Build a storefront like this", service: "Product Builds" }
      ]
    },
    {
      id: "wayne",
      title: "Wayne Catering",
      status: "Client · Live",
      cats: ["product", "design"],
      tone: "wayne",
      image: "images/wayne.jpg",
      alt: "Screenshot of Wayne Catering: weddings, parties and events over a plated Nigerian rice dish",
      copy: "A live client site for a Nigerian catering business: menu browsing, an ordering flow customers can actually finish, and an admin view for the owner.",
      tags: ["Client site", "Ordering flow", "Admin"],
      links: [
        { href: "https://waynecatering.lovable.app", label: "View live site ↗", primary: true, external: true },
        { href: "#contact", label: "Get a site like this", service: "Product Builds" }
      ]
    },
    {
      id: "voiyage",
      title: "Voiyage",
      status: "Live · Travel",
      cats: ["product", "design"],
      tone: "voiyage",
      image: "images/voiyage.jpg",
      alt: "Screenshot of Voiyage: your next adventure awaits, beside a boarding pass card for the Bavarian Alps",
      copy: "A boutique travel agency site built around a boarding pass motif: ticket stub destination cards, real destination imagery, and a boarding pass enquiry form. Newsletter and enquiry backends are wired through Supabase, so every request lands somewhere the agency can act on.",
      tags: ["Travel", "Supabase", "Product Design"],
      links: [
        { href: "https://voiyage.lovable.app", label: "View live site ↗", primary: true, external: true },
        { href: "#contact", label: "Get a site like this", service: "Product Builds" }
      ]
    },
    {
      id: "verileaf",
      title: "VeriLeaf",
      status: "Hackathon · Brainwave 2026",
      cats: ["web3"],
      tone: "verileaf",
      image: "images/verileaf.jpg",
      alt: "Screenshot of VeriLeaf: turn environmental actions into verified impact, beside a green globe graphic",
      copy: "An environmental-impact platform on Sui, built for the Brainwave 2026 Hackathon, a waitlist up front, proof-of-impact underneath.",
      tags: ["Sui", "Hackathon", "Proof of impact"],
      links: [
        { href: "https://verileaf.lovable.app", label: "View live site ↗", primary: true, external: true },
        { href: "#contact", label: "Build on-chain", service: "Smart Contract Development" }
      ]
    },
    {
      id: "leadway",
      title: "Leadway Health redesign",
      status: "Concept · Figma",
      cats: ["design"],
      tone: "leadway",
      art: "leadway",
      copy: "A redesign concept for a Nigerian HMO: trust, clarity, and plan comparison a first-time buyer can follow without a phone call. Designed in Figma; a concept, not client work.",
      tags: ["Product design", "Figma", "Healthcare"],
      links: [
        { href: "#contact", label: "Redesign your product", service: "Product Design & UX" }
      ]
    },
    {
      id: "ardenvale",
      title: "Arden Vale Studio",
      status: "Concept · Photography studio",
      cats: ["product", "design"],
      tone: "ardenvale",
      image: "images/ardenvale.jpg",
      alt: "Screenshot of the Arden Vale Studio concept: portraits with presence, pictures with pulse, on a deep plum background with copper booking buttons",
      copy: "An original editorial photography studio concept in plum and copper: a fanned-photo hero, expandable services with prices, a filterable portfolio with lightbox, testimonials and FAQ, and a booking form with a live 30% deposit calculation. Built as a concept, not client work. The studio name, prices, and photos are placeholders, ready to swap for a real studio.",
      tags: ["Website concept", "Booking flow", "Lightbox gallery"],
      links: [
        { href: "https://ardenvalestudio.netlify.app/", label: "View concept site ↗", primary: true, external: true },
        { href: "#contact", label: "Get a site like this", service: "Product Builds" }
      ]
    },
    {
      id: "signaldecay",
      title: "SIGNAL DECAY",
      status: "Live · Playable in browser",
      cats: ["play"],
      tone: "signaldecay",
      image: "images/signaldecay.jpg",
      alt: "Screenshot of the SIGNAL DECAY start screen: neon title, story intro, and Transmit, Memory Log and How to Play buttons",
      copy: "A twin-stick arena survivor that runs in the browser: hold the arena, recover the signal, outlast the decay. The newest build here; go play a run.",
      tags: ["Web game", "Twin-stick", "Arena survivor"],
      links: [
        { href: "https://toirant.github.io/signal-decay", label: "Play SIGNAL DECAY ↗", primary: true, external: true }
      ]
    }
  ];

  var services = [
    {
      n: "01",
      title: "Smart Contract Development",
      sub: "Builds · Reviews · Audits",
      copy: "Escrow, vesting, launchpads, and the review pass before real money touches them. Solidity across Base, BNB Smart Chain, Sui, Solana, and Arc, tested, not just deployed.",
      price: "from $50/hr",
      note: "scoped per contract",
      service: "Smart Contract Development"
    },
    {
      n: "02",
      title: "Product Builds",
      sub: "Full builds, platform agnostic",
      copy: "A working product, not a slide deck: sites, ordering flows, dashboards, MVPs, built on the stack that fits the job. Design, build, and deployment carried end to end, like RedBiro, Wayne Catering, and Slow Roast.",
      price: "from $400 flat",
      note: "fixed quote up front",
      service: "Product Builds"
    },
    {
      n: "03",
      title: "Product Design & UX",
      sub: "Research · Wireframes · UI",
      copy: "Research and competitor analysis through wireframes to high-fidelity UI in Figma, designed so a first-time user understands it without instructions.",
      price: "from $25/hr",
      note: "or fixed per flow",
      service: "Product Design & UX"
    },
    {
      n: "04",
      title: "AI Data & Evaluation",
      sub: "Annotation · Rubrics · QA",
      copy: "Annotation, model-output evaluation, and rubric work, the same discipline I apply ongoing with Outlier AI and Handshake AI, available to your team directly.",
      price: "from $20/hr",
      note: "ongoing or per batch",
      service: "AI Data & Evaluation"
    }
  ];

  var steps = [
    { title: "Discovery", copy: "You tell me what you're building, when you need it, and the budget. I reply within two business days with honest first thoughts." },
    { title: "Scope & quote", copy: "A written scope and a fixed starting quote. 50% deposit books the work, nothing vague, nothing open-ended." },
    { title: "Build, in the open", copy: "Weekly updates with something you can click, read, or test, not a status emoji. Feedback lands while it's cheap to use." },
    { title: "Delivery", copy: "Handover, walkthrough, and the balance only once it's in your hands. Shipped means shipped." }
  ];

  function artMarkup(kind) {
    if (kind === "audit") {
      return '<div class="tile-art" aria-hidden="true"><svg class="mark" viewBox="0 0 64 64" fill="none"><path d="M32 6 54 15v16c0 14-9.4 23.4-22 27C19.4 54.4 10 45 10 31V15L32 6Z" stroke="#D4AF37" stroke-width="2"/><path d="M23 32.5 29 38.5 42 24" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="round"/></svg><div><h3>Security audit</h3><p>8 issues found · 2 high severity · BNB Smart Chain</p></div></div>';
    }
    return '<div class="tile-art leadway" aria-hidden="true"><div><p>Concept · Figma</p><h3>Leadway Health</h3></div><div class="plan-row"><span>Plan comparison</span><span>First-time buyer</span><span>Clear cover</span><span>No phone call</span></div></div>';
  }

  function visualMarkup(project) {
    var inner;
    if (project.image) {
      inner = '<div class="mock"><div class="mock-bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="' + project.image + '" alt="' + project.alt.replace(/"/g, "&quot;") + '" /></div>';
    } else {
      inner = artMarkup(project.art);
    }
    return '<div class="cover tone-' + project.tone + '">' + inner + "</div>";
  }

  /* Theme */
  var themeBtn = document.getElementById("themeBtn");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var light = theme === "light";
    themeBtn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    themeBtn.innerHTML = light
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>';
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (tag) {
      tag.setAttribute("content", light ? "#FFFFFF" : "#0C0C0E");
    });
    try { localStorage.setItem("nero-theme", theme); } catch (e) {}
  }
  applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", function () {
    document.documentElement.classList.add("theme-shift");
    applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
    window.setTimeout(function () {
      document.documentElement.classList.remove("theme-shift");
    }, 500);
  });

  /* Clock */
  var clock = document.getElementById("lagosClock");
  function tick() {
    try {
      var t = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit" });
      clock.textContent = t + " WAT (UTC+1)";
    } catch (e) {
      clock.textContent = "WAT (UTC+1)";
    }
  }
  tick();
  setInterval(tick, 30000);
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  var footerChoice = new URLSearchParams(window.location.search).get("footer") || "a";
  document.querySelectorAll("[data-footer]").forEach(function (footer) {
    footer.hidden = footer.getAttribute("data-footer") !== footerChoice;
  });
  var wordmark = document.querySelector(".wordmark");
  function fitWordmark() {
    if (!wordmark || wordmark.closest("[hidden]")) return;
    wordmark.style.display = "inline-block";
    wordmark.style.width = "auto";
    wordmark.style.fontSize = "100px";
    var textWidth = wordmark.getBoundingClientRect().width || 1;
    wordmark.style.fontSize = (100 * (window.innerWidth / textWidth) * 0.96) + "px";
    wordmark.style.display = "block";
    wordmark.style.width = "100%";
  }
  var portrait = document.getElementById("portrait");
  if (portrait) {
    portrait.addEventListener("click", function () {
      portrait.classList.add("is-tapped");
      window.setTimeout(function () { portrait.classList.remove("is-tapped"); }, 420);
    });
  }
  fitWordmark();
  window.addEventListener("resize", fitWordmark);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWordmark);

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var menu = document.getElementById("mobileMenu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }
  menuBtn.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  /* Gallery */
  var gallery = document.getElementById("gallery");
  var galleryItems = [];
  var offset = 0;
  var velocity = 0;
  var dragging = false;
  var dragStartX = 0;
  var dragStartOffset = 0;
  var lastX = 0;
  var moved = false;

  var galleryProjects = projects.slice();
  var wayneIndex = galleryProjects.findIndex(function (p) { return p.id === "wayne"; });
  if (wayneIndex > 0) {
    galleryProjects = galleryProjects.slice(wayneIndex).concat(galleryProjects.slice(0, wayneIndex));
  }
  for (var loop = 0; loop < 2; loop++) {
    galleryProjects.forEach(function (project) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      btn.setAttribute("data-cursor", "View project");
      btn.setAttribute("aria-label", project.title);
      btn.galleryProject = project;
      btn.innerHTML = visualMarkup(project);
      btn.addEventListener("click", function () {
        if (moved) return;
        openDetail(project);
      });
      gallery.appendChild(btn);
      galleryItems.push(btn);
    });
  }

  function wrapDelta(d, n) {
    while (d > n / 2) d -= n;
    while (d < -n / 2) d += n;
    return d;
  }

  function layoutGallery() {
    var n = galleryItems.length;
    var vw = window.innerWidth;
    var cardW = galleryItems[0] ? galleryItems[0].offsetWidth : 280;
    var gap = vw <= 720 ? 10 : 14;
    var radius = Math.max(vw * 1.15, 860);
    var angleStep = 2 * Math.asin(Math.min(0.92, (cardW + gap) / (2 * radius)));
    galleryItems.forEach(function (el, i) {
      var d = wrapDelta(i - offset, n);
      var abs = Math.abs(d);
      var angle = d * angleStep;
      var x = Math.sin(angle) * radius;
      var z = (1 - Math.cos(angle)) * radius;
      var rot = angle * 180 / Math.PI;
      var hidden = Math.abs(angle) > 0.92;
      el.style.transform = "translate(-50%, -50%) translate3d(" + x + "px, 0px, " + z + "px) rotateY(" + (-rot) + "deg)";
      el.style.zIndex = String(Math.round(20 + abs * 4));
      el.style.opacity = hidden ? "0" : "1";
      el.style.pointerEvents = hidden ? "none" : "auto";
      el.style.visibility = hidden ? "hidden" : "visible";
      el.tabIndex = abs < 0.55 ? 0 : -1;
    });
  }

  Object.defineProperty(gallery, "galleryOffset", {
    get: function () { return offset; },
    set: function (value) {
      offset = Number(value) || 0;
      velocity = 0;
      layoutGallery();
    }
  });

  function galleryShellMatches() {
    var shell = document.getElementById("galleryShell");
    return shell && shell.matches(":hover");
  }

  function nearestIndex() {
    var n = galleryItems.length;
    var i = Math.round(offset) % n;
    if (i < 0) i += n;
    return i;
  }

  function animateGallery() {
    if (!dragging) {
      offset += velocity;
      velocity *= reduced ? 0 : 0.92;
      if (Math.abs(velocity) < 0.0004) velocity = 0;
      if (!reduced && !velocity && !dragging && !gallery.matches(":focus-within") && !galleryShellMatches()) {
        offset += 0.00115;
      }
    }
    layoutGallery();
    requestAnimationFrame(animateGallery);
  }

  function onPointerDown(e) {
    dragging = true;
    moved = false;
    dragStartX = e.clientX;
    lastX = e.clientX;
    dragStartOffset = offset;
    velocity = 0;
    gallery.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e) {
    if (!dragging) return;
    var dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) moved = true;
    offset = dragStartOffset - dx / 220;
    velocity = -(e.clientX - lastX) / 220;
    lastX = e.clientX;
  }
  function onPointerUp() {
    dragging = false;
  }

  gallery.addEventListener("pointerdown", onPointerDown);
  gallery.addEventListener("pointermove", onPointerMove);
  gallery.addEventListener("pointerup", onPointerUp);
  gallery.addEventListener("pointercancel", onPointerUp);
  gallery.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      offset += 1;
      velocity = 0;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      offset -= 1;
      velocity = 0;
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDetail(galleryItems[nearestIndex()].galleryProject);
    }
  });
  window.addEventListener("resize", layoutGallery);
  layoutGallery();
  requestAnimationFrame(animateGallery);

  /* Work grid */
  var workGrid = document.getElementById("workGrid");
  function renderWork(filter) {
    var shown = projects.filter(function (p) {
      return filter === "all" || p.cats.indexOf(filter) !== -1;
    });
    workGrid.setAttribute("data-count", String(shown.length));
    workGrid.innerHTML = "";
    shown.forEach(function (project) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-card";
      btn.setAttribute("data-cursor", "View project");
      btn.innerHTML = '<span class="work-tile">' + visualMarkup(project) + '</span>' +
        '<span class="work-caption"><strong>' + project.title + '</strong><span>' + project.status + '</span></span>';
      btn.addEventListener("click", function () { openDetail(project); });
      workGrid.appendChild(btn);
    });
  }
  renderWork("all");
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
      tab.setAttribute("aria-pressed", "true");
      workGrid.classList.add("is-switching");
      window.setTimeout(function () {
        renderWork(tab.getAttribute("data-filter"));
        workGrid.classList.remove("is-switching");
      }, reduced ? 0 : 180);
    });
  });

  /* Detail panel */
  var panel = document.getElementById("detailPanel");
  var backdrop = document.getElementById("panelBackdrop");
  var lastFocus = null;
  var select = document.getElementById("fService");

  function setService(name) {
    if (!name) return;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].text === name) { select.selectedIndex = i; break; }
    }
  }

  function openDetail(project) {
    lastFocus = document.activeElement;
    document.getElementById("detailVisual").innerHTML = visualMarkup(project);
    document.getElementById("detailStatus").textContent = project.status;
    document.getElementById("detailTitle").textContent = project.title;
    document.getElementById("detailCopy").textContent = project.copy;
    var tags = document.getElementById("detailTags");
    tags.innerHTML = project.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
    var actions = document.getElementById("detailActions");
    actions.innerHTML = "";
    project.links.forEach(function (link) {
      var a = document.createElement("a");
      a.className = "btn " + (link.primary ? "btn-primary" : "btn-ghost");
      a.href = link.href;
      a.textContent = link.label;
      if (link.external) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      if (link.service) {
        a.setAttribute("data-service", link.service);
        a.addEventListener("click", function () {
          setService(link.service);
          closeDetail();
        });
      }
      actions.appendChild(a);
    });
    panel.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(function () {
      panel.classList.add("open");
      backdrop.classList.add("open");
    });
    document.getElementById("detailClose").focus();
  }

  function closeDetail() {
    panel.classList.remove("open");
    backdrop.classList.remove("open");
    setTimeout(function () {
      panel.hidden = true;
      backdrop.hidden = true;
    }, reduced ? 0 : 280);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.getElementById("detailClose").addEventListener("click", closeDetail);
  backdrop.addEventListener("click", closeDetail);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menu.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    } else if (panel.classList.contains("open")) {
      closeDetail();
    }
  });

  /* Services + process pinned */
  var svcList = document.getElementById("svcList");
  var svcDetail = document.getElementById("svcDetail");
  var svcIndex = 0;

  function renderService(i) {
    svcIndex = i;
    var s = services[i];
    svcList.querySelectorAll(".svc-item").forEach(function (btn, idx) {
      btn.setAttribute("aria-current", idx === i ? "true" : "false");
    });
    svcDetail.innerHTML =
      "<h3 style='font-size:var(--fs-2xl);font-weight:500;letter-spacing:var(--track)'>" + s.title + "</h3>" +
      "<p>" + s.copy + "</p>" +
      "<p class='price'>" + s.price + "<span>" + s.note + "</span></p>" +
      "<p style='margin-top:1.5rem'><a class='btn btn-primary' href='#contact' data-service='" + s.service + "'>Start with this</a></p>";
    var cta = svcDetail.querySelector("[data-service]");
    cta.addEventListener("click", function () { setService(s.service); });
    enhanceButtons(svcDetail);
  }

  services.forEach(function (s, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "svc-item";
    btn.setAttribute("role", "tab");
    btn.innerHTML = "<small>" + s.n + "</small><span><strong>" + s.title + "</strong>" + s.sub + "</span>";
    btn.addEventListener("click", function () { renderService(i); });
    svcList.appendChild(btn);
  });
  renderService(0);

  var processVisual = document.getElementById("processVisual");
  steps.forEach(function (step, i) {
    var chip = document.createElement("div");
    chip.className = "process-chip" + (i === 0 ? " active" : "");
    chip.innerHTML = "<b>" + step.title + "</b><span>" + step.copy + "</span>";
    processVisual.appendChild(chip);
  });

  function pinProgress(track) {
    var rect = track.getBoundingClientRect();
    var total = track.offsetHeight - window.innerHeight;
    if (total <= 0) return 0;
    var raw = -rect.top / total;
    return Math.min(1, Math.max(0, raw));
  }

  function updatePins() {
    if (reduced || window.innerWidth <= 980) return;
    var sTrack = document.getElementById("servicesTrack");
    var pTrack = document.getElementById("processTrack");
    var si = Math.min(services.length - 1, Math.floor(pinProgress(sTrack) * services.length));
    if (si !== svcIndex) renderService(si);
    var pi = Math.min(steps.length - 1, Math.floor(pinProgress(pTrack) * steps.length));
    document.getElementById("processKicker").textContent = "Step 0" + (pi + 1) + " / 04";
    document.getElementById("processTitle").textContent = steps[pi].title;
    document.getElementById("processCopy").textContent = steps[pi].copy;
    processVisual.querySelectorAll(".process-chip").forEach(function (chip, idx) {
      chip.classList.toggle("active", idx === pi);
    });
  }
  window.addEventListener("scroll", updatePins, { passive: true });
  updatePins();

  document.querySelectorAll("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () { setService(a.getAttribute("data-service")); });
  });

  /* Form */
  var briefForm = document.getElementById("briefForm");
  var briefSubmit = document.getElementById("briefSubmit");
  var formStatus = document.getElementById("formStatus");
  var submitLabel = briefSubmit.textContent;

  function showStatus(kind, html) {
    formStatus.className = "form-status show " + kind;
    formStatus.innerHTML = html;
  }

  briefForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (briefSubmit.disabled) return;
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var service = select.value;
    var what = document.getElementById("fWhat").value.trim();
    var when = document.getElementById("fWhen").value.trim();
    var budget = document.getElementById("fBudget").value.trim();
    var honey = document.getElementById("fHoney").value;
    var payload = {
      name: name,
      email: email,
      service: service,
      message: what,
      timeline: when || "Not specified",
      budget: budget || "Not specified",
      _subject: "New project enquiry from toirant.xyz: " + service,
      _replyto: email,
      _template: "table",
      _captcha: "false",
      _honey: honey
    };
    briefSubmit.disabled = true;
    briefSubmit.textContent = "Sending...";
    formStatus.className = "form-status";
    formStatus.textContent = "";
    fetch("https://formsubmit.co/ajax/memphiznero@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, data: data || {} };
      });
    }).then(function (result) {
      var data = result.data;
      var message = String(data.message || "");
      var succeeded = data.success === true || data.success === "true";
      var needsActivation = /activat/i.test(message);
      if (succeeded || needsActivation) {
        if (needsActivation && window.console) {
          console.info("FormSubmit: form activation pending. Submission held until the activation link emailed to Nero is clicked.", message);
        }
        briefForm.reset();
        showStatus("success",
          "<b>Sent.</b> Thanks" + (name ? ", " + name.split(" ")[0].replace(/[<>&\"]/g, "") : "") +
          ". Your brief is on its way to Nero, and he replies within two business days.");
      } else {
        showStatus("error",
          "<b>That did not send.</b> Please try again in a moment, or email " +
          "<a href=\"mailto:memphiznero@gmail.com\">memphiznero@gmail.com</a> directly. " +
          "The copy email button on this page works too, and everything you typed is still here.");
      }
    }).catch(function () {
      showStatus("error",
        "<b>That did not send.</b> Please check your connection and try again, or email " +
        "<a href=\"mailto:memphiznero@gmail.com\">memphiznero@gmail.com</a> directly. " +
        "The copy email button on this page works too, and everything you typed is still here.");
    }).then(function () {
      briefSubmit.disabled = false;
      briefSubmit.textContent = submitLabel;
    });
  });

  var copied = document.getElementById("copiedMsg");
  document.getElementById("copyEmail").addEventListener("click", function () {
    var email = "memphiznero@gmail.com";
    function done() { copied.textContent = "Copied: memphiznero@gmail.com"; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () {
        window.location.href = "mailto:" + email;
      });
    } else {
      window.location.href = "mailto:" + email;
    }
  });

  document.querySelectorAll(".to-top").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  });

  function enhanceButtons(root) {
    (root || document).querySelectorAll(".btn").forEach(function (btn) {
      if (btn.querySelector(".btn-roll")) return;
      var text = btn.textContent.trim();
      if (!text) return;
      btn.textContent = "";
      var roll = document.createElement("span");
      roll.className = "btn-roll";
      roll.innerHTML = "<span>" + text + "</span><span aria-hidden='true'>" + text + "</span>";
      btn.appendChild(roll);
    });
  }
  enhanceButtons(document);

  var loader = document.getElementById("loader");
  var loaderCount = document.getElementById("loaderCount");
  var seenLoader = false;
  try { seenLoader = sessionStorage.getItem("nero-loader") === "1"; } catch (e) {}
  if (!reduced && !seenLoader && loader) {
    document.body.classList.add("is-loading");
    loader.classList.add("show");
    var start = performance.now();
    var duration = 1600;
    function tickLoader(now) {
      var p = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      loaderCount.textContent = Math.round(eased * 100) + "%";
      if (p < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        loader.classList.remove("show");
        document.body.classList.remove("is-loading");
        try { sessionStorage.setItem("nero-loader", "1"); } catch (e) {}
      }
    }
    requestAnimationFrame(tickLoader);
  } else if (loader) {
    loader.remove();
  }

  var header = document.querySelector(".site-header");
  function syncHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  document.querySelectorAll("section, .contact-box, .stats").forEach(function (el) {
    el.classList.add("reveal");
  });
  function showReveals() {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".hero-in").forEach(function (el) {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }
  if (reduced || !("IntersectionObserver" in window)) {
    showReveals();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    window.setTimeout(showReveals, 1800);
  }

  /* Custom cursor */
  if (finePointer) {
    document.documentElement.classList.add("has-cursor");
    var cursor = document.getElementById("cursor");
    var label = document.getElementById("cursorLabel");
    var cx = 0, cy = 0, tx = 0, ty = 0;
    function followCursor() {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      cursor.style.transform = "translate(" + cx + "px," + cy + "px)";
      requestAnimationFrame(followCursor);
    }
    if (!reduced) requestAnimationFrame(followCursor);
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (reduced) cursor.style.transform = "translate(" + tx + "px," + ty + "px)";
      var hit = e.target.closest("[data-cursor]");
      if (hit) {
        label.textContent = hit.getAttribute("data-cursor");
        label.classList.add("show");
      } else if (e.target.closest("a, button")) {
        label.textContent = "Open";
        label.classList.add("show");
      } else {
        label.classList.remove("show");
      }
    });
  }
})();
