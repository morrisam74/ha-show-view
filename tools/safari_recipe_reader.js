// HA Show View - Safari "Run JavaScript on Web Page" step for the iPhone Shortcut.
// Reads the recipe from the page you already have open (the same text you see),
// so sites that build their recipe pages in the browser still work on the Echo.
var out = { url: location.href, title: (document.querySelector('h1') || {}).innerText || document.title, ld: [], image: '', image2: '', ingredients: [], steps: [] };
document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) { if (out.ld.length < 20) out.ld.push(s.textContent.slice(0, 300000)); });
var og = document.querySelector('meta[property="og:image"]'); if (og) out.image = og.content;
var big = [].slice.call(document.images).filter(function (i) { return i.naturalWidth >= 400 && !/logo|icon|\.svg/i.test(i.src); })[0];
if (big) out.image2 = big.currentSrc || big.src;
function listAfter(rx) {
  var hs = [].slice.call(document.querySelectorAll('h1,h2,h3,h4'));
  for (var k = 0; k < hs.length; k++) {
    if (!rx.test(hs[k].textContent)) continue;
    var c = hs[k].parentElement;
    for (var d = 0; d < 4 && c; d++) {
      var li = c.querySelectorAll('li');
      if (li.length >= 2) return [].slice.call(li).map(function (l) { return l.innerText.replace(/^\s*Step\s*\d+\s*/i, '').trim(); }).filter(Boolean).slice(0, 80);
      c = c.parentElement;
    }
  }
  return [];
}
out.ingredients = listAfter(/^\s*ingredients/i);
out.steps = listAfter(/^\s*(directions|instructions|method|preparation|steps)/i);
completion(JSON.stringify(out));
