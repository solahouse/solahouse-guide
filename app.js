/* SOLA HOUSE guide - language switching & rendering */

const state = {
  lang: localStorage.getItem("sola-lang") || "ko",
  openFacilities: new Set([0]),
  openPractical: new Set([0]),
  detailsOpen: { food: false, attractions: false },
  lightboxSrc: ""
};

if (!LANGS.some(function (l) { return l.id === state.lang; })) state.lang = "ko";

const ESSENTIALS = [
  { id: "cu", name: { ko:"CU", en:"CU", "zh-CN":"CU 便利店", "zh-TW":"CU 便利商店", ja:"CU" }, query: "CU 제기동 동대문구" },
  { id: "gs25", name: { ko:"GS25", en:"GS25", "zh-CN":"GS25 便利店", "zh-TW":"GS25 便利商店", ja:"GS25" }, query: "GS25 제기동 동대문구" },
  { id: "7eleven", name: { ko:"세븐일레븐", en:"7-Eleven", "zh-CN":"7-Eleven 便利店", "zh-TW":"7-Eleven 便利商店", ja:"セブン-イレブン" }, query: "세븐일레븐 제기동 동대문구" },
  { id: "emart24", name: { ko:"이마트24", en:"emart24", "zh-CN":"emart24 便利店", "zh-TW":"emart24 便利商店", ja:"イーマート24" }, query: "이마트24 제기동 동대문구" },
  { id: "daiso", name: { ko:"다이소 안암점", en:"Daiso (Anam)", "zh-CN":"Daiso 安岩店", "zh-TW":"Daiso 安岩店", ja:"ダイソー 安岩店" }, query: "다이소 안암점 성북" },
  { id: "oliveyoung", name: { ko:"올리브영 고대점", en:"Olive Young (Korea Univ.)", "zh-CN":"Olive Young 高丽大店", "zh-TW":"Olive Young 高麗大店", ja:"オリーブヤング 高麗大店" }, query: "올리브영 고대점 서울" }
];

const PHOTOS = [
  "assets/sola-01.jpg", "assets/sola-02.jpg", "assets/sola-03.jpg", "assets/sola-04.jpg", "assets/sola-05.jpg", "assets/sola-06.jpg",
  "assets/sola-07.jpg", "assets/sola-08.jpg", "assets/sola-09.jpg", "assets/sola-10.jpg", "assets/sola-11.jpg", "assets/sola-12.jpg",
  "assets/sola-13.jpg", "assets/sola-14.jpg", "assets/sola-15.jpg", "assets/sola-16.jpg", "assets/sola-17.jpg", "assets/sola-18.jpg",
  "assets/sola-19.jpg", "assets/sola-20.jpg", "assets/sola-21.jpg", "assets/sola-22.jpg", "assets/sola-23.jpg", "assets/sola-24.jpg",
  "assets/sola-25.jpg", "assets/sola-26.jpg", "assets/sola-27.jpg", "assets/sola-28.jpg", "assets/sola-29.jpg", "assets/sola-30.jpg",
  "assets/sola-31.jpg", "assets/sola-32.jpg", "assets/sola-33.jpg", "assets/sola-34.jpg", "assets/sola-35.jpg", "assets/sola-36.jpg",
  "assets/sola-37.jpg", "assets/sola-38.jpg"
];

