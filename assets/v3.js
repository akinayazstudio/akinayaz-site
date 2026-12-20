/* akinayaz.com — v3: sade giriş, beyaz katalog */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ALL = window.WORKS || [], GROUPS = window.GROUPS || {}, RATIO = window.RATIO || {};
  /* önizleme: duzen.html'de yapılan düzenlemeleri göster (yalnızca bu tarayıcı) */
  var PREVIEW = false;
  if (/[?&]onizle/.test(location.search)) {
    try { var ds = JSON.parse(localStorage.getItem("duzen-v1") || "null"); if (ds && ds.works) { ALL = ds.works.filter(function (w) { return !w.hidden; }); PREVIEW = true; } } catch (e) {}
    var pb = document.createElement("div"); pb.className = "pv-bar";
    pb.innerHTML = PREVIEW ? 'ÖNİZLEME — düzenlemelerinle görünüyor · <a href="duzen.html">düzenlemeye dön</a> · <a href="./">gerçek site</a>' : 'Kayıtlı düzenleme yok · <a href="duzen.html">düzenleme sayfası</a>';
    document.body.appendChild(pb);
  }
  var ORDER = {}; ALL.forEach(function (w, i) { ORDER[w.id] = i; });
  var byId = {}; ALL.forEach(function (w) { byId[w.id] = w; });
  var CURRENT = Object.keys(GROUPS).filter(function (k) { return GROUPS[k].current; }).map(Number)
    .sort(function (a, b) { var oa = GROUPS[a].order, ob = GROUPS[b].order; return (oa == null ? 99 : oa) - (ob == null ? 99 : ob) || a - b; });
  var WORKS = ALL.filter(function (w) { return w.section === "works"; });
  var PROJ = ALL.filter(function (w) { return w.section === "projects"; });
  var PHOTO = ALL.filter(function (w) { return w.section === "photo"; });
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = {
    tr: {
      resim: "Resim", arsiv: "Arşiv", fotograf: "Fotoğraf", projeler: "Projeler", atolye: "Atölye", sergiler: "Sergiler", hakkinda: "Hakkında",
      about: "Hakkında", studio: "Atölye", statement: "Sanatçı beyanı", cv: "Özgeçmiş", contact: "İletişim", education: "Eğitim",
      s_solo: "Kişisel sergi", s_group: "Seçili karma sergiler", s_res: "Rezidans ve sanatçı programları",
      scroll: "Kaydır", close: "Kapat", prev: "Önceki", next: "Sonraki", grid: "Görsel", list: "Liste", untitled: "İsimsiz",
      studio_cap: "Atölye, Eskişehir", studio_note: "Eskişehir'deki atölye. Resimler, heykeller ve videolar burada başlıyor.",
      arsiv_note: "Bugüne gelirken: deformasyondan bulanıklığa geçiş, baskı denemeleri ve önceki dönem işler, tekniğe göre.",
      projeler_note: "Mekâna özgü yerleştirmeler, video işleri ve Co-Operative Art kolektifiyle yapılanlar.",
      intro_k: "Son dönem resimler, 2026", intro_q: "Bir imge ne kadar silinir, örtülür ya da uzaklaştırılırsa hâlâ tanınır? Tanımanın bittiği, tekinsizliğin başladığı eşik nerede?",
      intro_m: "Tek renkli sprey boya ve toz pastel; perde, pencere gölgesi, figür.", intro_more: "Süren araştırma →",
      sub_install: "Mekâna özgü yerleştirmeler", sub_video: "Video işleri", sub_collective: "Kolektif", sub_proposal: "Öneriler", sub_text: "Metin ve ses",
      year: "Yıl", tech: "Teknik", size: "Ölçü", place: "Yer", other: "Diğer", photos: "fotoğraf", works: "iş", video: "Video",
      next_sec: "Sonraki bölüm", k_install: "Yerleştirme", k_video: "Video", k_collective: "Kolektif", k_text: "Metin", k_sound: "Ses", home_line: "Görsel sanatçı, Eskişehir. Resim, fotoğraf, video ve yerleştirme."
    },
    en: {
      resim: "Painting", arsiv: "Archive", fotograf: "Photography", projeler: "Projects", atolye: "Studio", sergiler: "Exhibitions", hakkinda: "About",
      about: "About", studio: "Studio", statement: "Artist statement", cv: "CV", contact: "Contact", education: "Education",
      s_solo: "Solo exhibition", s_group: "Selected group exhibitions", s_res: "Residencies and artist programmes",
      scroll: "Scroll", close: "Close", prev: "Previous", next: "Next", grid: "Images", list: "List", untitled: "Untitled",
      studio_cap: "Studio, Eskişehir", studio_note: "The studio in Eskişehir. Paintings, sculptures and videos begin here.",
      arsiv_note: "On the way here: the shift from deformation to blur, print trials and earlier work, grouped by technique.",
      projeler_note: "Site-specific installations, video works, and work made with the Co-Operative Art collective.",
      intro_k: "Recent paintings, 2026", intro_q: "How far can an image be erased, veiled or pushed away and still be recognised? Where is the threshold at which recognition ends and the uncanny begins?",
      intro_m: "Monochrome spray paint and soft pastel; curtain, window shadow, figure.", intro_more: "Ongoing research →",
      sub_install: "Site-specific installations", sub_video: "Video works", sub_collective: "Collective", sub_proposal: "Proposals", sub_text: "Text & sound",
      year: "Year", tech: "Medium", size: "Size", place: "Place", other: "Other", photos: "photographs", works: "works", video: "Video",
      next_sec: "Next section", k_install: "Installation", k_video: "Video", k_collective: "Collective", k_text: "Text", k_sound: "Sound", home_line: "Visual artist, Eskişehir. Painting, photography, video and installation."
    }
  };
  var lang = "tr";
  try { lang = localStorage.getItem("lang") || (/^tr/i.test(navigator.language || "tr") ? "tr" : "en"); } catch (e) {}
  if (!T[lang]) lang = "tr";
  function t(k) { return T[lang][k] || T.tr[k] || k; }
  function title(w) { return (lang === "en" && w.en) || w.title || t("untitled"); }
  function medium(w) { return w.medium ? (w.medium[lang] || w.medium.tr) : ""; }
  function tx(o) { return o ? (o[lang] || o.tr) : ""; }
  function src(n) { return "assets/w/" + n + ".jpg"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function yrange(list) {
    var ys = list.map(function (w) { return +String(w.year).slice(0, 4); }).filter(Boolean);
    if (!ys.length) return "";
    var a = Math.min.apply(null, ys), b = Math.max.apply(null, ys); return a === b ? String(a) : a + "–" + b;
  }

  var ROUTES = ["resim", "fotograf", "video", "sergiler", "atolye", "hakkinda", "arsiv"];
  var HERO = "lades"; /* giriş sayfasındaki tek eser: data.js'teki id */
  var SERG = (window.SERGILER || []).slice();

  /* ---------- üst menü ---------- */
  function renderNav() {
    $("#nav").innerHTML = ROUTES.map(function (r) { return '<a href="#' + r + '" data-r="' + r + '">' + esc(t(r)) + "</a>"; }).join("");
  }
  $("#menu-btn").addEventListener("click", function () { document.body.classList.toggle("menu-open"); });

  /* ---------- giriş: sade bölüm listesi ---------- */
  function renderHome() {
    var w = byId[HERO]; if (!w || !w.img) return;
    $("#home-hero").innerHTML = '<a class="hero tile" href="#resim"><div class="ph"><img alt="' + esc(title(w)) + '" src="' + src(w.img[0]) + '"></div></a>' +
      '<p class="hero-cap">' + esc(title(w)) + ", " + esc(w.year) + "</p>";
  }
  /* ---------- katalog parçaları ---------- */
  var LISTS = {}; // lightbox gezinmesi için: liste adı -> eser dizisi
  function tile(w, listKey, opts) {
    opts = opts || {};
    var n = w.img && w.img[0], extra = (w.img ? w.img.length : 0) + (w.video ? 1 : 0) + (w.vfiles ? w.vfiles.length : 0);
    var badge = w.video || w.vfiles ? t("video") : "";
    var meta = [w.year, medium(w)].filter(Boolean).join(" · ");
    return '<a class="tile" href="#" data-l="' + listKey + '" data-id="' + w.id + '"><div class="ph">' +
      (n ? '<img loading="lazy" alt="' + esc(title(w)) + '" src="' + src(n) + '">' : "") + (badge ? '<span class="badge">' + badge + "</span>" : "") +
      '</div><span class="cap"><b>' + esc(title(w)) + "</b><span>" + esc(meta) + (w.size ? "<br>" + esc(w.size) : "") + (extra > 1 && !opts.noCount ? " · " + extra + " ↗" : "") + "</span></span></a>";
  }
  function row(w, listKey) {
    var n = w.img && w.img[0];
    return '<div class="row" data-l="' + listKey + '" data-id="' + w.id + '" tabindex="0"><span class="y">' + esc(w.year) + '</span><span class="t">' + esc(title(w)) + '</span><span class="m">' + esc(medium(w)) + "</span>" +
      '<span class="th">' + (n ? '<img loading="lazy" alt="" src="' + src(n) + '">' : "") + "</span></div>";
  }
  function groupHTML(g, i, listKey, big) {
    return '<section class="grp" id="' + g.anchor + '"><div class="grp-l"><span class="n">' + pad(i + 1) + '</span><h2>' + esc(g.title) + '</h2><span class="r">' + esc([g.range, g.list.length + " " + t("works")].filter(Boolean).join(" · ")) + "</span>" +
      (g.note ? "<p>" + esc(g.note) + "</p>" : "") + '</div><div class="grp-r"><div class="grid' + (big ? " big" : "") + '">' + g.list.map(function (w) { return tile(w, listKey); }).join("") +
      '</div><div class="rows">' + g.list.map(function (w) { return row(w, listKey); }).join("") + "</div></div></section>";
  }
  function headHTML(r, withView) {
    return '<div class="page-head"><h1>' + esc(t(r)) + "</h1>" + (withView ? '<div class="view"><button type="button" data-v="grid">' + esc(t("grid")) + '</button><button type="button" data-v="list">' + esc(t("list")) + "</button></div>" : "") +
      (T.tr[r + "_note"] ? "<p>" + esc(t(r + "_note")) + "</p>" : "") + "</div>";
  }
  function jumpHTML(groups) {
    return '<nav class="jump">' + groups.map(function (g) { return '<a href="#' + g.anchor + '" data-jump="' + g.anchor + '">' + esc(g.title) + "<small>" + g.list.length + "</small></a>"; }).join("") + "</nav>";
  }
  function setList(key, groups) { LISTS[key] = [].concat.apply([], groups.map(function (g) { return g.list; })); }

  function groupsByGrp(list, filter) {
    var by = {};
    list.forEach(function (w) { if (filter && !filter(w)) return; (by[w.grp || 0] = by[w.grp || 0] || []).push(w); });
    return Object.keys(by).map(Number).map(function (g) {
      var G = GROUPS[g] || {}, l = by[g];
      return { g: g, anchor: "g" + g, title: G[lang] || G.tr || t("other"), note: tx(G.note), order: G.order || 99, list: l, range: yrange(l), to: Math.max.apply(null, l.map(function (w) { return w.year; })) };
    });
  }

  function renderResim() {
    /* sade düzen: giriş metni, grup çubuğu ve küçük açıklamalar yok; yalnızca eserler ve adları */
    var groups = groupsByGrp(WORKS, function (w) { return !w.hidden && CURRENT.indexOf(w.grp) >= 0; }).sort(function (a, b) { return CURRENT.indexOf(a.g) - CURRENT.indexOf(b.g); });
    groups.forEach(function (g) { g.anchor = "r" + g.g; });
    setList("resim", groups);
    $("#p-resim").innerHTML = '<div class="calm">' + groups.map(function (g) {
      return '<section class="calm-g' + ((GROUPS[g.g] || {}).notitle ? " notitle" : "") + '" id="' + g.anchor + '">' + ((GROUPS[g.g] || {}).notitle ? "" : "<h2>" + esc(g.title) + "</h2>") + '<div class="calm-grid">' +
        g.list.map(function (w) {
          var n = w.img && w.img[0];
          return '<a class="tile" href="#" data-l="resim" data-id="' + w.id + '"><div class="ph">' + (n ? '<img loading="lazy" alt="' + esc(title(w)) + '" src="' + src(n) + '">' : "") +
            '</div><span class="t">' + esc(title(w)) + "</span></a>";
        }).join("") + "</div></section>";
    }).join("") + "</div>";
  }
  function renderArsiv() {
    var groups = groupsByGrp(WORKS, function (w) { return CURRENT.indexOf(w.grp) < 0; })
      .sort(function (a, b) { return (a.g === 0) - (b.g === 0) || a.order - b.order || b.to - a.to; });
    setList("arsiv", groups);
    $("#p-arsiv").innerHTML = headHTML("arsiv", true) + jumpHTML(groups) + groups.map(function (g, i) { return groupHTML(g, i, "arsiv"); }).join("");
  }
  function renderFoto() {
    LISTS.fotograf = [];
    $("#p-fotograf").innerHTML = headHTML("fotograf");
  }
  /* ---------- video: her iş büyük oynatıcıyla, altında yalnızca adı ---------- */
  function renderVideo() {
    var list = PROJ.filter(function (w) { return w.sub === "video" && (w.video || (w.vfiles && w.vfiles.length)); }).sort(function (a, b) { return b.year - a.year || (a.vno || 0) - (b.vno || 0); });
    $("#p-video").innerHTML = '<div class="vl">' + list.map(function (w) {
      var h = "";
      if (w.video) h += '<div class="sd-yt"><iframe src="https://www.youtube-nocookie.com/embed/' + w.video + '" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" title="' + esc(title(w)) + '"></iframe></div>';
      (w.vfiles || []).forEach(function (v) { h += '<video controls playsinline preload="none" poster="assets/v/' + v.f + '.jpg" src="assets/v/' + v.f + '.mp4"></video>'; });
      return '<section class="vl-i" id="v-' + w.id + '">' + h + '<p class="t">' + esc(title(w)) + "<span>" + esc(w.year) + "</span></p></section>";
    }).join("") + "</div>";
  }
  /* ---------- sergiler ve projeler: her kayıt bir başlık, içine girilir ---------- */
  function sTitle(e) { var w = e.work && byId[e.work]; return w ? title(w) : tx(e.title); }
  function sKind(e) {
    if (e.kind) return tx(e.kind);
    var w = e.work && byId[e.work]; if (!w) return "";
    return t({ install: "k_install", video: "k_video", collective: "k_collective", text: w.cat === "sound" ? "k_sound" : "k_text" }[w.sub] || "k_install");
  }
  function sYear(e) { var w = e.work && byId[e.work]; return e.year || (w && w.year) || ""; }
  function sortedSerg() {
    return SERG.map(function (e, i) { return { e: e, i: i }; }).sort(function (a, b) { return sYear(b.e) - sYear(a.e) || a.i - b.i; }).map(function (x) { return x.e; });
  }
  function mediaHTML(w) {
    var h = "";
    if (w.video) h += '<div class="sd-yt"><iframe src="https://www.youtube-nocookie.com/embed/' + w.video + '" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    (w.vfiles || []).forEach(function (v) { h += '<video controls playsinline preload="metadata" poster="assets/v/' + v.f + '.jpg" src="assets/v/' + v.f + '.mp4"></video>'; });
    (w.img || []).forEach(function (n) { h += '<img loading="lazy" alt="" src="' + src(n) + '">'; });
    return h ? '<div class="sd-media">' + h + "</div>" : "";
  }
  function workInfo(w) {
    var place = w.place ? (w.place.split(" / ")[lang === "en" ? 1 : 0] || w.place) : "";
    return [medium(w), w.size, place].filter(Boolean).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + (w.text ? '<p class="x">' + esc(tx(w.text)) + "</p>" : "");
  }
  function renderSergiler(sub) {
    var box = $("#p-sergiler");
    var e = sub && SERG.filter(function (x) { return x.id === sub; })[0];
    if (!e) {
      box.innerHTML = headHTML("sergiler") + '<div class="sl">' + sortedSerg().map(function (x) {
        return '<a class="sl-row" href="#sergiler/' + x.id + '"><span class="y">' + esc(sYear(x)) + '</span><span class="t">' + esc(sTitle(x)) + "</span></a>";
      }).join("") + "</div>";
      return;
    }
    var w = e.work && byId[e.work];
    var info = [sKind(e), tx(e.place)].filter(Boolean).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("");
    var body = (e.text ? '<p class="x">' + esc(tx(e.text)) + "</p>" : "") + (e.img && e.img.length ? mediaHTML({ img: e.img }) : "");
    if (w) body += '<div class="sd-info">' + workInfo(w) + "</div>" + mediaHTML(w);
    (e.works || []).forEach(function (id) {
      var x = byId[id]; if (!x) return;
      body += '<section class="sd-work"><h2>' + esc(title(x)) + '</h2><div class="sd-info">' + workInfo(x) + "</div>" + mediaHTML(x) + "</section>";
    });
    box.innerHTML = '<div class="sd"><a class="sd-back" href="#sergiler">← ' + esc(t("sergiler")) + '</a><h1>' + esc(sTitle(e)) + '</h1><p class="sd-y">' + esc(sYear(e)) + "</p>" +
      '<div class="sd-info">' + info + "</div>" + body + "</div>";
  }
  function renderAll() {
    renderResim(); renderArsiv(); renderFoto(); renderVideo(); renderSergiler(sergSub);
    $$(".tile").forEach(function (el) { var im = $("img", el); if (!im) return el.classList.add("in");
      if (im.complete && im.naturalWidth) el.classList.add("in"); else im.addEventListener("load", function () { el.classList.add("in"); }); });
    $$(".page-index").forEach(function (pg) {
      var key = "view-" + pg.dataset.page, v = "grid"; try { v = localStorage.getItem(key) || "grid"; } catch (e) {}
      setView(pg, v);
    });
  }
  function setView(pg, v) {
    pg.classList.toggle("list-mode", v === "list");
    $$(".view button", pg).forEach(function (b) { b.classList.toggle("on", b.dataset.v === v); });
    try { localStorage.setItem("view-" + pg.dataset.page, v); } catch (e) {}
  }

  /* tıklamalar */
  document.addEventListener("click", function (e) {
    var vb = e.target.closest && e.target.closest(".view button");
    if (vb) { setView(vb.closest(".page"), vb.dataset.v); return; }
    var j = e.target.closest && e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); var tg = document.getElementById(j.dataset.jump); if (tg) tg.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
    var to = e.target.closest && e.target.closest("[data-to]");
    if (to) { pendingAnchor = to.dataset.to; }
    var a = e.target.closest && e.target.closest("[data-l][data-id]");
    if (a) { e.preventDefault(); openLb(a.dataset.l, a.dataset.id, a.dataset.k ? +a.dataset.k : 0); }
    if (e.target.closest && e.target.closest(".nav a")) document.body.classList.remove("menu-open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("row")) e.target.click();
  });

  /* grup çubuğunda bulunduğun yeri işaretle */
  var spy = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      var pg = en.target.closest(".page"); if (!pg) return;
      $$(".jump a", pg).forEach(function (a) { a.classList.toggle("cur", a.dataset.jump === en.target.id); });
      var cur = $(".jump a.cur", pg); if (cur && cur.scrollIntoView) { var bar = cur.parentNode; bar.scrollLeft = cur.offsetLeft - 40; }
    });
  }, { rootMargin: "-30% 0px -60% 0px" }) : null;
  function watchGroups() { if (!spy) return; spy.disconnect(); $$(".page-index .grp[id]").forEach(function (s) { spy.observe(s); }); }

  /* ---------- eser penceresi ---------- */
  var lb = { list: [], i: 0, slides: [], s: 0 };
  function slidesOf(w) {
    var s = [];
    if (w.video) s.push({ yt: w.video });
    (w.vfiles || []).forEach(function (v) { s.push({ vf: v }); });
    (w.img || []).forEach(function (n) { s.push({ img: n }); });
    return s;
  }
  function openLb(key, id, k) {
    lb.list = LISTS[key] || [byId[id]];
    lb.i = Math.max(0, lb.list.map(function (w) { return w.id; }).indexOf(id));
    showWork(k || 0);
    document.body.classList.add("lb-open"); $("#lb").setAttribute("aria-hidden", "false");
  }
  function showWork(k) {
    var w = lb.list[lb.i]; lb.slides = slidesOf(w);
    var start = k || 0; if (w.video && k) start = k + 1;
    $("#lb-thumbs").innerHTML = lb.slides.length > 1 ? lb.slides.map(function (s, i) {
      return '<button type="button" data-s="' + i + '">' + (s.img ? '<img alt="" src="' + src(s.img) + '">' : s.vf ? '<img alt="" src="assets/v/' + s.vf.f + '.jpg">' : '<span class="vid">▶</span>') + "</button>";
    }).join("") : "";
    var dl = [[t("year"), w.year], [t("tech"), medium(w)], [t("size"), w.size], [t("place"), w.place ? (w.place.split(" / ")[lang === "en" ? 1 : 0] || w.place) : ""]].filter(function (r) { return r[1]; });
    $("#lb-meta").innerHTML = '<h2 class="t">' + esc(title(w)) + "</h2><dl>" + dl.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>" +
      (w.text ? '<p class="x">' + esc(tx(w.text)) + "</p>" : "");
    $("#lb-count").textContent = pad(lb.i + 1) + " / " + pad(lb.list.length);
    $("#lb-prev").disabled = lb.i === 0; $("#lb-next").disabled = lb.i === lb.list.length - 1;
    showSlide(Math.min(start, lb.slides.length - 1));
  }
  function showSlide(s) {
    lb.s = s; var it = lb.slides[s], m = $("#lb-media"), h = "";
    $$("#lb video").forEach(function (v) { v.pause(); });
    if (!it) { m.innerHTML = ""; return; }
    if (it.yt) h = '<iframe src="https://www.youtube-nocookie.com/embed/' + it.yt + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    else if (it.vf) h = '<video controls playsinline preload="metadata" poster="assets/v/' + it.vf.f + '.jpg" src="assets/v/' + it.vf.f + '.mp4"></video>';
    else h = '<img alt="" src="' + src(it.img) + '">';
    if (lb.slides.length > 1 && !it.yt && !it.vf) h += '<span class="zone l" data-z="-1"></span><span class="zone r" data-z="1"></span>';
    m.innerHTML = h;
    var el = $("img,video", m);
    if (el) { var done = function () { el.classList.add("in"); }; if (el.tagName === "IMG") { if (el.complete) setTimeout(done, 30); else el.onload = done; } else setTimeout(done, 60); }
    $$("#lb-thumbs button").forEach(function (b, i) { b.classList.toggle("on", i === s); });
    var on = $("#lb-thumbs button.on"); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
  }
  function stepWork(d) { var n = lb.i + d; if (n < 0 || n >= lb.list.length) return; lb.i = n; showWork(0); }
  function stepSlide(d) { var n = lb.s + d; if (n < 0 || n >= lb.slides.length) return false; showSlide(n); return true; }
  function closeLb() { document.body.classList.remove("lb-open"); $("#lb").setAttribute("aria-hidden", "true"); $$("#lb video").forEach(function (v) { v.pause(); }); setTimeout(function () { if (!document.body.classList.contains("lb-open")) $("#lb-media").innerHTML = ""; }, 400); }
  $("#lb-x").addEventListener("click", closeLb);
  $("#lb-prev").addEventListener("click", function () { stepWork(-1); });
  $("#lb-next").addEventListener("click", function () { stepWork(1); });
  $("#lb-thumbs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showSlide(+b.dataset.s); });
  $("#lb-media").addEventListener("click", function (e) { var z = e.target.closest(".zone"); if (z) stepSlide(+z.dataset.z); });
  document.addEventListener("keydown", function (e) {
    if (document.body.classList.contains("lb-open")) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") { e.preventDefault(); if (!stepSlide(1)) stepWork(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); if (!stepSlide(-1)) stepWork(-1); }
      return;
    }
    if (e.key === "Escape") document.body.classList.remove("menu-open");
  });
  var tsx = null;
  $("#lb-media").addEventListener("touchstart", function (e) { tsx = e.touches[0].clientX; }, { passive: true });
  $("#lb-media").addEventListener("touchend", function (e) { if (tsx == null) return; var d = tsx - e.changedTouches[0].clientX; tsx = null; if (Math.abs(d) > 40) { if (!stepSlide(d > 0 ? 1 : -1)) stepWork(d > 0 ? 1 : -1); } }, { passive: true });

  /* ---------- yönlendirme ---------- */
  var route = "", pendingAnchor = "", sergSub = "";
  function onRoute() {
    var parts = location.hash.replace(/^#\/?/, "").split("/"), h = parts[0], r = h || "home";
    if (r === "projeler") { location.replace("#sergiler"); return; }
    var sub = r === "sergiler" ? decodeURIComponent(parts[1] || "") : "";
    if (r === "sergiler" && sub !== sergSub) { sergSub = sub; renderSergiler(sub); window.scrollTo(0, 0); }
    if (r !== "home" && ROUTES.indexOf(r) < 0) {
      // grup çapası (#g11 gibi): sayfa değişmeden kaydır
      var tg = document.getElementById(r); if (tg) { tg.scrollIntoView(); return; }
      r = "home";
    }
    if (document.body.classList.contains("lb-open")) closeLb();
    document.body.classList.remove("menu-open");
    var changed = r !== route; route = r;
    if (changed) {
      $$(".page").forEach(function (p) { p.classList.toggle("on", p.dataset.page === r); });
      document.body.classList.toggle("is-home", r === "home");
      window.scrollTo(0, 0);
    }
    $$("#nav a").forEach(function (a) { a.classList.toggle("cur", a.dataset.r === r); });
    if (pendingAnchor) { var an = document.getElementById(pendingAnchor); pendingAnchor = ""; if (an) setTimeout(function () { an.scrollIntoView({ behavior: "smooth" }); }, 350); }
  }
  window.addEventListener("hashchange", onRoute);

  /* ---------- dil ---------- */
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    $$("[data-i]").forEach(function (el) { if (T[l][el.dataset.i]) el.textContent = T[l][el.dataset.i]; });
    $$(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); });
    renderNav(); renderHome(); renderAll(); watchGroups();
    $$("#nav a").forEach(function (a) { a.classList.toggle("cur", a.dataset.r === route); });
  }
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.l); }); });

  setLang(lang);
  onRoute();
})();
