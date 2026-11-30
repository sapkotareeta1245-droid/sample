/* Sample International Education Consultancy — site behaviour (vanilla JS, no dependencies).
   Reads window.SITE (data/site.js) and window.CONSULTANCY_* (data/consultancy.js), both generated from content/*.json. */
(function () {
  "use strict";
  clearTimeout(window.__rf);
  var d = document, w = window, root = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var mq = function (q) { return !!(w.matchMedia && w.matchMedia(q).matches); };
  var reduce = mq("(prefers-reduced-motion: reduce)"), fine = mq("(pointer: fine)");
  var S = w.SITE || {}, D = w.CONSULTANCY_DESTINATIONS || [], V = w.CONSULTANCY_SERVICES || [], T = w.CONSULTANCY_STEPS || [], P = w.CONSULTANCY_PROOF || {};
  var dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]dev\b/.test(location.search);
  var n2 = function (i) { return (i + 1 < 10 ? "0" : "") + (i + 1); };
  var AR = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var put = function (id, h) { var e = d.getElementById(id); if (e) e.innerHTML = h; return e; };
  var ticks = [];

  /* ---------- contact links ---------- */
  var wa = function (m) { return S.whatsapp ? "https://wa.me/" + String(S.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(m || "") : ""; };
  $$("[data-tel]").forEach(function (a) { a.href = "tel:" + (S.phoneTel || ""); });
  $$("[data-dir]").forEach(function (a) { if (S.mapsDirections) a.href = S.mapsDirections; });
  $$("[data-wa]").forEach(function (a) { var u = wa(a.dataset.wa); if (u) { a.href = u; a.hidden = false; } else a.hidden = true; });
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* ---------- photos from data (CMS-editable), with honest stock tag and fallback ---------- */
  function srcset(u) {
    if (u.indexOf("images.unsplash.com") < 0 || !/[?&]w=\d+/.test(u)) return "";
    return [640, 1100, 1600, 2200].map(function (n) { return u.replace(/([?&])w=\d+/, "$1w=" + n) + " " + n + "w"; }).join(", ");
  }
  function fillSlot(box) {
    if (box.dataset.done) return; box.dataset.done = "1";
    var im = (S.images || {})[box.dataset.slot];
    if (!im || !im.src) { addLetter(box); return; }
    var i = d.createElement("img"), ss = srcset(im.src);
    i.src = im.src; if (ss) { i.srcset = ss; i.sizes = box.dataset.sizes || "100vw"; }
    i.alt = im.alt || ""; i.decoding = "async";
    if (box.hasAttribute("data-eager")) i.fetchPriority = "high"; else i.loading = "lazy";
    i.onerror = function () { i.remove(); addLetter(box); };
    box.appendChild(i);
    if (S.stockPhotos && box.hasAttribute("data-tag") && !box.parentNode.querySelector(".stock-tag")) {
      var t = d.createElement("span"); t.className = "stock-tag"; t.textContent = "Stock photo"; box.parentNode.appendChild(t);
    }
  }
  function addLetter(box) { if (box.dataset.letter && !box.querySelector(".fallback-letter")) { var l = d.createElement("span"); l.className = "fallback-letter"; l.setAttribute("aria-hidden", "true"); l.textContent = box.dataset.letter; box.appendChild(l); } }
  var slot = function (key, extra) { return '<div class="photo" data-slot="' + esc(key) + '" ' + (extra || "") + '></div>'; };

  /* ---------- data-driven blocks ---------- */
  var sampleNotes = function () { if (w.CONSULTANCY_IS_SAMPLE) $$(".sample-note").forEach(function (e) { e.hidden = false; }); };

  // marquee of destinations
  (function () {
    var t = $("#marquee-track"); if (!t || !D.length) { var m = $(".marquee"); if (m) m.hidden = true; return; }
    var seq = D.concat(D).map(function (x) { return "<span>" + esc(x.name) + "</span>"; }).join("");
    t.innerHTML = seq + seq;
  })();

  // arch tiles on the home page
  put("arches", D.map(function (x, i) {
    return '<a class="arch reveal" href="destinations.html#' + esc(x.id) + '" data-cursor="Explore">' +
      slot(x.image, 'data-letter="' + esc(x.name.charAt(0)) + '" data-sizes="(max-width:900px) 64vw, 20vw" data-tag') +
      '<div class="arch-cap"><h3>' + esc(x.name) + '</h3><span>' + n2(i) + '</span></div><span class="arch-go">See destination</span></a>';
  }).join(""));

  // service preview rows (home) and accordion (services page)
  put("svc-rows", V.map(function (s, i) {
    return '<li class="reveal"><a href="services.html#s-' + (i + 1) + '"><span class="n">' + n2(i) + '</span><h3>' + esc(s.title) + '</h3>' + AR + '</a></li>';
  }).join(""));
  var acc = put("svc-list", V.map(function (s, i) {
    return '<li id="s-' + (i + 1) + '"><button type="button" aria-expanded="false" aria-controls="sb-' + i + '"><span class="n">' + n2(i) + '</span><h3>' + esc(s.title) + '</h3><span class="pm" aria-hidden="true"></span></button>' +
      '<div class="acc-body" id="sb-' + i + '" role="region"><div><p>' + esc(s.text) + '</p></div></div></li>';
  }).join(""));
  if (acc) {
    var items = $$("li", acc);
    var open = function (li) { items.forEach(function (x) { var on = x === li && !x.classList.contains("open"); x.classList.toggle("open", on); $("button", x).setAttribute("aria-expanded", String(on)); }); };
    items.forEach(function (li) { $("button", li).addEventListener("click", function () { open(li); }); });
    var h = (location.hash.match(/^#s-(\d+)$/) || [])[1], first = items[h ? clamp(+h - 1, 0, items.length - 1) : 0];
    if (first) open(first);
  }

  // destination explorer
  (function () {
    var ex = $("#explorer"); if (!ex || !D.length) return;
    $(".ex-bg", ex).innerHTML = D.map(function (x, i) { return slot(x.image, 'data-letter="' + esc(x.name.charAt(0)) + '" data-sizes="100vw"' + (i ? "" : " data-eager") + (i ? "" : " data-tag")); }).join("");
    var list = $("#ex-list"), panel = $("#ex-panel"), bg = $$(".ex-bg .photo", ex), active = -1;
    list.innerHTML = D.map(function (x, i) { return '<li><button class="ex-item" type="button" aria-pressed="false" data-cursor="Select"><span>' + esc(x.name) + '</span><small>' + n2(i) + '</small></button></li>'; }).join("");
    var btns = $$(".ex-item", list);
    function set(i) {
      if (i === active) return; active = i; var x = D[i];
      bg.forEach(function (b, k) { b.classList.toggle("on", k === i); });
      btns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });
      panel.innerHTML = '<p class="ex-n">' + n2(i) + ' / ' + n2(D.length - 1) + '</p><h2>' + esc(x.name) + '</h2><p>' + esc(x.note || "Ask a counsellor.") + '</p>' +
        '<div class="btn-row"><a class="btn btn--gold" href="contact.html?dest=' + encodeURIComponent(x.name) + '">Ask about ' + esc(x.name) + ' ' + AR + '</a></div>';
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { set(i); });
      b.addEventListener("mouseenter", function () { if (fine) set(i); });
      b.addEventListener("focus", function () { set(i); });
    });
    var hid = location.hash.slice(1), start = 0; D.forEach(function (x, i) { if (x.id === hid) start = i; });
    set(start);
  })();

  // proof strip: only real, supplied figures are shown
  (function () {
    var host = $("#stats"); if (!host) return;
    var g = S.google || {}, rows = [];
    if (g.rating) rows.push([Number(g.rating), 1, "Google rating"]);
    if (g.reviews) rows.push([Number(g.reviews), 0, "Google reviews"]);
    if (P.years) rows.push([P.years, null, "Years in operation"]);
    if (P.students) rows.push([P.students, null, "Students counselled"]);
    host.innerHTML = rows.map(function (r) {
      return '<div class="stat reveal"><b' + (r[1] !== null ? ' data-count="' + r[0] + '" data-dec="' + r[1] + '"' : "") + '>' + esc(r[1] !== null ? r[0].toFixed(r[1]) : r[0]) + '</b><span>' + r[2] + '</span></div>';
    }).join("");
    if (dev) { var miss = []; if (!P.years) miss.push("years in operation"); if (!P.students) miss.push("students counselled"); if (miss.length) host.insertAdjacentHTML("afterend", '<p class="dev-note">Dev note: owner still to supply ' + miss.join(" and ") + '. Nothing is invented; it is hidden until real.</p>'); }
  })();

  // student stories: real only
  (function () {
    var sec = $("#stories"); if (!sec) return; var TS = P.testimonials || [];
    if (TS.length) { sec.hidden = false; put("story-list", TS.map(function (x) { return '<blockquote class="quote reveal"><p>' + esc(x.quote) + '</p><cite>' + esc(x.name) + ', ' + esc(x.context) + '</cite></blockquote>'; }).join("")); }
    else if (dev) { sec.hidden = false; put("story-list", '<p class="dev-note">Dev note: add real student stories (with consent) in the CMS. Nothing is invented; this section stays hidden for visitors until you do.</p>'); }
  })();

  // contact: destination select, prefill from ?dest=
  (function () {
    var sel = $("#interest"); if (!sel) return;
    D.forEach(function (x) { var o = d.createElement("option"); o.value = x.name; o.textContent = x.name; sel.appendChild(o); });
    var q = new URLSearchParams(location.search).get("dest"); if (q) sel.value = q;
  })();
  sampleNotes();

  /* ---------- route that flies as you scroll (home) ---------- */
  (function () {
    var host = $("#route"); if (!host || !T.length) return;
    var N = T.length, PATH = "M40 300 C 210 30, 340 380, 520 210 S 800 20, 940 190 S 1100 340, 1160 90";
    host.innerHTML = '<svg class="route" viewBox="0 0 1200 380" role="img" aria-label="A route from Budhabare through ' + N + ' steps to departure"><path class="bg" d="' + PATH + '"/><path class="fg" d="' + PATH + '"/><g class="nodes"></g><g class="plane"><polygon points="-15,-11 21,0 -15,11 -8,0"/></g></svg>' +
      '<ol class="route-steps">' + T.map(function (s, i) { return '<li><b>' + n2(i) + '</b><span>' + esc(s.title) + '</span><small>' + esc(s.text) + '</small></li>'; }).join("") + '</ol>';
    var svg = $(".route", host), fg = $(".fg", svg), plane = $(".plane", svg), nodes = $(".nodes", svg), li = $$(".route-steps li", host), total = 0, pts = [];
    try { total = fg.getTotalLength(); } catch (e) { total = 0; }
    var NS = "http://www.w3.org/2000/svg";
    if (total) {
      fg.style.strokeDasharray = total; fg.style.strokeDashoffset = total;
      for (var i = 0; i < N; i++) {
        var p = fg.getPointAtLength(total * i / (N - 1)); pts.push(p);
        var g = d.createElementNS(NS, "g"); g.setAttribute("class", "node"); g.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
        g.innerHTML = '<circle r="19"></circle><text>' + (i + 1) + '</text>'; nodes.appendChild(g);
      }
    }
    var ng = $$(".node", svg);
    ticks.push(function () {
      var p = reduce ? 1 : prog(host, .78, .7), len = total * p;
      if (total) { fg.style.strokeDashoffset = total - len; var a = fg.getPointAtLength(len), b = fg.getPointAtLength(Math.min(total, len + 2)); plane.setAttribute("transform", "translate(" + a.x + " " + a.y + ") rotate(" + (Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI) + ")"); }
      li.forEach(function (e, i) { var on = p >= i / (N - 1) - .02; e.classList.toggle("on", on); if (ng[i]) ng[i].classList.toggle("on", on); });
    });
  })();

  /* ---------- process timeline ---------- */
  (function () {
    var host = $("#timeline"); if (!host || !T.length) return;
    host.innerHTML = '<div class="tl-line" aria-hidden="true"><div class="tl-fill"></div></div><ol class="tl">' + T.map(function (s, i) {
      return '<li><span class="tl-n" aria-hidden="true">' + n2(i) + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>';
    }).join("") + '</ol>';
    var fill = $(".tl-fill", host), li = $$(".tl li", host);
    ticks.push(function () {
      var vh = w.innerHeight, r = host.getBoundingClientRect(), line = vh * .62;
      fill.style.height = clamp(line - r.top, 0, r.height) + "px";
      li.forEach(function (e) { var b = e.getBoundingClientRect(); e.classList.toggle("on", reduce || b.top + b.height / 2 < line); });
    });
  })();

  /* ---------- text that loads as you scroll ---------- */
  function split(el) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = d.createDocumentFragment();
          c.nodeValue.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(d.createTextNode(" ")); return; }
            var o = d.createElement("span"), i = d.createElement("span"); o.className = "w"; i.className = "wi"; i.textContent = p; i.style.setProperty("--i", n++); o.appendChild(i); frag.appendChild(o);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains("sr-only")) walk(c);
      });
    })(el);
    return n;
  }
  $$("[data-split]").forEach(split);
  var scrubs = $$("[data-scrub]").map(function (el) { split(el); return { el: el, words: $$(".wi", el) }; });
  ticks.push(function () {
    var vh = w.innerHeight;
    scrubs.forEach(function (s) {
      var r = s.el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      var p = reduce ? 1 : clamp((vh * .86 - r.top) / (r.height + vh * .42), 0, 1), n = s.words.length;
      s.words.forEach(function (x, i) { x.style.opacity = (.18 + .82 * clamp(p * (n + 5) - i, 0, 1)).toFixed(2); });
    });
  });
  function countUp(el) {
    var to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, t0 = null;
    if (reduce || !to) return;
    (function f(t) { if (!t0) t0 = t; var k = clamp((t - t0) / 1300, 0, 1); el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec); if (k < 1) requestAnimationFrame(f); })(performance.now());
  }
  var targets = $$(".reveal,[data-split],[data-count]");
  if (!("IntersectionObserver" in w) || reduce) targets.forEach(function (e) { e.classList.add("is-in"); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); if (x.target.dataset.count) countUp(x.target); io.unobserve(x.target); } }); }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (e) { io.observe(e); });
  }

  /* ---------- fill all photo slots (after dynamic blocks exist) ---------- */
  $$(".photo[data-slot]").forEach(fillSlot);

  /* ---------- nav: solid on scroll, hides on scroll down, sliding hover pill, full-screen menu ---------- */
  var nav = $(".nav"), bar = $(".progress"), menuBtn = $(".nav-toggle"), lastY = 0, raf = 0;
  function prog(el, a, b) { var r = el.getBoundingClientRect(); return clamp((w.innerHeight * a - r.top) / (r.height * b), 0, 1); }
  function frame() {
    raf = 0; var y = w.pageYOffset || root.scrollTop, vh = w.innerHeight;
    if (nav) { nav.classList.toggle("is-solid", y > 40); if (!d.body.classList.contains("menu-open")) { if (y > lastY + 8 && y > 360) nav.classList.add("is-hidden"); else if (y < lastY - 8 || y < 360) nav.classList.remove("is-hidden"); } }
    lastY = y;
    if (bar) bar.style.transform = "scaleX(" + (y / Math.max(1, root.scrollHeight - vh)).toFixed(4) + ")";
    if (!reduce) $$(".px").forEach(function (p) {
      var s = p.parentNode, r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      var lim = r.height * .09; p.style.transform = "translate3d(0," + clamp(r.top * -.18, -lim, lim).toFixed(1) + "px,0)";
    });
    ticks.forEach(function (t) { t(); });
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(frame); }
  w.addEventListener("scroll", onScroll, { passive: true }); w.addEventListener("resize", onScroll); frame();

  var ul = $(".nav ul"), ind = $(".nav-ind");
  if (ul && ind && fine) {
    var cur = $("a[aria-current]", ul);
    var move = function (a) { if (!a) { ind.style.opacity = 0; return; } ind.style.width = a.offsetWidth + "px"; ind.style.transform = "translateX(" + a.offsetLeft + "px)"; ind.style.opacity = 1; };
    $$("a", ul).forEach(function (a) { a.addEventListener("mouseenter", function () { move(a); }); a.addEventListener("focus", function () { move(a); }); });
    ul.addEventListener("mouseleave", function () { move(cur); }); move(null);
  }
  var menu = $("#menu");
  function setMenu(on) { d.body.classList.toggle("menu-open", on); if (menuBtn) { menuBtn.setAttribute("aria-expanded", String(on)); menuBtn.setAttribute("aria-label", on ? "Close menu" : "Open menu"); } if (menu) menu.setAttribute("aria-hidden", String(!on)); if (on && nav) nav.classList.remove("is-hidden"); }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () { setMenu(!d.body.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    w.addEventListener("resize", function () { if (w.innerWidth > 1060) setMenu(false); });
  }

  /* ---------- click ripple, magnetic CTA, cursor ring ---------- */
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".btn"); if (!b || reduce) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, o = d.createElement("span");
    o.className = "rip"; o.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px";
    b.appendChild(o); setTimeout(function () { o.remove(); }, 750);
  });
  if (fine && !reduce) {
    $$(".hero .btn--gold,.cta .btn--pine").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .16).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * .22).toFixed(1) + "px)"; });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
    var c = d.createElement("div"), dot = d.createElement("span"); c.className = "cursor"; c.setAttribute("aria-hidden", "true"); c.appendChild(dot); d.body.appendChild(c);
    var x = 0, y = 0, tx = 0, ty = 0, run = false;
    var loop = function () { x += (tx - x) * .2; y += (ty - y) * .2; c.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"; if (Math.abs(tx - x) + Math.abs(ty - y) > .3) requestAnimationFrame(loop); else run = false; };
    d.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; c.classList.add("on"); if (!run) { run = true; requestAnimationFrame(loop); } });
    d.documentElement.addEventListener("mouseleave", function () { c.classList.remove("on"); });
    d.addEventListener("mouseover", function (e) {
      var t = e.target.closest("a,button,summary,[data-cursor]"), l = t && t.closest("[data-cursor]");
      c.classList.toggle("big", !!t && !l); c.classList.toggle("lbl", !!l); dot.textContent = l ? l.dataset.cursor.slice(0, 7) : "";
    });
  }

  /* ---------- map (loads only on request), enquiry form (Netlify Forms) ---------- */
  var mb = $("#map-load");
  if (mb) mb.addEventListener("click", function () {
    if (!S.mapsEmbed) return; var f = d.createElement("iframe"); f.src = S.mapsEmbed; f.title = "Map showing Sample International Education Consultancy, Budhabare"; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    mb.parentNode.innerHTML = ""; $("#map").appendChild(f);
  });
  var f = $("#enquiry"), ok = $("#form-ok"), bad = $("#form-bad");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault(); bad.hidden = true;
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(f)).toString() })
      .then(function (r) { if (!r.ok) throw 0; f.hidden = true; ok.hidden = false; }).catch(function () { bad.hidden = false; });
  });

  /* ---------- go ---------- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("ready"); }); });
})();
