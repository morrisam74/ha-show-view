// HA Show View - "Echo recipe" bookmarklet (readable source).
// tools/make_bookmarklet.py turns this into a one-line javascript: bookmark with
// your Home Assistant address and webhook id filled in, plus a QR code.
(function () {
  var HA = '__HOOK_URL__';
  var r = null;
  var o = { url: location.href, title: (document.querySelector('h1') || {}).innerText || document.title, ld: [], ingredients: [], steps: [], image: '' };
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
    if (r) return;
    try {
      var q = [JSON.parse(s.textContent)];
      while (q.length && !r) {
        var x = q.shift();
        if (Array.isArray(x)) { q = q.concat(x); continue; }
        if (x && typeof x == 'object') {
          var t = x['@type'];
          if (t == 'Recipe' || (Array.isArray(t) && t.indexOf('Recipe') >= 0)) { r = x; break; }
          if (x['@graph']) q = q.concat(x['@graph']);
        }
      }
    } catch (e) {}
  });
  function txt(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function st(i) {
    if (!i) return [];
    if (typeof i == 'string') return [txt(i)];
    if (Array.isArray(i)) return [].concat.apply([], i.map(st));
    if (i.itemListElement) return st(i.itemListElement);
    return i.text ? [txt(i.text)] : (i.name ? [txt(i.name)] : []);
  }
  function img(v) {
    if (!v) return '';
    if (typeof v == 'string') return v;
    if (Array.isArray(v)) return img(v[0]);
    return v.url || v.contentUrl || '';
  }
  var big = [].slice.call(document.images).filter(function (i) { return i.naturalWidth >= 400 && !/logo|icon|\.svg/i.test(i.src); })[0];
  o.image = (r && img(r.image)) || (big ? (big.currentSrc || big.src) : '');
  if (r) {
    o.ld = [JSON.stringify({ '@type': 'Recipe', name: txt(r.name), image: o.image, recipeYield: r.recipeYield, prepTime: r.prepTime, cookTime: r.cookTime, totalTime: r.totalTime,
      recipeIngredient: (r.recipeIngredient || []).map(txt), recipeInstructions: st(r.recipeInstructions) })];
  } else {
    var list = function (rx) {
      var hs = [].slice.call(document.querySelectorAll('h1,h2,h3,h4'));
      for (var k = 0; k < hs.length; k++) {
        if (!rx.test(hs[k].textContent)) continue;
        var c = hs[k].parentElement;
        for (var d = 0; d < 4 && c; d++) {
          var li = c.querySelectorAll('li');
          if (li.length >= 2) return [].slice.call(li).map(function (l) { return txt(l.innerText.replace(/^\s*Step\s*\d+\s*/i, '')); }).filter(Boolean).slice(0, 60);
          c = c.parentElement;
        }
      }
      return [];
    };
    o.ingredients = list(/^\s*ingredients/i);
    o.steps = list(/^\s*(directions|instructions|method|preparation|steps)/i);
  }
  // keep the link short enough for a GET request
  var p = JSON.stringify(o), cut = 400;
  while (encodeURIComponent(p).length > 7000 && cut > 60) {
    cut -= 60;
    var c2 = JSON.parse(p);
    if (c2.ld.length) { var j = JSON.parse(c2.ld[0]); j.recipeInstructions = j.recipeInstructions.map(function (s) { return s.slice(0, cut); }); c2.ld = [JSON.stringify(j)]; }
    c2.steps = c2.steps.map(function (s) { return s.slice(0, cut); });
    p = JSON.stringify(c2);
  }
  if (!r && o.ingredients.length < 2 && o.steps.length < 2) { alert('No recipe found on this page.'); return; }
  location.href = HA + '?url=' + encodeURIComponent(location.href) + '&payload=' + encodeURIComponent(p);
})();
