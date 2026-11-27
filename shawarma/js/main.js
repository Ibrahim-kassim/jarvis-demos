/* Bait Al Shawarma — page logic. Restaurant details live in js/config.js */
(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Interface text (Arabic / English) ---------- */
  const T = {
    ar: {
      "nav.menu": "المنيو", "nav.about": "قصتنا", "nav.gallery": "المعرض", "nav.reviews": "آراء الزبائن", "nav.visit": "الموقع والدوام",
      "cta.order": "اطلب عبر واتساب", "cta.orderShort": "اطلب الآن", "cta.menu": "شوف المنيو",
      "hero.title": "شاورما تذوب<br>من أول لقمة",
      "hero.build": "متبّلة ٢٤ ساعة · مشوية ببطء · ملفوفة طازة قدّامك",
      "hero.reviews": "من 2,300+ تقييم", "hero.from": "ابتداءً من", "hero.scroll": "مرّر للأسفل",
      "zoom.eyebrow": "سرّ الطعمة", "zoom.title": "السيخ يدور من الصبح<br>والنار ما بتنطفي",
      "zoom.body": "نتبّل الدجاج واللحم بخلطة البهارات الخاصة فينا، ونشويها على مهل حتى تصير مقرمشة من برّا وطرية من جوّا.",
      "menu.eyebrow": "المنيو", "menu.title": "اختار، أضف، واطلب على واتساب",
      "menu.lead": "اضغط + على أي صنف ليُضاف لطلبك، ونرسل لك الطلب جاهزاً على واتساب.",
      "about.eyebrow": "قصتنا", "about.title": "من عربة صغيرة… لأحب شاورما بالحي", "about.since": "من سنة",
      "about.p1": "بدأنا بسيخ واحد ووصفة من البيت. اليوم، نفس الوصفة ونفس الإيد، بس صار عنّا زبائن من كل الإمارات.",
      "about.p2": "كل يوم نحضّر الخبز والثوم والمخللات بالمطعم، ونختار اللحم والدجاج طازة. ما في شي مجمّد، وما في اختصارات.",
      "about.l1": "لحوم ودجاج طازة يومياً", "about.l2": "ثوم وطحينة بتحضير بيتي", "about.l3": "خبز صاج يُخبز أمامك",
      "gallery.eyebrow": "المعرض", "gallery.title": "من مطبخنا لطاولتك",
      "reviews.eyebrow": "آراء الزبائن", "reviews.title": "زبائننا بيحكوا عنّا", "reviews.via": "تقييم Google",
      "visit.hours": "ساعات الدوام", "visit.contact": "تواصل معنا", "visit.directions": "الاتجاهات",
      "final.title": "جوعان؟ الشاورما جاهزة.", "final.body": "اطلب الآن على واتساب، واستلم من المطعم أو نوصّلها لعندك سخنة.",
      "footer.rights": "جميع الحقوق محفوظة", "footer.credits": "صُنع بحب في أبوظبي",
      "basket.items": "أصناف", "basket.send": "أرسل الطلب", "add": "أضف",
      "open.now": "مفتوح الآن · يغلق", "open.closed": "مغلق الآن · يفتح",
      chips: { all: "الكل", chicken: "دجاج", beef: "لحم", sandwich: "ساندويشات", plate: "صحون", side: "مقبلات", drink: "مشروبات" },
      days: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
      ticker: ["شاورما دجاج", "شاورما لحم", "صاج طازة", "ثوم بيتي", "وجبات عربي", "صحون للعائلة", "توصيل سريع"],
      waHello: "مرحباً", waWant: "أريد أن أطلب:", waTotal: "المجموع", waGeneric: "أريد أن أطلب من المنيو 🌯"
    },
    en: {
      "nav.menu": "Menu", "nav.about": "Our story", "nav.gallery": "Gallery", "nav.reviews": "Reviews", "nav.visit": "Visit us",
      "cta.order": "Order on WhatsApp", "cta.orderShort": "Order now", "cta.menu": "See the menu",
      "hero.title": "Shawarma that melts<br>from the first bite",
      "hero.build": "Marinated 24 hours · slow-roasted · wrapped fresh in front of you",
      "hero.reviews": "from 2,300+ reviews", "hero.from": "from", "hero.scroll": "Scroll",
      "zoom.eyebrow": "The secret", "zoom.title": "The spit turns from morning<br>and the fire never sleeps",
      "zoom.body": "We marinate chicken and beef in our own spice blend and roast them slowly, crisp outside, juicy inside.",
      "menu.eyebrow": "Menu", "menu.title": "Pick, add, and order on WhatsApp",
      "menu.lead": "Tap + on any dish to add it to your order; we send it to WhatsApp ready to go.",
      "about.eyebrow": "Our story", "about.title": "From a small cart to the neighbourhood's favourite", "about.since": "since",
      "about.p1": "We started with one spit and a family recipe. Today it's the same recipe and the same hands, with regulars from across the Emirates.",
      "about.p2": "Every day we make our bread, garlic sauce and pickles in-house and buy our meat and chicken fresh. Nothing frozen, no shortcuts.",
      "about.l1": "Fresh meat and chicken daily", "about.l2": "House-made toum and tahini", "about.l3": "Saj bread baked in front of you",
      "gallery.eyebrow": "Gallery", "gallery.title": "From our kitchen to your table",
      "reviews.eyebrow": "Reviews", "reviews.title": "What our customers say", "reviews.via": "Google review",
      "visit.hours": "Opening hours", "visit.contact": "Get in touch", "visit.directions": "Directions",
      "final.title": "Hungry? The shawarma's ready.", "final.body": "Order now on WhatsApp, then pick up or get it delivered hot to your door.",
      "footer.rights": "All rights reserved", "footer.credits": "Made with love in Abu Dhabi",
      "basket.items": "items", "basket.send": "Send order", "add": "Add",
      "open.now": "Open now · closes", "open.closed": "Closed · opens",
      chips: { all: "All", chicken: "Chicken", beef: "Beef", sandwich: "Sandwiches", plate: "Plates", side: "Sides", drink: "Drinks" },
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      ticker: ["Chicken shawarma", "Beef shawarma", "Fresh saj", "House garlic", "Arabi meals", "Family platters", "Fast delivery"],
      waHello: "Hello", waWant: "I'd like to order:", waTotal: "Total", waGeneric: "I'd like to order from the menu 🌯"
    }
  };

  let lang = localStorage.getItem("lang") === "en" ? "en" : "ar";
  let filter = "all";
  const cart = new Map();
  const t = k => T[lang][k] ?? k;
  const L = o => (o && typeof o === "object" ? o[lang] : o);
  const money = n => `${n}`;
  const img = n => `assets/img/${n}.jpg`;

  /* ---------- WhatsApp ---------- */
  function waUrl(text) { return S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}` : "#demo"; }   // demo copy: ordering is off
  function genericMsg() { return `${t("waHello")} ${L(S.name)}، ${t("waGeneric")}`.replace("،", lang === "en" ? "," : "،"); }
  function cartMsg() {
    const lines = [];
    let total = 0;
    cart.forEach((q, id) => {
      const d = S.menu.find(m => m.id === id);
      total += d.price * q;
      lines.push(`• ${q} × ${L(d.name)} — ${d.price * q} ${L(S.currency)}`);
    });
    return `${t("waHello")} ${L(S.name)}${lang === "en" ? "," : "،"} ${t("waWant")}\n${lines.join("\n")}\n${t("waTotal")}: ${total} ${L(S.currency)}`;
  }
  function wireWa() { $$("[data-wa]").forEach(a => { a.href = waUrl(genericMsg()); a.target = "_blank"; a.rel = "noopener"; }); }

  /* ---------- Rendering ---------- */
  function splitWords(el, html, hotLine = -1) {
    el.innerHTML = html.split("<br>").map((line, i) =>
      line.trim().split(/\s+/).map(w => `<span class="w${i === hotLine ? " w--hot" : ""}">${w}</span>`).join(" ")
    ).join("<br>");
  }

  function renderText() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${L(S.name)} | ${lang === "ar" ? S.name.en : S.name.ar}`;
    $("#langToggle").textContent = lang === "ar" ? "EN" : "ع";
    $("#langToggle").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    splitWords($("#heroTitle"), t("hero.title"), 1);
    splitWords($("#heroBuild"), t("hero.build"));

    $$("[data-site]").forEach(el => {
      const k = el.dataset.site;
      if (k === "currency") el.textContent = L(S.currency);
      else if (k === "phone") { el.textContent = S.phone; el.removeAttribute("href"); }
      else if (k === "email") { el.textContent = S.email; el.removeAttribute("href"); }
      else if (k === "instagram") el.href = S.instagram;
      else el.textContent = L(S[k]);
    });
    $("#year").textContent = new Date().getFullYear();
    $("#mapFrame").src = `https://maps.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&hl=${lang}&z=15&output=embed`;
    $("#directions").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.mapQuery)}`;

    const tick = t("ticker").map(w => `<span>${w}</span>`).join("");
    $("#ticker").innerHTML = tick.repeat(4);
    wireWa();
  }

  function renderChips() {
    $("#chips").innerHTML = Object.entries(t("chips")).map(([k, v]) =>
      `<button class="chip${k === filter ? " is-active" : ""}" role="tab" aria-selected="${k === filter}" data-f="${k}" type="button">${v}</button>`).join("");
  }

  function renderMenu() {
    const items = S.menu.filter(m => filter === "all" || m.tags.includes(filter));
    $("#menuGrid").innerHTML = items.map(m => {
      const q = cart.get(m.id) || 0;
      return `<article class="dish" data-id="${m.id}">
        <div class="dish__img"><img src="${img(m.img)}" alt="${L(m.name)}" loading="lazy" width="800" height="600">${m.badge ? `<span class="dish__badge">${L(m.badge)}</span>` : ""}</div>
        <div class="dish__body">
          <h3 class="dish__name">${L(m.name)}</h3>
          <p class="dish__desc">${L(m.desc)}</p>
          <div class="dish__foot">
            <span class="dish__price">${money(m.price)}<small>${L(S.currency)}</small></span>
            <button class="add${q ? " has-q" : ""}" type="button" data-add="${m.id}" aria-label="${t("add")} ${L(m.name)}">+ ${t("add")} <span class="q">${q}</span></button>
          </div>
        </div></article>`;
    }).join("");
  }

  function renderHours() {
    const today = nowInTz().day;
    const order = [1, 2, 3, 4, 5, 6, 0];
    $("#hoursList").innerHTML = order.map(d => {
      const h = S.hours.find(x => x.day === d);
      return `<li class="${d === today ? "is-today" : ""}"><span>${t("days")[d]}</span><time>${h ? `${h.open} – ${h.close}` : "—"}</time></li>`;
    }).join("");
  }

  function renderGallery() {
    $("#galleryTrack").innerHTML = S.gallery.map(g => `<figure class="shot"><img src="${img(g)}" alt=""></figure>`).join("");
  }

  function renderReviews() {
    const one = S.reviews.map(r => `<blockquote class="review">
      <div class="review__stars" aria-label="${r.stars}/5">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p>“${L(r.text)}”</p>
      <div class="review__who"><i>${L(r.name).charAt(0)}</i><div>${L(r.name)}<small>${t("reviews.via")}</small></div></div>
    </blockquote>`).join("");
    $("#reviewsTrack").innerHTML = one + one;
  }

  function renderStats() {
    $("#statsGrid").innerHTML = S.stats.map(s =>
      `<div class="stat"><b data-count="${s.value}" data-dec="${s.decimals || 0}" data-suffix="${s.suffix || ""}">${s.value}${s.suffix || ""}</b><span>${L(s.label)}</span></div>`).join("");
  }

  /* ---------- Open now ---------- */
  function nowInTz() {
    const p = new Intl.DateTimeFormat("en-US", { timeZone: S.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = k => p.find(x => x.type === k).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day, min: (+get("hour") % 24) * 60 + +get("minute") };
  }
  const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  function openStatus() {
    const { day, min } = nowInTz();
    const today = S.hours.find(h => h.day === day);
    const yest = S.hours.find(h => h.day === (day + 6) % 7);
    if (yest && toMin(yest.close) < toMin(yest.open) && min < toMin(yest.close)) return { open: true, at: yest.close };
    if (today) {
      const o = toMin(today.open), c = toMin(today.close), cc = c <= o ? c + 1440 : c;
      if (min >= o && min < cc) return { open: true, at: today.close };
      if (min < o) return { open: false, at: today.open };
    }
    const next = S.hours.find(h => h.day === (day + 1) % 7);
    return { open: false, at: next ? next.open : "" };
  }
  function renderOpen() {
    const st = openStatus();
    $$("[data-open-pill]").forEach(p => p.classList.toggle("is-closed", !st.open));
    $$("[data-open-text]").forEach(b => { b.innerHTML = `${t(st.open ? "open.now" : "open.closed")} <span dir="ltr">${st.at}</span>`; });
  }

  /* ---------- Basket ---------- */
  function updateBasket() {
    let n = 0, total = 0;
    cart.forEach((q, id) => { n += q; total += S.menu.find(m => m.id === id).price * q; });
    $("#basketCount").textContent = n;
    $("#basketTotal").textContent = total;
    $("#basket").classList.toggle("is-on", n > 0);
    document.body.classList.toggle("has-basket", n > 0);
    $("#basketSend").href = n ? waUrl(cartMsg()) : waUrl(genericMsg());
    $("#basketSend").target = "_blank";
  }

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = add.dataset.add;
      cart.set(id, (cart.get(id) || 0) + 1);
      add.classList.add("has-q");
      add.querySelector(".q").textContent = cart.get(id);
      if (hasGSAP && !reduce) gsap.fromTo(add, { scale: .85 }, { scale: 1, duration: .5, ease: "back.out(3)" });
      updateBasket();
      return;
    }
    const chip = e.target.closest("[data-f]");
    if (chip) {
      filter = chip.dataset.f;
      renderChips(); renderMenu();
      if (hasGSAP && !reduce) gsap.fromTo(".dish", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: "power3.out" });
      if (hasGSAP) ScrollTrigger.refresh();
    }
  });
  $("#basketClear").addEventListener("click", () => { cart.clear(); renderMenu(); updateBasket(); });

  /* ---------- Nav ---------- */
  const nav = $(".nav"), burger = $("#burger"), links = $("#navLinks");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", open);
    links.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
  }
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 30), { passive: true });

  let lenis = null;
  $$("[data-scroll]").forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    const el = id && id.startsWith("#") && $(id);
    if (!el) return;
    e.preventDefault();
    setMenu(false);
    const off = id === "#hero" ? 0 : -($(".nav").offsetHeight - 2);
    if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduce ? "auto" : "smooth" });
  }));

  /* ---------- Language toggle ---------- */
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem("lang", lang);
    const y = scrollY;
    if (mm) mm.revert();
    renderAll();
    updateBasket();
    buildMotion();
    if (hasGSAP) { ScrollTrigger.refresh(); }
    if (lenis) lenis.scrollTo(y, { immediate: true }); else scrollTo(0, y);
  });

  function renderAll() {
    renderText(); renderChips(); renderMenu(); renderHours(); renderGallery(); renderReviews(); renderStats(); renderOpen();
  }

  /* ---------- Motion ---------- */
  let mm = null;
  function buildMotion() {
    if (!hasGSAP) return;
    gsap.registerPlugin(ScrollTrigger);
    mm = gsap.matchMedia();
    mm.add({ ok: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 900px)" }, ctx => {
      if (!ctx.conditions.ok) return;
      const mobile = ctx.conditions.mobile;
      const side = document.documentElement.dir === "rtl" ? 1 : -1; // inline-start side as an x sign

      /* 1. Hero: intro, then pinned scroll scene */
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro.from("#heroTitle .w", { yPercent: 110, opacity: 0, rotate: 6 * side, duration: 1, stagger: .08 })
        .from(".hero__copy .eyebrow", { opacity: 0, y: 20, duration: .6 }, 0)
        .from(".hero__btns, .hero__meta > *", { opacity: 0, y: 24, duration: .7, stagger: .08 }, .45)
        .from(".hero__stage", { opacity: 0, scale: .6, rotate: -25 * side, duration: 1.4, ease: "expo.out" }, .1)
        .from(".hero__sun", { scale: .4, opacity: 0, duration: 1.4, ease: "expo.out" }, 0)
        .from(".hero__price", { scale: 0, rotate: -60, duration: .8, ease: "back.out(2)" }, .9);

      gsap.set("#heroDish", { scale: mobile ? .85 : .7 });
      gsap.set("#heroBuild .w", { opacity: .3 });
      gsap.set("#flyA", { x: side * 70 + "vw", rotate: -120 * side, opacity: 0 });
      gsap.set("#flyB", { x: -side * 70 + "vw", rotate: 90 * side, opacity: 0 });

      const hero = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: "#hero", start: "top top", end: mobile ? "+=90%" : "+=130%", pin: true, scrub: .7, anticipatePin: 1 }
      });
      hero.to("#heroDish", { rotate: 360, scale: mobile ? 1.15 : 1.25, duration: 1 }, 0)
        .to(".hero__shadow", { scaleX: 1.35, opacity: .7, duration: 1 }, 0)
        .to("#heroBuild .w", { opacity: 1, stagger: .05, duration: .2 }, 0)
        .to("#flyA", { x: 0, rotate: 0, opacity: 1, duration: .55, ease: "power2.out" }, .1)
        .to("#flyB", { x: 0, rotate: 0, opacity: 1, duration: .55, ease: "power2.out" }, .2)
        .to(".hero__sun", { scale: 1.18, duration: 1 }, 0)
        .to(".hero__ring", { rotate: 120, scale: 1.08, duration: 1 }, 0)
        .to(".hero__price", { rotate: 20, scale: 1.15, duration: 1 }, 0)
        .to(".hero__scroll", { opacity: 0, duration: .15 }, 0);

      /* 2. Zoom */
      const zoom = gsap.timeline({ defaults: { ease: "none" },
        scrollTrigger: { trigger: "#zoom", start: "top top", end: "+=110%", pin: true, scrub: .6 } });
      zoom.fromTo("#zoomImg", { scale: 1 }, { scale: 1.6, duration: 1 }, 0)
        .from(".zoom__text > *", { y: 80, opacity: 0, stagger: .08, duration: .35, ease: "power2.out" }, 0)
        .to(".zoom__shade", { opacity: .55, duration: 1 }, 0);

      /* Section headings */
      gsap.utils.toArray(".section__head, .about__copy > *, .gallery__head > *, .card").forEach(el => {
        gsap.from(el, { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } });
      });

      /* 3. Menu cards slide in one by one */
      gsap.set(".dish", { y: 70, opacity: 0, rotate: 1.5 * side });
      ScrollTrigger.batch(".dish", {
        start: "top 92%",
        onEnter: b => gsap.to(b, { y: 0, opacity: 1, rotate: 0, duration: .8, stagger: .1, ease: "power3.out", overwrite: true })
      });
      gsap.from("#chips .chip", { y: 20, opacity: 0, stagger: .05, duration: .5, scrollTrigger: { trigger: "#chips", start: "top 90%" } });

      /* About parallax */
      gsap.fromTo(".about__img--big img", { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".about__img--small", { y: 120 }, { y: -30, ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".about__badge", { rotate: -20 * side, scale: .6 }, { rotate: 6 * side, scale: 1, ease: "none", scrollTrigger: { trigger: "#about", start: "top 80%", end: "center center", scrub: true } });

      /* 4. Gallery: pinned horizontal strip */
      const track = $("#galleryTrack");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const rtl = side === 1;
      gsap.fromTo(track, { x: () => (rtl ? -dist() : 0) }, {
        x: () => (rtl ? 0 : -dist()), ease: "none",
        scrollTrigger: { trigger: "#gallery", start: "top top", end: () => "+=" + dist(), pin: true, scrub: .6, invalidateOnRefresh: true }
      });
      gsap.utils.toArray(".shot img").forEach(im => gsap.fromTo(im, { scale: 1.25 }, { scale: 1, ease: "none",
        scrollTrigger: { trigger: "#gallery", start: "top top", end: () => "+=" + dist(), scrub: true } }));

      /* 5. Count-up stats */
      $$("[data-count]").forEach(el => {
        const o = { v: 0 }, end = +el.dataset.count, dec = +el.dataset.dec, suf = el.dataset.suffix;
        el.textContent = (0).toFixed(dec) + suf;
        gsap.to(o, { v: end, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: "#stats", start: "top 85%", once: true },
          onUpdate: () => { el.textContent = (dec ? o.v.toFixed(dec) : Math.round(o.v).toLocaleString("en-US")) + suf; } });
      });

      /* 6. Final CTA grows into view */
      gsap.fromTo("#finalCard", { scale: .72, borderRadius: 80 }, { scale: 1, borderRadius: 34, ease: "none",
        scrollTrigger: { trigger: "#order", start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo(".final__bg", { scale: 1.4 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#order", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".final__copy > *", { y: 50, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: "#order", start: "top 60%" } });
    });
  }

  /* ---------- Boot ---------- */
  renderAll();
  updateBasket();
  setInterval(renderOpen, 60000);

  if (hasGSAP && !reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  buildMotion();
  addEventListener("load", () => hasGSAP && ScrollTrigger.refresh());
})();