function esc(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function t() { return I18N[state.lang]; }
function num(n) { return n < 9 ? "0" + (n + 1) : String(n + 1); }
function getSlot(key) {
  return key.split(".").reduce(function (obj, part) { return obj == null ? undefined : obj[part]; }, t());
}
function pick(map) {
  if (typeof map === "string") return map;
  return map[state.lang] || map.ko;
}

const SLOT_RENDERERS = {
  "hero.cta": function () { return '<span>' + esc(t().hero.cta) + '</span><span aria-hidden="true">→</span>'; },
  "hero.maps": function () {
    return mapLinks({
      ko: STAY_QUERY_KO, en: STAY_QUERY_EN, override: MAP_OVERRIDES.stay,
      naverLabel: t().ui.naver + ' · ' + t().hero.place, googleLabel: t().ui.google, compact: true
    });
  },
  "welcome.features": function () {
    return t().welcome.features.map(function (f, i) {
      return '<article><span>' + num(i) + '</span><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></article>';
    }).join("");
  },
  "welcome.highlights": function () {
    return t().welcome.highlights.map(function (h, i) {
      const img = i === 0 ? "assets/banner-bedrooms.jpg" : "assets/banner-cleaning.jpg";
      return '<article><img src="' + img + '" alt="' + esc(t().gallery.title) + '" loading="lazy">' +
        '<div><span>' + esc(h[0]) + '</span><h3>' + esc(h[1]) + '</h3><p>' + esc(h[2]) + '</p></div></article>';
    }).join("");
  },
  "facilities.spaces": function () {
    return t().facilities.spaces.map(function (s) {
      return '<article><span>' + esc(s[0]) + '</span><div><h3>' + esc(s[1]) + '</h3><p>' + esc(s[2]) + '</p></div></article>';
    }).join("");
  },
  "facilities.groups": function () {
    return t().facilities.groups.map(function (g, i) {
      const open = state.openFacilities.has(i) ? " open" : "";
      const items = g[1].map(function (item) {
        const important = /^(중요|Important|重要|重點)/.test(item) ? ' class="is-important"' : "";
        return '<li' + important + '>' + esc(item) + '</li>';
      }).join("");
      return '<details data-group="facilities" data-index="' + i + '"' + open + '>' +
        '<summary><span>' + num(i) + '</span><strong>' + esc(g[0]) + '</strong><b aria-hidden="true">+</b></summary>' +
        '<ul>' + items + '</ul></details>';
    }).join("");
  },
  "manual.cards": function () {
    return t().manual.cards.map(function (c, i) {
      return '<article class="manual-card"><span>' + num(i) + '</span><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p></article>';
    }).join("");
  },
  "rules.rulesList": function () {
    return t().rules.rules.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('');
  },
  "rules.checkoutList": function () {
    return t().rules.checkoutSteps.map(function (item, i) {
      return '<li><span>' + num(i) + '</span><p>' + esc(item) + '</p></li>';
    }).join('');
  },
  "arrival.cards": function () {
    return t().arrival.cards.map(function (c, i) {
      const facts = c[3].map(function (f) {
        return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
      }).join("");
      return '<article class="transport-card"><span>' + num(i) + '</span><h3>' + esc(c[0]) + '</h3>' +
        '<strong>' + esc(c[1]) + '</strong><p>' + esc(c[2]) + '</p><dl>' + facts + '</dl></article>';
    }).join("");
  },
  "arrival.maps": function () {
    return mapLinks({
      ko: STAY_QUERY_KO, en: STAY_QUERY_EN, override: MAP_OVERRIDES.stay,
      naverLabel: t().ui.naver, googleLabel: t().ui.google, compact: true
    });
  },
  "food.count": function () { return esc(t().food.count); },
  "food.index": function () {
    const buttons = FOOD.map(function (f, i) {
      const native = state.lang === "ko" ? "" : '<em>' + esc(f.native) + '</em>';
      return '<button type="button" data-target="food-' + i + '"><strong>' + esc(pick(f.name)) + '</strong><span>' + esc(f.cat[state.lang] || f.cat.ko) + '</span>' + native + '</button>';
    }).join("");
    return '<p>' + esc(t().ui.chooseFirst) + '</p><div>' + buttons + '</div>' +
      '<button type="button" class="quick-index__toggle" data-toggle="food">' + esc(t().ui.allDetails) + '</button>';
  },
  "food.cards": function () {
    return FOOD.map(function (f, i) {
      const override = MAP_OVERRIDES.restaurants[f.native] || MAP_OVERRIDES.restaurants[f.name] || {};
      const href = override.naver || naverSearchUrl(f.native + " 서울");
      const native = state.lang === "ko" ? "" : '<small class="place-card__native">' + esc(f.native) + '</small>';
      return '<article class="place-card" id="food-' + i + '"><div class="place-card__top"><span>' + num(i) + '</span></div>' +
        '<h3>' + esc(pick(f.name)) + '</h3>' + native + '<strong>' + esc(f.cat[state.lang] || f.cat.ko) + '</strong>' +
        '<a href="' + href + '" target="_blank" rel="noreferrer">' +
        esc(t().ui.viewMap) + ' <b>↗</b></a></article>';
    }).join("");
  },
  "attractions.count": function () { return esc(t().attractions.count); },
  "attractions.index": function () {
    const buttons = [];
    ATTRACTION_GROUPS.forEach(function (g, gi) {
      g.items.forEach(function (item, ii) {
        buttons.push('<button type="button" data-target="attr-' + gi + '-' + ii + '"><strong>' + esc(pick(item.name)) + '</strong><span>' + esc(pick(item.desc)) + '</span></button>');
      });
    });
    return '<p>' + esc(t().ui.chooseFirst) + '</p><div>' + buttons.join("") + '</div>' +
      '<button type="button" class="quick-index__toggle" data-toggle="attractions">' + esc(t().ui.allDetails) + '</button>';
  },
  "attractions.groups": function () {
    return ATTRACTION_GROUPS.map(function (g, gi) {
      const cards = g.items.map(function (item, ii) {
        const override = (MAP_OVERRIDES.attractions[item.native] || {});
        const maps = mapLinks({
          ko: item.native + " 서울", en: pick(item.name) + " Seoul", override: override,
          naverLabel: t().ui.naver, googleLabel: t().ui.google, compact: true
        });
        return '<article class="attraction-card" id="attr-' + gi + '-' + ii + '"><div><h4>' + esc(pick(item.name)) + '</h4>' +
          '<strong>' + esc(item.native) + '</strong></div><p>' + esc(pick(item.desc)) + '</p>' + maps + '</article>';
      }).join("");
      return '<div class="attraction-group"><h3>' + esc(pick(g.title)) + '</h3><div class="attraction-grid">' + cards + '</div></div>';
    }).join("");
  },
  "practical.items": function () {
    const p = t().practical;
    return p.items.map(function (item, i) {
      const open = state.openPractical.has(i) ? " open" : "";
      let body = "";
      if (i === 0) {
        const list = item.list.map(function (row) {
          return '<div><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
        }).join("");
        const maps = mapLinks({
          ko: EMERGENCY_QUERY_KO, en: EMERGENCY_QUERY_EN, override: MAP_OVERRIDES.emergency,
          naverLabel: t().ui.naver, googleLabel: t().ui.google, compact: true
        });
        body = '<p>' + esc(item.intro) + '</p><dl class="info-list">' + list + '</dl>' +
          '<div class="emergency-cta"><strong>' + esc(item.cta) + '</strong>' + maps + '</div>';
      } else if (i === 1) {
        const grid = item.grid.map(function (row) {
          return '<article><h3>' + esc(row[0]) + '</h3><p>' + esc(row[1]) + '</p></article>';
        }).join("");
        const links = ESSENTIALS.map(function (e) {
          const override = MAP_OVERRIDES.essentials[e.id] || {};
          return '<a href="' + (override.naver || naverSearchUrl(e.query)) + '" target="_blank" rel="noreferrer">' +
            esc(pick(e.name)) + ' <span>↗</span></a>';
        }).join("");
        body = '<div class="nearby-grid">' + grid + '</div><div class="nearby-links">' + links + '</div>';
      } else {
        body = '<div class="parking-card"><span aria-hidden="true">P</span><p>' + esc(item.parking) + '</p></div>';
      }
      return '<details data-group="practical" data-index="' + i + '"' + open + '>' +
        '<summary><span>' + num(i) + '</span><strong>' + esc(item.title) + '</strong><b aria-hidden="true">+</b></summary>' +
        '<div class="accordion__body">' + body + '</div></details>';
    }).join("");
  },
  "ui.close": function () { return esc(t().ui.close); }
};

function renderTabs() {
  const header = document.getElementById("headerLang");
  header.innerHTML = LANGS.map(function (l) {
    return '<button type="button" data-lang="' + l.id + '" class="' + (l.id === state.lang ? "is-active" : "") +
      '" title="' + esc(l.label) + '">' + esc(l.tab) + '</button>';
  }).join("");
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l.id + '" class="' + (l.id === state.lang ? "is-active" : "") +
        '" title="' + esc(l.label) + '">' + esc(l.tab) + '</button>';
    }).join("");
  });
}
function renderLanguageCards() {
  const grid = document.getElementById("languageGrid");
  grid.innerHTML = LANGS.map(function (l, i) {
    return '<button type="button" class="language-card ' + (l.id === state.lang ? "is-active" : "") + '" data-lang="' + l.id + '">' +
      '<span>' + num(i) + '</span><strong>' + esc(l.label) + '</strong><small>' + esc(l.sub) + '</small><b aria-hidden="true">→</b></button>';
  }).join("");
}
function renderPhotoGrid() {
  document.getElementById("photoGrid").innerHTML = PHOTOS.map(function (src, i) {
    return '<button type="button" class="photo" data-photo="' + src + '" aria-label="' + esc(t().ui.viewPhoto) + ' ' + (i + 1) + '">' +
      '<img src="' + src + '" alt="' + esc(t().gallery.title) + ' ' + (i + 1) + '" loading="lazy"></button>';
  }).join("");
}
function renderSlots() {
  document.querySelectorAll("[data-slot]").forEach(function (el) {
    const key = el.dataset.slot;
    if (SLOT_RENDERERS[key]) { el.innerHTML = SLOT_RENDERERS[key](); return; }
    const value = getSlot(key);
    if (value != null) el.textContent = String(value);
  });
  const fp = document.querySelector('[data-slot-alt="manual.floorplanAlt"]');
  if (fp) fp.alt = t().manual.floorplanAlt || 'Floor plan';
  document.querySelectorAll("[data-slot-aria]").forEach(function (el) {
    const value = getSlot(el.dataset.slotAria);
    if (value != null) el.setAttribute("aria-label", String(value));
  });
}
function applyCollectionState() {
  ["food", "attractions"].forEach(function (name) {
    const node = document.querySelector("#" + name + " .card-grid, #" + name + " [data-slot='" + name + ".groups']");
    if (!node) return;
    if (name === "food") node.classList.toggle("is-open", state.detailsOpen.food);
    else node.classList.toggle("is-open", state.detailsOpen.attractions);
    const toggle = document.querySelector("#" + name + " [data-toggle]");
    if (toggle) toggle.textContent = (state.detailsOpen[name] ? t().ui.collapseDetails : t().ui.allDetails);
  });
}
function render() {
  document.documentElement.lang = state.lang === "zh-CN" ? "zh-Hans" : state.lang === "zh-TW" ? "zh-Hant" : state.lang;
  renderSlots(); renderTabs(); renderLanguageCards(); renderPhotoGrid(); applyCollectionState();
}
function setLang(lang) { if (lang === state.lang) return; state.lang = lang; localStorage.setItem("sola-lang", lang); render(); }

document.addEventListener("click", function (event) {
  const summary = event.target.closest("details[data-group] summary");
  if (summary) { const details = summary.parentElement; const set = details.dataset.group === "facilities" ? state.openFacilities : state.openPractical; const index = Number(details.dataset.index); if (!details.open) set.add(index); else set.delete(index); }
  const langButton = event.target.closest("[data-lang]"); if (langButton) { setLang(langButton.dataset.lang); return; }
  const photoButton = event.target.closest("[data-photo]"); if (photoButton) { state.lightboxSrc = photoButton.dataset.photo; document.getElementById("lightboxImage").src = state.lightboxSrc; document.getElementById("lightbox").hidden = false; document.body.classList.add("is-locked"); return; }
  if (event.target.closest("#lightboxClose") || event.target.id === "lightbox") { document.getElementById("lightbox").hidden = true; document.body.classList.remove("is-locked"); return; }
  const toggle = event.target.closest("[data-toggle]"); if (toggle) { const name = toggle.dataset.toggle; state.detailsOpen[name] = !state.detailsOpen[name]; applyCollectionState(); return; }
  const quick = event.target.closest("[data-target]"); if (quick) { const name = quick.closest("section").id; state.detailsOpen[name] = true; applyCollectionState(); const target = document.getElementById(quick.dataset.target); if (target) target.scrollIntoView({ behavior: "smooth", block: "center" }); }
});
document.addEventListener("toggle", function (event) { const details = event.target; if (!details.matches || !details.matches("details[data-group]")) return; const set = details.dataset.group === "facilities" ? state.openFacilities : state.openPractical; const index = Number(details.dataset.index); if (details.open) set.add(index); else set.delete(index); }, true);
document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !document.getElementById("lightbox").hidden) { document.getElementById("lightbox").hidden = true; document.body.classList.remove("is-locked"); } });
render();
