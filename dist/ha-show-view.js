/* Echo Show View - dashboard strategy and setup wizard for Echo Show displays.
 *
 * Install from the Home Assistant Marketplace (category Dashboard), make a new
 * dashboard, open its raw configuration editor and paste:
 *
 *   strategy:
 *     type: custom:echo-show-view
 *
 * Built by tools/build_strategy.py - edit tools/strategy/src.js and the templates,
 * not dist/ha-show-view.js.
 */
const ESV_VERSION = '1.1.0';
const ESV_BUILD = '1.1.0+b55bdf0.1796607220';
const T = {"dash":{"views":[{"cards":[{"type":"custom:layout-card","layout_type":"custom:grid-layout","layout":{"grid-template-columns":"100%","grid-template-rows":"100vh","grid-template-areas":"\"a\"","margin":"0","padding":"0","grid-gap":"0px"},"cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"styles":{"card":[{"background-image":"[[[ const sel = (hass.states['input_text.echo_show_view_background'] || {}).state; let url; if (sel && !['AUTO','unknown','unavailable',''].includes(sel)) { url = '__WALL__' + encodeURIComponent(sel) + '.jpg'; } else { const v = (hass.states['input_text.echo_show_view_daily_version'] || {}).state || '0'; url = '__WALL__daily.jpg?v=' + v; } return \"url('\" + url + \"'), linear-gradient(160deg, #23395d 0%, #3a5a8c 45%, #8e9eab 100%)\"; ]]]"},{"background-size":"cover"},{"background-position":"center"},{"background-color":"#000"},{"position":"fixed"},{"inset":"0"},{"height":"100vh"},{"width":"100vw"},{"border":"none"},{"border-radius":"0"},{"box-shadow":"none"},{"z-index":"0"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:swipe-card","parameters":{"speed":450,"spaceBetween":0,"pagination":{"type":"bullets","clickable":true},"resistanceRatio":0.6,"initialSlide":1,"noSwipingSelector":"input, .no-swipe"},"cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["sensor.echo_show_view_wallpapers","input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"height":"100vh"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"relative"}],"custom_fields":{"g":[{"position":"absolute"},{"top":"5vh"},{"left":"4%"},{"right":"4%"},{"bottom":"11vh"},{"pointer-events":"auto"},{"white-space":"normal"}]}},"custom_fields":{"g":"[[[\nconst self = this; window.__echoGalEl = self; if (window.__echoPullOn !== \"2@__DASH__\") { window.__echoPullOn = \"2@__DASH__\"; let y0 = null, x0 = 0, dy = 0, top = false, ind = null; const TH = 150; const findSC = () => { if (window.__esvSC) return window.__esvSC(); if (window.__echoSCc && window.__echoSCc.isConnected) return window.__echoSCc; const q = [document]; while (q.length) { const n = q.shift(); const f = n.querySelector && n.querySelector('swipe-card'); if (f) return (window.__echoSCc = f); (n.querySelectorAll ? n.querySelectorAll('*') : []).forEach(x => x.shadowRoot && q.push(x.shadowRoot)); } return null; }; const isGal = () => { try { if (!/\\/echo-show\\/?$/.test(location.pathname)) return false; const sc = findSC(); const sw = sc && sc.swiper; if (!sw) return false; return (window.__echoLogical ? window.__echoLogical(sw) : sw.activeIndex) === 0; } catch (x) { return false; } }; const show = (txt, d) => { if (!ind) { ind = document.createElement('div'); ind.setAttribute('style', 'position:fixed;left:50%;top:0;z-index:3000;transform:translate(-50%,-120%);padding:1.4vh 3vh;border-radius:999px;background:rgba(20,20,24,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.28);color:white;font:600 2.4vh -apple-system, Helvetica Neue, Roboto, sans-serif;transition:transform .2s ease;pointer-events:none;white-space:nowrap'); document.body.appendChild(ind); } ind.textContent = txt; ind.style.transform = 'translate(-50%,' + (d == null ? '-120%' : d + 'px') + ')'; }; document.addEventListener('touchstart', e => { y0 = null; dy = 0; if (!isGal() || e.touches.length !== 1) return; const t = e.touches[0]; if (t.clientY > innerHeight * 0.3 || Date.now() - (window.__echoPullLast || 0) < 1200) return; top = !e.composedPath().some(n => n instanceof Element && n.scrollTop > 0); if (!top) return; y0 = t.clientY; x0 = t.clientX; }, {capture: true, passive: true}); document.addEventListener('touchmove', e => { if (y0 == null) return; const t = e.touches[0]; dy = t.clientY - y0; const dx = Math.abs(t.clientX - x0); if (dy < 15 || dy < dx * 1.5) { if (dx > 20 || dy < -15) { y0 = null; show('', null); } return; } show(dy > TH ? '↻ Release to refresh wallpapers' : '↓ Pull to refresh wallpapers', Math.min(dy * 0.5, 90)); }, {capture: true, passive: true}); document.addEventListener('touchend', () => { if (y0 == null) { window.__echoPullLast = Date.now(); return; } const go = dy > TH; y0 = null; if (!go) { show('', null); return; } show('Refreshing wallpapers…', 40); const h = document.querySelector('home-assistant').hass; h.callService('pyscript', 'echo_show_view_scan_wallpapers', {source: '__BG_SOURCE__', cache: '__BG_CACHE__', sensor: 'sensor.echo_show_view_wallpapers'}).then(() => new Promise(r => setTimeout(r, 1500))).then(() => { const n = ((document.querySelector('home-assistant').hass.states['sensor.echo_show_view_wallpapers'] || {}).attributes || {}).files; show('Updated' + (n ? ' · ' + n.length + ' images' : ''), 40); setTimeout(() => show('', null), 1600); }).catch(err => { show('Could not refresh: ' + ((err && (err.message || err.code)) || 'error'), 40); setTimeout(() => show('', null), 2500); }); }, {capture: true, passive: true}); }\nconst st = states['sensor.echo_show_view_wallpapers'] || {attributes: {}};\nconst files = (st.attributes && st.attributes.files) || [];\nconst sel = (states['input_text.echo_show_view_background'] || {}).state || 'AUTO';\nconst ver = (states['input_text.echo_show_view_daily_version'] || {}).state || '0';\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nwindow.__echoPickBg = (name) => { if (window.__echoMoved) return; document.querySelector('home-assistant').hass.callService('input_text', 'set_value', {entity_id: 'input_text.echo_show_view_background', value: name}); };\nconst tile = (name, src, label) => { const on = sel === name; return '<div onpointerup=\"window.__echoPickBg(\\'' + esc(name).replace(/\\\\/g, '\\\\\\\\') + '\\')\" style=\"position:relative;height:17vh;border-radius:18px;overflow:hidden;cursor:pointer;background:rgba(255,255,255,.08);border:' + (on ? '3px solid #4fc3f7' : '2px solid rgba(255,255,255,.35)') + '\"><img src=\"' + esc(src) + '\" loading=\"lazy\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">' + (label ? '<div style=\"position:absolute;left:0;right:0;bottom:0;padding:.4vh 0;background:rgba(0,0,0,.6);color:white;font-size:2vh;text-align:center\">' + esc(label) + '</div>' : '') + '</div>'; };\nwindow.__esvToClock = () => { try { const f = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=f(e.shadowRoot,s,d+1);if(x)return x;}}return null;}; const sc = window.__esvSC ? window.__esvSC() : f(document,'swipe-card'); if (sc && sc.swiper) sc.swiper.slideTo(1, 450); window.__echoLast = Date.now(); } catch (e) {} };\nconst tiles = [tile('AUTO', '__WALL__daily.jpg?v=' + ver, 'Auto (daily)')].concat(files.map(f => tile(f, '__WALL__thumbs/' + encodeURIComponent(f) + '.jpg', ''))).join('');\nreturn '<div style=\"position:absolute;inset:0;border-radius:32px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);color:white;padding:2.2vh 1.6vw;box-sizing:border-box;display:flex;flex-direction:column;font-family:-apple-system,\\'SF Pro Display\\',\\'Helvetica Neue\\',Roboto,sans-serif\">'\n  + '<div style=\"display:flex;align-items:center;gap:1.4vw;margin:0 .6vw 1.4vh\">'\n  + '<div style=\"font-size:3.6vh;font-weight:600\">Wallpapers <span style=\"font-size:2.2vh;font-weight:400;opacity:.7\">· ' + (files.length + 1) + '</span></div></div>'\n  + '<div style=\"flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:grid;grid-template-columns:repeat(4,1fr);gap:1.4vh;align-content:start\">' + tiles + (states['sensor.echo_show_view_wallpapers'] ? '' : '<div style=\"grid-column:1/-1;margin-top:2vh;padding:2vh 2.4vh;border-radius:18px;background:rgba(0,0,0,.35);font-size:2.4vh;line-height:1.4;opacity:.9\">Your own pictures and the daily picture need the Echo Show View <b>Extras</b> (see docs/EXTRAS.md in the repository).</div>') + '</div></div>';\n]]]"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["sensor.time","__WEATHER__","sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume","input_boolean.echo_show_view_clock_24h","input_select.echo_show_view_clock_font","input_select.echo_show_view_clock_weight"],"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"height":"100vh"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"relative"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"linear-gradient(180deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,.25) 100%)"}],"custom_fields":{"c":[{"position":"absolute"},{"top":"2.5vh"},{"left":"0"},{"right":"0"},{"text-align":"center"}]}},"custom_fields":{"c":"[[[ if (window.__echoCFv !== \"3@__DASH__\") { window.__echoCFv = \"3@__DASH__\"; window.__echoCFL = {}; const CFF = {\"nunito-200\": \"d09GMgABAAAAAAWwAA8AAAAACyAAAAVZAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG2ocMAZgP1NUQVREADQRCAqKdIkPATYCJAMwCxoABCAFhEQHIAwHGx0JUZQtThbmx2HsNjlgfrxKIboLdq9yKVb9/+9m3ZcES6h6KgbUEfOaIjbtwhw6rnTXkTW1zzH/WjFBlS3dhZJY+qC0Ifn/v59b3J3Xv2Zx3hayUgmZUsb9s2eIa3JLoiVxaGtY1NPJaslDBHNLxLZRCsJkYjS5JD78DXYBgACABB4p3Gh2jkHl25pegcof2JCESgTA+aAYtBxJJ4EN8DEBARhBSWCiUr3mUgxAoAQBxeAA2aip1AL96mZ986h2NIH+gb8wALAMNgUAjsFO0AI01gYpJQL8c8gnwtswSH4//3cXIERIIGRCn+yddhoOyHkCBTCvDtjmWHwDkn8zk4tQkKJUUcLgY8wbMdRqFDCGg+AiDiQCaCAAMXlQicHa8P9xaGvCnBFKgHEvqB1eDtBJgK0LPzoQ2OYJrDsLDhhgxX/k0nx1C0PUXVpLc4vKzXC5gcwZtPfsWWrtNOw5dWpi7Szae4bMnII9p6lMHu0tUBSDGstm8vlCzWShQK3lgHjK9mRJgfKa2ZM6JcpsVoy+BSZTnXIMFclWBzJn1ItNhbWqN04XdlZDkPjITwxQdkyIgEhANA9xzfGYE1qMkH3HBE6FkQnIjcJUCtAOwSnqSiMXI5/yMF0Lo5epnyqXy2bz1W+m1lMA5H3TsV1BQkLKOj1OdfmaZXApitxQGc9m8fIkUEcHMv7uJmaZUTS+90WIultekHgxP5Y+NUO/fRTtfYxaewT2PDzDnIXP2rjlpac3i+5K+NybNr/w7CbR3XkXV09w4fb77p+/NZSLbrvvPuY9wq3kqxzOK+SN2xqui4SLDyuUG44Gw/tY7FepzBHqEQ75CAU7d5nDcIz8zNoxFJeYfVaveLojventw4q+cX2yT6Wf5Q345LwGv3js8a//Ktmidp4e6g1dD4z18Q8XbTwZoMUyd3uPcdi+4Jx123wrTqG9q9c8pPObXMK5tvHo8ZxTHZ1I8hTamd5Bt0RAW9+9lbRxvQtWpXAyOAAPMsjHyLyefI1k2sSOT80vstmvUp8s2rubxTx5W8uJDys1x7mgp1rtPmcUOA4fizwfbBVJPHyeW+ibiXtF/p6vJQ9xyNfJFPUqOa/7FG324icDI2r9gmQkZNCKgkEp6HmTHllheb79GtNSaEgzGOV1m5oc+Xejlf5WniVsE96UTDLd0pm5IZl2SSIO6rTicECq7xG6+wRekagLD2YLmcPgPgbzQZXUf0fjkeA/SI56hMOqk1gykgLwOVcE0nHVULfDMvArR1/kXNAqJP4I32gK8yV+Ba/N8sM5Fs7kok0lHV8WOLuDIYfLFbIHA2G7yxV2LE3JvO18fb950TkxvuQ0m5fcgDUY5TtteCdmbeNZQx4u6ezskDxpSKuThJakmlBX1KUJoavMxErHS8vGvtsKy0pFpXdwo87Qi8VvbUKPrVQtlih/ZeP4FwDgYk2nAcCV4UT/V/+vJRoIFgAwAVOLnrLEsKys2QIQtL5c9AsMbwrULxwAF+hBDnNgF9aJVpWTYIRIzoU5DFiHABRwHUdBBg6I4ADAvYCxI5C6145BMVyw4+D0xWxCyM6A+oQ2JohzU+S0OMAA0l5vx6Cy219HK5DoaTBIWW+rtISYuA1owwYNEaKNiYuguW2UlLBBCs0rLWWdiJAC0S0fvEFcStoqWg/QwRust0puwICYciJe3QT1C7Grpknq/suYFRFRKUkbrBqQNDdfr/HfmGyxQVqA0+WJp739ImI2WvmvtBH9xAYNU3DzcDNRgE+cfffBBIbKEk7Pou+ZAITJWHK32SBgZTGhsHDzegUk4dDS+v9paNTz5f4/+DRxDQ==\", \"nunito-300\": \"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\", \"nunito-700\": \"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\", \"oswald-200\": \"d09GMgABAAAAAAW8AA8AAAAACkQAAAVjAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4FYHCoGYD9TVEFUKgA0EQgKiHCHRgE2AiQDMAsaAAQgBYQcByAMBxt6CKOilLF9UfwjMSYy3QtLvM6HHByEcmn/dWpKVltZthIoyqU8RRCt9X717N4LILONZlDRUfngiOjmW+s3+xURmRORFT0ViUi27FUs/YZmQiHRCYnHgp0lrZO2b2pZfxRHeBN12P//v1f1/WyMfswc4FsDHJF37ssao2NN0AoWtKe0dc3jpQi3YBOMamKbSCib46lfFZ7cU6Cs5vR2ho8cP92Z9Uu2b3RGDvfDknUrtm50jD8tlwRJWftfur49lNGenhXFLaisqW9HEjIUlJUJpYs/fqlv8wXMgliIAvg8maL3u7IYx4tvOqLviepmSXV7qOsORAIhlJPYFUNUZ9uSlHttzXR6Hqf8rUA6m2YDxnWHiYX0Mc9kHQZw44pd233TGZbf/v8DCh1iDyAgDc3aAhrbFUJpgeoQ1Leza9Xq7QFJQITncAW+6s7Q0/Y0pnIq/H3zj3QuToEfd8QbijepBMqD2oCqQOwG4l9AjqhkDqbxaTNJqlrVrFF/zlo2t9A2rmxqXlmVLxEbkiRUdsoyD4sipMOCUDv8J/MK0icNvQuXE39YPbp8PG+NE0dna06sYWzacvKgGVDDHSgQXhC94Hoj1GDnIHd0wJz4ofS9mWdqh4YekeFhcli3heqOjgGGfPbCB+QEIxI2sYqBNLIShwke6IvkdcxzMCmNQGntyx1P+2vqAP8QaPhZAEsSqAy9EardH1sDdlKbAY3QDsBUuzrze9y5nJr5CycXzsyvWuz+u0DFpqOvOoBzIHydiZJqazgqkGTdlQ43Dr/ZIRHM5ZGhHhmwLN3CCvJuz1F18jpRwuWOEruMs+rgsWquV2p8bBe3zCzL3svuhpf2B7h934/d+Gjk987fbAn9Wcn+/8cd5aBn6z8zetu5b4T0LipEoL9qVuwZoyv7JNW41pbO9Mra23FV8OEraQEq8B2ljNXw4tjZyDAqTHZDWLn4i2fIHUGbLhA2EUb/4bzEaNZuTNlZlgOTQq+IrJDQJB5S26iAUZix5tnS8bFxzRJOTtSMoKDrX39H/fhfqoVdiv9+D3j2xA+65LEqft5uRK+6owpt/krRl7hRbMjuPu8Neuar/t+v5K9LghOF47jtUlXJcHfAX5ReahEOIhW3sBk004RPIgxRiEVEzbHYKOF7T5/jbX/vbQXnV93tFnzCTthiUypeuIY9gQu5NXrt9tOlibL66Xt2XPuvJHjAzRPdlfxF2eUWQY0jrvr6R61KbClmhdmg0Wbzm2AOjTL5sOSoubaP4AS1sIWTS1+7BW3W66FHv/66VSdktcHg51Yv/hvtvLoo6aUZ0hvVXfFuQZGSJ0hEERIxz5B2igq39b/NdjFzPhXs8UXt6MAzAYugH624+C2f2faw099/JybXS1Xl8s+uYWcgV5V5p429u6rfqr6LVvZbCUAgr7vw+uF7n7RV6v+bLsu+hNe+vrQC4MP3v7hRXFz0y4bl9QEld2DAPRTJVpjw/v/1AIjpKuXTRkQqGBlj6eMrPeMzw+M7veM9hffHv/5R1eMXQ+K3T+SrcRCUN8++cfag/ozNlbF178nFMHf4SkJTbyRJRS9LMr393psbSgpmRlVxiaaxWi0oH2efKEL1uGiYkbGNqY6WtjlIT0vHDIrzVOOlQ2ZWKvrqoLCpka6GmjmItTDXNjI1A0lhJ82NzWA0NFo6ZkctVKnVjAxUHzsy0tLX0DQyNDejiRl0fvfLOgHksB6dqvDn/xWjGloW+iqmjNR0tAxwQw0rczjKsAolSTX+Tvz9EIY71CS5Y4H7v2yOlhpKzcBAra5hyUqhRUsP1aCDaipERykXs7lRfNdkrzirq4lPo3jiUX4BAA==\", \"oswald-300\": \"d09GMgABAAAAAAW0AA8AAAAAChQAAAVbAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4FSHCoGYD9TVEFUKgA0EQgKiGyHRgE2AiQDMAsaAAQgBYN0ByAMBxtMCKOilLE9gvwzIRsy8TUMaSFrNdrR2iV5l71o+oL/2c5zLcbesRmvwT/oX/25SWZ2N/mwKndwS1cwOhElPPiw3/zXmT9csG26YIiZWY4ST8QlIs9WutY3XYl354k+9fVoU9Rtj89Z6YJRCAk+/OX0PqWnZWsJhGnAibzW2FbWxi7A7CxOdHsbw/iEAo8C8aVjOGM+ewivMxHgKQfBbHw8EVDf79I5UI8D+DcM9H2lHKiEkY/DCA2eEfcrhg1kUc0sxCAzh3GzYpgYhAVieCwiM/pMxKJ/DKZHT96RTOKSETYitr/z0f8r3XfOuz+sD/3GkA8bKKILAwOAEAEDZVbIJv0K5LyWiWm900JVgwNmjmkP0Coso66QOpl0BScHvNU0uAwEm63/XwCx6hoNIADTcCsBlMJCiEwE5MMAimGO/AmaAQCDAGRUDQAYwAL5sBCQD5tSAA6HgPq6O2qta9E1DNuxGyYn3NkiKXRoHkCjAP0FAA4AMAih0hRoi7mZfJ7lOUsSwVYQ584o1ZijXKNzPeakUrKT0+kwN5nETEok2s69kj6mlLrs51xM7Jm8FGILjhw4kE+LDx8/XjTEgzrtTl8EmJHBi++kaFVrn502MnsVJk1i5d6TQRww2HbOHK+5c8NcYjDR+ryNaUrpxhsvSViRXV6dggl4OgYrC3AmK3LarNNwNW+z49tvv8DFxGxjQ23SQrxu3u0HrVaZIThwJB9d3byyM4oNLJ4+XvF8SiF2841HTw6l2gcuJpDtdPi0DaZ9Ez9VZvJkJQHqAq0lCZPIyfvp6HgqVlCNScb+CrRXQNw7wqQobZulxKkITjki+JaT2t0jHSYcqE7H80FpmOfrhLSagobT0EMbwLFro/BppRF/ODPsvYorAdz/3EsrrG1uyNTrHIAneB5ouZPnli1GemyTE5k5uD2oci1dh1v14F2DHxKPEDw7s5ZVrf8klxrb3KS7b9rMYDYyqeW/ZxpwBA1av4HstwK7qWLZVxDi4bDObAz2yMbxIeOk6qmfHzFapYkwCqTvvrqefR7+M9Vw6t0n7YkD4COTDxbNUU54hf2bUvt/2YTFxRvhKrqDEHkIt/1htjTd0RAOrDvvM62IqilKBP62BAlJyWdxiwpBvZX0K+QhPbOW6fRBJkwIdbpN+xutnSqLG+5ODrkk+RBhI+TCVjdprh+p6Wu52Lt/h6k5IAGZle+/4QZx9Qou+JUKDUqi1j4e1XkQZeGTXlw0Eegxm/29wgnCi42x0YN1K6k+qzgaHrRi8p5WF4o0uTQXLnjLfRC0zWWR7dv7agWlonocKNbrqFF/kirwJxlUyCP1jFqGwwubjMKGVo9p/0tjJ2JxI92piFuajRA2c5CQFPwWl7DoN9h3qDa92G5uCvBkMmurGzPXj7YD66a0L+0NpXypOAAACHBFuo79sZifaSC+sfYlAMnXa/oA8PD+i03RbITYptMFII6BZ/kHBW2/85R4DgbTu8tmpmNfHBo2SdUzcI9hvYJ0D9kXDdvGyr5o0Df1XMGGAWSjEw6tsCW6bUhlMWR7yGUB24BSKgo5ITXk4JzUUsO9aXeVNEZb/yVxCtVaQ5BN/Tgng9coFnkFa5UkxSXQ+BAQWD++iIQoPr+y1eZkLOILKMlLiVpA4zNZQkvIKynjk0ug0QrKMDo6ccmiuWSelpfOyx7HFkrluIyomDMXWWU6+XmpM7MUWvg9GjdDouId4vPnlPTSgkF64HKiVqPhbG0NGTZp7U7mw+TzEUjMpCMKxFduAkQLpdWjh9aiqFUGqcRBEKgoGCpmKj9qxLY3eTzMYjIUrQDReaRo+h43HwA=\", \"oswald-600\": \"d09GMgABAAAAAAXMAA8AAAAACkAAAAVyAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4FYHCoGYD9TVEFUKgA0EQgKiHyHKgE2AiQDMAsaAAQgBYQMByAMBxtOCFGUUU42wY/E2FjWYxhbnbXvGyxC8GcE1dq/PXv3P4cAFLJFwvKoUEVGyMiwBMR3/3N6Kavqqr4vS4gDDuA1QNLOqBm1obxspnVSwCnklMDmzrs1cODTL+rgmOmOBtJYJTSaDngit8jESF5TAE5wQFWAlQL1wA+YgPaayzFzzDq78GRHgXKtFXiGjVidILxstqFAWA4VomzpfE2BEBddLjGSctvO3ZgPZTorqOmY2fjAkHgkIUORcplQWvh7wB/BosInScIDvkAp5IFfsg679HflhW/hphdBpq/Kuh8ktfnQUBQlgRAqJKZICHqybcWIkTpuUB430iR+0pGWBMb2EjMUwh8nHR5yxXzbgD/dNfLB/w8o6hK5QEAaknUEmvMKoVSgNgqNeTYu5AwKkoAoSpMAEjLU5hWozac5kMsF+hCwdy805puAhBCu9aqBSlAfqAliE4iHgFFzllQiS7qOm0lSzZrVRPtVULdtXaNErHpVqeo5zewj9+5F9kzi8WOU8vAhSKQHD7wo4+0OgbYxhDzS0rd1FKWt6Znp4YL1y9wwXpQOhf7j248h4ZnpAACBEAMYU4oeKE/wHSBKIoHWzkGUMtwNiUfWZDICKRSUsg2JKYQ8IUQipSuHkGbvKmYFM0SgP5pQgIAoNANijzMd6x9/rB8DjFwRQvyZIR71xzr7AOSaEEnuqgXIXbmBB0Czt5JaohsSXf2KngEuQOocRIORYAYBiHKie3wdW3rk9SjXBI8HD3R7V0c7wcN0aFYSxnjXqP+/lESU2dSQAgKipEnUo/gxhA0Hmg9sDUXV+7V5Xkh0DYESsAL4iH1ZmW2DDVRirOJxpThN3N4uyKD34/FWDtT+81jfFUwt4orkSU4TErqRzBPJVVQJSsm33hv+upk2e/MxZThHHsgl7ii7JvKZSmNPhEQ+zIrJ1MvaKCaHGDvHxydHqgm7qTosNL//mAf+M7sGGcol2Qg3UbEz0HUtCgg2VcsYSZq7wJoMaXRVaLVjjVVnZWTyWUo5GZsUcY2wYA0rq1A19WAc1w8cefqS30HPVi4l2ARwrH7Lvfo8890py2mVSb3AB/xm9vQ1Eku2r1UcPt3YaKR11FJgNNsVEZROu4UcZ9z+yjC1dhu+cjPAMjxMWZcpOXkqAFbEMcRSMdtRzFmqMBD3tvdRxvwtqIupqzTUZPhGEWtj991o1Y8OhuJxFm5YcZC1cxo/Uaoo71QtwkJmsyFEetYBPjj9MisjamgbBOoSbCybaiu+WCyVT9/dC5gDc6UQfw1LKz8NhRBgDiyUvXjypYoPxaGNfGqQsUua8HyuICtlVlholywumLcnVMBVOi+j0CMisiMvMzAKIGLvq4wFvOxjmmF8rYy4kftDbzFT4GgqlmjhLpcbYuHsGGyqkO6EOUsWBuKeU7wH+YRodTs/f2WpolzwTa0MPn3qxKnjU0+eOAkE8oYz6qt9eTKzWr9vpVn2Eu6+Pj8f8PD+iwsF3/9fs295N6C40plVG3teLwgnbLoI3OLKdNa41Ew1SOrHLx2W76xtotY4vumcOJVjRO1Eo0PiEAtaQ1CoNJXfWD6sKeuCZdYYKvIyXGHihKZ+OUlV1zmZ3v5b81BOkQlRzi7WNELEgsrYQYhjVA+yodCDS8NjcQxEQU5eBXFyAH3uLZ3tk+QHsaNBAto3A9FnMnCQRkfEcKsMD7qGrCwWH4jhgS+Z5BCSnZ+LEEtCYyCFQZd91DI5OsW/MuqIJuMNoOMrHtBYJsknTUlGXk5Rk4JmMzRBktNwUdIw8Q+3ExS2wJgwAdu/zLOcjLqMoqKMHzRLTRIrp6COllfHeH0artryNw1xeXHyCqf1VHotCvuv5scBAAA=\", \"antonio-100\": \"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\", \"antonio-400\": \"d09GMgABAAAAAAW4ABAAAAAACewAAAVeAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhQbYBwqBmA/U1RBVC4ANBEICokwiB4BNgIkAzALGgAEIAWDUgcgDAcbKAggjtRWeUBykw+Pp//nJikmKgPU107qJD1SWfsFEE3ufkFLOOZM+uF+Nvxv1TqPFhnQZvb/W2RbFEVdJKfoDqjTjlr4AA/4AP3ehvh+ZQyM5C5NtUP/dhAAygAAgAAgICAAFGHNExUVkySCam1xaz1UwQDnBW2kRtpcDyEwZGBAeUizGvdS0GWMqHqVQKAEmPgQwtyWPUd/hm9m6EKyCB7A82KeAtgkzqeeAvQomikILqy/jlbcgDt2gv/7GKA4ddJMxnuH/0HDHA2S9HWANgLAGNVRUdk60hTozysITRYB6goAgAJAA9BGg1yaDMwBDBAPW4DT/R39/2U4DEJNF9SArb5BH6AJZA6gQsFCBj7qJ/BR461pUKC0tFUcvZVoO1tNLWM1dTsNhimelsmIYEguV5pZWQF/kOM48cz50/JpDdklxekH3GNWTp5V6TnAcYrkvlwuUepSIkNiMve4nJ3EkLhGPKlDkQy97YeCkChrHAAVFL+MECWQ86XSYl+TKSqSJ+ezpcwXFCA4RcsRr1GhlUmPklAJilS5kiBFixcKuIRHLhzlIG41KFOHIyK6OUsSfbxS0LElBnAOSyzO+RoIArL0BUJlVpS//bbk/i09ZaKGDW+IuDfeEBVPy8RimVweKJOh56oTB2AeTpCrZwZj4SZgnTP5ep42KTnA4SxJ1tySK2Com+ueeXyZ0I48L5DEEq1EdX79nx7XXhxqs3h3S/wG66dDlXNzfZWmTzfEt6mc9xnoiqg7ZtLfrTjYlD2u2/K2laWiYct4TrPiwKZtmALvcU+Je42xzZ7YEe/mXKPwZfA/wLESqfnelNORHTtNK4zE6rm8PNcBrb4vHBxZvdHxTx/1XrPjz01ubOvtdX1rXqKz1m3KLna7mV8p26dTGde7GUe0zs58+VfW7fR2jenuANYvQnO5fcxkU0J4tMdet8hEd9OJwU7Trk0Ojk2GvU2O9/w+m3377NkNn326nPGqwDLcJHXY6mTFv5v+xo9JO5b02+iVH5b2LCWd/P63Nbip1TaW47ch79aD29GOuWEBHiKJitSxKsQzJKfopFqVw6XazWpiGw9JQ6HPLx/Y7VD9yX93Tzoea9eORkeP6l/r+uSq9w9zzSP1Q+KAu3szL/hMag21+wa4xgu39D1dIzbz6u5pd/z6BLvV9tvR0eWTbJf6YM3IkOpGnwjW6rcKHKzRGduK5xrfJx0orndd53sh/TX/16PX1rqWMAFPHZbSioLmVWQ4rnVi+0vqIyQp3DNRM/8n+oY8nf104emFi7NPPpv3f5Ts/SJo3vRsQcznG7jjR1kf5b7qyPMhR4L8k49cit7s0scrXWWzx2JufMC4dcjZcdy4o2fUbHYEh7TqhsUBdxI/ZdyHdYkXbO19Ovr66TfH2Xatm8EzfYnV9T7j+9lm4ccp1p+X4+BOt7kMdqNmTYdv8ImEMEqP+ZBR1VIQFhy+LxvxrbEeKFQL+lVICwEA7zSpXOl3Gqb9v/rf9YIXwo8B8EEttB5wIeGwAcFgX8j9ygxQXmL03tAHu6AW0n0LKhBBbqMiX2L0L2F/EjykYFxaj720ApofnIzYAI4BXUGgimNAsa4oaHh7pGBg6j8FD4YxlvNhGl8DAigTkYd29baRGjTq0qxKhUqtzHly58GLOZFKUubC1WvVIEDVdebSNGtQTapUqwm0aVZq0KzFY+/sulaNWrDcuKlQ1Y9rU8JVqQZ1iuMaNKhQS6o8xPxWLdwUh/TFKDdzSOUvyiBVoU2tYs08uHLnzlOgelIdWgUu2sTlWszAmHlGTFoS0p565kFW4rggId3QrdPg7gvk/7ETzBwA\", \"bebas-neue-400\": \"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\", \"oxanium-200\": \"d09GMgABAAAAAAVwABEAAAAAClgAAAUTAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcKgZgP1NUQVQqADwIFgmBEREICodQhkUBNgIkAzILHAAEIAWEEAcgDIElG4QIII7DOCY8UKm8xCqLaLOqZwYWdiEGEd9LXuJw5I2YkDOPEHPhRdy5vMDzrA3fvxME0SzdFCyGZDN0u1UYfSt5aSy0hbiYbvr9Zn0PlZDhN/AQvXRKMbfEkZhYSLuVtCMtimk1j0ttNpcotraSZQkG8BT8LP/dHwSQhYlAm2PXIegIADweAABAWMeJwUbzOqt62xEEhNhfFD02aYCdrAjAqDoKvWCzSZQJVP8sHoFVSg3wJGGzfoNNAAHAKrsNgIohRIcAZgQIw66Gxl4CAIYAoOAZAAADcIAZRwAzIQagJRDGLqV5AFZqtn97TVI7g32Zjs6jefaF5xTm9uxyBfnd/4xa22dH/wdBiRomH7cT/Kudhpbj5y+rBctVtxT0NwbdkrWyfCtgWjJTbyHTXfPzVe2Walke3PboptWtx3+zO25Ra9hzSjSF605RZUlHtCXaUVW7bH3lgaLoYp9Hff0SQah5eAMAIwAIAfgA/gaaAXgBDICXATD00ZpRjm2x3GhQgrcY/E2yPuRSKzuJQj6lKCtgtywvF04Sk/jUyaFE0cgUrwgFSqYKC98mmpINFA9fFpOHDr0BGBXGyJDMNDGEyMSkpV+r7S/LheRU/IuMpDCZdpIRV+NGGLDa1CXgjkV3wGnMA9KOFWRE4xDQQoU0FZ+ZcV13KSHGxM9fBpkhZw5mi8tPj3bS6drheJ7mcp0x6ljMMlfivMhZctV1jDUJd5WsmdwXzl+V4F3w7ECD+Z34HMOOQyVOf3/xF5cru1/mqtmEkH1BpkhnyWCJ882EN53O3bDr7olZjIpajBl1uTYDHK7Y3/4+vu27r/b8ar3JemrgM6bkRWC6PXbfWQn17j9Q5nbex8vs2Oi78caH3abPh4Ym3KbMNHDzUch+cwl3nB0SEjcWFlTh7dgYjQH2zDojoGmZbVAhfur0OXebsSDH7fsOuPpuvPFZt+nHUG7LPMJ39IP2KubSIzlH9CwKCkCiAL2hA5QCLmK401+Qtwxk/jIftd4lJGJ6OCy2tn6WgfuZhIA8USBQaT+7n000k+sFyzrVJPmYiKnFHW+fuK4XaSFXSSdzLScZyFzj45OtWYqXzixLBhmONWvcmyhhvkKSBAX4lu67wHtGmpWM5ORHNzYK39joIEWyKBQe9Hrs9pcR4CuDEJpRztzOGEx1/0QQgMEd96fqK7zT/tQp/BsAeGdfOQDg/XO/v/T/Uzxb+SP8XABaDAAQ/GRpAGB1ARDpN5R81JYcFLCjRsXux6abKOOo0ufhCWBkI5xAg2EAHeARxOEYQK8bR50ewCWAiZAUlyCMl/cQLs83MwUM0QhJAlvrlDg4CDBk/EWIYM4ycnXoNKRbkwaNeqlsrLayUx3SqI5qr0FV2svefdqo9unWoVmdmkV7Z+vTq1GHbj1UMZvt1atTjxQWFg2aQP/fp1qSGh3aWPSo069NnSF1ull0BJs7Nngk3yA1u1XZlfREJoQPqNOgT2tvN5sk1mGO1G3HfyQngiO6Iy7WpEM7tU5PBYUmc1yIjxNVnjth8/JZD0kTw+1kF3apkRpFC2vhrZpBfg5dR9exe8S90jOa59jz0rfsW+6WAmRSuEEE8SBNsAhhYXSydvXv5yksVWwTu6iYFWucvFFqombRpx1iw9IIjWkWtEv8HDpHnMvO1dzDntQ+Qy+wt7XvMDfb5DF6m17wdezci24lWi/eebDolsnw0FsQfpT39EbdQ565W8Qa\", \"oxanium-400\": \"d09GMgABAAAAAAVwABEAAAAAClwAAAUQAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcKgZgP1NUQVQuADwIFgmBEREICodQhkMBNgIkAzILHAAEIAWEDgcgDIElG4QIAJ6DcUNfYijnhKksMc+46I8+8fBUZ//nVnUnEz1RmW9pP/kr7USvIOf/t3u7d977coQJgPmBJllNAM8PgEqqFkCgbsVKqPdsvRV1csvwoFZmrYKsQA/2/K8tnFpb9RaLFjobsdIonVLuFlFPoumGKBYSQyQkhgRNRDvpRW0usdhWNMsSAngIfpb/XipQN4YL3HBjoQDkCugCBOqm8cVgetMeuV9fB9ghge1FsopVJenIVAKcqRP+Dov8JcQDmLABHljAnG268/zNX8aA+DQpM1uYgBFCj8AQiDGYUw4R+xCQZKQguEp6SNPixBBE6BxqBqgUhmQl8xnUCwgXPK933xDWpjtSD56Mi9On3RXpd1fwGfb/HrWs2zYf+D5irkrbiLEF9h+tg5Dj0+fZTeZrNw4NiHa39S7Mb4LBk5PiNmLwkzAaWC6kqeelaaXHiwzN9G9k8w32gGleMZlcB8VOEH0zPOZ7ZNQ2zJs/mVfisZv+8YGDggBFl/6gBUYBA4A/iKFAPzTxKpL4INuTpT2GNdUq+4lq68FKhcONa6tocZ5uNBakc+v1+V2miBN5+nSNUEmUmNSgKmjE9C7Fz8Om601Mwg917o4FT2jZJTQTBE5IV0KunrEm4Qbn1uvFUd6w31WDKkaJ2aEBJogGmiZuSyswJRh6XkUhIFZWhwYOrTscgcUxPbudeHMYGzmaCWidF7ZzjziZNrFAGdyAxyuGdt+5J06snjihpfNXeH59PKGp2PKWw6Uzn7j14FOCLvmNs4+yfmnGTC6H52388S87nZQxbPFowWEz95ksz3c118ct32FDFuyDj/heOmnS7IxjTpz4Naw9tfGPrze+/usO/GjHWwqmbbf3W8LzIzzvf+BlIefN252OeOKEdEj7+H4HB7uP8Pm++7b5lYUhvOojZluj8OjWVjp2vS5y+if1HZME26xhNaMyTtulUd9Ts6J27Y1DIwprDw7uP8KPuRBZPz7S38Vq+7baNgXjToWqBnG1HmwP3Jkqu0ML1ClB+/H24wvuKarIKMCjXvRO71UT42BKod5CW7DQoJXGcEGsTrOvy9nBMv1gZNjLNHvlygotSqGeZXIlkRJUcqgdEBDxzFJp5VZ1mVqJjBWe8M9ROQ2kMhlFm4FX/p5cZVASyo6IeDhbQw0zPexUspAGOo9g80qO2TYDlZgDU6PM3k4JaBvfCIjE7p2x6Wpd/G/yBvkJ7227NwA+7HwT/0/tLsgPsqMigeBXi0BgF7QRBLmZjqpMqZKnvkKnH6VHK+nLgsL28iBaFqGWkEgSevCYWYiEmuMRUSiAa7BhmOI8TPp5CmbrvIWFJaGHpVHBcysWRRUPgmasasleH7+BTl2G9bBoJurDChcqDIdVQNSIlW1IrQ4W/dqxcvTo1KJRfRQ5Rb8+ok5K9GL58qY+XXqZhQjRzIIi96sTrF5nEw3Rq9GA9sHDGvUI0ZmtuV92d7ohyvSoJVR9SZ5Gzfq1qdUjXLBQ2SRuh9K9SRBVnrMZy94ijWfvZtGpA1tFtXuwWOO6lRCSulvk7XsvkJW+mQuu4KpiiEVras1t5VA+HjfEDem+4v7qc2WlrjIxqzqsjiqipnbZrrQvHJJTxFTC/382p7jicCFEaSoty7NYtURL0V8ZTiPV0RgvZyqX5b7oKzqpU96Xnq5kTLrKJ6W/84xaeI2SZVtsX7KJsbzbsfySjSnn0RvG7lbV2+d+X3S7jV4FAAAA\", \"orbitron-500\": \"d09GMgABAAAAAARsAA8AAAAACZAAAAQTAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcKgZgP1NUQVQqADQRCAqIeIZzATYCJAMwCxoABCAFhBgHIAwHG2sHUZQwSgPER+G4VyJEoZVguQxlKc3mFD+fK56n9r47d/flp5SqoltVxUVSFVE4VLetCxcjUAxC4xiPkSDZn35T3wGpHJHOnIWj6iQzMaLQVPVLzNJOzb7U/udyet/CdGhHnnhCey3LLrEDai077Z63LLEs2/aPRIxH0FiYeZ7aYN8jLRiyYjh0OWXWInDTQWsAJLbJGwXBp320PjEGBgLB7a5koj9UlM/lPoCrLZ48gNCsgsUa3L9zvBLO2mKov5uGafQbRiuX1N17NlAiBgQzEFZQL8yWxEFCIAX9ASiomEE7XWNsAJ1OcJK8equtT/8WEGnNOBgBC8A0yFtyA+gAVUSU8RVVUWb7Xd0CT9SM77pGO3Kyl147X6Vii26fR3TehTuspvjWOaBenr2J1UuRprge0ZuQWV1UA2xUi/BSlmGhXCsd5dVhF+B4A/DPY7m1rA64tYjVRU5zIvdAQ99t+1h+pkFIjcwsxQJmQhqaLK6ldaCN1hG/vZ4FoEaolmbAsVk1SKXIEETOhCnIax/S1IYyo147N8jov8u9I30u99SVZyVs0fXzg3WDS9ntZpGVnRxexMIy+cATpNufv0L8nOQm7zSSK/yobv6mxgEn8Fds/9/H/dfH8TcM741fsLHsxq9Xd0GEXoJPF7lmkbQLuBzzkn0FH5JsUeghhi7eDoXnZspwVKgWyXBlCH6Nrwhocl+Tt7OPuEzRsFsPPiMo3oLPAbJLcA4SajTTZyzuN7iD+Dj5m/DekZfKi53yLptiO7KNhzE6OEGcPsRLJrGlrWE8dXeVmVtJsXBf4zuNIA0RCfho6c3UrI+VBynxIIwuA+lxUPbLRajfHH3dgu9m4a/4gfKYdPmSuf41zj6POzsf96ksb8/w1evlLZ611d7OtxJyEGyt7kHwILUK3DLhyHDjvOzpn61F7Fd8Tag28N2CeFU2H+FmmQmqBt78cCprw18h4iXIS2bfvNsNAAiK84fRV3pd60b9dav0B/hVNSGAP+u3qtvkNlgVWB+gp4Dwi6HuuwZQ/rthQDrxkfzRt04AMflSxxCrQUR5rqdmhxNLjQr5szpKuPcOIIy4ReUMQykr8+agx2jp3IF/QEdjzT+0GEtftNqLfryDoX2WsoTZs5bYAgRGUtaAemWTCw6x0sSzMrNIxAkVLEQ0ziIWEs5c8TawShTPIQZnnhKzkWx0uz5ekkQWDvEScLzpriWKlcAgSBAzK0iSNGsDbeSgCOr/JZFJ1jNLInEwCeIIWujDHyeFhhhnAUkCSbxkkk04U6DcdCJzrKcYwDBdn/4yvcCSZLOJYlZJFHpuOttk68ULFSj4UiJGc8wV2JMZ22QACSzhXoXCGkBEM4grLBV8FZ0mHW2xazd2ZP9Me/e9+wYAAA==\", \"cormorant-garamond-300\": \"d09GMgABAAAAAApQABAAAAAAHQQAAAnxAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGkYbggQcgUYGYD9TVEFURABKEQgKqgCiBwE2AiQDgSwLWAAEIAWERAcgDAcbnRejooySGin+IsEYY2IFf6Cr48RiiC1K6Y0+2vgztOQrPaOb43k/zzb5P/eCzQpduGkPRUUFtHGpPaer6JfZPzP5hzjZ+9smG2giUSBJHidB0LC77sIwME9rcs7S21RiuwcmYVgCkDGrTWzLdkgPxIGCAEzFwEX/+/1Sl3knxC/owkvGhX9UVISLMbt38eaF+E8UAZdYEakKG1UkCSx0x9fIOkve8GKutX5ObmKpkFlW/MWLHxaAAFCAbkwFOSgkopZIjbUudWrZICVilggjERaIIeJd8NqRx0xxABqvp3sb0HjbW1yHxm32YAsakQDgG2fYfXFvC5TECmkpJ7KyD0pHjLS4fj8ZYCSBNoLziRoy5pCLoAn+/6MW/rYoH2S7kRRqaGHkswRv37Fx1ipFLNBBrQjlQ0KmiJh+goubiVROBuGjUzoOAnTeeCq8bR1uQuWjruuAIqkQJaJlwMfXqaZGqVCpSrUaNC0NDENUAHR0VHFvl1fLzMLKxq4Zw8GpVp16DfQaNTEwMmG5s0HHrufj6JD9LI4M4M8wAgBdretBFxD9AiAvQv/L+a7wAeDFx3t/PwTkCTUhm9F72C0qCMdSdQBdXTRPey6vHCANwN+VqhBVmpLqaBniyB2PqyAGVkQmQlBLksIggRri//87Hz4aIYlUEeVjuZNKKoFsSFWVWXnqGCoXTQvcqT6AUKWTYchuh9sFRvBi9H1jdpWhqNXlsrdw1dV2f9Bbb/baE5z7JYBZMLHCTcGnnsK5lBBoxkBK+4iQ4hyiIGP9QvxnJeUL+ulQ9fwZQ5NVDZF39C+Y+qETfTcWz9FiQwOTXhViDLE+h2cB1mjO2CCfTF29d9DPZCpfk2jrf3rqW3xr62k9niJ2dgHucs2tkqt+5DWsYN5PLBMe8ZKZharJvLTYCujBRtdDHBv5hiZ33KrCSfLkDvlM6ypog0RbRem6qtHBFS8Nt8FJMaWq8kB77oEBMaU5s2CRwm+DgYho8s75fZz4G/4BXn4Oni6D0tttU7/nEyd+x96A86GzrytJ+Rfo17i/dGQGf2U4dq/AzjRxWwFmqDhvvm/3Uw6XdRBNpCByHJVcykvIyYA5IsDdemz0QozuQ/T8e36qaAehg2sbVDeoBxamkIl4Ck/rhifMVMk3HSsTi7M50OKdVbdHVZ3/8aU1b3itQ1LxVPUAH8opGJmiYSOeSmA5Zy3g/AXDQOSQUIHputlwMUY91KhOvjFX2t0rtOnGDtlrXcyQItpt6af1PREzkRDizFYyqI64a/wBb5ksEVrc4T7485YXJq9YpqPdNwuKfcRL8yP6mamz5kwAWFv9gXs/n2ZD7PM/hcJiFd+e38yM+IEbFmv24fNEjCdqLg0Dr+U+OdazotFf0b+npPFQYLIlERibCEjSSFCcSCTEidHgvztbF3uyrrGkh21PL5fjzEQ6BF3twkhp6gqDp+xkn6HQS5i5Gb9c0/aUospmD9zB6ef0vZn3xABZmsSa4gh6EFfMkhky+0AXOQwSzRf4pHY4JqZ0SZO5IPNQF33ZIvF9upacJLwnej5e3Y5ews030Q8j/m1FFdMci6c5xpr60ZtNwU5nld0vLZ83Am+QywHTMf1BmUOz9/9L0b8TP2BsATI+AnmURw8SOh2xW8SDsAHQ/eG5I3+oPxKLTZwNzfv4UWHUPT/gHPD07U5sUU3ml+TizqBqmnrzMy78INGWeJV6l6gw6W8Bp1645A6zP1Qa8Ub6Z/fWJvtevu/6TYaPWec9l13b+VB3i30+JQmBtmQiKGYjBsW36Nvph/I2uP/bsTsX7odFpJl0KAe3ULui8ud9+CHCfGnNg4hvsFa1lspm2YgWqvtUMht/l9dex1imv0Jf2uXnO0UxWpriYtKQ15d3i8GBnpbzhp9sn5A4V3eeF5j3WFeQT3X59umPTFlZbU5vZR/4vd4eS5fglc3gL98z+fhUr1NsGY7zq5mk7/LRo4vH+/SWvFAw7kwUtpsPI83VvUzus5zwXiwQ64obb7rVdjvNwr8oaawvcPPMdOCm8b6ENNIvyI8n3jTa+2suWmi6fHTbdVMyw3qksumqkUnmxlQflDCF/f80Gp/hGyq+6RJGxfsOOrFM3mz8rUp4+S9hSCLWkULAkkPWN2YPBo9DB5FwIpsIZhMO9BCuyk10JfO9/a2ibyW3UB7ryMozqrEd/O9rlFiD0SwZlgVPTuCjmolUQXuF/X3FJoZ/qynj4SyZXneBrCE7crZvM1JLR5QtOVzoEbwwEpfEDkcFw1jTP3zT2Z/zMEU+4h/o90Gux/icyooprBNMzT9sJCjC98R75u9xv54Oq4p7sIR3CZIkxG18FUyRQ3bXy7YPyqBcpJrMGnlQOT4PP/l1AT1IvO75CPUZssLY+H0HfX+myVFMTmUKxakR7YCzOghfSVW6hxamxjvE0WEu7M8zf9FeAfZ+vsNv7fIE+YEhPtrR1+pYT+Vc1/UeHuQLBMHyHZq5Qse6+bxWT/UAk/oEFwsU2wqt4+G6P91jvRxdnLLCY7XFE6WVSBH/joRV7yhvIoF+ELcFjdKfw/Nsr681I3nZgNN9dzsXWsoGvNlwJFwcZ6Otw5yv6BfE4e7287L3SPMxP1su+EWpkOwQfMmcsJT574ab+0/OzHj+FLVF8mNb8BlLIO23FT1hoTzIRTr7Whxr6Q2k5AqkxY183Lmt3ItlWsq5qZiu53L6dvoTcD1vfG/USVBE/UUWy011zY7m1e8afzAUtOqwqLvJYr6pPpAZPbrw1/eg+QZBEdG7um9Ue1Sp/u9v88VV8a2r+pDcS+9dkpmtG/l9Ze3Smo/wu1yf+w4siW/zK0LLr+y9v/2wHauJ1Wp/Uf6AU5PzNInlyge1p7w0+9je+t730JfOLvSZrumntYEaOkg3dB0mLE9ww7tHAEid+9DPtleqEl8lQfwCAPzw8vP1AAA/fqzF8/+7//fT+bkxDEAOxzp/+fG8MIH/7SW1GF6Op7+a6ruYbmbrUtY+pKa7RPsioefo+yWhhxn0swtdoa0PMvUKe19B9S5/v9QiqGZZhEC/xmEYEopwIIMW5CCUxCTGsAwWK0giAS+i0y/xYYj7PLRz0efxDvUWl4Y7aVyNgCYVADwKegxIwqMGrNIPDISS320kkQaZxhJpctGGRiEE6q6XBg1Q3QnK71GukC/2oqRtO07tWbVsxQELEU8QuvFAPxYJq+/ZrOuztiT3aKtLXbNovqHDYUutIHlfdbOWrfrOQ3N82OnbNvklzXqfWV6t6RnbmU+1z0+3vWsJetZsn9rM0LfAoriNxT3cd+tedmgjqjvIh99ip6SkXDtFmiSXpFjo0nsx5NgIYTdY9LrkXajjhy1yXstZG/q8Pi5pqVUEKOz/94Jo6Jv9/7IXyesAAAAA\", \"playfair-display-400\": \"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\", \"playfair-display-700\": \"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\", \"montserrat-200\": \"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\", \"montserrat-400\": \"d09GMgABAAAAABEQABEAAAAAIuAAABCwAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4ZYHFQGYD9TVEFUSAA8CHwJnxQRCAqQEI04ATYCJANaCzAABCAFhDwHIAyDKBs3IKMDMWwcgAbvj0DwVwe8ofTJtwiXgTketEqFDogwuI8FUyW7X2VGNbckwoJhD3jMLW+OkGQWIqqpVc+OVoAGkkGrrIEDjJtYcUgh2QEEHRAE6ADoRYh7pitnZtEQ5D05s+GSq5UcgicEB8jBMk3p8pW+ufnyqq+Vxk67Nmk4SVfQYJKGkwGx8pd5oq68rd/9+582K2kIexaOlHzVD2VvDNxt85Gh9qSeRHLb3tr4gEP8myVPhz3hUf77A3TBDMHt/3+uXntfMpCPJVCLsihUWcj6nm9M3n3JTO57yU72/d1zJskCYT7OlqazBQDhqohB1SJa11OvvtC2tkxzQO2uC+OlmCSv/H/M3pduTJIQP6fSuLk+QwQI0IlB6GEjxk0jvmDzmmXEM2sWLSW+LL1uBXE0wMniYZYuWrMCH6CS4ypMLPz4RgPkIvoQsNQjBkoS3ubJURRTcO/Hc1iHQRCGhB5e8BOgEIWB+CS/IPFYAESYkBf+/vx40Ch8GJjIieJ4sM138Rze/yAmUUijFKLyNk55lDc+6AiY327rXzxN4DTy3ab7p9+hUhr8A97PQEzB7CfgjjL2hef9BGfFD30r2HfyUVs+q/8wcQNod3/B98G7mPuVTKPihQgxhTRaiRRHNk4waomBl5zD8XQOr8Z6emGY+Sr/wDqJfNvR65eDI21Hi8xXMsfxcQOAVt3k/J1RWdUCjIXbLXPoIn0D2Zt5Vc64wRaP0Yk+xnOuB7QjT5vWo8LqocA6gMi3EsgXoLJvY6Ztnb74m0xLeZA8w4z5SnLkfMDgk+PqCv9MgSFslIgHaGrBRHgIetPHdYFOMOi+5F37/VGf96iH8EjOYONIccn+/xmAapQhNl+UJ4qCo1hbTWEOospSjlFnhFzJN6NY9VUteOQYEIXuv+/ee86cPnXyxPFjR49sbW6sr62uLC8tLszPzc5MT01OjI+NjgwPDQ709/X2dCtysZDPZTPpVDIhiUIsGgmHggG/T9PqAhQnx7d1Po1zrjYndzoqx8kIT++YjTjIYd4K3jlCmHk7nft+z1gbDFsESO7zQ2ktwxpeKJEqa2hXDzdd8HRWe+rLAHCneiktmJXum7iSMihfEZ66tfcUnlXQWs/1ci8elAnQIOVIBsF+fzAZc55c5W868c4FxpBjy35TWZUtnNWWsQK59ME0DUE5tUfVSk42n3CLsKr2cHEbRqV+IAa7YNHCXf5K9qoiXEMEzbz62EsNOMBGfsDc80MPGqmxpRDa+uNNyYfEttvJBGXO9M+zHPS3Re3bowru5xb/KyHlsQz5asZ2wZnBIKSYa7h69Uq/mhu2J5g2XDELJQsE7R9uEbamhRsLIUP+0QoNzxOMMrIlWDGZsZkie51Z4+i8GyAEzB1GZ+ihp3p+osJROA5ndIguZCyiX/sD/tegIoTfUjyENhTmvOdAF7kyaVoEJPzFClxCUdhs3IG9HXphc1qgqrUhO7bW/rcUzvGCwJOyZO6g2+lneut4eNuyDGITsC8Gw/kgiFofwsLb9EZjwx6G3m/gKHuJ5HljOOSTd2Shn48W1VTyWT3mxHZhHjzw0cnQwwFX5uJhWwXB44YHMdrLkLzT2Co3L6lHQ9Gd9VIxkFjsmmT1vuB0JsEZJeun6mlG0ml1km1KJFlpcPAz9cw4ANMBPB39L7nPfXrntQzzigjhY//KbEOCaxA4QWalyRJKa8M7utuhfoa3rtftTGc5fOQ+vvYOYB1J+ZjG9nxq0mRRzxq2onPzrNcLll6/jVYhNTFp9YNwS2w+6RNOtEaYQTIBmvlM17Xt21nWXtIRXvPC5/BcBqlJhppgpLOJfE+v29E7qKr9k5RLJR36ETfbw8LWqVXkVcG1w8V5zVdA23QF0TypVogmjspL7q+TyHtp7CTyube0DkNHQ8Pp4yxqnxD7CYIr6ZKjj6RZ5J3fr0WqcZqfkAO+PkLyPUG1pwr2sJgymAlO96ESiiESV/BDzggnbAhDUiepYjiBGHoMcoNNVpJfGRsgfWuRkWd3joser4k559o+poAt3oK4XjNQNFAMO0UXGkNrNFMxbdMgw+Ov/LhZ/HhA7SlK0vwbGjoPpV6YFn+hvGELUWVvTi9gqE8qeQJo9oALUmZSYW/lwaUUQXloP87ye2rBcdrARb+eI8TgcV+ihKgjps82BPjEmGIL9rUEq8xH1UiWCL3RQfGVHBf3QDpuoLdQkL55GR1bKmhAziJOBh4prhgPhEfdTgkrYoEj2D08Zl3uPWSFA23zrtRG65cSoMmjQVcZAspbdCI6cz+ErTAPm2oP2WEaQi8cxzoEbQ1KP4FaSCDXcuzCNwq3PIIMjGELYZuJW7nSrJlCBDacc2Rfd/WkqVcBW8jaG5wtCH+xJkiwyoAMDBXE3FjyZu2cF7EmsOhDSMzPMG39MdEDHRl0CLuhbIVoKapQMsGa43J92yZoUGSNRI7rUlmsYqJM6Gji1K2G6gA3iklbfyyCYuLO0aBT8E8Hp3v4wShM+Gvr4OBEHhE194Sa2U3HqmtvLdtDYzJamAjNToab6P8UXX9ykuBgN9IDVgMomoLTCpCNdKZHOeAIQS2vU/wrgbbZ/RlEczOhqfTpo9IjFOdnZcMyHNdn7Nkfe8AD8ziCrQIRix7aY80xoMXvX9gLU087/nrXKi+gZoHyBP+RFhNRaSEvuBAAGjQKCOsfWV8Jpa0UrEpYGYE4KV0Bf7TydzsqmUBm/R0PNJFI8NDWUh7j4tx7caBGqb/yZ99CzA9gJAYrYjS24wANu6CsQsz00tcoSLqvlU8DVFTU30Ocn7ND0MoY4zxp6274wsppDSS45XdXz0URoxQJhSEHPMWvHIBzQHGGM2QrT/7FauAYyRpaJXaKZ/wSI6M0zNiebun3LuwHxJ4KCH4Y115/ikMcyqPgFuMNBdQlZXIZQDp+AxDUVea1QqcU3BPYdd2OlPaQQc0jpTpP3d4unYtY6O4XY3GOJL+NoZSX0UBYdA+Kv///1HMpklvIUJcCoex6B/b0J+OTcwEj62EsO7F2csDSf48Ri/4HaYax8pYn8x8Kr2Kst8+7K176Pq/xwS1XxyZ6nSBznemBKItcohK/i6NdJOWgKVOecz/jvTP0dH6T/AiL2nNB+rF6fFcU8OPGDE+Q7M30gwAcaOtfNZ22MNE85GctxVFxFVkt7hZwEJ9vjaxUrJpkgvbGHPBPm5Tm2IjUGZXTBaR/MPNOBp2M4p3W5f53S08SThozJfZ9tNmbkjGZdR9z7M1Je5Z9m2XNaok/yG3cx/iyVDZrCWk/VLVNbxFQCwQ64dXJxXbNt4Py89oFEPoF2dskfZ/7Ypmd9J/fDRuFpCW7tOfJZ/a/TVfLVkGw20uTNv29bsPeIW65IczOzsrOtJN2iCq+blhCDpHkNl29NO5MI4iLKMzGIqxm/r4Naj8YNwMRIPRSDLlA8depUSrEfqJYmbc84TMTHaLBWCgUO9rGhnDFQcnKmE0vJJTOvv66vH/jjeCP115j16uvTn+DbGx7YaDkkF30wEHVFJCgDkrm0SdvCiDt7hd7tNwD9huoD5POvj6Ae/i1hghegFe1loQkTEufMNJ/OENnggt7RJkmtgRVKT681s9QaGDLAMd7hxX1Jo7/LQZz7SW6mwIt0pHputBA7tcVpa1JogTS6lZZLQc47uhjPrZrPTfG665/1woY1pgZnbPXeh0Y7DXv6hNk7j+R5p88ncet422v16dnPa1InfSkr/vXpPk0H/D6SV+9dnr4a44c907QAx9j11FzEdolbSb9j8zMSFuThFiABVaKDF1gzUcVhW3upEmZ2LQPB1555MbT4cpHSl1H09LaL7VU3CvRClarv/WIWfAPGxwpV0cFQwSu7N/lfgOBnSKnibOaijnIZ4phhPLhPpP1j5IHT6MvzH+UqBq3Nqazbrs8YwXqW+Z+EKd/GDejX95tW5/wPQDKhM8QK5rtc5DLFWMI6tBgZ+7uTuUI6mNbMO7E2BGzo0i77T3TdhAnH4kzD00ti4/dKnXjqfIdXz3eL1HPnr711pqd6NbjT3oC3ZjTN2p2y4iheiYsPtIU6dLzh72KJNkENeQNKi0f14FX4YPdr7PP+L/cbu46CyjJFRzlaZLWM2E6tQpR8v7ETH4VT5DySJhhRkKyPByir2w4XJTiBc5JKqwgyKzbleckPDahdcbsLjI+qQ+FpvRU3GV3xqa04PIuPFle+dXjgxJVmGGt0I93JwoomMs7tj9LdUu+XnUPTi+Jjz+FtWAT1QavXq3lJB21+xs4/AGBLLmV9j86OeV/RFMS2RROTWKbHijB0DJnOVaULUc10YiTV8Q2fR3BXeiv0q0br4b/r45+h0Ah2HT6xZslfjTWRtL9XYGmx44bRXESdyTtHZXIEiyp3PXNB89BUOossTJSMQ2jcm8YoZ7wgM36d8mLL6D/zP0FqFqPnJjOul3yohW4b+F/kHYdrurNF4w/yt0LRLa+alH1lYZYMoQ8CUyLdNv/j2ioq/B0l3IRTbMtWOctE8csrgLlcvQsOMGq4knB9+BMmjiVlTeMUZiq2P7B5/1STFhmuSNKzS5mK3iE8Q2o3P4pCy17ENMzZQ2SFgGDPISQkzCHNYEZOdil96YguMI/2P2n6Rn/lzozeRYU5bYIPkeRbGoLFgpHIJciKW/uCJElB2YiCM2EBwYnwwhNRgakXD/vdA1ymfQA53L28lkiOa93CzanR1owCOKCAUlOGyks6EE1QzpUqD3DZnCK9cfTVn/ztjww21NXsMXfdbwB0/M/NI9ZxCB32AB5CQOjq7lWW3elpuZKXe21uoKqoQDkOCYFAAq6u/90ncpFAD+sv3zWP93Rfr/5EuNLgHd/5yTAJz3uXO4G3J26q/E5YKIAEHhh76VT1n89aF3JvJhCNZZadSndpB2/6kWu6qbpEo96ZLy0v0qNx1I76IRGE+ohhkp2MRvChrF+bAybwsazQaOjeZXu86MRoIgUJiPQKGJ05EpQRnQvBgIEyUp20X7gNkiahQpua1ZEeL7ZYBDvNmuapazZQ1zGNJk0ysKjCITk/KocvFYp97NXv9kKAnKUoaxkFZtZQzsZ2liHRRc60VlEFtMctojGp2lFhtZCWiNU2pwmgWglSzy1QB4NZr2mNqY1hdiiFpcTrYJRHzqKJEO74ez1zKeZBY2WuzQG07IELVpRGgddd5qOvtevUzrhUvubprDKoFK6jfemmU7c3e+LwzgG0xenMKnRBGfHZy1rqqYb09qMWjktBnHO+aYZsNAjanRcMELJAqbEjNLF7QbMttyr6cITDnJJS1+nd83CRK8aN2Gvvlu2qgewVv2dsFRNS3StRKHJJsvYwSKSM/DkkUSzRRZMhIYKCvUVdau+PNSWV6zaMqu9xGqLU6u2Wgqt5iLWFDb2M8qtxf2Gbo1LjKJyQckgtQ8zM+9IrpNzJObkpmKp8JGQ4zminVBKp6I6oQfquXqnflR/oE30SMQJVgQcb4XpyBGcSKpT5PyICqTMlGXKhyaSirKS83iBD/B8gDyGJBjIXHZyHR5/k88xmpTjS6lUVCXUQDVX7VSPqg+UuSd2udoNz/fxQP9Fi5vi/nyKqOEa+A28AH5DmNXQ3wCt9bXPiL/DD79+waVyir/N/lcB6lIZMlE+81mK36H8VN1SzrlPt/gzdWvOGQukWzLlkGrNXVy5uZtgggTtOMl3AAAA\", \"montserrat-700\": \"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\", \"fredoka-300\": \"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\", \"righteous-400\": \"d09GMgABAAAAAAdQAA0AAAAADzAAAAb/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAWi2AAPBEQCok8iB4BNgIkAzATKgsaAAQgBYN4ByAblQ1RlEpSGFE1Waj4Q/HGMFVNhhHDjqmMUDcKRcNBxKaKcr5Fb3fn0yFi8l9af215kY40DQ9GSDJLAM2Vs5vk4EtIigBchWIJpO9V0ZV9LSoizvR5b68LIckX0ToFk0rJkjwV8n2p2051bt9ABiBKLHbXbY0eDYDBc8B71vLddKQC8BywW3vYa9kaRggPKL0jHup6UvUQBueVnC9hJwvgP/75f/wTubD4t6cFwWMXaBnhnEuL73+OmS6awva81Cfy//KvojCOMjAS9MCqqTGKzw6wiqiZjDlJS30VNC7xLOLLsXZnRr5bf0iSH/bJyCrZACC0qR6TS9ZFQAxDiDqEl99GTnc4gZmYtvjo3wT7O9YeuXRQVnnQFkAQwhdq+lnKlcbyf+aWo0DT8r9JC21UNuANiEM8EuwSSUIyUuxUSUM6MuwwyUI2cmx3yUMQIdswEURtZeSjAIW2RBSjBKU2Z5SjApU2VVSjBrU2dtSjAY02TDSjBa3WIwmF0Lgwd4c1+uCMOXhjI+wLiERCZNtSiIpoiG4bBjERC7FtzSEu4iG+rQQkRCIktqUXeSMf5GsLP/JHASjQ5kEUjEJQqM3CKBxFoEibRlE0ikGxNomjeJRg40RKQhIktZGM5EiBkm2YQqkoDaXbIIMykRKpzFeTBmlx6T6ePpEBGZHJXDNZkBXZzLGTA2WhbLNzKBflmZVPBagQFZnpJAC5ULEZJVSKylC56RVUiapQtWk1VIvqUL2pDdSImlCzKS3UitpQu8kd1Im6ULdJPdSL+kzspwE0iIZMGKYRNIrGjB+nCTSJpiw3TTNoFtfczc6bOQtmz6K5lhYnQytoFa1Zep020CbastQ27aBdtGfJfTpAh+jIEsfkRh6Ln9ApOkPnFrugS3SFri16Q7foDt1b5IEe0RN6tvALvaI39G6hD/pEX+jbxn/oF/2hfxu76UEv+mz0Bz3MAIlI0NBEgUsm6cooYNwoGkaboy9cmV8+95mEEqWepK6Ix01ATdAUUA8I24ljAJACoihEDHh9vdiw4ZyGha695rRu9QSv4P6/CrY/r2iZseNC1cuIbaer22fuPF/5YlJPcNOOoS15FWzdSXTjLGYpRwYGYvD60FiP7gDrXhscnV3TnLK3DqxhrHeu4jlQJ1ay7UYLRvBi9asPWk9Vtc2oTfuwDDptk7Gfan6j98EM8H7hjcFNoAmTVtdaX2tycjhoNOpNqP1qLa85IHsoFA/tiJ6YoZOWB9NVQ0O3MQ9w6yBfZZNi1qbaEyczbvh9jbVWm8EYF/uudL7qZdc6go7noo7OebtfpayteadQDKS7psX3L9/Pw/xQ0y3603tjNDT29JROffJ+jA7HPE/Se6S0J++u0v0EjHi88uPqh6NHLr371Vd/OOIqUfsJ9vO66ztQ+KWjPX75up4g8BRd1hYFsIuswB24nqFLwf82fQx+aszoryjmMklesqHHIUV2NHTsCNzYKtnWtWMgKDpbAQEYWm07SrZLYGx4z3JpZsQIG7l24Ix9bfbNwrUeNqEhzelJ3ocmk1fCx9qcz7ITlHabqVeWWjrh3wHGbavPI93bRNw0oFbYuvrGi04+67i9vdo62TZwDUws/ycLDxg2kZ67YNKqOeSszhMXW1Dpmi7UeTGhkzQrpqx/faYxlbTrbVladlH8BorlMcZWbKgLG457mqFLQ8ds/jSeTqfF6qdhGlWUBVIFWlheio4Dy7WL0J2KbLl8UyYMvPsvZsTfOr+23SohCyYIl8hQr85Xp4SCKz8jNmpgfhQnxntyR/ETU2ZWOXdu0BTDWRBFCTb2/jJz+lRVyuq8fBPtK42wnM2ppsBXGvxCKQGHvZfvS4Aq5kZ5DRhNo8miTYDE0RnyIoQTQyaobuBNDu1QTln/6krcJrG5IuvwjbVh43F38zpJVNeJi82odO0LtHdJdxUDtwfSrJHKt/louFZDwyaVVJ5Ol87rSccAgJCdqMP8xjtpc/XftKyAC4CG4Eu6bcB477+pdKb4COWfq+6X6izHjiDnzCEIT7FmPEAcoiyjiYmHTEtPWJC+tCabhRHpCWvSr6akFJL0802/GwcI6CxCqqkJKEnyt0rK+VllpcAov5maAmpaY6rFJu1via3HFS0yUUgN/AckD+obl0e1Q8kTYwI0PB0pzzQPq667oH3YyKZEqQ3K5cmRi4Rgy8KBkBKTkEBk2lAWqw1lKK6Il7CdShIuNiMUyrAOoWA82fdNWCAsCOT6kSIZNcCf4LI7xCGGB6d1ZMZoMutrdkkoS4nb4OBDrJOHlAsRBUfAlVsLh5lt3Nk096EgvEb4lkcVdU+ArXnXIHpwY+KWNbcas/wWvTHS6mut4do3tMSdkIjCBv4/zMAijn3MHk1wCs9EQV3O3QAA\", \"fredoka-700\": \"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\"}, CFT = {\"System\": {\"Thin\": [null, 100, -0.0367, 1.0, 0.0, 44.48, 43.13], \"Regular\": [null, 300, -0.0367, 1, 0, 0, 0], \"Bold\": [null, 600, -0.03, 1.0, 0.0, 40.45, 39.23]}, \"Rounded\": {\"Thin\": [\"nunito-200\", 200, -0.03, 1.012, 0.011, 40.64, 39.69], \"Regular\": [\"nunito-300\", 300, -0.03, 1.012, 0.011, 40.35, 39.41], \"Bold\": [\"nunito-700\", 700, -0.03, 1.008, 0.0083, 39.05, 38.34]}, \"Condensed\": {\"Thin\": [\"oswald-200\", 200, -0.005, 0.879, -0.0599, 48.84, 44.96], \"Regular\": [\"oswald-300\", 300, -0.005, 0.882, -0.0629, 48.01, 44.72], \"Bold\": [\"oswald-600\", 600, -0.005, 0.873, -0.0635, 43.35, 40.94]}, \"Block\": {\"Thin\": [\"antonio-100\", 100, 0.0, 0.826, -0.0939, 52.63, 52.96], \"Regular\": [\"antonio-400\", 400, 0.0, 0.829, -0.0937, 51.36, 51.99], \"Bold\": [\"bebas-neue-400\", 400, 0.01, 1.016, 0.0355, 54.32, 53.13]}, \"Digital\": {\"Thin\": [\"oxanium-200\", 200, -0.04, 1.056, 0.042, 42.26, 41.64], \"Regular\": [\"oxanium-400\", 400, -0.04, 1.056, 0.042, 41.74, 41.24], \"Bold\": [\"orbitron-500\", 500, -0.1, 1.012, -0.0356, 35.46, 30.93]}, \"Elegant\": {\"Thin\": [\"cormorant-garamond-300\", 300, -0.02, 1.12, -0.0173, 49.85, 46.69], \"Regular\": [\"playfair-display-400\", 400, -0.02, 0.992, -0.0754, 41.54, 37.66], \"Bold\": [\"playfair-display-700\", 700, -0.02, 0.992, -0.0754, 38.0, 34.59]}, \"Modern\": {\"Thin\": [\"montserrat-200\", 200, -0.05, 1.031, -0.0215, 42.16, 37.75], \"Regular\": [\"montserrat-400\", 400, -0.05, 1.027, -0.0216, 41.04, 36.84], \"Bold\": [\"montserrat-700\", 700, -0.05, 1.008, -0.022, 38.61, 34.87]}, \"Retro\": {\"Thin\": [\"fredoka-300\", 300, -0.03, 1.023, -0.0379, 42.91, 39.51], \"Regular\": [\"righteous-400\", 400, -0.03, 0.967, -0.0344, 40.64, 35.68], \"Bold\": [\"fredoka-700\", 700, -0.03, 1.004, -0.0414, 43.68, 40.35]}}; const SYS = \"-apple-system, \\\"SF Pro Display\\\", \\\"Helvetica Neue\\\", Roboto, sans-serif\"; const CWT = [\"Thin\", \"Regular\", \"Bold\"]; window.__echoCFL = window.__echoCFL || {}; window.__echoCF = (st, o) => { st = st || {}; o = o || {}; let n = o.f || (st[\"input_select.echo_show_view_clock_font\"] || {}).state; if (!n || n === \"unknown\" || n === \"unavailable\") n = \"__CLOCK_FONT__\"; n = String(n).replace(/[^A-Za-z0-9 ]/g, \"\").trim() || \"System\"; let wt = o.w || (st[\"input_select.echo_show_view_clock_weight\"] || {}).state; if (!CWT.includes(wt)) wt = CWT.includes(\"__CLOCK_WEIGHT__\") ? \"__CLOCK_WEIGHT__\" : \"Regular\"; const c24 = (st[\"input_boolean.echo_show_view_clock_24h\"] || {}).state === \"on\"; if (n === \"System\" && wt === \"Regular\") return {n, wt, fam: SYS, w: 300, ls: -0.0367, sz: 1, css: \"font-size:60vh;font-weight:300;line-height:.82;letter-spacing:-2.2vh;\"}; const g = !CFT[n]; const t = g ? [null, {Thin: 200, Regular: 400, Bold: 700}[wt], -0.02, 0.9, 0, 40, 36] : CFT[n][wt]; const key = t[0]; const lk = g ? \"g:\" + n : key; if (lk && !window.__echoCFL[lk]) { window.__echoCFL[lk] = 1; try { let el; if (!g) { el = document.createElement(\"style\"); el.textContent = `@font-face{font-family:\"EC ${key}\";src:url(data:font/woff2;base64,${CFF[key]}) format(\"woff2\");font-display:block}`; } else { el = document.createElement(\"link\"); el.rel = \"stylesheet\"; el.href = \"https://fonts.googleapis.com/css2?family=\" + n.replace(/ /g, \"+\") + \":wght@200;400;700&display=swap\"; } document.head.appendChild(el); } catch (e) {} } const f = g ? \"\\\"\" + n + \"\\\", \" + SYS : key ? \"\\\"EC \" + key + \"\\\", \" + SYS : SYS; return {n, wt, fam: f, w: t[1], ls: t[2], sz: t[3], css: `font-family:${f.replace(/\"/g, \"&quot;\")};font-size:min(${(60 * t[3]).toFixed(1)}vh, ${c24 ? t[6] : t[5]}cqw);font-weight:${t[1]};line-height:49.2vh;height:49.2vh;position:relative;top:${t[4]}em;letter-spacing:${t[2]}em;font-variant-numeric:lining-nums;`}; }; } const cf = window.__echoCF(states); if (window.__echoCFP !== \"3@__DASH__\") { window.__echoCFP = \"3@__DASH__\"; const CFE = \"input_select.echo_show_view_clock_font\", CWE = \"input_select.echo_show_view_clock_weight\"; const CFN = [\"System\", \"Rounded\", \"Condensed\", \"Block\", \"Digital\", \"Elegant\", \"Modern\", \"Retro\"]; const L = window.__echoCFLp = {t: 0, x: 0, y: 0, fired: 0}; window.__echoCFDown = (e) => { clearTimeout(L.t); L.fired = 0; if (e.clientY < innerHeight * 0.3 && (e.clientX < innerWidth * 0.22 || e.clientX > innerWidth * 0.78)) return; L.x = e.clientX; L.y = e.clientY; L.t = setTimeout(() => { L.fired = 1; window.__echoCFOpen(); }, 700); }; window.__echoCFMove = (e) => { if (Math.abs(e.clientX - L.x) > 12 || Math.abs(e.clientY - L.y) > 12) clearTimeout(L.t); }; window.__echoCFCancel = () => clearTimeout(L.t); window.__echoCFUp = () => { clearTimeout(L.t); if (L.fired) { L.fired = 0; return true; } return false; }; window.__echoCFOpen = (o) => { o = o || {}; const h = document.querySelector(\"home-assistant\").hass; const st = h.states; const s = st[CFE]; const opts = (s && s.attributes.options) || CFN; const curF = o.f || window.__echoCF(st).n; const curW = o.w || window.__echoCF(st).wt; const curH = o.h || ((st[\"input_boolean.echo_show_view_clock_24h\"] || {}).state === \"on\" ? \"24h\" : \"12h\"); const on = \"2px solid #ff9f0a;background:rgba(255,159,10,.16)\", off = \"1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08)\"; let d = document.getElementById(\"echoCFPick\"); if (d) d.remove(); d = document.createElement(\"div\"); d.id = \"echoCFPick\"; d.setAttribute(\"style\", \"position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;color:white;font-family:-apple-system, Roboto, sans-serif\"); [\"touchstart\", \"touchmove\"].forEach(t => d.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); const tiles = opts.map(n => { const f = window.__echoCF(st, {f: n, w: curW}); return `<div data-f=\"${n}\" style=\"border:${n === curF ? on : off};border-radius:22px;padding:2.2vh 1vh 1.6vh;text-align:center;cursor:pointer;overflow:hidden\"><div style=\"font-family:${f.fam.replace(/\"/g, \"&quot;\")};font-weight:${f.w};font-size:${(9 * f.sz).toFixed(1)}vh;letter-spacing:${f.ls}em;line-height:1;white-space:nowrap;font-variant-numeric:lining-nums;pointer-events:none\">10:08</div><div style=\"font-size:1.9vh;font-weight:600;opacity:.85;margin-top:1vh;pointer-events:none\">${n}</div></div>`; }).join(\"\"); const wbtn = [\"Thin\", \"Regular\", \"Bold\"].map(w => `<div data-w=\"${w}\" style=\"padding:1.1vh 2.6vh;border-radius:999px;font-size:2.1vh;font-weight:${w === \"Thin\" ? 300 : w === \"Bold\" ? 800 : 500};cursor:pointer;border:${w === curW ? on : off}\">${w}</div>`).join(\"\"); const hbtn = [\"12h\", \"24h\"].map(x => `<div data-h=\"${x}\" style=\"padding:1.1vh 2.2vh;border-radius:999px;font-size:2.1vh;font-weight:600;cursor:pointer;border:${x === curH ? on : off}\">${x}</div>`).join(\"\"); d.innerHTML = `<div style=\"width:min(92vw, 1100px);background:rgba(28,28,32,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:3vh;box-sizing:border-box;box-shadow:0 20px 60px rgba(0,0,0,.5)\"><div style=\"display:flex;align-items:center;gap:1.2vh;margin-bottom:2.2vh\"><div style=\"font-size:3.6vh;font-weight:700;flex:1\">Clock font</div>${wbtn}<div style=\"width:1px;height:3.4vh;background:rgba(255,255,255,.25);margin:0 .6vh\"></div>${hbtn}<div data-close style=\"margin-left:1.6vh;padding:1.2vh 3vh;border-radius:999px;background:rgba(255,255,255,.92);color:#111;font-size:2.2vh;font-weight:700;cursor:pointer\">Done</div></div><div style=\"display:grid;grid-template-columns:repeat(4, 1fr);gap:1.6vh\">${tiles}</div></div>`; d.addEventListener(\"click\", ev => { window.__echoLast = Date.now(); const t = ev.target.closest(\"[data-f]\"), w = ev.target.closest(\"[data-w]\"); if (t) { h.callService(\"input_select\", \"select_option\", {entity_id: CFE, option: t.dataset.f}); window.__echoCFOpen({f: t.dataset.f, w: curW, h: curH}); return; } const hb = ev.target.closest(\"[data-h]\"); if (hb) { h.callService(\"input_boolean\", hb.dataset.h === \"24h\" ? \"turn_on\" : \"turn_off\", {entity_id: \"input_boolean.echo_show_view_clock_24h\"}); window.__echoCFOpen({f: curF, w: curW, h: hb.dataset.h}); return; } if (w) { h.callService(\"input_select\", \"select_option\", {entity_id: CWE, option: w.dataset.w}); window.__echoCFOpen({f: curF, w: w.dataset.w, h: curH}); return; } if (ev.target.closest(\"[data-close]\") || ev.target === d) d.remove(); }); document.body.appendChild(d); }; } const st = (states['sensor.time'] || {}).state || ''; const d = new Date(); if (/^\\d{1,2}:\\d{2}$/.test(st)) { const a = st.split(':'); d.setHours(+a[0], +a[1], 0, 0); } const c24 = (states['input_boolean.echo_show_view_clock_24h'] || {}).state === 'on'; const hh = c24 ? String(d.getHours()).padStart(2,'0') : (d.getHours() % 12 || 12); const mm = String(d.getMinutes()).padStart(2,'0'); const ap = c24 ? '' : (d.getHours() < 12 ? 'AM' : 'PM'); const wi = {'clear-night':'mdi:weather-night','cloudy':'mdi:weather-cloudy','fog':'mdi:weather-fog','hail':'mdi:weather-hail','lightning':'mdi:weather-lightning','lightning-rainy':'mdi:weather-lightning-rainy','partlycloudy':'mdi:weather-partly-cloudy','pouring':'mdi:weather-pouring','rainy':'mdi:weather-rainy','snowy':'mdi:weather-snowy','snowy-rainy':'mdi:weather-snowy-rainy','sunny':'mdi:weather-sunny','windy':'mdi:weather-windy','windy-variant':'mdi:weather-windy-variant','exceptional':'mdi:alert-circle-outline'}; const wn = {'clear-night':'Clear','partlycloudy':'Partly cloudy','lightning-rainy':'Thunderstorms','snowy-rainy':'Sleet','windy-variant':'Windy','exceptional':'Alert'}; const w = states['__WEATHER__'] || {state:'',attributes:{}}; const day = d.toLocaleDateString('en-US',{weekday:'long'}).toUpperCase(); const md = d.toLocaleDateString('en-US',{month:'long', day:'numeric'}).toUpperCase(); const cond = wn[w.state] || (w.state||'').replace(/-/g,' ').replace(/^./, c=>c.toUpperCase()); const t = w.attributes.temperature; return `<div onpointerup=\"window.__echoGoGlance ? window.__echoGoGlance(1) : (window.__echoGoFace && window.__echoGoFace(5))\" style=\"pointer-events:auto;cursor:pointer;display:inline-block;font-size:3.8vh;font-weight:600;letter-spacing:.45vh;opacity:.92;text-shadow:0 2px 10px rgba(0,0,0,.4)\">${day} · ${md}</div><div style=\"container-type:inline-size;width:100%\"><div onpointerdown=\"window.__echoCFDown && window.__echoCFDown(event)\" onpointermove=\"window.__echoCFMove && window.__echoCFMove(event)\" onpointercancel=\"window.__echoCFCancel && window.__echoCFCancel()\" oncontextmenu=\"return false\" onpointerup=\"if (window.__echoCFUp && window.__echoCFUp()) return; window.__echoGoGlance ? window.__echoGoGlance(1) : (window.__echoGoFace && window.__echoGoFace(5))\" style=\"pointer-events:auto;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;${cf.css}text-shadow:0 6px 30px rgba(0,0,0,.35)\">${hh}:${mm}</div></div><div onpointerup=\"window.__echoGoGlance ? window.__echoGoGlance(2) : (window.__echoGoFace && window.__echoGoFace(5))\" style=\"pointer-events:auto;cursor:pointer;display:inline-flex;align-items:center;gap:1.2vh;margin-top:2vh;padding:1.6vh 3vh;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);font-size:3.8vh;font-weight:500\"><ha-icon icon=\"${wi[w.state]||'mdi:weather-cloudy'}\" style=\"--mdc-icon-size:3.6vh\"></ha-icon>${t != null ? Math.round(t) + '°' : ''} <span style=\"opacity:.85;font-weight:400\">${cond}</span></div>`; ]]]"}},{"type":"vertical-stack","cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["timer.echo_show_view_timer_1","timer.echo_show_view_timer_2","timer.echo_show_view_timer_3","input_text.echo_show_view_timer_1_name","input_text.echo_show_view_timer_2_name","input_text.echo_show_view_timer_3_name","input_boolean.echo_show_view_timer_ringing"],"styles":{"card":[{"background":"rgba(12,12,16,.5)"},{"backdrop-filter":"blur(12px) saturate(150%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(150%)"},{"border":"none"},{"box-shadow":"none"},{"padding":"0"},{"width":"100vw"},{"height":"100vh"},{"border-radius":"0"}],"custom_fields":{"t":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"auto"},{"white-space":"normal"}]}},"custom_fields":{"t":"[[[\nconst self = this; window.__echoTmrEl = self;\nconst ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; };\nconst list = ['1','2','3'].map(i => ({i, s: states['timer.echo_show_view_timer_' + i], n: (states['input_text.echo_show_view_timer_' + i + '_name'] || {}).state})).filter(x => x.s && ['active','paused'].includes(x.s.state));\nconst N = list.length;\nif (!N) return '<div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.7);font-size:4vh\">No timers running</div>';\nconst __bw = (self.getBoundingClientRect && self.getBoundingClientRect().width) || 0; const W = __bw > 200 ? __bw : innerWidth, H = innerHeight; const gap = N > 1 ? W * 0.018 : 0; const padX = W * 0.035, padY = H * 0.06;\nconst bw = (W - 2 * padX - gap * (N - 1)) / N, bh = H - 2 * padY - H * 0.04;\nconst total = dur => { const s = ts(dur); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return h ? (h + ' HR' + (m ? ' ' + m + ' MIN' : '')) : m ? (m + ' MIN' + (sec ? ' ' + sec + ' SEC' : '')) : (sec + ' SEC'); };\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\n// tick marks along a rounded rectangle\nconst ticks = (w, hgt) => { const r = Math.min(w, hgt) * 0.17, inset = Math.min(w, hgt) * 0.04; const x0 = inset, y0 = inset, x1 = w - inset, y1 = hgt - inset; const sw = x1 - x0 - 2 * r, sh = y1 - y0 - 2 * r, arc = Math.PI * r / 2;\n  const segs = [ ['l', sw / 2, x0 + r + sw / 2, y0, 1, 0], ['a', arc, x1 - r, y0 + r, -Math.PI / 2], ['l', sh, x1, y0 + r, 0, 1], ['a', arc, x1 - r, y1 - r, 0], ['l', sw, x1 - r, y1, -1, 0], ['a', arc, x0 + r, y1 - r, Math.PI / 2], ['l', sh, x0, y1 - r, 0, -1], ['a', arc, x0 + r, y0 + r, Math.PI], ['l', sw / 2, x0 + r, y0, 1, 0] ];\n  const L = segs.reduce((a, s) => a + s[1], 0); const n = 60; const out = [];\n  for (let k = 0; k < n; k++) { let d = k * L / n; for (const s of segs) { if (d <= s[1] + 1e-6) { let px, py, nx, ny; if (s[0] === 'l') { px = s[2] + s[4] * d; py = s[3] + s[5] * d; nx = -s[5]; ny = s[4]; } else { const a = s[4] + d / r; px = s[2] + r * Math.cos(a); py = s[3] + r * Math.sin(a); nx = -Math.cos(a); ny = -Math.sin(a); } out.push([px, py, nx, ny]); break; } d -= s[1]; } }\n  return out; };\nconst tl = Math.min(bw, bh) * (N === 1 ? 0.075 : 0.07), tw = Math.max(3, Math.min(bw, bh) * (N === 1 ? 0.016 : 0.014));\nconst fsT = N === 1 ? 24 : N === 2 ? 15 : 10.5, fsL = N === 1 ? 4 : N === 2 ? 3.2 : 2.6;\nconst boxes = list.map(x => { const s = x.s; const dur = ts(s.attributes.duration) || 1; const fin = s.state === 'active' && s.attributes.finishes_at ? new Date(s.attributes.finishes_at).getTime() : 0; const rem = s.state === 'paused' ? ts(s.attributes.remaining) : 0;\n  const name = (x.n && x.n !== 'Timer' && x.n !== 'unknown') ? x.n : 'Timer';\n  const lines = ticks(bw, bh).map((p, k) => '<line data-k=\"' + k + '\" x1=\"' + p[0].toFixed(1) + '\" y1=\"' + p[1].toFixed(1) + '\" x2=\"' + (p[0] + p[2] * tl).toFixed(1) + '\" y2=\"' + (p[1] + p[3] * tl).toFixed(1) + '\" stroke-width=\"' + tw.toFixed(1) + '\" stroke-linecap=\"round\" stroke=\"#ff9f0a\"/>').join('');\n  return '<div data-tmr=\"' + x.i + '\" data-fin=\"' + fin + '\" data-rem=\"' + rem + '\" data-dur=\"' + dur + '\" onpointerup=\"window.__echoTmrTap && window.__echoTmrTap(\\'' + x.i + '\\')\" style=\"position:relative;width:' + bw + 'px;height:' + bh + 'px;flex:none;cursor:pointer\">'\n    + '<svg width=\"' + bw + '\" height=\"' + bh + '\" style=\"position:absolute;inset:0;overflow:visible\">' + lines + '</svg>'\n    + '<div style=\"position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center\">'\n    + '<div class=\"tt\" style=\"font-size:' + fsT + 'vh;font-weight:500;line-height:1;letter-spacing:-.1vh;font-variant-numeric:tabular-nums;color:white' + (s.state === 'paused' ? ';opacity:.55' : '') + '\">--:--</div>'\n    + '<div style=\"margin-top:' + (N === 1 ? 1.4 : 1) + 'vh;font-size:' + fsL + 'vh;font-weight:600;letter-spacing:.25vh;color:#ff9f0a;max-width:' + (bw * 0.8) + 'px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(name.toUpperCase()) + ' · ' + total(s.attributes.duration) + (s.state === 'paused' ? ' · PAUSED' : '') + '</div>'\n    + '<div class=\"ctl\" style=\"display:none;gap:' + (N === 1 ? 2.4 : 1.4) + 'vh;margin-top:' + (N === 1 ? 3 : 2) + 'vh\">'\n    + [['act', s.state === 'active' ? 'mdi:pause' : 'mdi:play'], ['add', 'mdi:plus-circle-outline'], ['cancel', 'mdi:close']].map(b => '<div onpointerup=\"event.stopPropagation(); window.__echoTmrCmd && window.__echoTmrCmd(\\'' + x.i + '\\',\\'' + b[0] + '\\')\" style=\"width:' + (N === 3 ? 7 : 8.5) + 'vh;height:' + (N === 3 ? 7 : 8.5) + 'vh;border-radius:50%;display:flex;align-items:center;justify-content:center;background:' + (b[0] === 'cancel' ? 'rgba(255,90,80,.6)' : 'rgba(255,255,255,.18)') + ';border:1px solid rgba(255,255,255,.25)\"><ha-icon icon=\"' + b[1] + '\" style=\"--mdc-icon-size:' + (N === 3 ? 3.6 : 4.4) + 'vh;color:white;display:flex\"></ha-icon></div>').join('')\n    + '</div></div></div>'; }).join('');\nif (window.__echoTmrTick !== \"__DASH__\") { window.__echoTmrTick = \"__DASH__\";\n  const fmt = sec => { sec = Math.max(0, Math.ceil(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return h ? h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') : m + ':' + String(s).padStart(2, '0'); };\n  const upd = () => { try { const el = window.__echoTmrEl; const root = el && el.shadowRoot; if (!root) return; root.querySelectorAll('[data-tmr]').forEach(b => { const fin = +b.dataset.fin, dur = +b.dataset.dur || 1; const left = fin ? (fin - Date.now()) / 1000 : +b.dataset.rem; const tt = b.querySelector('.tt'); if (tt) tt.textContent = fmt(left); const frac = Math.max(0, Math.min(1, left / dur)); const lines = b.querySelectorAll('line'); const n = lines.length; const gone = Math.round((1 - frac) * n);\n      lines.forEach((ln, k) => { const o = k < gone ? 0.13 : (k < gone + 6 ? 0.35 + 0.65 * (k - gone + 1) / 7 : 1); ln.setAttribute('stroke-opacity', o.toFixed(2)); ln.setAttribute('stroke', k < gone ? '#ffffff' : '#ff9f0a'); }); }); } catch (e) {} };\n  window.__echoTmrUpd = upd; setInterval(upd, 1000);\n  window.__echoTmrTap = (i) => { if (window.__echoMoved) return; const root = window.__echoTmrEl && window.__echoTmrEl.shadowRoot; if (!root) return; const b = root.querySelector('[data-tmr=\"' + i + '\"] .ctl'); if (!b) return; const open = b.style.display !== 'flex'; root.querySelectorAll('[data-tmr] .ctl').forEach(c => { c.style.display = 'none'; }); b.style.display = open ? 'flex' : 'none'; clearTimeout(window.__echoTmrCtlT); if (open) window.__echoTmrCtlT = setTimeout(() => { b.style.display = 'none'; }, 6000); window.__echoLast = Date.now(); };\n  window.__echoTmrCmd = (i, c) => { if (window.__echoMoved) return; const hs = document.querySelector('home-assistant').hass; const e = 'timer.echo_show_view_timer_' + i; const st = (hs.states[e] || {}).state;\n    if (c === 'act') hs.callService('timer', st === 'active' ? 'pause' : 'start', {entity_id: e}); else if (c === 'add') hs.callService('timer', 'change', {entity_id: e, duration: '00:01:00'}); else if (c === 'cancel') hs.callService('timer', 'cancel', {entity_id: e}); window.__echoLast = Date.now(); };\n}\nsetTimeout(() => window.__echoTmrUpd && window.__echoTmrUpd(), 0);\nreturn '<div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:' + gap + 'px;padding-bottom:' + (H * 0.04) + 'px;box-sizing:border-box;font-family:-apple-system,\\'SF Pro Display\\',\\'Helvetica Neue\\',Roboto,sans-serif\">' + boxes + '</div>';\n]]]"}}],"card_mod":{"style":"#root { height:100vh; }"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["input_text.echo_show_view_cameras","input_select.echo_show_view_camera_layout"],"tap_action":{"action":"none"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"height":"100vh"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"relative"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"}],"custom_fields":{"lbl":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"none"}],"panel":[{"position":"absolute"},{"top":"9vh"},{"left":"7%"},{"right":"7%"},{"bottom":"12vh"},{"border-radius":"36px"},{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"pointer-events":"none"}],"c1":[{"position":"absolute"},{"left":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 0 < n ? R[n][0] : [0, 0, 1, 1]; const g = 1.2; return `calc(7% + 1.4vh + (86% - 2.8vh) * ${r[0]} + ${r[0] > 0 ? g / 2 : 0}vh)`; ]]]"},{"top":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 0 < n ? R[n][0] : [0, 0, 1, 1]; const g = 1.2; return `calc(10.4vh + 76.2vh * ${r[1]} + ${r[1] > 0 ? g / 2 : 0}vh)`; ]]]"},{"width":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 0 < n ? R[n][0] : [0, 0, 1, 1]; const g = 1.2; return `calc((86% - 2.8vh) * ${r[2]} - ${(r[0] > 0 ? g / 2 : 0) + (r[0] + r[2] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"height":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 0 < n ? R[n][0] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"--echo-cam-h":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 0 < n ? R[n][0] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"display":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[0] || ''; const ok = 0 < n && /^camera\\./.test(e) && !!states[e]; return ok ? 'block' : 'none'; ]]]"},{"border-radius":"22px"},{"overflow":"hidden"}],"c2":[{"position":"absolute"},{"left":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 1 < n ? R[n][1] : [0, 0, 1, 1]; const g = 1.2; return `calc(7% + 1.4vh + (86% - 2.8vh) * ${r[0]} + ${r[0] > 0 ? g / 2 : 0}vh)`; ]]]"},{"top":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 1 < n ? R[n][1] : [0, 0, 1, 1]; const g = 1.2; return `calc(10.4vh + 76.2vh * ${r[1]} + ${r[1] > 0 ? g / 2 : 0}vh)`; ]]]"},{"width":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 1 < n ? R[n][1] : [0, 0, 1, 1]; const g = 1.2; return `calc((86% - 2.8vh) * ${r[2]} - ${(r[0] > 0 ? g / 2 : 0) + (r[0] + r[2] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"height":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 1 < n ? R[n][1] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"--echo-cam-h":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 1 < n ? R[n][1] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"display":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[1] || ''; const ok = 1 < n && /^camera\\./.test(e) && !!states[e]; return ok ? 'block' : 'none'; ]]]"},{"border-radius":"22px"},{"overflow":"hidden"}],"c3":[{"position":"absolute"},{"left":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 2 < n ? R[n][2] : [0, 0, 1, 1]; const g = 1.2; return `calc(7% + 1.4vh + (86% - 2.8vh) * ${r[0]} + ${r[0] > 0 ? g / 2 : 0}vh)`; ]]]"},{"top":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 2 < n ? R[n][2] : [0, 0, 1, 1]; const g = 1.2; return `calc(10.4vh + 76.2vh * ${r[1]} + ${r[1] > 0 ? g / 2 : 0}vh)`; ]]]"},{"width":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 2 < n ? R[n][2] : [0, 0, 1, 1]; const g = 1.2; return `calc((86% - 2.8vh) * ${r[2]} - ${(r[0] > 0 ? g / 2 : 0) + (r[0] + r[2] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"height":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 2 < n ? R[n][2] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"--echo-cam-h":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 2 < n ? R[n][2] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"display":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[2] || ''; const ok = 2 < n && /^camera\\./.test(e) && !!states[e]; return ok ? 'block' : 'none'; ]]]"},{"border-radius":"22px"},{"overflow":"hidden"}],"c4":[{"position":"absolute"},{"left":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 3 < n ? R[n][3] : [0, 0, 1, 1]; const g = 1.2; return `calc(7% + 1.4vh + (86% - 2.8vh) * ${r[0]} + ${r[0] > 0 ? g / 2 : 0}vh)`; ]]]"},{"top":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 3 < n ? R[n][3] : [0, 0, 1, 1]; const g = 1.2; return `calc(10.4vh + 76.2vh * ${r[1]} + ${r[1] > 0 ? g / 2 : 0}vh)`; ]]]"},{"width":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 3 < n ? R[n][3] : [0, 0, 1, 1]; const g = 1.2; return `calc((86% - 2.8vh) * ${r[2]} - ${(r[0] > 0 ? g / 2 : 0) + (r[0] + r[2] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"height":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 3 < n ? R[n][3] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"--echo-cam-h":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const r = 3 < n ? R[n][3] : [0, 0, 1, 1]; const g = 1.2; return `calc(76.2vh * ${r[3]} - ${(r[1] > 0 ? g / 2 : 0) + (r[1] + r[3] < 1 ? g / 2 : 0)}vh)`; ]]]"},{"display":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[3] || ''; const ok = 3 < n && /^camera\\./.test(e) && !!states[e]; return ok ? 'block' : 'none'; ]]]"},{"border-radius":"22px"},{"overflow":"hidden"}],"ov":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"none"},{"z-index":"5"}]}},"custom_fields":{"lbl":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[0] || ''; let t = 'CAMERAS'; if (n === 1 && /^camera\\./.test(e) && states[e] && window.__echoCamNm) t = window.__echoCamNm(states, e).toUpperCase(); else if (n === 1) t = 'CAMERA'; return `<div style=\"position:absolute;top:3.2vh;left:3%;font-size:1.9vh;font-weight:700;letter-spacing:.35vh;opacity:.85;text-shadow:0 1px 8px rgba(0,0,0,.45)\">${t}</div>`; ]]]","panel":"<div></div>","c1":{"card":{"type":"picture-entity","entity":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[0] || ''; const ok = 0 < n && /^camera\\./.test(e) && !!states[e]; return ok ? e : 'camera.none'; ]]]","camera_view":"live","fit_mode":"cover","show_name":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { border-radius: 22px !important; overflow:hidden; border:none !important; box-shadow:none !important; height: var(--echo-cam-h, 76.2vh); } hui-image { height:100% !important; display:block; }","hui-image $":"div, ha-camera-stream { height:100% !important; }","hui-image $ ha-camera-stream $":"img, video, ha-hls-player, ha-web-rtc-player { width:100% !important; height:100% !important; object-fit:cover !important; display:block; }","hui-image $ ha-camera-stream $ ha-web-rtc-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }","hui-image $ ha-camera-stream $ ha-hls-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }"}}}},"c2":{"card":{"type":"picture-entity","entity":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[1] || ''; const ok = 1 < n && /^camera\\./.test(e) && !!states[e]; return ok ? e : 'camera.none'; ]]]","camera_view":"live","fit_mode":"cover","show_name":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { border-radius: 22px !important; overflow:hidden; border:none !important; box-shadow:none !important; height: var(--echo-cam-h, 76.2vh); } hui-image { height:100% !important; display:block; }","hui-image $":"div, ha-camera-stream { height:100% !important; }","hui-image $ ha-camera-stream $":"img, video, ha-hls-player, ha-web-rtc-player { width:100% !important; height:100% !important; object-fit:cover !important; display:block; }","hui-image $ ha-camera-stream $ ha-web-rtc-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }","hui-image $ ha-camera-stream $ ha-hls-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }"}}}},"c3":{"card":{"type":"picture-entity","entity":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[2] || ''; const ok = 2 < n && /^camera\\./.test(e) && !!states[e]; return ok ? e : 'camera.none'; ]]]","camera_view":"live","fit_mode":"cover","show_name":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { border-radius: 22px !important; overflow:hidden; border:none !important; box-shadow:none !important; height: var(--echo-cam-h, 76.2vh); } hui-image { height:100% !important; display:block; }","hui-image $":"div, ha-camera-stream { height:100% !important; }","hui-image $ ha-camera-stream $":"img, video, ha-hls-player, ha-web-rtc-player { width:100% !important; height:100% !important; object-fit:cover !important; display:block; }","hui-image $ ha-camera-stream $ ha-web-rtc-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }","hui-image $ ha-camera-stream $ ha-hls-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }"}}}},"c4":{"card":{"type":"picture-entity","entity":"[[[ const v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const e = L[3] || ''; const ok = 3 < n && /^camera\\./.test(e) && !!states[e]; return ok ? e : 'camera.none'; ]]]","camera_view":"live","fit_mode":"cover","show_name":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { border-radius: 22px !important; overflow:hidden; border:none !important; box-shadow:none !important; height: var(--echo-cam-h, 76.2vh); } hui-image { height:100% !important; display:block; }","hui-image $":"div, ha-camera-stream { height:100% !important; }","hui-image $ ha-camera-stream $":"img, video, ha-hls-player, ha-web-rtc-player { width:100% !important; height:100% !important; object-fit:cover !important; display:block; }","hui-image $ ha-camera-stream $ ha-web-rtc-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }","hui-image $ ha-camera-stream $ ha-hls-player $":"video { width:100% !important; height:100% !important; object-fit:cover !important; }"}}}},"ov":"[[[ if (window.__echoCamP !== \"3@__DASH__\") { window.__echoCamP = \"3@__DASH__\";\n  const CE = 'input_text.echo_show_view_cameras', LE = 'input_select.echo_show_view_camera_layout', DEF = '__CAMERA__';\n  const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]};\n  const nm = (st, e) => { const s = st[e]; let w = String((s && s.attributes.friendly_name) || (e.split('.')[1] || '')).split(' ').filter(x => x); if (w.length > 1 && /^[a-z0-9_]+$/.test(w[0])) w = w.slice(1); for (let k = Math.floor(w.length / 2); k >= 1; k--) { if (w.slice(-k).join(' ') === w.slice(-2 * k, -k).join(' ')) { w = w.slice(0, -k); break; } } return w.join(' '); };\n  const cur = (st) => { const v = (st[CE] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : [DEF]; while (L.length < 4) L.push(''); const n = Math.min(4, Math.max(1, parseInt((st[LE] || {}).state) || 1)); return {L: L.slice(0, 4).map(e => /^camera\\./.test(e) && e !== 'camera.none' ? e : ''), n}; };\n  window.__echoCamNm = nm; window.__echoCamCur = cur; window.__echoCamR = R;\n  const LP = {t: 0, x: 0, y: 0, fired: 0};\n  window.__echoCamDown = (e) => { clearTimeout(LP.t); LP.fired = 0; LP.x = e.clientX; LP.y = e.clientY; LP.t = setTimeout(() => { LP.fired = 1; window.__echoCamOpen(); }, 700); };\n  window.__echoCamMove = (e) => { if (Math.abs(e.clientX - LP.x) > 12 || Math.abs(e.clientY - LP.y) > 12) clearTimeout(LP.t); };\n  window.__echoCamCancel = () => clearTimeout(LP.t);\n  window.__echoCamOpen = (o) => {\n    o = o || {}; const h = document.querySelector('home-assistant').hass; const st = h.states; const c = cur(st);\n    const L = o.L || c.L, n = o.n || c.n; let sel = o.sel !== undefined ? o.sel : 0; if (sel >= n) sel = 0;\n    const save = (L2, n2) => { h.callService('input_text', 'set_value', {entity_id: CE, value: L2.slice(0, 4).join(',')}); if (n2 !== c.n) h.callService('input_select', 'select_option', {entity_id: LE, option: String(n2)}); };\n    const on = '2px solid #ff9f0a;background:rgba(255,159,10,.16)', off = '1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08)';\n    let d = document.getElementById('echoCamPick'); if (d) d.remove(); d = document.createElement('div'); d.id = 'echoCamPick';\n    d.setAttribute('style', 'position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;color:white;font-family:-apple-system, Roboto, sans-serif');\n    ['touchstart', 'touchmove'].forEach(t => d.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));\n    const icon = (k) => `<svg viewBox=\"0 0 30 20\" style=\"width:4.4vh;height:2.9vh;display:block\">${R[k].map(r => `<rect x=\"${r[0] * 30 + (r[0] ? 1 : 0)}\" y=\"${r[1] * 20 + (r[1] ? 1 : 0)}\" width=\"${r[2] * 30 - (r[0] ? 1 : 0) - (r[0] + r[2] < 1 ? 1 : 0)}\" height=\"${r[3] * 20 - (r[1] ? 1 : 0) - (r[1] + r[3] < 1 ? 1 : 0)}\" rx=\"2\" fill=\"currentColor\"/>`).join('')}</svg>`;\n    const lbtn = [1, 2, 3, 4].map(k => `<div data-n=\"${k}\" style=\"padding:1vh 1.6vh;border-radius:14px;cursor:pointer;border:${k === n ? on : off}\">${icon(k)}</div>`).join('');\n    const slots = R[n].map((r, i) => `<div data-s=\"${i}\" style=\"position:absolute;left:calc(${r[0] * 100}% + ${r[0] ? 4 : 0}px);top:calc(${r[1] * 100}% + ${r[1] ? 4 : 0}px);width:calc(${r[2] * 100}% - ${(r[0] ? 4 : 0) + (r[0] + r[2] < 1 ? 4 : 0)}px);height:calc(${r[3] * 100}% - ${(r[1] ? 4 : 0) + (r[1] + r[3] < 1 ? 4 : 0)}px);box-sizing:border-box;border-radius:14px;border:${i === sel ? on : off};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:.8vh;cursor:pointer\"><div style=\"font-size:3vh;font-weight:800;opacity:.9\">${i + 1}</div><div style=\"font-size:1.7vh;opacity:.85;margin-top:.4vh;line-height:1.2\">${L[i] ? nm(st, L[i]) : 'Empty'}</div></div>`).join('');\n    const AL = '__CAMERA_CHOICES__'.split(',').map(x => x.trim()).filter(x => /^camera\\./.test(x) && st[x]); const cams = (AL.length ? AL : Object.keys(st).filter(e => e.startsWith('camera.'))).sort((a, b) => nm(st, a).localeCompare(nm(st, b)));\n    const list = [''].concat(cams).map(e => { const u = e && st[e].state === 'unavailable'; const here = L[sel] === e; return `<div data-c=\"${e}\" style=\"padding:1.3vh 1.8vh;border-radius:14px;cursor:pointer;border:${here ? on : off};opacity:${u ? .45 : 1};font-size:2vh;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${e ? nm(st, e) : 'None'}${u ? ' <span style=\"font-weight:400;opacity:.8\">(offline)</span>' : ''}</div>`; }).join('');\n    d.innerHTML = `<div style=\"width:min(94vw, 1150px);height:min(88vh, 640px);display:flex;flex-direction:column;background:rgba(28,28,32,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:3vh;box-sizing:border-box;box-shadow:0 20px 60px rgba(0,0,0,.5)\"><div style=\"display:flex;align-items:center;gap:1.2vh;margin-bottom:2.2vh\"><div style=\"font-size:3.6vh;font-weight:700;flex:1\">Cameras</div>${lbtn}<div data-close style=\"margin-left:1.6vh;padding:1.2vh 3vh;border-radius:999px;background:rgba(255,255,255,.92);color:#111;font-size:2.2vh;font-weight:700;cursor:pointer\">Done</div></div><div style=\"flex:1;display:flex;gap:2.4vh;min-height:0\"><div style=\"flex:0 0 46%;display:flex;flex-direction:column\"><div style=\"font-size:1.8vh;opacity:.7;margin-bottom:1vh\">Tap a spot, then pick a camera</div><div style=\"position:relative;flex:1\">${slots}</div></div><div data-list style=\"flex:1;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:1vh;align-content:start;padding-right:.6vh\">${list}</div></div></div>`;\n    d.addEventListener('click', ev => {\n      window.__echoLast = Date.now();\n      const a = ev.target.closest('[data-n]'), s = ev.target.closest('[data-s]'), cm = ev.target.closest('[data-c]');\n      if (a) { const n2 = +a.dataset.n; let L2 = L.slice(); if (n2 > 1) { const used = new Set(L2.filter(x => x)); const free = cams.filter(e => !used.has(e) && st[e].state !== 'unavailable'); for (let i = 0; i < n2; i++) if (!L2[i] && free.length) L2[i] = free.shift(); } save(L2, n2); window.__echoCamOpen({L: L2, n: n2, sel: 0}); return; }\n      if (s) { window.__echoCamOpen({L, n, sel: +s.dataset.s}); return; }\n      if (cm) { const L2 = L.slice(); L2[sel] = cm.dataset.c; save(L2, n); window.__echoCamOpen({L: L2, n, sel: sel + 1 < n ? sel + 1 : sel}); return; }\n      if (ev.target.closest('[data-close]') || ev.target === d) d.remove();\n    });\n    document.body.appendChild(d);\n    if (o.scroll) { const ls = d.querySelector('[data-list]'); if (ls) ls.scrollTop = o.scroll; }\n  };\n}\nconst v = (states['input_text.echo_show_view_cameras'] || {}).state; const L = (v && v !== 'unknown' && v !== 'unavailable') ? v.split(',').map(x => x.trim()) : ['__CAMERA__']; const n = Math.min(4, Math.max(1, parseInt((states['input_select.echo_show_view_camera_layout'] || {}).state) || 1)); const R = {1: [[0, 0, 1, 1]], 2: [[0, 0, .5, 1], [.5, 0, .5, 1]], 3: [[0, 0, .6, 1], [.6, 0, .4, .5], [.6, .5, .4, .5]], 4: [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]}; const nm = window.__echoCamNm; const out = []; for (let i = 0; i < n; i++) { const r = R[n][i]; const e = L[i] || ''; const ok = /^camera\\./.test(e) && !!states[e]; const box = `left:calc(${r[0] * 100}% + ${r[0] ? 0.6 : 0}vh);top:calc(${r[1] * 100}% + ${r[1] ? 0.6 : 0}vh);width:calc(${r[2] * 100}% - ${(r[0] ? 0.6 : 0) + (r[0] + r[2] < 1 ? 0.6 : 0)}vh);height:calc(${r[3] * 100}% - ${(r[1] ? 0.6 : 0) + (r[1] + r[3] < 1 ? 0.6 : 0)}vh)`; if (!ok) out.push(`<div style=\"position:absolute;${box};box-sizing:border-box;border:2px dashed rgba(255,255,255,.35);border-radius:22px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:2.2vh;opacity:.8;padding:2vh\">Hold to choose a camera</div>`); else if (n > 1 && nm) out.push(`<div style=\"position:absolute;${box};pointer-events:none\"><div style=\"position:absolute;left:1.2vh;bottom:1.2vh;padding:.5vh 1.2vh;border-radius:999px;background:rgba(0,0,0,.45);font-size:1.6vh;font-weight:700;letter-spacing:.1vh\">${nm(states, e)}</div></div>`); } return `<div onpointerdown=\"window.__echoCamDown && window.__echoCamDown(event)\" onpointermove=\"window.__echoCamMove && window.__echoCamMove(event)\" onpointerup=\"window.__echoCamCancel && window.__echoCamCancel()\" onpointercancel=\"window.__echoCamCancel && window.__echoCamCancel()\" oncontextmenu=\"return false\" style=\"position:absolute;top:9vh;left:7%;right:7%;bottom:12vh;padding:1.4vh;pointer-events:auto;box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none\"><div style=\"position:relative;width:100%;height:100%\">${out.join('')}</div></div>`; ]]]"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume"],"tap_action":{"action":"none"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"height":"100vh"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"relative"}],"custom_fields":{"np":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"auto"}]}},"custom_fields":{"np":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nconst P = '__MA_PLAYER__', VOL = 'number.__VACA___music_volume';\nwindow.__echoNp = (svc) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('media_player', svc, {entity_id: '__MA_PLAYER__'});\nwindow.__echoVol = (v) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: Number(v)});\nwindow.__echoVolStep = (d) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const s = h.states['number.__VACA___music_volume']; if (!s) return h.callService('media_player', d > 0 ? 'volume_up' : 'volume_down', {entity_id: '__MA_PLAYER__'}); const mx = Number(s.attributes.max || 15); h.callService('number','set_value',{entity_id:'number.__VACA___music_volume', value: Math.max(0, Math.min(mx, (Number(s.state)||0) + d))}); };\nwindow.__echoGo = (p) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const rep = m => h.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: String(m).slice(0,250)}).catch(()=>{}); try { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:false}, bubbles:true, composed:true})); rep('GO frontend ' + p + ' now=' + location.pathname); } catch (e) { rep('GO fe err ' + e); } setTimeout(() => { if (location.pathname !== p || !document.querySelector('home-assistant')) {} ; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:p, revert_timeout:0}).then(() => rep('GO va ok ' + p)).catch(e => rep('GO va err ' + (e && (e.message || e.code)))); }, 600); };\n__SONOS_JS__window.__echoTrackStart = window.__echoTrackStart || {}; window.__echoTrackLookup = (eid, title) => { const key = eid + '|' + title; if (window.__echoTrackStart[key] !== undefined) return; window.__echoTrackStart[key] = null; try { const h = document.querySelector('home-assistant').hass; h.connection.sendMessagePromise({type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [eid], minimal_response: false, no_attributes: false, significant_changes_only: false}).then(r => { const rows = (r && r[eid]) || []; let start = null; for (let i = rows.length - 1; i >= 0; i--) { const a = rows[i].a || {}; if (a.media_title === title) start = (rows[i].lu || rows[i].lc) * 1000; else if (a.media_title !== undefined) break; } window.__echoTrackStart[key] = start || Date.now(); }).catch(() => { window.__echoTrackStart[key] = Date.now(); }); } catch (x) { window.__echoTrackStart[key] = Date.now(); } }; window.__echoProgHtml = (s, root, mini) => { try { if (root) { (window.__echoProgRoots = window.__echoProgRoots || new Set()).add(root.shadowRoot || root); } } catch (x) {} const a = (s && s.attributes) || {}; const dur = Number(a.media_duration) || 0; if (!dur || !['playing', 'paused'].includes(s.state)) return ''; let pos = Number(a.media_position) || 0, at = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now(), key = ''; if (a.media_position == null || (pos <= 1 && dur > 30 && !a.media_position_updated_at)) { key = s.entity_id + '|' + (a.media_title || ''); window.__echoTrackLookup(s.entity_id, a.media_title || ''); pos = 0; at = window.__echoTrackStart[key] || Date.now(); } const bar = '<div style=\"height:' + (mini ? '.5vh' : '.9vh') + ';border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;' + (mini ? 'flex:1;min-width:4vh' : '') + '\"><div class=\"pf\" style=\"height:100%;width:0;background:rgba(255,255,255,.92);border-radius:999px\"></div></div>'; const data = ' data-prog=\"1\" data-key=\"' + key.replace(/\"/g, '') + '\" data-dur=\"' + dur + '\" data-pos=\"' + pos + '\" data-at=\"' + at + '\" data-play=\"' + (s.state === 'playing' ? 1 : 0) + '\"'; if (mini) return '<div' + data + ' style=\"display:flex;align-items:center;gap:1vh;margin-top:.5vh;font-size:1.6vh;opacity:.85;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span>' + bar + '<span class=\"pr\"></span></div>'; return '<div' + data + ' style=\"margin-top:2vh\"><div>' + bar + '</div><div style=\"display:flex;justify-content:space-between;font-size:1.9vh;opacity:.8;margin-top:.7vh;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span><span class=\"pr\"></span></div></div>'; }; if (window.__echoProgT2 !== \"__DASH__\") { window.__echoProgT2 = \"__DASH__\"; clearInterval(window.__echoProgT); window.__echoProgT = setInterval(() => { const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }; (window.__echoProgRoots || new Set()).forEach(r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('[data-prog]').forEach(el => { const k = el.dataset.key; const at = k && window.__echoTrackStart[k] ? window.__echoTrackStart[k] : +el.dataset.at; const dur = +el.dataset.dur, pos = Math.min(dur, +el.dataset.pos + (el.dataset.play === '1' ? (Date.now() - at) / 1000 : 0)); const f = el.querySelector('.pf'), e = el.querySelector('.pe'), q = el.querySelector('.pr'); if (f) f.style.width = (dur ? pos / dur * 100 : 0).toFixed(2) + '%'; if (e) e.textContent = fmt(pos); if (q) q.textContent = '-' + fmt(dur - pos); }); }); }, 1000); } window.__echoTarget = __TARGET_FN__; const __T = window.__echoTarget(states); window.__echoNp = (svc) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; return h.callService('media_player', svc, {entity_id: window.__echoTarget(h.states)}); }; window.__echoVolTarget = (st) => { const t = window.__echoTarget(st); if (t === '__MA_PLAYER__') return t; return window.__echoSonosCo ? window.__echoSonosCo(st) : t; }; window.__echoVolInfo = (st) => { const t = window.__echoVolTarget(st); const pd = window.__echoVolP; let r; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) { const n = st['number.__VACA___music_volume'] || {state:'0', attributes:{}}; r = {t: t, v: Number(n.state) || 0, max: Number(n.attributes.max || 15), min: 0, step: 1}; } else { const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); const avg = gm.length ? gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length : 0; r = {t: t, v: Math.round(avg * 100), max: 100, min: 0, step: 2}; } if (pd && pd.t === t && Date.now() - pd.at < 2500) r.v = pd.v; return r; }; window.__echoVol = (v) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; const st = h.states; const i = window.__echoVolInfo(st); const t = i.t; v = Math.max(i.min, Math.min(i.max, Math.round(Number(v)))); window.__echoVolP = {t: t, v: v, at: Date.now()}; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) return h.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: v}); const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); if (gm.length < 2) return h.callService('media_player', 'volume_set', {entity_id: t, volume_level: v / 100}); const avg = gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length; const dv = v / 100 - avg; return Promise.all(gm.map(m => h.callService('media_player', 'volume_set', {entity_id: m, volume_level: Math.max(0, Math.min(1, Math.round(((Number(st[m].attributes.volume_level) || 0) + dv) * 100) / 100))}))); }; window.__echoVolStep = (d) => { if (window.__echoMoved) return; const i = window.__echoVolInfo(document.querySelector('home-assistant').hass.states); window.__echoVol(i.v + d * i.step); }; const s = states[__T] || {state:'off', attributes:{}}; const a = s.attributes; const on = ['playing','paused'].includes(s.state) || (s.state === 'idle' && !!(a.media_title || a.entity_picture) && Date.now() - new Date(s.last_changed).getTime() < 1800000); const noSkip = !String(a.media_content_id || '').startsWith('x-sonos') && (String(a.media_content_id || '').toLowerCase().includes('pandora') || ['p-cdn.', 'pandora.com'].some(k => String(a.entity_picture || '').includes(k)));\nconst __vi = window.__echoVolInfo(states); const v = {state: String(__vi.v), attributes: {max: __vi.max, min: __vi.min}}; const vmax = __vi.max, vmin = __vi.min, vv = __vi.v;\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst cl = n => 'display:-webkit-box;-webkit-line-clamp:' + n + ';-webkit-box-orient:vertical;overflow:hidden';\nconst btn = (icon, onclick, big) => '<div onpointerup=\"' + onclick + '\" style=\"width:' + (big ? '10vh' : '8vh') + ';height:' + (big ? '10vh' : '8vh') + ';border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;background:' + (big ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.16)') + ';border:1px solid rgba(255,255,255,' + (big ? '0' : '.2') + ')\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (big ? '5.4vh' : '4vh') + ';color:' + (big ? '#111' : 'white') + '\"></ha-icon></div>';\nconst art = on && a.entity_picture ? '<img src=\"' + esc(a.entity_picture) + '\" style=\"height:100%;aspect-ratio:1/1;max-width:48%;object-fit:cover;border-radius:28px;box-shadow:0 16px 44px rgba(0,0,0,.5);display:block;flex:none\">' : '<div style=\"height:100%;aspect-ratio:1/1;max-width:48%;border-radius:28px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;flex:none\"><ha-icon icon=\"mdi:music-note\" style=\"--mdc-icon-size:18vh;color:rgba(255,255,255,.6)\"></ha-icon></div>'; const info = on ? '<div style=\"font-size:2vh;letter-spacing:.3vh;opacity:.7;font-weight:700\">' + (s.state === 'playing' ? 'NOW PLAYING' : 'PAUSED') + '</div><div style=\"font-size:6vh;font-weight:800;line-height:1.08;margin-top:1vh;' + cl(2) + '\">' + esc(a.media_title) + '</div><div style=\"font-size:3.4vh;opacity:.85;margin-top:.8vh;' + cl(1) + '\">' + esc(a.media_artist) + '</div>' + window.__echoProgHtml(s, this) : '<div style=\"font-size:5vh;font-weight:800\">Nothing playing</div><div style=\"font-size:2.8vh;opacity:.75;margin-top:1vh\">Say \"play some music\" or open the Library</div>';\nconst bb = (icon, onclick, sz, pri) => '<div onpointerup=\"' + onclick + '\" style=\"width:' + sz + 'vh;height:' + sz + 'vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;background:' + (pri ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.16)') + ';border:1px solid rgba(255,255,255,' + (pri ? '0' : '.22') + ')\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (sz * 0.55).toFixed(1) + 'vh;color:' + (pri ? '#111' : 'white') + '\"></ha-icon></div>'; const skp = (icon, svc) => noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + bb(icon, '', 11) + '</div>' : bb(icon, \"window.__echoNp('\" + svc + \"')\", 11); const controls = '<div style=\"display:flex;align-items:center;justify-content:center;gap:4.5vh;margin-top:3.4vh\">' + skp('mdi:skip-previous', 'media_previous_track') + bb(s.state === 'playing' ? 'mdi:pause' : 'mdi:play', \"window.__echoNp('media_play_pause')\", 15, true) + skp('mdi:skip-next', 'media_next_track') + '</div>';\nwindow.__echoVolBar = (e, el) => { if (window.__echoMoved) return; const r = el.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); window.__echoVol(Math.round(vmin + f * (vmax - vmin))); };\nconst pct = vmax > vmin ? Math.round((vv - vmin) / (vmax - vmin) * 100) : 0;\nconst vol = '<div style=\"display:flex;align-items:center;gap:1.6vh;margin-top:3.2vh\">' + btn('mdi:volume-minus', 'window.__echoVolStep(-1)') + '<div onpointerup=\"window.__echoVolBar(event, this)\" style=\"flex:1;height:6.4vh;border-radius:999px;background:rgba(255,255,255,.18);position:relative;overflow:hidden;cursor:pointer\"><div style=\"position:absolute;left:0;top:0;bottom:0;width:' + pct + '%;background:rgba(255,255,255,.92);border-radius:999px\"></div><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:1vh;font-size:2.4vh;font-weight:700;color:' + (pct > 55 ? '#111' : 'white') + '\"><ha-icon icon=\"mdi:volume-high\" style=\"--mdc-icon-size:2.8vh\"></ha-icon>' + vv + '</div></div>' + btn('mdi:volume-plus', 'window.__echoVolStep(1)') + '</div>'; const pl = (icon, label, onclick) => '<div onpointerup=\"' + onclick + '\" style=\"flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:1.2vh;height:7.4vh;padding:0 2vh;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);font-size:2.5vh;font-weight:700;cursor:pointer;white-space:nowrap;overflow:hidden;box-sizing:border-box\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:3.6vh;flex:none\"></ha-icon><span style=\"overflow:hidden;text-overflow:ellipsis\">' + label + '</span></div>'; const pills = '<div style=\"display:flex;gap:1.6vh;margin-top:2.6vh\">' + (window.__echoSpkOpen ? pl('mdi:speaker-multiple', 'Speakers' + (window.__echoSpkLabel ? ' &middot; ' + esc(window.__echoSpkLabel(states)) : ''), 'window.__echoSpkOpen()') : '') + pl('mdi:music-box-multiple-outline', 'Library', \"window.__echoGo('/__DASH__/library')\") + '</div>'; return '<div style=\"position:absolute;top:5vh;bottom:8vh;left:calc(3vw + 9vh);right:3vw;' + 'background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);' + 'border-radius:36px;padding:4vh;box-sizing:border-box;display:flex;align-items:center;gap:4.5vh;font-family:-apple-system, Helvetica Neue, Roboto, sans-serif;color:white;text-align:left\">' + art + '<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center\">' + info + controls + vol + pills + '</div></div>';\n]]]"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["__WEATHER__","sensor.time","input_select.echo_show_view_clock_font","input_select.echo_show_view_clock_weight"],"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"height":"100vh"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"relative"},{"color":"white"}],"custom_fields":{"g":[{"position":"absolute"},{"top":"0"},{"left":"0"},{"right":"0"},{"bottom":"0"},{"pointer-events":"auto"},{"touch-action":"pan-x"}]}},"custom_fields":{"g":"[[[\nif (window.__critV !== 3) { window.__critV = 3; (() => {\nconst SEL = 'input_select.echo_show_view_characters';\nlet uid = 0;\nconst hx = (h, a) => { const n = parseInt(h.slice(1), 16); const f = c => Math.max(0, Math.min(255, Math.round(c + (a > 0 ? (255 - c) * a : c * a)))); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };\nconst INK = window.__critInk !== false; const LW = 2;\nconst K = '#2a2a2a', O = 'stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\" stroke-linecap=\"round\"';\nconst flat = (id, c) => '<linearGradient id=\"' + id + '\"><stop offset=\"0\" stop-color=\"' + c + '\"/></linearGradient>';\nconst cyl = (id, c) => INK ? flat(id, c) : '<linearGradient id=\"' + id + '\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"' + hx(c, -.4) + '\"/><stop offset=\".3\" stop-color=\"' + hx(c, .3) + '\"/><stop offset=\".55\" stop-color=\"' + c + '\"/><stop offset=\"1\" stop-color=\"' + hx(c, -.48) + '\"/></linearGradient>';\nconst ball = (id, c) => INK ? flat(id, c) : '<radialGradient id=\"' + id + '\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"' + hx(c, .45) + '\"/><stop offset=\".5\" stop-color=\"' + c + '\"/><stop offset=\"1\" stop-color=\"' + hx(c, -.45) + '\"/></radialGradient>';\nconst svg = (inner, vb) => '<svg viewBox=\"' + (vb || '0 0 100 122') + '\" style=\"width:100%;height:100%;overflow:visible;display:block\">' + inner + '</svg>';\nconst ID = p => p + (++uid);\n// cute face at (cx, cy), scale s: open / strain / happy / wow\nlet PROF = false, SQV = 1; const unsq = (x, inner) => SQV === 1 ? inner : '<g transform=\"translate(' + x + ' 0) scale(' + (1 / SQV).toFixed(3) + ' 1) translate(' + (-x) + ' 0)\">' + inner + '</g>';\nconst faceP = (cx, cy, s, ink) => { const o = 'stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\" stroke-linecap=\"round\"'; const fx = cx + 7 * (s || 1) / SQV; return unsq(fx, '<g class=\"fc\" transform=\"translate(' + fx + ' ' + cy + ') scale(' + (s || 1) * 1.2 + ')\"><g class=\"eo\"><g class=\"blink\"><ellipse cx=\"3\" cy=\"-2\" rx=\"5\" ry=\"6.6\" fill=\"#fff\" ' + o + '/><circle cx=\"5.2\" cy=\"-0.8\" r=\"2.8\" fill=\"#2a2a2a\"/><circle cx=\"6.2\" cy=\"-2\" r=\"1\" fill=\"#fff\"/></g><path class=\"brow\" d=\"M-1 -11.5 q5 -3.5 9 0\" fill=\"none\" ' + o + '/></g><g class=\"es\"><path d=\"M0 -5 l6 3 l-6 3\" fill=\"none\" ' + o + '/></g><g class=\"eh\"><path d=\"M-1.5 -1 q4.5 -6 9 0\" fill=\"none\" ' + o + '/></g><g class=\"mh\"><path d=\"M5 7.5 Q9 10 11.5 6.5\" fill=\"none\" ' + o + '/></g><g class=\"ms\"><path d=\"M5 7 h6\" ' + o + '/></g><g class=\"mo\"><ellipse cx=\"9\" cy=\"8.5\" rx=\"2\" ry=\"2.8\" fill=\"#7a2b2b\" ' + o + '/></g><g class=\"ck\"><ellipse cx=\"-4\" cy=\"5\" rx=\"3\" ry=\"2\" fill=\"#ff8a80\" opacity=\".75\"/></g></g>'); };\nconst face = (cx, cy, s, ink) => { if (PROF) return faceP(cx, cy, s, ink); ink = ink || K; const o = 'stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\" stroke-linecap=\"round\"'; const wo = ink === K ? o : 'stroke=\"' + ink + '\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\" stroke-linecap=\"round\"'; return '<g class=\"fc\" transform=\"translate(' + cx + ' ' + cy + ') scale(' + (s || 1) * 1.2 + ')\">'\n  + '<g class=\"eo\"><g class=\"blink\"><ellipse cx=\"-6\" cy=\"-2\" rx=\"5.4\" ry=\"6.6\" fill=\"#fff\" ' + o + '/><ellipse cx=\"6\" cy=\"-2\" rx=\"5.4\" ry=\"6.6\" fill=\"#fff\" ' + o + '/><g class=\"pup\"><circle cx=\"-5\" cy=\"-0.8\" r=\"2.8\" fill=\"#2a2a2a\"/><circle cx=\"7\" cy=\"-0.8\" r=\"2.8\" fill=\"#2a2a2a\"/><circle cx=\"-4\" cy=\"-2\" r=\"1\" fill=\"#fff\"/><circle cx=\"8\" cy=\"-2\" r=\"1\" fill=\"#fff\"/></g></g><path class=\"brow\" d=\"M-11 -11 q5 -4 9 -1 M2 -12 q5 -3 9 1\" fill=\"none\" ' + wo + '/></g>'\n  + '<g class=\"es\"><path d=\"M-11 -5 l6 3 l-6 3 M11 -5 l-6 3 l6 3\" fill=\"none\" ' + wo + '/><path d=\"M-11 -10 l8 2 M11 -10 l-8 2\" fill=\"none\" ' + wo + '/></g><g class=\"eh\"><path d=\"M-10.5 -1 q4.5 -6 9 0 M1.5 -1 q4.5 -6 9 0\" fill=\"none\" ' + wo + '/></g>'\n  + '<g class=\"mh\"><path d=\"M-4 7.5 Q0 11 4 7.5\" fill=\"none\" ' + wo + '/></g><g class=\"ms\"><rect x=\"-5\" y=\"6\" width=\"10\" height=\"4.6\" rx=\"1.4\" fill=\"#fff\" ' + o + '/><path d=\"M-1.7 6 v4.6 M1.7 6 v4.6\" stroke=\"#2a2a2a\" stroke-width=\"1.1\"/></g><g class=\"mo\"><ellipse cx=\"0\" cy=\"9\" rx=\"2.6\" ry=\"3.2\" fill=\"#7a2b2b\" ' + o + '/></g>'\n  + '<g class=\"ck\"><ellipse cx=\"-12\" cy=\"5\" rx=\"3.2\" ry=\"2\" fill=\"#ff8a80\" opacity=\".75\"/><ellipse cx=\"12\" cy=\"5\" rx=\"3.2\" ry=\"2\" fill=\"#ff8a80\" opacity=\".75\"/></g></g>'; };\nconst arms = (c) => { c = c || '#6d4c41'; if (PROF) { const d = 'M50 86 Q49 94 47 99'; return unsq(50, '<g class=\"armr parm\"><path d=\"' + d + '\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><path d=\"' + d + '\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"100\" r=\"3.8\" fill=\"' + c + '\" stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\"/></g>'); } const arm = (d, hx) => '<path d=\"' + d + '\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><path d=\"' + d + '\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"' + hx + '\" cy=\"99\" r=\"3.8\" fill=\"' + c + '\" stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\"/>'; return '<g class=\"arml\">' + arm('M31 88 Q22 90 20 98', 20) + '</g><g class=\"armr\">' + arm('M69 88 Q78 90 80 98', 80) + '</g>'; };\nconst legs = (c, foot) => { c = c || '#2a2a2a'; foot = foot || '#3e2723'; if (PROF) { const lg = (x, cls) => '<g class=\"' + cls + '\"><path d=\"M' + x + ' 104 L' + x + ' 115\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M' + (x - 3) + ' 118.6 Q' + (x - 3) + ' 113.4 ' + (x + 2) + ' 113.6 Q' + (x + 9) + ' 114 ' + (x + 9) + ' 118.6 Z\" fill=\"' + foot + '\" stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\"/></g>'; return unsq(50, '<g class=\"legs\">' + lg(46, 'legl') + lg(54, 'legr') + '</g>'); } const leg = (x1, x2, fx, cls) => '<g class=\"' + cls + '\"><path d=\"M' + x1 + ' 104 L' + x2 + ' 115\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M' + (fx - 6.5) + ' 118.6 Q' + (fx - 6.5) + ' 113.4 ' + fx + ' 113.6 Q' + (fx + 7) + ' 113.8 ' + (fx + 7) + ' 118.6 Z\" fill=\"' + foot + '\" stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\" stroke-linejoin=\"round\"/></g>'; return '<g class=\"legs\">' + leg(41, 40, 37.5, 'legl') + leg(59, 60, 62.5, 'legr') + '</g>'; };\nconst star = (x, y, r, fill, cls) => { let p = ''; for (let i = 0; i < 10; i++) { const a = i * 36 * Math.PI / 180, rr = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + (x + rr * Math.sin(a)).toFixed(1) + ' ' + (y - rr * Math.cos(a)).toFixed(1) + ' '; } return '<path class=\"' + (cls || '') + '\" d=\"' + p + 'Z\" fill=\"' + fill + '\" ' + O + '/>'; };\nconst spark = '<g class=\"spark\">' + [[18, 40], [84, 30], [12, 70], [90, 66]].map(([x, y], i) => '<g style=\"animation-delay:' + (i * .25) + 's\">' + star(x, y, 5, '#fff59d') + '</g>').join('') + '</g>';\nconst can = (id) => '<g class=\"can\"><defs>' + cyl(id + 'c', '#4fb3bf') + '</defs><g transform=\"translate(84 40) rotate(-28)\"><path d=\"M-10 -8 h18 v16 q0 3 -3 3 h-12 q-3 0 -3 -3 z\" fill=\"url(#' + id + 'c)\" ' + O + '/><path d=\"M8 -2 L22 -12\" stroke=\"#2a2a2a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M8 -2 L22 -12\" stroke=\"#4fb3bf\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"-13\" r=\"3\" fill=\"#4fb3bf\" ' + O + '/><path d=\"M-10 -4 q-8 2 -6 10\" fill=\"none\" ' + O + '/></g><g class=\"drops\">' + [0, 1, 2, 3, 4].map(i => '<circle class=\"drop\" style=\"animation-delay:' + (i * .17).toFixed(2) + 's\" cx=\"' + (100 - i * 3.5) + '\" cy=\"30\" r=\"2.6\" fill=\"#7fd3ff\" stroke=\"#1f6fa8\" stroke-width=\".9\"/>').join('') + '</g></g>';\nconst bud = (x, y, c, cap) => '<g class=\"bud\"><path d=\"M' + x + ' ' + (y + 14) + ' Q' + (x - 2) + ' ' + (y + 6) + ' ' + x + ' ' + y + '\" fill=\"none\" stroke=\"' + (cap ? '#c9a227' : '#3d8b4f') + '\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"' + x + '\" cy=\"' + (y - 3) + '\" r=\"7\" fill=\"' + c + '\" ' + O + '/><circle cx=\"' + (x - 2.4) + '\" cy=\"' + (y - 5.4) + '\" r=\"2.2\" fill=\"rgba(255,255,255,.6)\"/>' + (cap ? '' : '<circle cx=\"' + x + '\" cy=\"' + (y - 3) + '\" r=\"2.4\" fill=\"#ffd54f\"/>') + '</g>';\nconst potBody = (id, c) => '<defs>' + cyl(id + 'p', c) + cyl(id + 'r', hx(c, -.1)) + '</defs><path d=\"M29 81 L71 81 L65.5 106 Q50 110.5 34.5 106 Z\" fill=\"url(#' + id + 'p)\" ' + O + '/><rect x=\"25\" y=\"72\" width=\"50\" height=\"11\" rx=\"4\" fill=\"url(#' + id + 'r)\" ' + O + '/><path d=\"M29 75 h42\" stroke=\"rgba(255,255,255,.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>' + face(50, 92);\nconst flower5 = (x, y, r, c) => { let s = ''; for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; s += '<circle cx=\"' + (x + r * Math.sin(a)).toFixed(1) + '\" cy=\"' + (y - r * Math.cos(a)).toFixed(1) + '\" r=\"' + (r * .78).toFixed(1) + '\" fill=\"' + c + '\" stroke=\"#2a2a2a\" stroke-width=\"1.5\"/>'; } return s + '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"' + (r * .5).toFixed(1) + '\" fill=\"#ffd54f\" stroke=\"#2a2a2a\" stroke-width=\"1.3\"/>'; };\nconst leafG = (id, c) => INK ? flat(id, c) : '<radialGradient id=\"' + id + '\" cx=\".4\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"' + hx(c, .3) + '\"/><stop offset=\"1\" stop-color=\"' + hx(c, -.28) + '\"/></radialGradient>';\n// ---------- plants ----------\nconst TOPS = {\n  violet: (id) => ({pot: '#e07b4f', bud: '#b47ee0', top: '<defs>' + leafG(id + 'l', '#4aa35e') + '</defs>' + [[-30, 62], [-12, 56], [10, 55], [28, 61], [-22, 70], [22, 70], [0, 66]].map(([dx, y]) => '<ellipse cx=\"' + (50 + dx) + '\" cy=\"' + y + '\" rx=\"12\" ry=\"9\" fill=\"url(#' + id + 'l)\" ' + O + ' transform=\"rotate(' + dx * .9 + ' ' + (50 + dx) + ' ' + y + ')\"/>').join('') + flower5(38, 48, 5.5, '#9b59d0') + flower5(52, 43, 6, '#b47ee0') + flower5(64, 49, 5.5, '#8e44ad') + flower5(46, 55, 4.6, '#a569d6'), budAt: [30, 34]}),\n  orchid: (id) => ({pot: '#dfe7ee', bud: '#f8bbd0', top: '<defs>' + leafG(id + 'l', '#4aa35e') + '</defs><path d=\"M50 74 C49 50 50 30 58 18 C64 10 76 10 82 18\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"5.2\" stroke-linecap=\"round\"/><path d=\"M50 74 C49 50 50 30 58 18 C64 10 76 10 82 18\" fill=\"none\" stroke=\"#6b8f3a\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>' + [[57, 22, 1], [68, 13, .9], [80, 20, .8], [55, 36, .75]].map(([x, y, s]) => '<g transform=\"translate(' + x + ' ' + y + ') scale(' + s + ')\"><ellipse cx=\"-7\" cy=\"0\" rx=\"7\" ry=\"5\" fill=\"#fff\" ' + O + '/><ellipse cx=\"7\" cy=\"0\" rx=\"7\" ry=\"5\" fill=\"#fff\" ' + O + '/><ellipse cx=\"0\" cy=\"-6\" rx=\"4.6\" ry=\"6\" fill=\"#fff\" ' + O + '/><ellipse cx=\"0\" cy=\"5\" rx=\"4\" ry=\"5\" fill=\"#f06292\" ' + O + '/><circle cx=\"0\" cy=\"0\" r=\"2\" fill=\"#ffd54f\"/></g>').join('') + '<path d=\"M50 76 C36 72 22 70 16 62 C30 60 42 66 50 74 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/><path d=\"M50 76 C64 72 80 70 86 63 C72 60 58 66 50 74 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/>', budAt: [36, 44]}),\n  spider: (id) => ({pot: '#f2c14e', bud: '#ffffff', top: [[-34, 46], [-24, 32], [-12, 22], [0, 18], [12, 22], [24, 32], [34, 46], [-40, 64], [40, 64]].map(([dx, top]) => { const p = 'M50 76 Q' + (50 + dx * .4) + ' ' + top + ' ' + (50 + dx * 1.15) + ' ' + (top + 14); return '<path d=\"' + p + '\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"7.4\" stroke-linecap=\"round\"/><path d=\"' + p + '\" fill=\"none\" stroke=\"#6abf4b\" stroke-width=\"4.8\" stroke-linecap=\"round\"/><path d=\"' + p + '\" fill=\"none\" stroke=\"#f1f8e9\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>'; }).join('') + '<path d=\"M68 76 Q94 70 92 98\" fill=\"none\" stroke=\"#c5e1a5\" stroke-width=\"2\" stroke-linecap=\"round\"/>', budAt: [50, 16]}),\n  rose: (id) => ({pot: '#ec8fa4', bud: '#f8bbd0', top: '<defs>' + leafG(id + 'l', '#43a047') + ball(id + 'r', '#e53935') + '</defs><path d=\"M50 76 C48 58 52 46 50 34\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"5.4\" stroke-linecap=\"round\"/><path d=\"M50 76 C48 58 52 46 50 34\" fill=\"none\" stroke=\"#388e3c\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M50 60 C40 52 30 56 28 62 C36 66 44 64 50 60 Z M50 52 C60 44 70 48 72 54 C64 58 56 56 50 52 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/><path d=\"M38 30 C36 16 46 12 50 18 C54 12 64 16 62 30 C60 40 40 40 38 30 Z\" fill=\"url(#' + id + 'r)\" ' + O + '/><path d=\"M44 26 Q50 18 56 26 Q50 32 46 26\" fill=\"none\" stroke=\"#8e0000\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>', budAt: [66, 46]}),\n  tulip: (id) => ({pot: '#90caf9', bud: '#fff59d', top: '<defs>' + leafG(id + 'l', '#43a047') + '</defs><path d=\"M50 76 L40 40 M50 76 L50 30 M50 76 L62 40\" stroke=\"#388e3c\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M50 76 C34 70 30 56 34 48 C42 56 46 66 50 76 Z M50 76 C66 70 70 56 66 48 C58 56 54 66 50 76 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/>' + [[40, 40, '#f06292'], [50, 30, '#e53935'], [62, 40, '#ffb74d']].map(([x, y, c]) => '<path d=\"M' + (x - 7) + ' ' + y + ' Q' + (x - 8) + ' ' + (y - 14) + ' ' + (x - 4) + ' ' + (y - 13) + ' L' + x + ' ' + (y - 8) + ' L' + (x + 4) + ' ' + (y - 13) + ' Q' + (x + 8) + ' ' + (y - 14) + ' ' + (x + 7) + ' ' + y + ' Q' + x + ' ' + (y + 6) + ' ' + (x - 7) + ' ' + y + ' Z\" fill=\"' + c + '\" ' + O + '/>').join(''), budAt: [30, 50]}),\n  poppy: (id) => ({pot: '#bcaaa4', bud: '#e53935', top: '<defs>' + leafG(id + 'l', '#558b2f') + '</defs><path d=\"M50 76 Q44 56 38 40 M50 76 Q52 50 54 30 M50 76 Q58 58 66 44\" fill=\"none\" stroke=\"#558b2f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M50 74 C40 70 32 62 32 56 C40 58 46 64 50 74 Z M50 74 C60 70 68 62 70 56 C62 58 54 64 50 74 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/>' + [[38, 40, 9], [54, 30, 10], [66, 44, 8]].map(([x, y, r]) => [0, 90, 180, 270].map(a => '<circle cx=\"' + (x + r * .45 * Math.sin(a * Math.PI / 180)).toFixed(1) + '\" cy=\"' + (y - r * .45 * Math.cos(a * Math.PI / 180)).toFixed(1) + '\" r=\"' + (r * .6).toFixed(1) + '\" fill=\"#e53935\" stroke=\"#2a2a2a\" stroke-width=\"' + LW + '\"/>').join('') + '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"' + (r * .3).toFixed(1) + '\" fill=\"#212121\"/>').join(''), budAt: [28, 52]}),\n  cactus: (id) => { const seg = (x, y, a) => '<rect x=\"' + (x - 4.2) + '\" y=\"' + (y - 6) + '\" width=\"8.4\" height=\"12\" rx=\"3.4\" fill=\"url(#' + id + 'l)\" ' + O + ' transform=\"rotate(' + a.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')\"/>'; const fl = (x, y, a) => '<g transform=\"translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(1) + ')\"><path d=\"M0 0 q-8 -5 -6 -15 q4 3 6 9 q2 -6 6 -9 q2 10 -6 15 z\" fill=\"#e8436d\" ' + O + '/></g>'; const branch = (a0, bend, n) => { let x = 50, y = 74, a = a0, s = ''; for (let k = 0; k < n; k++) { const r = a * Math.PI / 180; x += 10 * Math.sin(r); y -= 10 * Math.cos(r); s += seg(x - 5 * Math.sin(r), y + 5 * Math.cos(r), a); a += bend; } return s + fl(x, y, a - bend); }; return {pot: '#d9734a', bud: '#e8436d', top: '<defs>' + leafG(id + 'l', '#4f9a5a') + '</defs>' + branch(-28, -16, 4) + branch(30, 16, 4) + branch(-6, -6, 4) + branch(10, 8, 3), budAt: [56, 30]}; }\n};\nconst plantArt = (k) => () => { const id = ID('cr'); const t = TOPS[k](id); return svg('<g class=\"bodyup\"><g class=\"sway\">' + t.top + bud(t.budAt[0], t.budAt[1], t.bud) + '</g>' + potBody(id, t.pot) + arms() + can(id) + spark + '</g>' + legs()); };\n// ---------- birds ----------\nconst BIRDS = {chick: ['#ffe066', '#f4c430', '#fff3b0', 0], cardinal: ['#e53935', '#b71c1c', '#ef9a9a', 1], bluebird: ['#3f7fd9', '#2b5fae', '#f0a35e', 0], chickadee: ['#9e9e9e', '#6d6d6d', '#f5f5f0', 2], goldfinch: ['#fdd835', '#424242', '#fff59d', 0], crow: ['#37474f', '#263238', '#546e7a', 0], eagle: ['#5d4037', '#3e2723', '#6d4c41', 3]};\nconst birdArt = (k) => () => { const [body, wing, belly, kind] = BIRDS[k]; const id = ID('cb'); return svg('<defs>' + ball(id + 'b', body) + ball(id + 'w', wing) + '</defs><g class=\"bob\">' + (kind === 1 ? '<path d=\"M44 31 L50 14 L57 31 Z\" fill=\"url(#' + id + 'b)\" ' + O + '/>' : '') + '<path d=\"M18 50 L4 42 L8 57 Z\" fill=\"' + wing + '\" ' + O + '/><ellipse cx=\"44\" cy=\"52\" rx=\"26\" ry=\"22\" fill=\"url(#' + id + 'b)\" ' + O + '/><ellipse cx=\"48\" cy=\"61\" rx=\"15\" ry=\"11\" fill=\"' + belly + '\" opacity=\".95\"/>' + (kind === 2 ? '<path d=\"M30 42 Q44 24 64 38 L62 44 Q46 36 32 46 Z\" fill=\"#212121\"/>' : '') + (kind === 1 ? '<path d=\"M58 40 Q66 44 66 52 Q58 52 54 46 Z\" fill=\"#212121\"/>' : '') + (kind === 3 ? '<path d=\"M44 34 Q60 26 70 40 Q66 54 52 52 Q46 44 44 34 Z\" fill=\"#fafafa\" ' + O + '/>' : '') + '<g class=\"wing\"><path d=\"M30 50 Q44 37 55 54 Q42 63 30 50 Z\" fill=\"url(#' + id + 'w)\" ' + O + '/></g><g class=\"fc\"><g class=\"blink\"><ellipse cx=\"58\" cy=\"42\" rx=\"5.6\" ry=\"6.8\" fill=\"#fff\" ' + O + '/><circle cx=\"60\" cy=\"43.5\" r=\"3\" fill=\"#2a2a2a\"/><circle cx=\"61\" cy=\"42.2\" r=\"1.1\" fill=\"#fff\"/></g><path d=\"M52 34 q6 -4 11 0\" fill=\"none\" ' + O + '/></g><ellipse cx=\"54\" cy=\"52\" rx=\"3\" ry=\"1.8\" fill=\"#ff8a80\" opacity=\".7\"/><path d=\"M68 46 L80 49 L68 53 Z\" fill=\"#ffb300\" ' + O + '/><g class=\"twig\"><path d=\"M70 50 L96 44 M84 47 L90 40 M78 48 L80 54\" stroke=\"#6d4c41\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g></g><g class=\"legs\"><path d=\"M40 73 L38 82 M50 73 L52 82\" fill=\"none\" ' + O + '/><path d=\"M34 82 h8 M48 82 h8\" ' + O + '/></g>', '0 0 100 90'); };\nconst nestArt = () => svg('<g class=\"n1\"><path d=\"M8 40 Q50 70 92 40 Q86 58 50 60 Q14 58 8 40 Z\" fill=\"#8d6e63\" ' + O + '/></g><g class=\"n2\"><path d=\"M10 38 Q30 30 50 36 Q70 30 90 38\" fill=\"none\" stroke=\"#6d4c41\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M14 46 L40 34 M60 34 L86 46 M30 52 L70 40\" stroke=\"#a1887f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"n3\"><path d=\"M6 40 Q50 22 94 40\" fill=\"none\" stroke=\"#5d4037\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M18 36 L32 44 M68 44 L82 36 M44 30 L56 38\" stroke=\"#bcaaa4\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g class=\"n4\"><ellipse cx=\"44\" cy=\"36\" rx=\"7\" ry=\"9\" fill=\"#e3f2fd\" ' + O + '/><ellipse cx=\"58\" cy=\"37\" rx=\"6.5\" ry=\"8.5\" fill=\"#bbdefb\" ' + O + '/></g>', '0 0 100 64');\n// ---------- Halloween ----------\nconst jackArt = () => { const id = ID('cj'); return svg('<defs>' + ball(id + 'o', '#f57c00') + '<radialGradient id=\"' + id + 'g\" cx=\".5\" cy=\".5\" r=\".6\"><stop offset=\"0\" stop-color=\"#fff59d\"/><stop offset=\"1\" stop-color=\"#ff9800\"/></radialGradient></defs><g class=\"bodyup\"><path d=\"M48 52 q-2 -10 6 -14\" fill=\"none\" stroke=\"#5d4037\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M54 42 q12 -8 18 2 q-10 4 -18 -2 z\" fill=\"#66bb6a\" ' + O + '/>' + [[-18, 15], [-7, 21], [7, 21], [18, 15]].map(([dx, rx]) => '<ellipse cx=\"' + (50 + dx) + '\" cy=\"78\" rx=\"' + rx + '\" ry=\"26\" fill=\"url(#' + id + 'o)\" ' + O + '/>').join('') + '<ellipse cx=\"50\" cy=\"78\" rx=\"12\" ry=\"26\" fill=\"url(#' + id + 'o)\" ' + O + '/><g class=\"carve\"><path d=\"M34 70 l7 -9 l7 9 z M52 70 l7 -9 l7 9 z\" fill=\"url(#' + id + 'g)\" ' + O + '/><path d=\"M32 84 q18 16 36 0 l-5 1 l-3 5 l-4 -5 l-4 5 l-4 -5 l-4 5 l-3 -5 z\" fill=\"url(#' + id + 'g)\" ' + O + '/></g>' + arms() + '</g>' + legs()); };\nconst ghostArt = () => { const id = ID('cg'); return svg('<defs>' + ball(id + 'w', '#f4f6ff') + '</defs><g class=\"bob\"><path d=\"M20 70 Q20 22 50 20 Q80 22 80 70 L80 98 Q74 92 68 99 Q62 106 56 98 Q50 92 44 99 Q38 106 32 98 Q26 92 20 99 Z\" fill=\"url(#' + id + 'w)\" ' + O + '/>' + face(50, 52, 1.35) + '</g>', '0 0 100 110'); };\nconst batArt = () => { const id = ID('cbt'); return svg('<defs>' + ball(id + 'b', '#5e35b1') + '</defs><g class=\"wingl\"><path d=\"M38 40 Q20 18 2 28 Q10 34 8 42 Q16 38 20 46 Q26 40 34 48 Z\" fill=\"#311b92\" ' + O + '/></g><g class=\"wingr\"><path d=\"M62 40 Q80 18 98 28 Q90 34 92 42 Q84 38 80 46 Q74 40 66 48 Z\" fill=\"#311b92\" ' + O + '/></g><path d=\"M40 28 L42 16 L47 26 M60 28 L58 16 L53 26\" fill=\"#4527a0\" ' + O + '/><ellipse cx=\"50\" cy=\"42\" rx=\"15\" ry=\"16\" fill=\"url(#' + id + 'b)\" ' + O + '/><circle cx=\"44\" cy=\"38\" r=\"4\" fill=\"#fff\"/><circle cx=\"56\" cy=\"38\" r=\"4\" fill=\"#fff\"/><circle cx=\"44.6\" cy=\"38.6\" r=\"2\" fill=\"#111\"/><circle cx=\"56.6\" cy=\"38.6\" r=\"2\" fill=\"#111\"/><path d=\"M45 48 q5 4 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M47 49 l1 3 l1 -3 M51 49 l1 3 l1 -3\" fill=\"#fff\"/>', '0 0 100 70'); };\nconst spiderArt = () => { const id = ID('csp'); return svg('<defs>' + ball(id + 'b', '#424242') + '</defs><g class=\"slegs\">' + [-1, 1].map(sd => [0, 1, 2, 3].map(i => '<path class=\"sl\" style=\"animation-delay:' + (i * .1) + 's\" d=\"M' + (50 + sd * 10) + ' ' + (48 + i * 5) + ' q' + (sd * 14) + ' ' + (-10 + i * 4) + ' ' + (sd * 24) + ' ' + (4 + i * 6) + '\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"3\" stroke-linecap=\"round\"/>').join('')).join('') + '</g><ellipse cx=\"50\" cy=\"62\" rx=\"18\" ry=\"16\" fill=\"url(#' + id + 'b)\" ' + O + '/><circle cx=\"50\" cy=\"42\" r=\"12\" fill=\"url(#' + id + 'b)\" ' + O + '/><circle cx=\"45\" cy=\"40\" r=\"4.6\" fill=\"#fff\"/><circle cx=\"55\" cy=\"40\" r=\"4.6\" fill=\"#fff\"/><circle cx=\"45.6\" cy=\"41\" r=\"2.3\" fill=\"#111\"/><circle cx=\"55.6\" cy=\"41\" r=\"2.3\" fill=\"#111\"/><path d=\"M45 48 q5 3.4 10 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M44 62 q6 -6 12 0 q-6 6 -12 0\" fill=\"#e53935\" opacity=\".8\"/>', '0 0 100 90'); };\n// ---------- Thanksgiving ----------\nconst turkeySide = () => { const cols = ['#c62828', '#ef6c00', '#f9a825', '#8d6e63', '#ef6c00', '#c62828', '#f9a825']; const lg = (x, cls) => '<g class=\"' + cls + '\"><path d=\"M' + x + ' 102 L' + x + ' 115\" stroke=\"#ff9800\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M' + x + ' 115 l9 1 M' + x + ' 115 l7 4 M' + x + ' 115 l-4 2\" stroke=\"#ff9800\" stroke-width=\"3\" stroke-linecap=\"round\"/></g>'; return svg('<g class=\"bodyup\"><g class=\"tail\">' + cols.map((c, i) => '<ellipse cx=\"32\" cy=\"46\" rx=\"9\" ry=\"27\" fill=\"' + c + '\" ' + O + ' transform=\"rotate(' + (-70 + i * 17) + ' 34 82)\"/>').join('') + '</g><ellipse cx=\"50\" cy=\"86\" rx=\"27\" ry=\"21\" fill=\"#8d5524\" ' + O + '/><ellipse cx=\"62\" cy=\"91\" rx=\"13\" ry=\"12\" fill=\"#c68642\"/><g class=\"armr parm\"><path d=\"M58 80 C48 74 32 78 30 90 L36 88 L35 95 L41 91 L42 97 L47 91 C54 90 60 87 58 80 Z\" fill=\"#6d4423\" ' + O + '/></g><g class=\"head\"><path d=\"M60 74 Q64 64 66 62\" stroke=\"#8d5524\" stroke-width=\"12\" stroke-linecap=\"round\"/><circle cx=\"67\" cy=\"56\" r=\"15\" fill=\"#b5835a\" ' + O + '/><g transform=\"translate(0 -3)\"><path d=\"M49 42 L85 40 L85 44 L49 46 Z\" fill=\"#263238\" ' + O + '/><path d=\"M55 42 L56 22 L75 21 L79 41 Z\" fill=\"#37474f\" ' + O + '/><path d=\"M55.6 34 L77 33 L78 38 L55.4 39 Z\" fill=\"#263238\"/><rect x=\"69\" y=\"32.5\" width=\"7\" height=\"6.5\" rx=\"1\" fill=\"none\" stroke=\"#fdd835\" stroke-width=\"2\"/></g><g class=\"fc\"><g class=\"eo\"><g class=\"blink\"><ellipse cx=\"72\" cy=\"53\" rx=\"5.6\" ry=\"6.8\" fill=\"#fff\" ' + O + '/><circle cx=\"74.2\" cy=\"54.2\" r=\"2.9\" fill=\"#2a2a2a\"/><circle cx=\"75.2\" cy=\"53\" r=\"1\" fill=\"#fff\"/></g><path d=\"M67 44.5 q5 -3.5 10 -0.5\" fill=\"none\" ' + O + '/></g><g class=\"eh\"><path d=\"M67 54 q5 -6 10 0\" fill=\"none\" ' + O + '/></g><ellipse cx=\"66\" cy=\"63\" rx=\"3.4\" ry=\"2\" fill=\"#ff8a80\" opacity=\".75\"/></g><path d=\"M79 58 L91 61.5 L79 65 Z\" fill=\"#ffb300\" ' + O + '/><path d=\"M79 63 q7 4 3 14 q-6 -4 -5 -12 z\" fill=\"#e53935\" ' + O + '/></g></g><g class=\"legs\">' + lg(44, 'legl') + lg(56, 'legr') + '</g>'); };\nconst turkeyArt = () => { if (PROF) return turkeySide(); const cols = ['#c62828', '#ef6c00', '#f9a825', '#8d6e63', '#ef6c00', '#c62828', '#f9a825']; const wing = (x, flip) => '<g class=\"' + (flip ? 'armr' : 'arml') + '\"><g transform=\"translate(' + x + ' 84) scale(' + (flip ? -1 : 1) + ' 1) rotate(-20)\"><path d=\"M0 0 C-10 -2 -16 6 -15 14 L-10 11 L-9 16 L-4 12 L-2 16 C2 10 4 4 0 0 Z\" fill=\"#6d4423\" ' + O + '/></g></g>'; const toe = (x, s, cls) => '<g class=\"' + cls + '\"><path d=\"M' + x + ' 104 L' + (x - 2 * s) + ' 116\" stroke=\"#ff9800\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M' + (x - 2 * s) + ' 116 l' + (-7 * s) + ' 3 M' + (x - 2 * s) + ' 116 l' + (-2 * s) + ' 5 M' + (x - 2 * s) + ' 116 l' + (4 * s) + ' 4\" stroke=\"#ff9800\" stroke-width=\"3\" stroke-linecap=\"round\"/></g>'; return svg('<g class=\"bodyup\"><g class=\"tail\">' + cols.map((c, i) => '<ellipse cx=\"50\" cy=\"50\" rx=\"9.5\" ry=\"28\" fill=\"' + c + '\" ' + O + ' transform=\"rotate(' + (25 * i - 75) + ' 50 80)\"/>').join('') + '</g><ellipse cx=\"50\" cy=\"88\" rx=\"27\" ry=\"22\" fill=\"#8d5524\" ' + O + '/><ellipse cx=\"50\" cy=\"94\" rx=\"15\" ry=\"12\" fill=\"#c68642\"/>' + wing(25, false) + wing(75, true) + '<g class=\"head\"><circle cx=\"50\" cy=\"56\" r=\"16\" fill=\"#b5835a\" ' + O + '/><g transform=\"translate(0 -3)\"><path d=\"M32 41 L68 41 L68 45 L32 45 Z\" fill=\"#263238\" ' + O + '/><path d=\"M37 41 L40 21 L60 21 L63 41 Z\" fill=\"#37474f\" ' + O + '/><path d=\"M38.3 34 h23.4 v5 h-23.4 z\" fill=\"#263238\"/><rect x=\"45.5\" y=\"33\" width=\"9\" height=\"7\" rx=\"1\" fill=\"none\" stroke=\"#fdd835\" stroke-width=\"2\"/></g>' + face(50, 55, 1 / 1.2) + '<path d=\"M44 61 Q50 58 56 61 L50 68 Z\" fill=\"#ffb300\" ' + O + '/><path d=\"M55 63 q7 4 4 13 q-6 -3 -6 -10 z\" fill=\"#e53935\" ' + O + '/></g></g><g class=\"legs\">' + toe(42, 1, 'legl') + toe(58, -1, 'legr') + '</g>'); };\nconst pumpkinArt = () => { const id = ID('cp'); return svg('<defs>' + ball(id + 'o', '#fb8c00') + '</defs><g class=\"bodyup\"><path d=\"M50 56 q-1 -9 5 -12\" fill=\"none\" stroke=\"#6d4c41\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M56 48 q10 -10 18 -2 q-4 0 -6 4\" fill=\"none\" stroke=\"#7cb342\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>' + [[-17, 14], [-6, 18], [6, 18], [17, 14]].map(([dx, rx]) => '<ellipse cx=\"' + (50 + dx) + '\" cy=\"82\" rx=\"' + rx + '\" ry=\"23\" fill=\"url(#' + id + 'o)\" ' + O + '/>').join('') + '<ellipse cx=\"50\" cy=\"82\" rx=\"11\" ry=\"23\" fill=\"url(#' + id + 'o)\" ' + O + '/>' + face(50, 80) + arms() + '</g>' + legs()); };\nconst scarecrowArt = () => { const id = ID('cs'); return svg('<defs>' + ball(id + 'h', '#e6c98f') + cyl(id + 's', '#c62828') + '</defs><g class=\"bodyup\"><g class=\"armsx\"><path d=\"M22 66 L78 66\" stroke=\"#2a2a2a\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M22 66 L78 66\" stroke=\"#c62828\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M18 62 l-6 -4 M18 66 l-8 0 M18 70 l-6 4\" stroke=\"#f9a825\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g class=\"wavearm\"><path d=\"M82 62 l6 -4 M82 66 l8 0 M82 70 l6 4\" stroke=\"#f9a825\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g></g><rect x=\"36\" y=\"58\" width=\"28\" height=\"34\" rx=\"6\" fill=\"url(#' + id + 's)\" ' + O + '/><path d=\"M36 70 h28 M36 80 h28 M45 58 v34 M55 58 v34\" stroke=\"rgba(0,0,0,.25)\" stroke-width=\"1.6\"/><rect x=\"38\" y=\"90\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#3f6fb5\" ' + O + '/><circle cx=\"50\" cy=\"44\" r=\"14\" fill=\"url(#' + id + 'h)\" ' + O + '/><path d=\"M30 34 L70 34 L64 28 L58 14 L42 14 L36 28 Z\" fill=\"#6d4c41\" ' + O + '/><path d=\"M40 30 h20\" stroke=\"#c62828\" stroke-width=\"3\"/><circle cx=\"44.5\" cy=\"43\" r=\"2.6\" fill=\"#2a2a2a\"/><circle cx=\"55.5\" cy=\"43\" r=\"2.6\" fill=\"#2a2a2a\"/><path d=\"M42 50 q8 6 16 0\" fill=\"none\" ' + O + '/><path d=\"M44 51 l1 3 M48 53 l0 3 M52 53 l0 3 M56 51 l-1 3\" stroke=\"#2a2a2a\" stroke-width=\"1.2\"/><path d=\"M38 56 l-2 6 M62 56 l2 6 M46 106 l-1 4 M54 106 l1 4\" stroke=\"#f9a825\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g>' + legs('#3f6fb5', '#5d4037')); };\nconst leafArt = (c) => () => { const id = ID('cl'); let p = ''; const pts = [[0, -30], [8, -14], [22, -20], [16, -4], [28, 4], [10, 6], [12, 20], [0, 12], [-12, 20], [-10, 6], [-28, 4], [-16, -4], [-22, -20], [-8, -14]]; pts.forEach((q, i) => { p += (i ? 'L' : 'M') + (50 + q[0]) + ' ' + (40 + q[1]) + ' '; }); return svg('<defs>' + ball(id + 'l', c) + '</defs><path d=\"' + p + 'Z\" fill=\"url(#' + id + 'l)\" ' + O + '/><path d=\"M50 62 L50 14 M50 40 L70 30 M50 40 L30 30 M50 48 L62 56 M50 48 L38 56\" stroke=\"' + hx(c, -.45) + '\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M50 60 L50 72\" stroke=\"#5d4037\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>', '0 0 100 80'); };\n// ---------- Christmas ----------\nconst treeArt = () => { const id = ID('cx'); const bulbs = [[42, 46, '#ff5252'], [60, 52, '#ffd740'], [36, 66, '#40c4ff'], [52, 64, '#69f0ae'], [66, 70, '#ff4081'], [44, 80, '#ffd740'], [58, 84, '#40c4ff']]; return svg('<defs>' + leafG(id + 'g', '#2e7d32') + cyl(id + 'p', '#c62828') + '</defs><g class=\"bodyup\"><g class=\"sway\"><path d=\"M50 22 L74 56 L26 56 Z M50 38 L80 76 L20 76 Z M50 54 L86 92 L14 92 Z\" fill=\"url(#' + id + 'g)\" ' + O + '/>' + bulbs.map(([x, y, c], i) => '<circle class=\"bulb\" style=\"animation-delay:' + (i * .23).toFixed(2) + 's\" cx=\"' + x + '\" cy=\"' + y + '\" r=\"3.4\" fill=\"' + c + '\" stroke=\"#2a2a2a\" stroke-width=\"1.2\"/>').join('') + '<path d=\"M30 60 Q50 70 70 60 M24 80 Q50 92 76 80\" fill=\"none\" stroke=\"#ffd54f\" stroke-width=\"2\" stroke-dasharray=\"1 4\" stroke-linecap=\"round\"/>' + star(50, 20, 9, '#ffd54f', 'tstar') + bud(70, 40, '#e040fb', 1) + '</g><path d=\"M40 92 L60 92 L58 104 L42 104 Z\" fill=\"url(#' + id + 'p)\" ' + O + '/><path d=\"M40 96 h20\" stroke=\"#ffd54f\" stroke-width=\"2\"/>' + face(50, 74, .85) + arms('#1b5e20') + spark + '</g>' + legs()); };\nconst ornamentArt = (c) => () => { const id = ID('co'); return svg('<defs>' + ball(id + 'o', c) + cyl(id + 'c', '#cfd8dc') + '</defs><g class=\"bob\"><path d=\"M50 6 q-6 -6 0 -10 q6 4 0 10\" fill=\"none\" stroke=\"#9e9e9e\" stroke-width=\"2\"/><rect x=\"42\" y=\"6\" width=\"16\" height=\"9\" rx=\"2\" fill=\"url(#' + id + 'c)\" ' + O + '/><circle cx=\"50\" cy=\"46\" r=\"32\" fill=\"url(#' + id + 'o)\" ' + O + '/><path d=\"M20 40 Q50 54 80 40\" fill=\"none\" stroke=\"rgba(255,255,255,.7)\" stroke-width=\"3\" stroke-dasharray=\"2 5\" stroke-linecap=\"round\"/>' + face(50, 52, 1.05) + '<ellipse cx=\"38\" cy=\"30\" rx=\"7\" ry=\"4\" fill=\"rgba(255,255,255,.55)\" transform=\"rotate(-30 38 30)\"/></g>', '0 0 100 82'); };\nconst wreathArt = () => { const id = ID('cw'); let leaves = ''; for (let i = 0; i < 18; i++) { const a = i * 20 * Math.PI / 180; leaves += '<ellipse cx=\"' + (50 + 33 * Math.sin(a)).toFixed(1) + '\" cy=\"' + (50 - 33 * Math.cos(a)).toFixed(1) + '\" rx=\"10\" ry=\"6\" fill=\"' + (i % 2 ? '#2e7d32' : '#43a047') + '\" stroke=\"#1b5e20\" stroke-width=\"1.4\" transform=\"rotate(' + (i * 20 + 90) + ' ' + (50 + 33 * Math.sin(a)).toFixed(1) + ' ' + (50 - 33 * Math.cos(a)).toFixed(1) + ')\"/>'; } return svg('<defs>' + ball(id + 'r', '#e53935') + '</defs><g class=\"wheel\"><circle cx=\"50\" cy=\"50\" r=\"33\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"22\"/><circle cx=\"50\" cy=\"50\" r=\"33\" fill=\"none\" stroke=\"#2e7d32\" stroke-width=\"18\"/>' + leaves + [[30, 26], [74, 34], [24, 66], [70, 74], [50, 16]].map(([x, y]) => '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"3.6\" fill=\"url(#' + id + 'r)\" stroke=\"#2a2a2a\" stroke-width=\"1.2\"/>').join('') + '</g><g class=\"bow\"><path d=\"M50 82 L32 72 L34 94 Z M50 82 L68 72 L66 94 Z\" fill=\"url(#' + id + 'r)\" ' + O + '/><path d=\"M50 84 L42 104 M50 84 L58 104\" stroke=\"#c62828\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"83\" r=\"5\" fill=\"#e53935\" ' + O + '/></g>' + face(50, 50, .9), '0 0 100 108'); };\nconst lightsArt = (n) => { const cols = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff4081', '#b388ff']; const sp = 1000 / n; let s = '<path d=\"M0 8 ' + Array.from({length: n}, (_, i) => 'Q' + (i * sp + sp / 2).toFixed(1) + ' 34 ' + ((i + 1) * sp).toFixed(1) + ' 8').join(' ') + '\" fill=\"none\" stroke=\"#1b5e20\" stroke-width=\"2.4\"/>'; for (let i = 0; i < n; i++) { const x = i * sp + sp / 2; s += '<g class=\"bulb\" style=\"animation-delay:' + (i * .19).toFixed(2) + 's\"><rect x=\"' + (x - 3) + '\" y=\"19\" width=\"6\" height=\"6\" rx=\"1\" fill=\"#455a64\"/><ellipse cx=\"' + x + '\" cy=\"34\" rx=\"6\" ry=\"10\" fill=\"' + cols[i % cols.length] + '\" stroke=\"#2a2a2a\" stroke-width=\"1.4\"/><ellipse cx=\"' + (x - 2) + '\" cy=\"30\" rx=\"1.6\" ry=\"3.2\" fill=\"rgba(255,255,255,.6)\"/></g>'; } return svg(s, '0 0 1000 50'); };\n// ---------- New Year ----------\nconst clockArt = () => { const id = ID('cc'); return svg('<defs>' + ball(id + 'b', '#e53935') + ball(id + 'g', '#ffd54f') + '</defs><g class=\"bodyup\"><circle cx=\"30\" cy=\"54\" r=\"8\" fill=\"url(#' + id + 'g)\" ' + O + '/><circle cx=\"70\" cy=\"54\" r=\"8\" fill=\"url(#' + id + 'g)\" ' + O + '/><circle cx=\"50\" cy=\"80\" r=\"27\" fill=\"url(#' + id + 'b)\" ' + O + '/><circle cx=\"50\" cy=\"80\" r=\"20\" fill=\"#fffdf5\" ' + O + '/>' + [0, 90, 180, 270].map(a => '<path d=\"M50 62 v3\" stroke=\"#2a2a2a\" stroke-width=\"2\" transform=\"rotate(' + a + ' 50 80)\"/>').join('') + '<g class=\"hands\"><path d=\"M50 72 V64\" stroke=\"#2a2a2a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g class=\"mn\"><path d=\"M50 72 L58.5 65.2\" stroke=\"#2a2a2a\" stroke-width=\"1.9\" stroke-linecap=\"round\"/></g></g><circle cx=\"50\" cy=\"72\" r=\"1.8\" fill=\"#2a2a2a\"/><path d=\"M42 54 L50 26 L58 54 Z\" fill=\"#7e57c2\" ' + O + '/><path d=\"M45 44 L55 44 M47 36 L53 36\" stroke=\"#ffd54f\" stroke-width=\"2.4\"/><circle cx=\"50\" cy=\"25\" r=\"4\" fill=\"#ffd54f\" ' + O + '/>' + face(50, 84, .75) + arms() + '</g>' + legs()); };\nconst popperArt = () => { const id = ID('cpo'); return svg('<defs>' + cyl(id + 'c', '#ffca28') + '</defs><g class=\"bodyup\"><g class=\"str\"><path d=\"M46 46 q-6 -10 -2 -18 M54 46 q6 -10 2 -18 M50 46 v-20\" fill=\"none\" stroke=\"#ec407a\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><path d=\"M44 48 L56 48 L72 106 L28 106 Z\" fill=\"url(#' + id + 'c)\" ' + O + '/><path d=\"M46 58 L63 72 M40 74 L68 96 M33 92 L46 104\" stroke=\"#e91e63\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><ellipse cx=\"50\" cy=\"48\" rx=\"7\" ry=\"2.6\" fill=\"#ffecb3\" ' + O + '/>' + face(50, 84, .85) + arms() + '</g>' + legs()); };\nconst snowmanArt = () => { const id = ID('cn'); return svg('<defs>' + ball(id + 'w', '#f5f9ff') + '</defs><g class=\"bodyup\"><circle cx=\"50\" cy=\"88\" r=\"21\" fill=\"url(#' + id + 'w)\" ' + O + '/><circle cx=\"50\" cy=\"56\" r=\"16\" fill=\"url(#' + id + 'w)\" ' + O + '/><path d=\"M33 70 Q50 78 67 70 L66 76 Q50 84 34 76 Z\" fill=\"#e53935\" ' + O + '/><path d=\"M58 76 l4 14 l6 -2 l-4 -13\" fill=\"#e53935\" ' + O + '/><rect x=\"38\" y=\"36\" width=\"24\" height=\"5\" rx=\"2\" fill=\"#263238\" ' + O + '/><rect x=\"42\" y=\"20\" width=\"16\" height=\"17\" rx=\"2\" fill=\"#37474f\" ' + O + '/><path d=\"M42 33 h16\" stroke=\"#e53935\" stroke-width=\"3\"/>' + face(50, 55, .8) + '<path d=\"M50 59 L62 61 L50 62.6 Z\" fill=\"#ff7043\" stroke=\"#2a2a2a\" stroke-width=\"1.2\"/><circle cx=\"50\" cy=\"86\" r=\"2\" fill=\"#263238\"/><circle cx=\"50\" cy=\"95\" r=\"2\" fill=\"#263238\"/>' + arms('#6d4c41') + '</g>' + legs()); };\nconst rocketArt = (c) => () => { const id = ID('crk'); return svg('<defs>' + cyl(id + 'r', c) + '</defs><path d=\"M50 4 L60 22 L40 22 Z\" fill=\"#eceff1\" ' + O + '/><rect x=\"40\" y=\"22\" width=\"20\" height=\"40\" rx=\"3\" fill=\"url(#' + id + 'r)\" ' + O + '/><path d=\"M40 34 h20 M40 48 h20\" stroke=\"#fff\" stroke-width=\"3\"/><path d=\"M40 54 L30 66 L40 62 Z M60 54 L70 66 L60 62 Z\" fill=\"' + c + '\" ' + O + '/><g class=\"flame\"><path d=\"M44 63 Q50 84 56 63 Z\" fill=\"#ffca28\"/><path d=\"M47 63 Q50 74 53 63 Z\" fill=\"#fff59d\"/></g>', '0 0 100 90'); };\n// ---------- Valentine's ----------\nconst heartPath = 'M50 110 C30 104 16 84 18 64 C20 48 38 44 50 58 C62 44 80 48 82 64 C84 84 70 104 50 110 Z';\nconst heartArt = () => { const id = ID('ch'); return svg('<defs>' + ball(id + 'h', '#e53950') + '</defs><g class=\"bodyup\"><path d=\"' + heartPath + '\" fill=\"url(#' + id + 'h)\" ' + O + '/>' + face(50, 80) + arms() + '</g>' + legs()); };\nconst letterArt = () => { const id = ID('cle'); return svg('<defs>' + ball(id + 's', '#e53950') + '</defs><g class=\"bodyup\"><rect x=\"22\" y=\"56\" width=\"56\" height=\"48\" rx=\"4\" fill=\"#fff8f0\" ' + O + '/><path d=\"M22 60 L50 82 L78 60\" fill=\"none\" ' + O + '/><path d=\"M22 102 L42 84 M78 102 L58 84\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"1.6\"/><path d=\"M50 96 C40 90 40 82 46 81 C48 81 50 83 50 85 C50 83 52 81 54 81 C60 82 60 90 50 96 Z\" fill=\"url(#' + id + 's)\" ' + O + '/>' + face(50, 69, .7) + arms() + '</g>' + legs()); };\nconst candyArt = (c) => () => { const id = ID('cca'); return svg('<defs>' + ball(id + 'h', c) + '</defs><g class=\"bob\"><path d=\"M50 84 C30 78 12 60 14 40 C16 24 36 20 50 34 C64 20 84 24 86 40 C88 60 70 78 50 84 Z\" fill=\"url(#' + id + 'h)\" ' + O + '/>' + face(50, 50, 1) + '<ellipse cx=\"32\" cy=\"34\" rx=\"6\" ry=\"3.4\" fill=\"rgba(255,255,255,.55)\" transform=\"rotate(-30 32 34)\"/></g>', '0 0 100 90'); };\n// ---------- St. Patrick's ----------\nconst shamrockArt = () => { const id = ID('csh'); const lf = (a) => '<path d=\"M50 66 C38 62 30 50 34 40 C38 32 48 34 50 42 C52 34 62 32 66 40 C70 50 62 62 50 66 Z\" fill=\"url(#' + id + 'g)\" ' + O + ' transform=\"rotate(' + a + ' 50 66)\"/>'; return svg('<defs>' + leafG(id + 'g', '#43a047') + '</defs><g class=\"bodyup\"><path d=\"M50 70 Q52 88 50 104\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M50 70 Q52 88 50 104\" fill=\"none\" stroke=\"#2e7d32\" stroke-width=\"4\" stroke-linecap=\"round\"/>' + lf(-120) + lf(120) + lf(0) + face(50, 56, .8) + arms('#1b5e20') + '</g>' + legs()); };\nconst potGoldArt = () => { const id = ID('cpg'); return svg('<defs>' + ball(id + 'p', '#37474f') + ball(id + 'g', '#ffca28') + '</defs><g class=\"bodyup\">' + [[38, 62], [50, 58], [62, 62], [44, 54], [56, 54], [50, 48]].map(([x, y]) => '<ellipse cx=\"' + x + '\" cy=\"' + y + '\" rx=\"7\" ry=\"5\" fill=\"url(#' + id + 'g)\" stroke=\"#2a2a2a\" stroke-width=\"1.6\"/>').join('') + '<path d=\"M24 70 Q20 106 50 108 Q80 106 76 70 Z\" fill=\"url(#' + id + 'p)\" ' + O + '/><ellipse cx=\"50\" cy=\"69\" rx=\"29\" ry=\"6\" fill=\"#455a64\" ' + O + '/>' + face(50, 88, 1, '#fff') + arms() + spark + '</g>' + legs()); };\nconst hatArt = () => { const id = ID('cha'); return svg('<defs>' + cyl(id + 'h', '#2e7d32') + '</defs><g class=\"bodyup\"><ellipse cx=\"50\" cy=\"102\" rx=\"34\" ry=\"7\" fill=\"#1b5e20\" ' + O + '/><path d=\"M32 102 L36 44 Q50 40 64 44 L68 102 Z\" fill=\"url(#' + id + 'h)\" ' + O + '/><path d=\"M35 58 L65 58 L66 70 L34 70 Z\" fill=\"#263238\" ' + O + '/><rect x=\"44\" y=\"57\" width=\"12\" height=\"14\" rx=\"1.5\" fill=\"none\" stroke=\"#ffca28\" stroke-width=\"3\"/><path d=\"M56 50 q8 -10 14 -4 q-4 6 -14 4 z\" fill=\"#66bb6a\" ' + O + '/>' + face(50, 84, .9) + arms() + '</g>' + legs()); };\n// ---------- Easter ----------\nconst bunnySide = () => { const id = ID('cbs'); return svg('<defs>' + ball(id + 'f', '#f3ece6') + '</defs><g class=\"bodyup\"><g class=\"ears\"><ellipse cx=\"54\" cy=\"30\" rx=\"6.5\" ry=\"20\" fill=\"url(#' + id + 'f)\" ' + O + ' transform=\"rotate(-28 58 48)\"/><ellipse cx=\"54\" cy=\"32\" rx=\"3\" ry=\"14\" fill=\"#f8bbd0\" transform=\"rotate(-28 58 48)\"/><ellipse cx=\"62\" cy=\"30\" rx=\"6.5\" ry=\"20\" fill=\"url(#' + id + 'f)\" ' + O + ' transform=\"rotate(-12 62 48)\"/><ellipse cx=\"62\" cy=\"32\" rx=\"3\" ry=\"14\" fill=\"#f8bbd0\" transform=\"rotate(-12 62 48)\"/></g><circle cx=\"27\" cy=\"88\" r=\"6\" fill=\"#fff\" ' + O + '/><ellipse cx=\"48\" cy=\"88\" rx=\"22\" ry=\"19\" fill=\"url(#' + id + 'f)\" ' + O + '/><ellipse cx=\"56\" cy=\"92\" rx=\"10\" ry=\"10\" fill=\"#fff\"/><ellipse cx=\"62\" cy=\"60\" rx=\"17\" ry=\"15\" fill=\"url(#' + id + 'f)\" ' + O + '/><g class=\"fc\"><g class=\"eo\"><g class=\"blink\"><ellipse cx=\"67\" cy=\"56\" rx=\"5\" ry=\"6.4\" fill=\"#fff\" ' + O + '/><circle cx=\"69.2\" cy=\"57.2\" r=\"2.8\" fill=\"#2a2a2a\"/><circle cx=\"70.2\" cy=\"56\" r=\"1\" fill=\"#fff\"/></g><path d=\"M62 47 q5 -3.5 9 0\" fill=\"none\" ' + O + '/></g><g class=\"eh\"><path d=\"M62.5 57 q4.5 -6 9 0\" fill=\"none\" ' + O + '/></g><path d=\"M72 66 Q75 68 77 65\" fill=\"none\" ' + O + '/><ellipse cx=\"60\" cy=\"65\" rx=\"3\" ry=\"2\" fill=\"#ff8a80\" opacity=\".75\"/></g><ellipse cx=\"78.5\" cy=\"61\" rx=\"2.4\" ry=\"1.8\" fill=\"#f06292\"/>' + arms('#bcaaa4') + '</g>' + legs('#bcaaa4', '#f3ece6')); };\nconst bunnyArt = () => { if (PROF) return bunnySide(); const id = ID('cbn'); return svg('<defs>' + ball(id + 'f', '#f3ece6') + '</defs><g class=\"bodyup\"><g class=\"ears\"><ellipse cx=\"40\" cy=\"30\" rx=\"7\" ry=\"20\" fill=\"url(#' + id + 'f)\" ' + O + ' transform=\"rotate(-10 40 46)\"/><ellipse cx=\"40\" cy=\"32\" rx=\"3.4\" ry=\"14\" fill=\"#f8bbd0\" transform=\"rotate(-10 40 46)\"/><ellipse cx=\"60\" cy=\"30\" rx=\"7\" ry=\"20\" fill=\"url(#' + id + 'f)\" ' + O + ' transform=\"rotate(10 60 46)\"/><ellipse cx=\"60\" cy=\"32\" rx=\"3.4\" ry=\"14\" fill=\"#f8bbd0\" transform=\"rotate(10 60 46)\"/></g><ellipse cx=\"50\" cy=\"88\" rx=\"22\" ry=\"20\" fill=\"url(#' + id + 'f)\" ' + O + '/><circle cx=\"50\" cy=\"60\" r=\"17\" fill=\"url(#' + id + 'f)\" ' + O + '/><ellipse cx=\"50\" cy=\"92\" rx=\"11\" ry=\"10\" fill=\"#fff\"/>' + face(50, 60, .85) + '<ellipse cx=\"50\" cy=\"64\" rx=\"2.4\" ry=\"1.6\" fill=\"#f06292\"/>' + arms('#bcaaa4') + '</g>' + legs('#bcaaa4', '#f3ece6')); };\nconst eggShell = (id, c) => '<path d=\"M50 6 C70 6 82 36 82 54 C82 72 68 84 50 84 C32 84 18 72 18 54 C18 36 30 6 50 6 Z\" fill=\"url(#' + id + ')\" ' + O + '/><path d=\"M20 44 L30 38 L40 44 L50 38 L60 44 L70 38 L80 44\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/>' + [[34, 64], [50, 70], [66, 64]].map(([x, y]) => '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"3.4\" fill=\"#fff\" opacity=\".85\"/>').join('');\nconst eggArt = (c) => () => { const id = ID('ce'); return svg('<defs>' + ball(id + 'e', c) + '</defs><g class=\"bob\">' + eggShell(id + 'e', c) + face(50, 56, .9) + '</g>', '0 0 100 90'); };\nconst hatchArt = () => { const id = ID('cht'); return svg('<defs>' + ball(id + 'e', '#b3e5fc') + ball(id + 'c', '#ffe066') + '<clipPath id=\"' + id + 'lo\"><path d=\"M0 46 L20 40 L30 50 L40 40 L50 50 L60 40 L70 50 L80 40 L100 46 V100 H0 Z\"/></clipPath><clipPath id=\"' + id + 'hi\"><path d=\"M0 0 H100 V46 L80 40 L70 50 L60 40 L50 50 L40 40 L30 50 L20 40 L0 46 Z\"/></clipPath></defs><g class=\"chk\"><circle cx=\"50\" cy=\"44\" r=\"17\" fill=\"url(#' + id + 'c)\" ' + O + '/><ellipse cx=\"44\" cy=\"40\" rx=\"4.4\" ry=\"5.4\" fill=\"#fff\" ' + O + '/><ellipse cx=\"56\" cy=\"40\" rx=\"4.4\" ry=\"5.4\" fill=\"#fff\" ' + O + '/><circle cx=\"45\" cy=\"41\" r=\"2.3\" fill=\"#2a2a2a\"/><circle cx=\"57\" cy=\"41\" r=\"2.3\" fill=\"#2a2a2a\"/><ellipse cx=\"40\" cy=\"48\" rx=\"2.6\" ry=\"1.5\" fill=\"#ff8a80\" opacity=\".75\"/><ellipse cx=\"60\" cy=\"48\" rx=\"2.6\" ry=\"1.5\" fill=\"#ff8a80\" opacity=\".75\"/><path d=\"M47 47 L50 52 L53 47 Z\" fill=\"#ff9800\" ' + O + '/></g><g clip-path=\"url(#' + id + 'lo)\">' + eggShell(id + 'e') + '</g><g class=\"tshell\"><g clip-path=\"url(#' + id + 'hi)\">' + eggShell(id + 'e') + '</g></g>', '0 0 100 90'); };\nconst basketArt = () => { const id = ID('cba'); return svg('<defs>' + cyl(id + 'b', '#c49a6c') + ball(id + 'p', '#f48fb1') + ball(id + 'u', '#ce93d8') + ball(id + 'y', '#fff176') + '</defs><g class=\"bodyup\"><path d=\"M28 74 Q50 20 72 74\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"7\"/><path d=\"M28 74 Q50 20 72 74\" fill=\"none\" stroke=\"#a1887f\" stroke-width=\"4\"/><ellipse cx=\"38\" cy=\"68\" rx=\"8\" ry=\"10\" fill=\"url(#' + id + 'p)\" ' + O + '/><ellipse cx=\"62\" cy=\"68\" rx=\"8\" ry=\"10\" fill=\"url(#' + id + 'u)\" ' + O + '/><ellipse cx=\"50\" cy=\"64\" rx=\"8\" ry=\"10\" fill=\"url(#' + id + 'y)\" ' + O + '/><path d=\"M22 72 h56 l-6 34 h-44 z\" fill=\"url(#' + id + 'b)\" ' + O + '/><path d=\"M24 80 h52 M26 98 h48\" stroke=\"#8d6e63\" stroke-width=\"2\"/><path d=\"M24 72 q6 -6 10 0 q6 -6 10 0 q6 -6 10 0 q6 -6 10 0 q6 -6 12 0\" fill=\"#81c784\" ' + O + '/>' + face(50, 89, .9) + arms() + '</g>' + legs()); };\n// ---------- Fourth of July ----------\nconst usStarArt = () => { const id = ID('cus'); return svg('<defs>' + ball(id + 's', '#1e5bb8') + '</defs><g class=\"bodyup\">' + star(50, 74, 36, 'url(#' + id + 's)') + star(50, 74, 9, '#fff') + face(50, 80, .8, '#fff') + arms() + spark + '</g>' + legs()); };\nconst firecrackerArt = () => { const id = ID('cfc'); return svg('<defs>' + cyl(id + 'r', '#e53935') + '</defs><g class=\"bodyup\"><path d=\"M50 50 Q46 40 54 32\" fill=\"none\" stroke=\"#5d4037\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g class=\"fuse\">' + star(54, 30, 6, '#fff176') + '</g><rect x=\"34\" y=\"50\" width=\"32\" height=\"56\" rx=\"4\" fill=\"url(#' + id + 'r)\" ' + O + '/><path d=\"M34 60 h32 M34 98 h32\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M34 63 h32 M34 95 h32\" stroke=\"#1e5bb8\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"50\" rx=\"16\" ry=\"3.4\" fill=\"#ef9a9a\" ' + O + '/>' + face(50, 80, .85) + arms() + '</g>' + legs()); };\nconst buntingArt = (n) => { const cols = ['#e53935', '#fafafa', '#1e5bb8']; const sp = 1000 / n; let s = '<path d=\"M0 6 ' + Array.from({length: n}, (_, i) => 'Q' + (i * sp + sp / 2).toFixed(1) + ' 16 ' + ((i + 1) * sp).toFixed(1) + ' 6').join(' ') + '\" fill=\"none\" stroke=\"#5d4037\" stroke-width=\"2\"/>'; for (let i = 0; i < n; i++) { const x = i * sp + sp / 2; s += '<g class=\"flap\" style=\"animation-delay:' + (i * .13).toFixed(2) + 's\"><path d=\"M' + (x - sp * .4).toFixed(1) + ' 9 L' + (x + sp * .4).toFixed(1) + ' 9 L' + x.toFixed(1) + ' 44 Z\" fill=\"' + cols[i % 3] + '\" stroke=\"#2a2a2a\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>' + (i % 3 === 2 ? star(x, 20, 5, '#fff') : '') + '</g>'; } return svg(s, '0 0 1000 50'); };\n// confetti / heart / spark burst from a point\nconst burst = (x, y, cols, n, kind, up, lift) => { lift = lift || 0; for (let i = 0; i < n; i++) { const e = document.createElement('div'); const sz = (kind === 'heart' ? rnd(14, 24) : rnd(6, 11)) * (lift ? 1.45 : 1); e.className = 'critbit'; e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + sz + 'px;height:' + (kind === 'conf' ? sz * .5 : sz) + 'px;background:' + (kind === 'heart' ? 'none' : pick(cols)) + (kind === 'spark' ? ';border-radius:50%;box-shadow:0 0 10px ' + pick(cols) : ''); if (kind === 'heart') e.innerHTML = '<svg viewBox=\"0 0 100 90\" style=\"width:100%;height:100%\"><path d=\"M50 84 C30 78 12 60 14 40 C16 24 36 20 50 34 C64 20 84 24 86 40 C88 60 70 78 50 84 Z\" fill=\"' + pick(cols) + '\" stroke=\"#2a2a2a\" stroke-width=\"5\"/></svg>'; document.body.appendChild(e); live.add(e); const a = rnd(0, Math.PI * 2), sp = rnd(.5, 1) * (kind === 'spark' ? 150 : 110); const dx = up ? rnd(-60, 60) : Math.cos(a) * sp * (lift ? 1.2 : 1), dy = (up ? -rnd(120, 260) : Math.sin(a) * sp * (lift ? 1.2 : 1)) - lift; const t = rnd(1100, 1900); e.animate([{transform: 'translate(-50%,-50%) scale(.3) rotate(0)', opacity: 1}, {transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) scale(1) rotate(' + rnd(-360, 360) + 'deg)', opacity: 1, offset: .55}, {transform: 'translate(calc(-50% + ' + dx * 1.15 + 'px),calc(-50% + ' + (dy + (up ? -40 : 90)) + 'px)) scale(.8) rotate(' + rnd(-540, 540) + 'deg)', opacity: 0}], {duration: t, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards'}).finished.catch(() => {}).then(() => { e.remove(); live.delete(e); }); } };\nconst PARTY = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff4081', '#b388ff'], USA = ['#e53935', '#ffffff', '#1e88e5'], LOVE = ['#e53950', '#f48fb1', '#ff80ab', '#ffffff'];\nconst centerOf = (p) => [p.x + p.w() / 2, p.y + p.h() * .3];\n// ---------- Mother's Day ----------\nconst steam = (xs, y) => '<g class=\"steam\">' + xs.map((x, i) => '<path style=\"animation-delay:' + (i * .5) + 's\" d=\"M' + x + ' ' + y + ' q-4 -6 0 -12 q4 -6 0 -12\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".85\"/>').join('') + '</g>';\nconst bouquetArt = () => { const id = ID('cbq'); return svg('<defs>' + cyl(id + 'w', '#f8bbd0') + '</defs><g class=\"bodyup\"><g class=\"sway\"><path d=\"M40 64 L36 40 M50 64 L50 34 M60 64 L64 40\" stroke=\"#388e3c\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>' + flower5(36, 38, 6, '#ff8a80') + flower5(64, 38, 6, '#ce93d8') + flower5(50, 30, 7, '#fff176') + '<path d=\"M28 46 q-8 -6 -4 -14 q8 2 8 12 z M72 46 q8 -6 4 -14 q-8 2 -8 12 z\" fill=\"#66bb6a\" ' + O + '/></g><path d=\"M26 60 L74 60 L56 106 L44 106 Z\" fill=\"url(#' + id + 'w)\" ' + O + '/><path d=\"M42 74 q8 6 16 0\" fill=\"none\" stroke=\"#ec407a\" stroke-width=\"3\"/><path d=\"M50 76 l-8 6 l2 -10 z M50 76 l8 6 l-2 -10 z\" fill=\"#ec407a\" ' + O + '/>' + face(50, 88, .7) + arms() + '</g>' + legs()); };\nconst teacupArt = () => { const id = ID('ctc'); return svg('<defs>' + ball(id + 'c', '#fafafa') + '</defs><g class=\"bodyup\">' + steam([42, 50, 58], 58) + '<path d=\"M76 70 q16 0 12 14 q-3 8 -14 6\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"' + (LW + 3) + '\"/><path d=\"M76 70 q16 0 12 14 q-3 8 -14 6\" fill=\"none\" stroke=\"#fafafa\" stroke-width=\"3\"/><path d=\"M22 64 L78 64 Q76 98 50 100 Q24 98 22 64 Z\" fill=\"url(#' + id + 'c)\" ' + O + '/><path d=\"M25 74 Q50 80 75 74\" fill=\"none\" stroke=\"#64b5f6\" stroke-width=\"4\"/><ellipse cx=\"50\" cy=\"64\" rx=\"28\" ry=\"5\" fill=\"#a1887f\" ' + O + '/><ellipse cx=\"50\" cy=\"102\" rx=\"34\" ry=\"5\" fill=\"#bbdefb\" ' + O + '/>' + face(50, 86, .8) + arms() + '</g>' + legs()); };\nconst giftArt = () => { const id = ID('cgf'); return svg('<defs>' + cyl(id + 'b', '#f48fb1') + cyl(id + 'l', '#ec407a') + '</defs><g class=\"bodyup\"><rect x=\"26\" y=\"64\" width=\"48\" height=\"42\" rx=\"3\" fill=\"url(#' + id + 'b)\" ' + O + '/><rect x=\"46\" y=\"64\" width=\"8\" height=\"42\" fill=\"#fff59d\" ' + O + '/><g class=\"lid\"><rect x=\"22\" y=\"54\" width=\"56\" height=\"12\" rx=\"3\" fill=\"url(#' + id + 'l)\" ' + O + '/><rect x=\"46\" y=\"54\" width=\"8\" height=\"12\" fill=\"#fff59d\" ' + O + '/><path d=\"M50 54 C38 40 30 50 40 54 Z M50 54 C62 40 70 50 60 54 Z\" fill=\"#fff59d\" ' + O + '/></g>' + face(50, 88, .85) + arms() + '</g>' + legs()); };\n// ---------- Memorial Day ----------\nconst drumArt = () => { const id = ID('cdm'); return svg('<defs>' + cyl(id + 'd', '#e53935') + '</defs><g class=\"bodyup\"><g class=\"sticks\"><path d=\"M30 40 L50 60 M70 40 L50 60\" stroke=\"#8d6e63\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"40\" r=\"3\" fill=\"#fff\" ' + O + '/><circle cx=\"70\" cy=\"40\" r=\"3\" fill=\"#fff\" ' + O + '/></g><rect x=\"24\" y=\"62\" width=\"52\" height=\"42\" rx=\"4\" fill=\"url(#' + id + 'd)\" ' + O + '/><path d=\"M24 70 L37 96 L50 70 L63 96 L76 70\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"8\" rx=\"3\" fill=\"#1e5bb8\" ' + O + '/><rect x=\"22\" y=\"100\" width=\"56\" height=\"8\" rx=\"3\" fill=\"#1e5bb8\" ' + O + '/><ellipse cx=\"50\" cy=\"58\" rx=\"28\" ry=\"5\" fill=\"#fafafa\" ' + O + '/>' + face(50, 84, .75) + arms() + '</g>' + legs()); };\n// ---------- Father's Day ----------\nconst tieArt = () => { const id = ID('cti'); return svg('<defs>' + cyl(id + 't', '#1e5bb8') + '</defs><g class=\"bodyup\"><path d=\"M30 34 L50 44 L70 34 L66 46 L50 50 L34 46 Z\" fill=\"#fafafa\" ' + O + '/><path d=\"M43 44 L57 44 L55 54 L45 54 Z\" fill=\"url(#' + id + 't)\" ' + O + '/><path d=\"M45 54 L55 54 L68 92 L50 108 L32 92 Z\" fill=\"url(#' + id + 't)\" ' + O + '/><path d=\"M40 70 L60 62 M36 84 L64 72 M40 96 L62 86\" stroke=\"#ffd54f\" stroke-width=\"3\" stroke-linecap=\"round\"/>' + face(50, 76, .8) + arms() + '</g>' + legs()); };\nconst mugArt = () => { const id = ID('cmg'); return svg('<defs>' + cyl(id + 'm', '#4db6ac') + '</defs><g class=\"bodyup\">' + steam([40, 50, 60], 52) + '<path d=\"M74 66 q16 0 14 18 q-2 10 -14 8\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"' + (LW + 4) + '\"/><path d=\"M74 66 q16 0 14 18 q-2 10 -14 8\" fill=\"none\" stroke=\"#4db6ac\" stroke-width=\"4\"/><rect x=\"26\" y=\"56\" width=\"48\" height=\"50\" rx=\"6\" fill=\"url(#' + id + 'm)\" ' + O + '/><ellipse cx=\"50\" cy=\"57\" rx=\"22\" ry=\"4\" fill=\"#6d4c41\" ' + O + '/>' + face(50, 76, .85) + '<path d=\"M50 98 C44 94 44 88 47 88 C49 88 50 90 50 91 C50 90 51 88 53 88 C56 88 56 94 50 98 Z\" fill=\"#e53935\"/>' + arms() + '</g>' + legs()); };\nconst grillArt = () => { const id = ID('cgr'); return svg('<defs>' + ball(id + 'g', '#37474f') + '</defs><g class=\"bodyup\">' + steam([38, 50, 62], 54) + '<ellipse cx=\"40\" cy=\"64\" rx=\"9\" ry=\"4\" fill=\"#795548\" ' + O + '/><ellipse cx=\"60\" cy=\"64\" rx=\"9\" ry=\"4\" fill=\"#795548\" ' + O + '/><rect x=\"44\" y=\"58\" width=\"14\" height=\"5\" rx=\"2.5\" fill=\"#e57373\" ' + O + '/><path d=\"M20 68 L80 68\" stroke=\"#90a4ae\" stroke-width=\"2.4\"/><path d=\"M20 70 Q20 102 50 104 Q80 102 80 70 Z\" fill=\"url(#' + id + 'g)\" ' + O + '/>' + face(50, 86, 1, '#fff') + arms() + '</g>' + legs()); };\nconst toolboxArt = () => { const id = ID('ctb'); return svg('<defs>' + cyl(id + 'b', '#e53935') + '</defs><g class=\"bodyup\"><path d=\"M38 70 L38 60 Q50 52 62 60 L62 70\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"' + (LW + 3) + '\"/><path d=\"M38 70 L38 60 Q50 52 62 60 L62 70\" fill=\"none\" stroke=\"#90a4ae\" stroke-width=\"3\"/><g class=\"wrench\"><path d=\"M68 72 L82 46\" stroke=\"#2a2a2a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M68 72 L82 46\" stroke=\"#b0bec5\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M78 44 a6 6 0 1 1 10 4 l-4 -2 z\" fill=\"#b0bec5\" ' + O + '/></g><rect x=\"22\" y=\"68\" width=\"56\" height=\"38\" rx=\"4\" fill=\"url(#' + id + 'b)\" ' + O + '/><path d=\"M22 78 h56\" stroke=\"#b71c1c\" stroke-width=\"2\"/><rect x=\"45\" y=\"75\" width=\"10\" height=\"6\" rx=\"1\" fill=\"#cfd8dc\" ' + O + '/>' + face(50, 92, .85) + arms() + '</g>' + legs()); };\n// ---------- Labor Day ----------\nconst hardhatArt = () => { const id = ID('chh'); return svg('<defs>' + ball(id + 'h', '#fdd835') + ball(id + 's', '#ffcc80') + '</defs><g class=\"bodyup\"><circle cx=\"50\" cy=\"86\" r=\"21\" fill=\"url(#' + id + 's)\" ' + O + '/><path d=\"M26 74 Q26 44 50 42 Q74 44 74 74 Z\" fill=\"url(#' + id + 'h)\" ' + O + '/><path d=\"M50 42 L50 74 M40 46 L38 74 M60 46 L62 74\" stroke=\"#f9a825\" stroke-width=\"2\"/><rect x=\"18\" y=\"72\" width=\"64\" height=\"7\" rx=\"3\" fill=\"#fbc02d\" ' + O + '/>' + face(50, 90, .85) + arms() + '</g>' + legs()); };\nconst lunchArt = () => { const id = ID('clb'); return svg('<defs>' + cyl(id + 'l', '#42a5f5') + '</defs><g class=\"bodyup\"><path d=\"M40 60 L40 52 Q50 46 60 52 L60 60\" fill=\"none\" stroke=\"#2a2a2a\" stroke-width=\"' + (LW + 3) + '\"/><path d=\"M40 60 L40 52 Q50 46 60 52 L60 60\" fill=\"none\" stroke=\"#90a4ae\" stroke-width=\"3\"/><path d=\"M24 74 Q24 58 50 58 Q76 58 76 74 Z\" fill=\"url(#' + id + 'l)\" ' + O + '/><rect x=\"24\" y=\"72\" width=\"52\" height=\"34\" rx=\"3\" fill=\"url(#' + id + 'l)\" ' + O + '/><rect x=\"46\" y=\"70\" width=\"8\" height=\"7\" rx=\"1\" fill=\"#cfd8dc\" ' + O + '/>' + face(50, 90, .85) + arms() + '</g>' + legs()); };\nconst sunArt = () => { const id = ID('csu'); let r = ''; for (let i = 0; i < 12; i++) r += '<path d=\"M46 55 L54 55 L50 45 Z\" fill=\"#ffb300\" ' + O + ' transform=\"rotate(' + i * 30 + ' 50 80)\"/>'; return svg('<defs>' + ball(id + 's', '#ffd54f') + '</defs><g class=\"bodyup\"><g class=\"rays\">' + r + '</g><circle cx=\"50\" cy=\"80\" r=\"24\" fill=\"url(#' + id + 's)\" ' + O + '/><path d=\"M33 74 h14 v6 q-7 5 -14 0 z M53 74 h14 v6 q-7 5 -14 0 z M47 76 h6\" fill=\"#263238\" ' + O + '/><path d=\"M44 88 q6 5 12 0\" fill=\"none\" ' + O + '/>' + arms('#ffb300') + '</g>' + legs()); };\nconst beachArt = (c) => () => { const id = ID('cbb'); let w = ''; for (let i = 0; i < 6; i++) { const a0 = i * 60 * Math.PI / 180, a1 = (i + 1) * 60 * Math.PI / 180; w += '<path d=\"M50 46 L' + (50 + 32 * Math.sin(a0)).toFixed(1) + ' ' + (46 - 32 * Math.cos(a0)).toFixed(1) + ' A32 32 0 0 1 ' + (50 + 32 * Math.sin(a1)).toFixed(1) + ' ' + (46 - 32 * Math.cos(a1)).toFixed(1) + ' Z\" fill=\"' + (i % 2 ? '#fafafa' : [c, '#42a5f5', '#fdd835'][i / 2]) + '\"/>'; } return svg('<g class=\"bob\">' + w + '<circle cx=\"50\" cy=\"46\" r=\"32\" fill=\"none\" ' + O + '/><circle cx=\"50\" cy=\"46\" r=\"5\" fill=\"#fafafa\" ' + O + '/>' + face(50, 58, .8) + '</g>', '0 0 100 82'); };\n// ---------- styles ----------\nconst css = '.crit{position:fixed;left:0;top:0;z-index:980;pointer-events:none;will-change:transform;perspective:700px}.crit .turn,.crit .wob{position:absolute;inset:0;transform-style:preserve-3d}.crit .lay{position:absolute;inset:0;backface-visibility:visible}.crit .lay.front,.crit .lay.back{backface-visibility:hidden;-webkit-backface-visibility:hidden}.crit .lay.mid{filter:brightness(.86)}.crit .lay.mid:not(.core) [stroke=\"#2a2a2a\"],.crit .lay.core [stroke=\"#2a2a2a\"]:not(.legs *):not(.arml *):not(.armr *):not(.slegs *):not(.garm *):not(.can *){stroke:transparent}.crit .lay.side{filter:brightness(.8)}.crit .lay.mid .fc,.crit .lay.side .fc,.crit .lay:not(.core) .legs,.crit .lay:not(.core) .arml,.crit .lay:not(.core) .armr,.crit .lay:not(.core) .garm,.crit .lay:not(.core) .slegs,.crit .lay:not(.core) .can,.crit .lay:not(.core) .twig{display:none}.crit .wob{animation:none}.crit.walk .wob{animation:none}@keyframes cwobw{0%,100%{transform:rotateY(-5deg)}50%{transform:rotateY(5deg)}}.crit.fly .wob,.crit.float .wob{animation-duration:1.6s}@keyframes cwob{0%,100%{transform:rotateY(-13deg)}50%{transform:rotateY(13deg)}}'\n + '.crit .shadow{position:absolute;left:14%;right:14%;bottom:-3%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.42),rgba(0,0,0,0))}.crit.fly .shadow,.crit.float .shadow,.crit.noshadow .shadow{opacity:0}'\n + '.crit .es,.crit .eh,.crit .ms,.crit .mo,.crit .can,.crit .twig{display:none}.crit.strain .eo,.crit.strain .mh{display:none}.crit .head .mh,.crit .head .ms,.crit .head .mo{display:none!important}.crit.strain .es,.crit.strain .ms{display:inline}.crit.happy .eo{display:none}.crit.happy .eh{display:inline}.crit.wow .mh{display:none}.crit.wow .mo{display:inline}.crit.watering .can{display:inline}.crit.carry .twig{display:inline}'\n + '.crit .blink{transform-box:fill-box;transform-origin:center;animation:cb 4.2s infinite}@keyframes cb{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}.crit .sway{transform-box:view-box;transform-origin:50px 80px;animation:cs 3.4s ease-in-out infinite}@keyframes cs{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}'\n + '.crit .legl,.crit .legr{transform-box:fill-box;transform-origin:50% 0;transition:transform .3s}.crit.walk .legs{animation:clg .5s linear infinite}@keyframes clg{0%,50%,100%{transform:translateY(0)}25%,75%{transform:translateY(-3px)}}.crit.walk .legl{animation:cl .5s linear infinite}.crit.walk .legr{animation:cl .5s linear infinite;animation-delay:-.25s}@keyframes cl{0%{transform:rotate(12deg) translateY(0)}18%{transform:rotate(2deg) translateY(-9px) scaleY(.72)}34%{transform:rotate(-12deg) translateY(-5px) scaleY(.86)}50%{transform:rotate(-16deg) translateY(0)}100%{transform:rotate(12deg) translateY(0)}}'\n + '.crit .arml{transform-box:fill-box;transform-origin:100% 0;transition:transform .35s}.crit .armr{transform-box:fill-box;transform-origin:0 0;transition:transform .35s}.crit.walk .arml{animation:ca .5s ease-in-out infinite;animation-delay:-.25s}.crit.walk .armr{animation:ca .5s ease-in-out infinite}@keyframes ca{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(20deg)}}'\n + '.crit.walk .bodyup{transform-box:view-box;transform-origin:50px 106px;animation:cbob .5s infinite}@keyframes cbob{0%{transform:translateY(0) rotate(-2.5deg);animation-timing-function:ease-out}25%{transform:translateY(-4px) rotate(0);animation-timing-function:ease-in}50%{transform:translateY(0) rotate(2.5deg);animation-timing-function:ease-out}75%{transform:translateY(-4px) rotate(0);animation-timing-function:ease-in}100%{transform:translateY(0) rotate(-2.5deg)}}.crit .bodyup{transition:transform .45s cubic-bezier(.3,1.5,.5,1)}.crit.sit .bodyup{transform:translateY(8px)}.crit.sit .legl,.crit.sit .legr{transform:scaleY(.25)}.crit.watering .armr{transform:rotate(-115deg)}'\n + '.crit .drop{animation:cd .85s linear infinite;opacity:0}@keyframes cd{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(-14px,36px);opacity:0}}.crit.strain .bodyup{animation:csh .09s linear infinite}@keyframes csh{0%,100%{transform:translateX(0)}50%{transform:translateX(1.2px)}}.crit.strain .ck ellipse{fill:#ff5252;opacity:.85}'\n + '.crit .bud{transform-box:fill-box;transform-origin:50% 100%;transform:scale(0);transition:transform .7s cubic-bezier(.3,1.8,.5,1)}.crit.bloomed .bud{transform:scale(1)}.crit .spark g{opacity:0;transform-box:fill-box;transform-origin:center}.crit.happy .spark g{animation:ctw 1s ease-in-out infinite}@keyframes ctw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.15)}}'\n + '.crit .wing{transform-box:fill-box;transform-origin:20% 30%}.crit.fly .wing{animation:cw .16s linear infinite}@keyframes cw{0%,100%{transform:rotate(0)}50%{transform:rotate(-60deg)}}.crit.hop .bob{animation:ch .45s ease-in-out infinite}@keyframes ch{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}'\n + '.crit .wingl{transform-box:fill-box;transform-origin:100% 60%;animation:cwl .22s ease-in-out infinite}.crit .wingr{transform-box:fill-box;transform-origin:0 60%;animation:cwl .22s ease-in-out infinite reverse}@keyframes cwl{0%,100%{transform:scaleY(1) rotate(0)}50%{transform:scaleY(.35) rotate(8deg)}}'\n + '.crit .sl{animation:csl .5s ease-in-out infinite alternate}@keyframes csl{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}.crit .sl{transform-box:fill-box;transform-origin:0 50%}.crit.float .bob{animation:cfl 1.8s ease-in-out infinite}@keyframes cfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}'\n + '.crit .carve{animation:cfk 1.1s ease-in-out infinite}@keyframes cfk{0%,100%{opacity:.85}40%{opacity:1}70%{opacity:.7}}.crit.glow .lay:not(.mid):not(.side){filter:drop-shadow(0 0 10px #ffb300) drop-shadow(0 0 22px #ff6f00)}.crit.glow .carve{animation-duration:.25s}'\n + '.crit .tail{transform-box:view-box;transform-origin:50px 80px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.crit.strut .tail{transform:scale(1.22)}.crit .head{transform-box:view-box;transform-origin:50px 70px}.crit.gobble .head{animation:cgb .22s ease-in-out 8}@keyframes cgb{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg) translateY(-2px)}}'\n + '.crit .wavearm{transform-box:fill-box;transform-origin:0 50%}.crit.wave .armsx{transform-box:view-box;transform-origin:50px 66px;animation:cwv .5s ease-in-out 6}@keyframes cwv{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}'\n + '.crit .bulb{animation:cbl 1.6s ease-in-out infinite}@keyframes cbl{0%,100%{opacity:1}50%{opacity:.35}}.crit.twinkle .bulb{animation-duration:.45s}.crit.twinkle .lay:not(.mid):not(.side){filter:drop-shadow(0 0 8px rgba(255,236,179,.9))}.crit .tstar{transform-box:fill-box;transform-origin:center;transition:transform .6s}.crit.twinkle .tstar{transform:rotate(360deg) scale(1.25)}'\n + '.crit .wheel{transform-box:view-box;transform-origin:50px 50px}.crit .bow{transform-box:fill-box;transform-origin:50% 20%}.crit.happy .bow{animation:cbw .35s ease-in-out 6}@keyframes cbw{0%,100%{transform:rotate(0)}50%{transform:rotate(10deg)}}'\n + '.crit .note{position:absolute;right:-12%;top:-22%;font-size:5vh;color:white;text-shadow:0 2px 8px rgba(0,0,0,.45);opacity:0;white-space:nowrap;font-weight:800;font-family:-apple-system,Roboto,sans-serif}.crit.sing .note{animation:cn 1.4s ease-out 2}@keyframes cn{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-6vh)}}'\n + '.crit.inkst [fill^=\"rgba(255,255,255\"]{display:none}.crit:not(.side) .lay.pf,.crit.side .lay:not(.pf){display:none}.crit.side.walk .legl{animation:cpl .5s linear infinite}.crit.side.walk .legr{animation:cpl .5s linear infinite;animation-delay:-.25s}@keyframes cpl{0%{transform:rotate(24deg) translateY(0)}22%{transform:rotate(4deg) translateY(-6px)}50%{transform:rotate(-24deg) translateY(0)}100%{transform:rotate(24deg) translateY(0)}}.crit .parm{transform-box:fill-box;transform-origin:50% 8%}.crit.side .lay.pf.front .parm,.crit.side .lay.pf.back .parm{display:inline}.crit.side.walk .parm{animation:cpa .5s ease-in-out infinite}@keyframes cpa{0%,100%{transform:rotate(-26deg)}50%{transform:rotate(26deg)}}.crit.side.walk .bodyup{animation-name:cbobp}@keyframes cbobp{0%,50%,100%{transform:translateY(0) rotate(4deg)}25%,75%{transform:translateY(-4px) rotate(4deg)}}.crit3d .spr{width:100%;height:100%;background-repeat:no-repeat}.crit3d .note{right:0;top:8%}.crit3d.fl-l .note{right:auto;left:0}.critbit{position:fixed;z-index:981;pointer-events:none}.critrain{position:fixed;left:0;right:0;bottom:0;height:70vh;z-index:978;pointer-events:none}.critrain .band{stroke-dasharray:1;stroke-dashoffset:1;animation:crb 2.4s ease-out forwards}@keyframes crb{to{stroke-dashoffset:0}}.critrain .es,.critrain .eh,.critrain .ms,.critrain .mo{display:none}.critrain.happy .eo{display:none}.critrain.happy .eh{display:inline}.crit .hands{transform-box:view-box;transform-origin:50px 72px}.crit.midnight .hands{animation:chd .35s linear infinite}.crit .mn{transform-box:view-box;transform-origin:50px 72px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.crit.twelve .mn{transform:rotate(-51deg)}@keyframes chd{to{transform:rotate(360deg)}}.crit .ears{transform-box:view-box;transform-origin:50px 46px;animation:cear 2.6s ease-in-out infinite}@keyframes cear{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(-6deg)}94%{transform:rotate(5deg)}}.crit .fuse,.crit .flame{transform-box:fill-box;transform-origin:center;animation:cfz .25s ease-in-out infinite alternate}@keyframes cfz{from{transform:scale(.8)}to{transform:scale(1.15)}}.crit.fizz .fuse{animation-duration:.08s}.crit .str{transform-box:fill-box;transform-origin:50% 100%;animation:cs 1.2s ease-in-out infinite}.crit .flap{transform-box:fill-box;transform-origin:50% 0;animation:cfp 1.4s ease-in-out infinite alternate}@keyframes cfp{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}.crit.flutter .flap{animation-duration:.5s}.crit.wobble .wob{animation:cwg .22s ease-in-out infinite}@keyframes cwg{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}.crit .tshell{transform-box:view-box;transform-origin:30px 40px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.crit.hatched .tshell{transform:translate(-14px,-30px) rotate(-40deg)}.crit .chk{transform:translateY(22px);transition:transform .5s cubic-bezier(.3,1.6,.5,1) .15s}.crit.hatched .chk{transform:translateY(0)}.crit.emptied .chk{opacity:0}.crit .steam path{transform-box:fill-box;animation:cst 2s ease-in-out infinite;opacity:0}@keyframes cst{0%{transform:translateY(4px);opacity:0}40%{opacity:.85}100%{transform:translateY(-12px);opacity:0}}.crit.sizzle .steam path{animation-duration:.8s}.crit .lid{transform-box:view-box;transform-origin:22px 60px;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}.crit.opened .lid{transform:translate(-4px,-16px) rotate(-18deg)}.crit.drumming .sticks{animation:cdr .15s linear infinite alternate}@keyframes cdr{from{transform:translateY(-3px)}to{transform:translateY(2px)}}.crit .wrench{transform-box:fill-box;transform-origin:20% 90%}.crit.fixing .wrench{animation:cwr .3s ease-in-out infinite alternate}@keyframes cwr{from{transform:rotate(-25deg)}to{transform:rotate(20deg)}}.crit .rays{transform-box:view-box;transform-origin:50px 80px;animation:chd 12s linear infinite}.crit.soar .wing{animation-duration:.8s}.critnest{position:fixed;left:0;top:0;z-index:979;pointer-events:none}.critnest g{opacity:0;transition:opacity .6s}.critnest.s1 .n1,.critnest.s2 .n1,.critnest.s2 .n2,.critnest.s3 .n1,.critnest.s3 .n2,.critnest.s3 .n3,.critnest.s4 g{opacity:1}.critthread{position:fixed;top:0;width:0;border-left:1.5px solid rgba(255,255,255,.75);z-index:979;pointer-events:none;transform-origin:top}';\nconst stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);\nconst find = (sel) => { const q = [document]; while (q.length) { const n = q.shift(); const f = n.querySelector && n.querySelector(sel); if (f) return f; (n.querySelectorAll ? n.querySelectorAll('*') : []).forEach(x => x.shadowRoot && q.push(x.shadowRoot)); } return null; };\nconst onFace = () => { if (window.__critTest) return true; try { if ((window.__saverOn === \"__DASH__\") || !/\\/echo-show\\/?$/.test(location.pathname) || document.hidden) return false; const sc = window.__esvSC ? window.__esvSC() : (window.__echoSCc && window.__echoSCc.isConnected ? window.__echoSCc : (window.__echoSCc = find('swipe-card'))); const sw = sc && sc.swiper; if (!sw) return false; const li = window.__echoLogical ? window.__echoLogical(sw) : sw.activeIndex; return li === 1 || li === 5; } catch (x) { return false; } };\nconst floorY = () => { const m = find('[data-echo-mini]'); const r = m && m.getBoundingClientRect(); const cs = m && getComputedStyle(m); return r && r.height > 4 && r.bottom > innerHeight - 40 && r.right > 0 && r.left < innerWidth && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > .05 ? r.top - innerHeight * .012 : innerHeight * .975; };\nconst VH = () => innerHeight / 100; const rnd = (a, b) => a + Math.random() * (b - a); const pick = a => a[Math.floor(Math.random() * a.length)];\nconst wait = ms => new Promise(r => setTimeout(r, ms));\nlet busy = false, abort = false; const live = new Set();\nconst guard = () => { if (abort) throw new Error('abort'); };\n// actor: real 3D volume = the drawing extruded into stacked layers (front, darker body, back) that turn together\nconst actor = (artFn, wVh, hVh, cls, layers, prof) => { const d = document.createElement('div'); d.className = 'crit ' + (INK ? 'inkst ' : '') + (cls || ''); d.style.width = wVh + 'vh'; d.style.height = hVh + 'vh'; const L = layers || 10; const seq = []; const rr = Math.random; Math.random = () => { const v = rr(); seq.push(v); return v; }; let html, htmlP = ''; try { html = artFn(); if (prof) { Math.random = () => seq.length ? seq.shift() : rr(); PROF = true; SQV = (prof === true ? 1 : prof); htmlP = artFn(); } } finally { PROF = false; SQV = 1; Math.random = rr; } const depth = wVh * VH() * (L > 7 ? (window.__critDepth || .3) : L > 5 ? .26 : .18); const RS = window.__critRound === undefined ? 0 : window.__critRound; const sc = (z) => { const t = Math.min(1, Math.abs(z) / (depth / 2 + .8)); return (1 - RS + RS * Math.sqrt(1 - t * t)).toFixed(3); };\n  const build = (html, pf) => { let lays = ''; for (let k = 0; k < L; k++) { const z = depth / 2 - k * depth / (L - 1); lays += '<div class=\"lay mid' + (k === (L - 1) >> 1 ? ' core' : '') + '\" style=\"transform:translateZ(' + z.toFixed(1) + 'px) scale(' + (L > 7 ? sc(z) : 1) + ')\">' + html + '</div>'; }\n  const zf = (depth / 2 + .8).toFixed(1); const fs = L > 7 ? (1 - RS * .55).toFixed(3) : 1; lays += '<div class=\"lay front\" style=\"transform:translateZ(' + zf + 'px) scale(' + fs + ')\">' + html + '</div><div class=\"lay back\" style=\"transform:translateZ(-' + zf + 'px) rotateY(180deg) scale(' + fs + ')\"><div style=\"width:100%;height:100%;transform:scaleX(-1)\">' + html + '</div></div>';\n  lays += '<div class=\"lay side\" style=\"left:calc(50% - ' + (depth / 2).toFixed(1) + 'px);width:' + depth.toFixed(1) + 'px;transform:rotateY(90deg)\">' + html.replace('<svg ', '<svg preserveAspectRatio=\"none\" ') + '</div>'; return pf ? lays.replace(/class=\"lay /g, 'class=\"lay pf ') : lays; };\n  if (prof && prof !== 1 && prof !== true) htmlP = htmlP.replace('style=\"width:100%', 'style=\"transform:scaleX(' + prof + ');width:100%');\n  const lays = build(html, false) + (prof ? build(htmlP, true) : '');\n  d.innerHTML = '<div class=\"shadow\"></div><div class=\"turn\"><div class=\"wob\">' + lays + '</div></div><div class=\"note\">♪</div>'; document.body.appendChild(d); live.add(d);\n  const a = {d, x: 0, y: 0, f: 1, w: () => d.getBoundingClientRect().width, h: () => d.getBoundingClientRect().height,\n    set(x, y) { this.x = x; this.y = y; d.style.transform = 'translate(' + x + 'px,' + y + 'px)'; },\n    move(x, y, ms, ease, extra) { const an = d.animate([{transform: 'translate(' + this.x + 'px,' + this.y + 'px)' + (extra ? extra[0] : '')}, {transform: 'translate(' + x + 'px,' + y + 'px)' + (extra ? extra[1] : '')}], {duration: ms, easing: ease || 'linear', fill: 'forwards'}); this.x = x; this.y = y; return an.finished.catch(() => {}); },\n    path(pts, ms, ease) { const kf = [{transform: 'translate(' + this.x + 'px,' + this.y + 'px)'}].concat(pts.map(p => ({transform: 'translate(' + p[0] + 'px,' + p[1] + 'px)' + (p[2] || '')}))); const an = d.animate(kf, {duration: ms, easing: ease || 'ease-in-out', fill: 'forwards'}); const l = pts[pts.length - 1]; this.x = l[0]; this.y = l[1]; return an.finished.catch(() => {}); },\n    face(f) { this.f = f; this.ln = 0; d.querySelector('.turn').style.transform = 'rotateY(' + (f === 1 ? 0 : 180) + 'deg)'; },\n    async lean(on) { const t = d.querySelector('.turn'); if (prof) { const base = this.f === 1 ? 0 : 180; const cur = getComputedStyle(t).transform; const edge = 'rotateY(' + (base + 90) + 'deg)'; await t.animate([{transform: cur === 'none' ? 'rotateY(0deg)' : cur}, {transform: edge}], {duration: 170, easing: 'ease-in'}).finished.catch(() => {}); d.classList.toggle('side', !!on); this.ln = 0; const tgt = 'rotateY(' + (base + this.ln) + 'deg)'; t.style.transform = tgt; return t.animate([{transform: edge}, {transform: tgt}], {duration: 200, easing: 'ease-out'}).finished.catch(() => {}); } this.ln = on ? (window.__critLean || 35) : 0; const tgt = 'rotateY(' + ((this.f === 1 ? 0 : 180) + this.ln) + 'deg)'; const cur = getComputedStyle(t).transform; t.style.transform = tgt; return t.animate([{transform: cur === 'none' ? 'rotateY(0deg)' : cur}, {transform: tgt}], {duration: 380, easing: 'ease-in-out'}).finished.catch(() => {}); },\n    async turn(f) { if (f === this.f) return; const t = d.querySelector('.turn'); const from = this.f === 1 ? 0 : 180; await t.animate([{transform: 'rotateY(' + from + 'deg)'}, {transform: 'rotateY(' + (from + 180) + 'deg)'}], {duration: 620, easing: 'ease-in-out'}).finished.catch(() => {}); this.face(f); },\n    spin(ms) { const t = d.querySelector('.turn'); const from = this.f === 1 ? 0 : 180; return t.animate([{transform: 'rotateY(' + from + 'deg)'}, {transform: 'rotateY(' + (from + 360) + 'deg)'}], {duration: ms || 900, easing: 'ease-in-out'}).finished.catch(() => {}); },\n    cls(c, on) { d.classList.toggle(c, on); }, say(t) { d.querySelector('.note').textContent = t; }, kill() { d.remove(); live.delete(d); } };\n  return a; };\n// generic walker: in, act, out\nconst walker = (...wa) => Object.assign(walker0(...wa), {acts: wa[1]});\nconst walker0 = (artFn, acts, w, h, sq) => async () => { const p = actor(artFn, w || 20, h || 24.4, '', undefined, sq || 1); const W = innerWidth, pw = p.w(), ph = p.h(); const ltr = Math.random() < .5; const y = floorY() - ph; const x0 = ltr ? -pw - 10 : W + 10, mid = W * rnd(.25, .65), x1 = ltr ? W + 10 : -pw - 10;\n  p.set(x0, y); p.face(ltr ? 1 : -1); p.lean(true); p.cls('walk', true); await p.move(mid, y, Math.abs(mid - x0) / (W / 9) * 1000); guard(); p.cls('walk', false); await p.lean(false);\n  const act = window.__critAct || pick(acts);\n  if (act === 'look') { await wait(400); await p.turn(-p.f); await wait(500); p.cls('wow', true); await wait(900); p.cls('wow', false); await p.turn(-p.f); await wait(300); }\n  if (act === 'spin') { p.cls('happy', true); await p.spin(1100); await wait(600); p.cls('happy', false); }\n  if (act === 'water') { p.cls('sit', true); await wait(700); guard(); p.cls('watering', true); await wait(2600); guard(); p.cls('watering', false); p.cls('happy', true); await wait(1600); p.cls('happy', false); p.cls('sit', false); await wait(500); }\n  if (act === 'bloom') { await wait(400); p.cls('strain', true); await wait(1900); guard(); p.cls('strain', false); p.cls('bloomed', true); p.cls('happy', true); await wait(1800); p.cls('happy', false); await wait(300); }\n  if (act === 'rest') { p.cls('sit', true); p.cls('happy', true); await wait(2600); guard(); p.cls('happy', false); p.cls('sit', false); await wait(500); }\n  if (act === 'glow') { p.cls('glow', true); p.say('hee hee!'); p.cls('sing', true); await p.move(p.x, y - 3 * VH(), 220, 'ease-out'); await p.move(p.x, y, 220, 'ease-in'); await wait(2200); p.cls('glow', false); p.cls('sing', false); }\n  if (act === 'gobble') { p.cls('gobble', true); p.say('gobble!'); p.cls('sing', true); await wait(2400); p.cls('gobble', false); p.cls('sing', false); }\n  if (act === 'strut') { p.cls('strut', true); await p.turn(-p.f); await wait(500); await p.turn(-p.f); await wait(900); p.cls('strut', false); }\n  if (act === 'wave') { p.cls('wave', true); p.cls('happy', true); await wait(3000); p.cls('wave', false); p.cls('happy', false); }\n  if (act === 'crow') { const b = actor(birdArt('crow'), 9, 8.1, 'fly'); const bw = b.w(), bh = b.h(); const fromL = Math.random() < .5; b.face(fromL ? 1 : -1); b.set(fromL ? -bw : W, VH() * 8); const ax = p.x + pw * (p.f === 1 ? .82 : .02) - bw * .4, ay = p.y + ph * .5 - bh * .85; await b.path([[W * .5, VH() * 20], [ax, ay]], 2600); guard(); b.cls('fly', false); b.cls('hop', true); await wait(900); b.cls('hop', false); p.cls('wow', true); b.say('caw!'); b.cls('sing', true); await wait(1500); p.cls('wow', false); p.cls('wave', true); b.cls('fly', true); await b.path([[ax + 120, ay - 140], [fromL ? W + bw : -bw * 2, -bh]], 1800, 'ease-in'); b.kill(); p.cls('wave', false); }\n  if (act === 'twinkle') { p.cls('twinkle', true); p.cls('happy', true); await wait(2800); p.cls('twinkle', false); p.cls('happy', false); }\n  if (act === 'decorate') { await wait(300); p.cls('strain', true); await wait(1600); guard(); p.cls('strain', false); p.cls('bloomed', true); p.cls('twinkle', true); p.cls('happy', true); await wait(1900); p.cls('happy', false); p.cls('twinkle', false); }\n  if (act === 'midnight') { p.cls('midnight', true); await wait(1700); guard(); p.cls('midnight', false); p.cls('twelve', true); p.cls('wow', true); await wait(900); guard(); p.cls('wow', false); const [cx, cy] = centerOf(p); burst(cx, cy, PARTY, 30, 'conf'); p.cls('happy', true); p.say('Happy New Year!'); p.cls('sing', true); await p.move(p.x, y - 4 * VH(), 240, 'ease-out'); await p.move(p.x, y, 240, 'ease-in'); await wait(1800); p.cls('happy', false); p.cls('sing', false); p.cls('twelve', false); }\n  if (act === 'pop') { p.cls('strain', true); await wait(1300); guard(); p.cls('strain', false); burst(p.x + pw / 2, p.y + ph * .3, PARTY, 34, 'conf'); p.cls('wow', true); await wait(900); p.cls('wow', false); p.cls('happy', true); await p.spin(900); await wait(800); p.cls('happy', false); }\n  if (act === 'love') { p.cls('happy', true); for (let k = 0; k < 3; k++) { const [cx, cy] = centerOf(p); burst(cx, cy, LOVE, 3, 'heart', true); await wait(700); } await wait(900); p.cls('happy', false); }\n  if (act === 'shine') { p.cls('happy', true); const [cx, cy] = centerOf(p); burst(cx, cy, ['#ffd54f', '#fff59d', '#ffca28'], 20, 'spark'); await wait(2200); p.cls('happy', false); }\n  if (act === 'hop') { p.cls('happy', true); for (let k = 0; k < 3; k++) { await p.move(p.x, y - 9 * VH(), 260, 'ease-out'); await p.move(p.x, y, 260, 'ease-in'); } await p.spin(800); p.cls('happy', false); }\n  if (act === 'fizz') { p.cls('fizz', true); p.cls('strain', true); await wait(1600); guard(); p.cls('fizz', false); p.cls('strain', false); burst(p.x + pw / 2, p.y + ph * .2, USA, 34, 'spark'); p.cls('happy', true); await p.spin(900); await wait(900); p.cls('happy', false); }\n  if (act === 'open') { p.cls('strain', true); await wait(1000); guard(); p.cls('strain', false); p.cls('opened', true); const [cx, cy] = centerOf(p); burst(cx, cy, LOVE, 6, 'heart', true); p.cls('happy', true); await wait(2200); p.cls('opened', false); p.cls('happy', false); await wait(400); }\n  if (act === 'sip') { p.cls('sizzle', true); p.cls('happy', true); p.say(pick(['ahh!', 'mmm!'])); p.cls('sing', true); await wait(2600); p.cls('sizzle', false); p.cls('happy', false); p.cls('sing', false); }\n  if (act === 'drum') { p.cls('drumming', true); p.say('rat-a-tat!'); p.cls('sing', true); for (let k = 0; k < 4; k++) { await p.move(p.x, y - 2 * VH(), 180, 'ease-out'); await p.move(p.x, y, 180, 'ease-in'); } await wait(900); p.cls('drumming', false); p.cls('sing', false); }\n  if (act === 'sizzle') { p.cls('sizzle', true); p.say('sizzle!'); p.cls('sing', true); p.cls('happy', true); await wait(2800); p.cls('sizzle', false); p.cls('sing', false); p.cls('happy', false); }\n  if (act === 'fix') { p.cls('fixing', true); p.say('clank!'); p.cls('sing', true); await wait(2400); p.cls('fixing', false); p.cls('sing', false); p.cls('happy', true); await wait(900); p.cls('happy', false); }\n  guard(); p.lean(true); p.cls('walk', true); await p.move(x1, y, Math.abs(x1 - mid) / (W / 9) * 1000); p.kill(); };\nconst peeker = (artFns) => async () => { const p = actor(pick(artFns), 22, 26.8); const W = innerWidth, H = innerHeight, w = p.w(), h = p.h(); const side = pick(['bottom', 'bottom', 'left', 'right']);\n  if (side === 'bottom') { const x = W * rnd(.12, .8) - w / 2; p.set(x, H + 4); for (let i = 0; i < 2; i++) { p.cls('wow', true); await p.move(x, H - h * .62, 650, 'cubic-bezier(.3,1.5,.5,1)'); guard(); await p.turn(-p.f); await wait(500); await p.turn(-p.f); p.cls('wow', false); p.cls('happy', i === 1); await wait(800); await p.move(x, H + 4, 420, 'ease-in'); guard(); await wait(1100); } }\n  else { const y = floorY() - h; const out = side === 'left' ? -w - 6 : W + 6, inn = side === 'left' ? -w * .35 : W - w * .65; p.face(side === 'left' ? 1 : -1); p.set(out, y); for (let i = 0; i < 2; i++) { await p.move(inn, y, 600, 'cubic-bezier(.3,1.5,.5,1)'); guard(); p.cls(i ? 'happy' : 'wow', true); await wait(1400); p.cls('wow', false); p.cls('happy', false); await p.move(out, y, 400, 'ease-in'); guard(); await wait(900); } }\n  p.kill(); };\nconst drape = async (artFn, cls, n3) => { const W = innerWidth; const d = document.createElement('div'); d.className = 'crit noshadow'; d.style.width = (W + 20) + 'px'; let dh = (W + 20) * .05; let rf = 0; if (n3 && sprOK[n3]) dh = (W + 20) * .095; d.style.height = dh + 'px'; if (n3 && sprOK[n3]) { const N = SPR[n3].anims[Object.keys(SPR[n3].anims)[0]], an = Object.keys(SPR[n3].anims)[0]; d.innerHTML = '<div style=\"position:absolute;left:0;top:0;width:100%;height:100%;background:url(' + R3 + n3 + '/' + an + '.webp' + V3 + ') 0 0/' + (dh * 4) + 'px ' + (dh * N) + 'px repeat-x\"></div>'; const el = d.firstChild, per = n3 === 'lights' ? 1500 : 1300; const st = () => { if (abort || !d.isConnected) return; const k = Math.floor((performance.now() / per % 1) * N); el.style.backgroundPositionY = (-k * dh) + 'px'; rf = requestAnimationFrame(st); }; requestAnimationFrame(st); } else d.innerHTML = '<div class=\"turn\"><div class=\"wob\" style=\"animation:none\"><div class=\"lay\">' + artFn() + '</div></div></div>'; document.body.appendChild(d); live.add(d); const up = 'translate(-10px,' + (-W * .06) + 'px)';\n  await d.animate([{transform: up}, {transform: 'translate(-10px,0px) rotate(0deg)'}], {duration: 1400, easing: 'cubic-bezier(.3,1.4,.5,1)', fill: 'forwards'}).finished.catch(() => {}); guard(); d.classList.add(cls); await d.animate([{transform: 'translate(-10px,0) rotate(0deg)'}, {transform: 'translate(-10px,6px) rotate(.8deg)'}, {transform: 'translate(-10px,0) rotate(-.8deg)'}, {transform: 'translate(-10px,0) rotate(0deg)'}], {duration: 6500, easing: 'ease-in-out', fill: 'forwards'}).finished.catch(() => {}); guard(); d.classList.remove(cls); await d.animate([{transform: 'translate(-10px,0)'}, {transform: up}], {duration: 1100, easing: 'ease-in', fill: 'forwards'}).finished.catch(() => {}); d.remove(); live.delete(d); };\nconst bounce = async (artMaker, cols, wv, hv, pre) => { const W = innerWidth; const ltr = Math.random() < .5; const off = Math.floor(Math.random() * cols.length); await Promise.all([0, 1, 2].map(async (i) => { const o = A3(pre + ((i + off) % cols.length), artMaker(cols[(i + off) % cols.length]), wv, hv, '', 7); const w = o.w(), h = o.h(); const y = floorY() - h; o.face(ltr ? 1 : -1); o.set(ltr ? -w - i * w * 1.4 : W + i * w * 1.4, y); const stop = ltr ? W * .55 - i * w * 1.3 : W * .45 + i * w * 1.3; const pts = []; for (let k = 1; k <= 10; k++) pts.push([o.x + (stop - o.x) * k / 10, k % 2 ? y - rnd(7, 11) * VH() : y]); await o.path(pts, 3800, 'linear'); guard(); o.cls('happy', true); await o.spin(900); await wait(800); o.cls('happy', false); await wait(i * 300); const end = ltr ? W + w * 2 : -w * 3; const pts2 = []; for (let k = 1; k <= 8; k++) pts2.push([stop + (end - stop) * k / 8, k % 2 ? y - rnd(6, 10) * VH() : y]); await o.path(pts2, 3000, 'linear'); o.kill(); })); };\nconst fireworks = (cols) => async () => { const W = innerWidth, H = innerHeight; for (let round = 0; round < 2; round++) { await Promise.all([0, 1, 2].map(async (i) => { await wait(i * rnd(400, 900)); const rc = pick(cols.filter(c => c !== '#ffffff')); const r = A3('rocket_' + rc.slice(1), rocketArt(rc), 5, 4.5, 'noshadow', 5); const w = r.w(); const x = W * rnd(.1, .85), top = H * rnd(.12, .35); r.set(x, floorY() - r.h()); r.spin(1400); await r.path([[x + rnd(-30, 30), H * .55], [x + rnd(-40, 40), top]], 1400, 'ease-out'); guard(); r.kill(); burst(x + w / 2, top, cols, 30, 'spark'); burst(x + w / 2, top, cols, 10, 'conf'); await wait(1600); })); guard(); } };\nconst birdKinds = ['cardinal', 'bluebird', 'chickadee', 'goldfinch'];\nconst S = {\n  plantWalk: walker(() => plantArt(pick(['violet', 'orchid', 'spider', 'cactus']))(), ['look', 'water', 'bloom', 'rest', 'water', 'bloom', 'spin']),\n  plantPeek: peeker([() => plantArt(pick(['violet', 'orchid', 'spider', 'cactus']))()]),\n  bird: async () => { const bk = pick(birdKinds); const b = A3('bird_' + bk, birdArt(bk), 13, 11.7, 'fly'); const W = innerWidth, w = b.w(), h = b.h(); const ltr = Math.random() < .5; b.face(ltr ? 1 : -1); const fy = floorY() - h; const lx = W * rnd(.25, .7); b.set(ltr ? -w : W, rnd(.05, .3) * innerHeight);\n    await b.path([[lx * .5 + (ltr ? 0 : W * .4), fy - 18 * VH()], [lx, fy]], 3200); guard(); b.cls('fly', false); b.cls('hop', true); await b.move(lx + 40 * b.f, fy, 900); b.cls('hop', false); guard(); await b.turn(-b.f); b.cls('sing', true); await wait(2400); guard(); await b.turn(-b.f); b.cls('hop', true); await b.move(lx + 90 * b.f, fy, 900); b.cls('hop', false); b.cls('fly', true); await b.path([[lx + 220 * b.f, fy - 25 * VH()], [ltr ? W + w : -w * 2, -h]], 2600, 'ease-in'); b.kill(); },\n  pair: async () => { const W = innerWidth; const ks = birdKinds.slice().sort(() => Math.random() - .5); const ltr = Math.random() < .5; const bs = [0, 1].map(i => { const b = A3('bird_' + ks[i], birdArt(ks[i]), 13, 11.7, 'hop'); b.face(ltr ? 1 : -1); return b; }); const w = bs[0].w(), h = bs[0].h(); const y = floorY() - h;\n    await Promise.all(bs.map(async (b, i) => { b.set(ltr ? -w - i * w * 1.3 : W + i * w * 1.3, y); await b.move(ltr ? W * .45 - i * w * 1.3 : W * .55 + i * w * 1.3, y, 4200); guard(); b.cls('hop', false); if (i === 1) { await b.turn(-b.f); b.cls('sing', true); await wait(1500); await b.turn(-b.f); } else await wait(2100); guard(); b.cls('hop', true); await b.move(ltr ? W + w * 2 : -w * 3, y, 4200); b.kill(); })); },\n  nest: async () => { const W = innerWidth, n = document.createElement('div'); n.className = 'critnest'; n.style.width = '24vh'; n.style.height = '15.4vh'; const n3 = sprOK.nest; if (n3) { const F = 24 * 3.66 / 2.75; n.innerHTML = '<div class=\"spr\" style=\"position:absolute;left:' + ((24 - F) / 2) + 'vh;top:' + (15.4 - .89 * F) + 'vh;width:' + F + 'vh;height:' + F + 'vh;background:url(' + R3 + 'nest/stage.webp' + V3 + ') 0 0/500% 100% no-repeat\"></div>'; } else n.innerHTML = nestArt(); document.body.appendChild(n); live.add(n); const nw = n.getBoundingClientRect().width, nh = n.getBoundingClientRect().height; const nx = W * rnd(.3, .62), ny = floorY() - nh; n.style.transform = 'translate(' + nx + 'px,' + ny + 'px)'; let stage = 0; const grow = () => { stage = Math.min(4, stage + 1); n.className = 'critnest s' + stage; if (n3) n.firstChild.style.backgroundPosition = (stage / 4 * 100) + '% 0'; };\n    const count = 3 + (Math.random() < .5 ? 1 : 0); const kinds = birdKinds.slice().sort(() => Math.random() - .5);\n    const one = async (i) => { await wait(i * 1500); const b = A3('bird_' + kinds[i % kinds.length], birdArt(kinds[i % kinds.length]), 13, 11.7, 'fly carry', 5); const w = b.w(), h = b.h();\n      for (let trip = 0; trip < 2; trip++) { guard(); const fromL = Math.random() < .5; b.face(fromL ? 1 : -1); b.set(fromL ? -w : W, rnd(.02, .35) * innerHeight); b.cls('carry', true); b.cls('fly', true);\n        const land = [nx + nw * rnd(.15, .6) - w * .2, ny - h * .55]; await b.path([[W * rnd(.1, .9), innerHeight * rnd(.05, .4)], [W * rnd(.15, .85), innerHeight * rnd(.1, .45)], land], rnd(3000, 4200)); guard(); b.cls('fly', false); b.cls('carry', false); grow(); b.cls('hop', true); await wait(700); b.cls('hop', false); if (Math.random() < .5) { await b.turn(-b.f); b.cls('sing', true); } await wait(rnd(500, 1300)); b.cls('sing', false); guard();\n        const outL = Math.random() < .5; b.cls('fly', true); await b.turn(outL ? -1 : 1); await b.path([[W * rnd(.2, .8), innerHeight * rnd(.05, .3)], [outL ? -w * 2 : W + w, -h]], rnd(2200, 3000), 'ease-in'); guard(); await wait(rnd(600, 1800)); }\n      b.kill(); };\n    await Promise.all(Array.from({length: count}, (_, i) => one(i))); n.className = 'critnest s4'; await wait(3500); n.style.transition = 'opacity 1.2s'; n.style.opacity = '0'; await wait(1300); n.remove(); live.delete(n); },\n  // Halloween\n  jackWalk: walker(jackArt, ['glow', 'glow', 'look', 'spin']),\n  jackPeek: peeker([jackArt]),\n  ghost: async () => { const g = A3('ghost', ghostArt, 18, 19.8, 'float'); const W = innerWidth, w = g.w(), h = g.h(); const ltr = Math.random() < .5; g.face(ltr ? 1 : -1); const y0 = innerHeight * rnd(.2, .5); g.d.style.opacity = '0'; g.set(ltr ? W * .1 : W * .75, y0); g.d.animate([{opacity: 0}, {opacity: .92}], {duration: 1200, fill: 'forwards'}); const pts = []; for (let i = 1; i <= 4; i++) pts.push([(ltr ? W * .1 : W * .75) + (ltr ? 1 : -1) * W * .13 * i, y0 + Math.sin(i * 1.7) * 6 * VH()]); await g.path(pts, 6000); guard(); g.cls('wow', true); g.say('boo!'); g.cls('sing', true); await g.move(g.x, g.y, 700, 'ease-out', [' scale(1)', ' scale(1.35)']); await wait(900); await g.move(g.x, g.y, 500, 'ease-in', [' scale(1.35)', ' scale(1)']); g.cls('wow', false); g.cls('sing', false); g.cls('happy', true); await g.spin(900); await wait(600); await g.d.animate([{opacity: .92}, {opacity: 0}], {duration: 1400, fill: 'forwards'}).finished.catch(() => {}); g.kill(); },\n  bats: async () => { const W = innerWidth, H = innerHeight; const n = 5 + Math.floor(Math.random() * 3); await Promise.all(Array.from({length: n}, async (_, i) => { await wait(i * 350); const bw = rnd(8, 12); const b = A3('bat', batArt, bw, bw * .7, 'fly', 5); b.d.style.height = (bw * .7) + 'vh'; const w = b.w(), h = b.h(); const ltr = Math.random() < .5; b.face(ltr ? 1 : -1); b.set(ltr ? -w : W, H * rnd(.05, .5)); const pts = []; const steps = 5; for (let k = 1; k <= steps; k++) pts.push([(ltr ? -w : W) + (ltr ? 1 : -1) * (W + w * 2) * k / steps, H * rnd(.03, .6), ' rotate(' + rnd(-18, 18).toFixed(0) + 'deg)']); await b.path(pts, rnd(5000, 7500), 'linear'); b.kill(); })); },\n  spiders: async () => { const W = innerWidth, H = innerHeight; const n = 2 + Math.floor(Math.random() * 2); await Promise.all(Array.from({length: n}, async (_, i) => { await wait(i * 900); const s = A3('spider', spiderArt, 9, 8.1, 'noshadow', 5); const w = s.w(), h = s.h(); const x = W * rnd(.1, .85); const th = document.createElement('div'); th.className = 'critthread'; th.style.left = (x + w / 2) + 'px'; document.body.appendChild(th); live.add(th); const drop = H * rnd(.25, .55); s.set(x, -h); const sync = (y) => { th.style.height = Math.max(0, y + h * .25) + 'px'; }; const step = async (y, ms) => { const y0 = s.y; const t0 = performance.now(); const tick = () => { const k = Math.min(1, (performance.now() - t0) / ms); sync(y0 + (y - y0) * k); if (k < 1 && !abort) requestAnimationFrame(tick); }; tick(); await s.move(x, y, ms, 'ease-in-out'); };\n    await step(drop, 2200); guard(); s.cls('wow', true); for (let k = 0; k < 3; k++) { await step(drop - 2 * VH(), 260); await step(drop, 260); } await s.spin(800); guard(); await wait(700); s.cls('wow', false); await step(-h, 2000); th.remove(); live.delete(th); s.kill(); })); },\n  // Thanksgiving\n  turkeyWalk: walker(turkeyArt, ['gobble', 'strut', 'gobble', 'look', 'spin'], 21, 25.6),\n  pumpkinWalk: walker(pumpkinArt, ['look', 'rest', 'spin', 'look']),\n  scarecrowWalk: walker(scarecrowArt, ['wave', 'crow', 'crow', 'look'], 22, 26.8, 0.5),\n  harvestPeek: peeker([turkeyArt, pumpkinArt]),\n  leaves: async () => { const W = innerWidth, H = innerHeight, cols = ['#d84315', '#ef6c00', '#f9a825', '#8d6e63', '#c62828']; const n = 18 + Math.floor(Math.random() * 7); await Promise.all(Array.from({length: n}, async (_, i) => { await wait(i * rnd(200, 450)); const ci = Math.floor(Math.random() * cols.length); const lw = rnd(11, 17); const l = A3('leaf_' + ci, leafArt(cols[ci]), lw, lw * .85, 'noshadow', 3); l.d.style.height = (lw * .85) + 'vh'; const x0 = W * rnd(-.05, .95); l.set(x0, -l.h()); const pts = []; const steps = 6, drift = rnd(-.25, .35) * W; const td = l.d.classList.contains('crit3d'); for (let k = 1; k <= steps; k++) pts.push([x0 + drift * k / steps + Math.sin(k * 1.6 + i) * 5 * VH(), (H + l.h()) * k / steps - l.h(), ' rotate(' + (k * rnd(td ? 15 : 40, td ? 35 : 80)).toFixed(0) + 'deg)' + (td ? '' : ' rotateY(' + (k * 70) + 'deg)')]); await l.path(pts, rnd(6000, 9000), 'linear'); l.kill(); })); },\n  // New Year\n  clockWalk: walker(clockArt, ['midnight', 'midnight', 'look', 'spin'], undefined, undefined, 0.5),\n  popperWalk: walker(popperArt, ['pop', 'pop', 'look']),\n  snowmanWalk: walker(snowmanArt, ['look', 'spin', 'rest'], 20, 24.4),\n  fireworks: fireworks(PARTY),\n  // Valentine's\n  heartWalk: walker(heartArt, ['love', 'love', 'spin', 'look'], undefined, undefined, 0.55),\n  letterWalk: walker(letterArt, ['love', 'look', 'spin'], undefined, undefined, 0.42),\n  roseWalk: walker(plantArt('rose'), ['water', 'bloom', 'love']),\n  // St. Patrick's\n  shamrockWalk: walker(shamrockArt, ['spin', 'look', 'shine', 'rest'], undefined, undefined, 0.5),\n  potGoldWalk: walker(potGoldArt, ['shine', 'shine', 'look']),\n  hatWalk: walker(hatArt, ['spin', 'look', 'shine'], undefined, undefined, 0.9),\n  rainbow: async () => { const W = innerWidth, H = innerHeight; const d = document.createElement('div'); d.className = 'critrain'; const cols = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#7e57c2']; const cloud = (x) => '<g transform=\"translate(' + x + ' 470)\"><circle cx=\"-34\" cy=\"0\" r=\"30\" fill=\"#fff\" stroke=\"#2a2a2a\" stroke-width=\"4\"/><circle cx=\"34\" cy=\"0\" r=\"30\" fill=\"#fff\" stroke=\"#2a2a2a\" stroke-width=\"4\"/><circle cx=\"0\" cy=\"-22\" r=\"38\" fill=\"#fff\" stroke=\"#2a2a2a\" stroke-width=\"4\"/><rect x=\"-60\" y=\"0\" width=\"120\" height=\"30\" fill=\"#fff\"/>' + face(0, -14, 2.4) + '</g>'; d.innerHTML = '<svg viewBox=\"0 0 1000 520\" preserveAspectRatio=\"xMidYMax meet\" style=\"width:100%;height:100%\">' + cols.map((c, i) => '<path class=\"band\" style=\"animation-delay:' + (i * .12) + 's\" pathLength=\"1\" d=\"M' + (110 + i * 22) + ' 480 A' + (390 - i * 22) + ' ' + (390 - i * 22) + ' 0 0 1 ' + (890 - i * 22) + ' 480\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"22\"/>').join('') + cloud(140) + cloud(860) + '</svg>'; let r3 = null; if (sprOK.rainbow) { const bw = Math.min(W, H * .7 * 1.92), bh = bw / 1.92; d.innerHTML = '<div style=\"position:absolute;bottom:0;left:' + ((W - bw) / 2) + 'px;width:' + bw + 'px;height:' + bh + 'px\"></div>'; const el = d.firstChild; const t0 = performance.now(); r3 = {bw, bh, x0: (W - bw) / 2}; const st = () => { if (abort || !d.isConnected) return; const e = performance.now() - t0, hap = d.classList.contains('happy'); const an = hap ? 'happy' : 'grow', N = SPR.rainbow.anims[an]; const k = hap ? Math.floor((e / 1100 % 1) * N) : Math.min(N - 1, Math.floor(e / 2800 * N)); el.style.background = 'url(' + R3 + 'rainbow/' + an + '.webp' + V3 + ') ' + (k / (N - 1) * 100) + '% 0/' + (N * 100) + '% 100% no-repeat'; requestAnimationFrame(st); }; requestAnimationFrame(st); }\n    document.body.appendChild(d); live.add(d); await wait(4200); guard(); burst(r3 ? r3.x0 + r3.bw * (8 / 9.6) : W * .86, r3 ? H - r3.bh * (.8 / 5) : H * .8, ['#ffd54f', '#fff59d', '#ffca28'], 26, 'spark', false, 130); d.classList.add('happy'); await wait(3000); guard(); d.style.transition = 'opacity 1.4s'; d.style.opacity = '0'; await wait(1500); d.remove(); live.delete(d); },\n  // Easter\n  bunnyWalk: walker(bunnyArt, ['hop', 'hop', 'look', 'rest'], 20, 24.4),\n  basketWalk: walker(basketArt, ['spin', 'look', 'shine'], undefined, undefined, 0.8),\n  hatch: async () => { const W = innerWidth; const e = A3('hatch', hatchArt, 14, 12.6, '', 7); const w = e.w(), h = e.h(); const x = W * rnd(.25, .65), y = floorY() - h; e.set(x, y); e.d.animate([{opacity: 0}, {opacity: 1}], {duration: 600}); await wait(900); guard(); e.cls('wobble', true); await wait(1800); guard(); e.cls('wobble', false); e.cls('hatched', true); await wait(700); e.say('peep!'); e.cls('sing', true); await wait(2000); guard(); const c = A3('bird_chick', birdArt('chick'), 9, 8.1, 'hop', 7); const ch = c.h(), cw = c.w(); const ltr = Math.random() < .5; c.face(ltr ? 1 : -1); c.set(x + w / 2 - cw / 2, y + h * .1); e.cls('emptied', true); await c.move(x + w / 2 - cw / 2, floorY() - ch, 400, 'ease-in'); guard(); await c.move(ltr ? W + cw : -cw * 2, floorY() - ch, 5200); c.kill(); await e.d.animate([{opacity: 1}, {opacity: 0}], {duration: 900, fill: 'forwards'}).finished.catch(() => {}); e.kill(); },\n  // Fourth of July\n  starWalk: walker(usStarArt, ['spin', 'shine', 'look', 'spin'], undefined, undefined, 0.45),\n  firecrackerWalk: walker(firecrackerArt, ['fizz', 'fizz', 'look']),\n  fireworksUSA: fireworks(USA),\n  // Mother's Day\n  bouquetWalk: walker(bouquetArt, ['love', 'spin', 'look']),\n  teacupWalk: walker(teacupArt, ['sip', 'sip', 'look']),\n  giftWalk: walker(giftArt, ['open', 'open', 'spin'], undefined, undefined, 0.72),\n  tulipWalk: walker(plantArt('tulip'), ['water', 'bloom', 'love']),\n  // Memorial Day\n  drumWalk: walker(drumArt, ['drum', 'drum', 'look'], undefined, undefined, 0.9),\n  poppyWalk: walker(plantArt('poppy'), ['water', 'bloom', 'rest']),\n  eagle: async () => { const W = innerWidth, H = innerHeight; const b = A3('bird_eagle', birdArt('eagle'), 20, 18, 'fly soar'); const w = b.w(), h = b.h(); const ltr = Math.random() < .5; b.face(ltr ? 1 : -1); b.set(ltr ? -w : W, H * rnd(.15, .3)); await b.path([[W * .3, H * rnd(.08, .2)], [W * .6, H * rnd(.15, .3)], [ltr ? W + w : -w * 2, H * rnd(.02, .15)]], 9000, 'ease-in-out'); b.kill(); },\n  // Father's Day\n  tieWalk: walker(tieArt, ['spin', 'look', 'rest'], undefined, undefined, 0.45),\n  mugWalk: walker(mugArt, ['sip', 'sip', 'look']),\n  grillWalk: walker(grillArt, ['sizzle', 'sizzle', 'look']),\n  toolboxWalk: walker(toolboxArt, ['fix', 'fix', 'look'], undefined, undefined, 0.6),\n  // Labor Day\n  hardhatWalk: walker(hardhatArt, ['look', 'spin', 'rest']),\n  lunchWalk: walker(lunchArt, ['look', 'spin', 'rest'], undefined, undefined, 0.62),\n  sunWalk: walker(sunArt, ['shine', 'spin', 'look']),\n  beachballs: () => bounce(beachArt, ['#e53935', '#ff7043', '#ab47bc', '#26a69a'], 10, 8.2, 'beach_'),\n  // Christmas\n  treeWalk: walker(treeArt, ['twinkle', 'decorate', 'decorate', 'spin', 'look'], 21, 25.6),\n  treePeek: peeker([treeArt]),\n  lights: () => drape(() => lightsArt(24), 'twinkle', 'lights'),\n  bunting: () => drape(() => buntingArt(18), 'flutter', 'bunting'),\n  ornaments: () => bounce(ornamentArt, ['#e53935', '#1e88e5', '#fdd835', '#8e24aa', '#43a047'], 11, 9, 'orn_'),\n  candy: () => bounce(candyArt, ['#f8bbd0', '#ce93d8', '#b2ebf2', '#fff59d', '#c5e1a5', '#ffccbc'], 10, 9, 'candy_'),\n  eggs: () => bounce(eggArt, ['#f48fb1', '#ce93d8', '#80deea', '#fff176', '#a5d6a7', '#ffab91'], 10, 9, 'egg_'),\n  wreath: async () => { const w0 = A3('wreath', wreathArt, 16, 17.3, '', 7); const W = innerWidth, w = w0.w(), h = w0.h(); const y = floorY() - h; const ltr = Math.random() < .5; const mid = W * rnd(.3, .6); const x0 = ltr ? -w : W; w0.set(x0, y); const wheel = () => w0.d.querySelectorAll('.wheel'); const dist = Math.abs(mid - x0), turns = dist / (Math.PI * h * .8) * 360 * (ltr ? 1 : -1); wheel().forEach(e => e.animate([{transform: 'rotate(0deg)'}, {transform: 'rotate(' + turns + 'deg)'}], {duration: 3000, easing: 'ease-out', fill: 'forwards'})); await w0.move(mid, y, 3000, 'ease-out'); guard(); w0.cls('happy', true); await w0.spin(1000); await wait(1400); w0.cls('happy', false); const x1 = ltr ? W + w : -w * 2; wheel().forEach(e => e.animate([{transform: 'rotate(' + turns + 'deg)'}, {transform: 'rotate(' + (turns * 2.2) + 'deg)'}], {duration: 2600, easing: 'ease-in', fill: 'forwards'})); await w0.move(x1, y, 2600, 'ease-in'); w0.kill(); }\n};\n\n// ---------- 3D (pre-rendered) characters: frames live in /local/critters3d/<name>/<anim>.webp ----------\nconst R3 = window.__crit3dBase || '__CRIT3D_BASE__';\nconst SPR = {\"turkey\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"gobble\":24,\"strut\":24},\"acts\":[\"gobble\",\"strut\",\"gobble\",\"look\",\"spin\"]},\"clock\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"midnight\":30},\"acts\":[\"midnight\",\"midnight\",\"look\",\"spin\"]},\"popper\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"pop\":28},\"acts\":[\"pop\",\"pop\",\"look\"]},\"snowman\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"rest\":22},\"acts\":[\"look\",\"spin\",\"rest\"]},\"heart\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"love\",\"love\",\"spin\",\"look\"]},\"letter\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"love\",\"look\",\"spin\"]},\"shamrock\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24,\"rest\":22},\"acts\":[\"spin\",\"look\",\"shine\",\"rest\"]},\"potgold\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"shine\",\"shine\",\"look\"]},\"lephat\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"spin\",\"look\",\"shine\"]},\"bunny\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"hop\":30,\"rest\":22},\"acts\":[\"hop\",\"hop\",\"look\",\"rest\"]},\"basket\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"spin\",\"look\",\"shine\"]},\"star\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"spin\",\"shine\",\"look\",\"spin\"]},\"firecracker\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"fizz\":28},\"acts\":[\"fizz\",\"fizz\",\"look\"]},\"bouquet\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"cheer\":24},\"acts\":[\"love\",\"spin\",\"look\"]},\"teacup\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"sip\":24},\"acts\":[\"sip\",\"sip\",\"look\"]},\"gift\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"open\":28},\"acts\":[\"open\",\"open\",\"spin\"]},\"drum\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"drum\":24},\"acts\":[\"drum\",\"drum\",\"look\"]},\"tie\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"rest\":22},\"acts\":[\"spin\",\"look\",\"rest\"]},\"mug\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"sip\":24},\"acts\":[\"sip\",\"sip\",\"look\"]},\"grill\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"sizzle\":26},\"acts\":[\"sizzle\",\"sizzle\",\"look\"]},\"toolbox\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"fix\":24},\"acts\":[\"fix\",\"fix\",\"look\"]},\"hardhat\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"rest\":22},\"acts\":[\"look\",\"spin\",\"rest\"]},\"lunchbox\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"rest\":22},\"acts\":[\"look\",\"spin\",\"rest\"]},\"sun\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"shine\":24},\"acts\":[\"shine\",\"spin\",\"look\"]},\"jack\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"glow\":26},\"acts\":[\"glow\",\"glow\",\"look\",\"spin\"]},\"pumpkin\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"rest\":22},\"acts\":[\"look\",\"rest\",\"spin\",\"look\"]},\"scarecrow\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"wave\":24,\"rest\":22},\"acts\":[\"wave\",\"wave\",\"look\",\"rest\"]},\"tree\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"twinkle\":26,\"decorate\":28,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"twinkle\",\"decorate\",\"decorate\",\"spin\",\"look\"]},\"plant_rose\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"cheer\":24,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"water\",\"bloom\",\"love\"]},\"plant_tulip\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"cheer\":24,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"water\",\"bloom\",\"love\"]},\"plant_poppy\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"rest\":22,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"water\",\"bloom\",\"rest\"]},\"plant_violet\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"rest\":22,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"look\",\"water\",\"bloom\",\"rest\",\"water\",\"bloom\",\"spin\"]},\"plant_orchid\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"rest\":22,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"look\",\"water\",\"bloom\",\"rest\",\"water\",\"bloom\",\"spin\"]},\"plant_spider\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"rest\":22,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"look\",\"water\",\"bloom\",\"rest\",\"water\",\"bloom\",\"spin\"]},\"plant_cactus\":{\"anims\":{\"walk\":12,\"turn\":10,\"spin\":20,\"look\":24,\"water\":30,\"bloom\":26,\"rest\":22,\"walk_g\":12,\"turn_g\":10},\"acts\":[\"look\",\"water\",\"bloom\",\"rest\",\"water\",\"bloom\",\"spin\"]}};\nconst SPRT = {walk: 500, turn: 420, walk_g: 500, turn_g: 420, spin: 1100, look: 2200, cheer: 2200, rest: 2600, water: 3600, bloom: 3000, hop: 2400, pop: 2600, fizz: 2800, open: 2800, sip: 2600, drum: 2400, sizzle: 2800, fix: 2400, shine: 2400, glow: 2600, wave: 2400, twinkle: 2800, decorate: 3200, gobble: 2400, strut: 2600, midnight: 3600};\nconst V3 = '?v=10';\nconst SPR2 = {\"bird_cardinal\":{\"anims\":{\"idle\":12,\"hop\":10,\"fly\":8,\"carry\":8,\"sing\":16,\"spin\":20,\"flip\":8},\"hc\":2.05},\"bird_bluebird\":{\"anims\":{\"idle\":12,\"hop\":10,\"fly\":8,\"carry\":8,\"sing\":16,\"spin\":20,\"flip\":8},\"hc\":2.05},\"bird_chickadee\":{\"anims\":{\"idle\":12,\"hop\":10,\"fly\":8,\"carry\":8,\"sing\":16,\"spin\":20,\"flip\":8},\"hc\":2.05},\"bird_goldfinch\":{\"anims\":{\"idle\":12,\"hop\":10,\"fly\":8,\"carry\":8,\"sing\":16,\"spin\":20,\"flip\":8},\"hc\":2.05},\"bird_chick\":{\"anims\":{\"idle\":12,\"hop\":10,\"spin\":20,\"flip\":8},\"hc\":1.7},\"bird_eagle\":{\"anims\":{\"soar\":16},\"hc\":2.05},\"bat\":{\"anims\":{\"fly\":8},\"hc\":1.9},\"ghost\":{\"anims\":{\"float\":16,\"wow\":12,\"happy\":12,\"spin\":20},\"hc\":2.7},\"spider\":{\"anims\":{\"dangle\":12,\"wow\":10,\"spin\":20},\"hc\":1.7},\"hatch\":{\"anims\":{\"idle\":1,\"wobble\":12,\"hatched\":16,\"emptied\":1},\"hc\":2.25},\"egg_0\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"egg_1\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"egg_2\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"egg_3\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"egg_4\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"egg_5\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.25},\"candy_0\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"candy_1\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"candy_2\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"candy_3\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"candy_4\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"candy_5\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.5},\"orn_0\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.05},\"orn_1\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.05},\"orn_2\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.05},\"orn_3\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.05},\"orn_4\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":2.05},\"beach_0\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.75},\"beach_1\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.75},\"beach_2\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.75},\"beach_3\":{\"anims\":{\"boing\":8,\"happy\":12,\"spin\":16},\"hc\":1.75},\"wreath\":{\"anims\":{\"roll\":12,\"happy\":12,\"spin\":20},\"hc\":2.3},\"nest\":{\"anims\":{\"stage\":5},\"hc\":1.0},\"leaf_0\":{\"anims\":{\"tumble\":24},\"hc\":2.2},\"leaf_1\":{\"anims\":{\"tumble\":24},\"hc\":2.2},\"leaf_2\":{\"anims\":{\"tumble\":24},\"hc\":2.2},\"leaf_3\":{\"anims\":{\"tumble\":24},\"hc\":2.2},\"leaf_4\":{\"anims\":{\"tumble\":24},\"hc\":2.2},\"rocket_ff5252\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_ffd740\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_40c4ff\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_69f0ae\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_ff4081\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_b388ff\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_e53935\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"rocket_1e88e5\":{\"anims\":{\"fly\":6,\"spin\":16},\"hc\":2.3},\"lights\":{\"anims\":{\"twinkle\":6},\"hc\":2.3},\"bunting\":{\"anims\":{\"flutter\":8},\"hc\":2.3},\"rainbow\":{\"anims\":{\"grow\":24,\"happy\":12},\"hc\":2.3}};\nObject.assign(SPR, SPR2);\nconst sprOK = {}, sprImg = {};\nObject.keys(SPR).forEach(n => { const im = new Image(); im.onload = () => { sprOK[n] = true; }; im.src = R3 + n + '/' + Object.keys(SPR[n].anims)[0] + '.webp' + V3; });\nconst sprLoad = (n) => Promise.race([Promise.all(Object.keys(SPR[n].anims).map(a => new Promise(res => { const k = n + '/' + a; if (sprImg[k] && sprImg[k].complete) return res(); const im = new Image(); im.onload = im.onerror = () => res(); im.src = R3 + k + '.webp' + V3; sprImg[k] = im; }))), wait(8000)]);\nconst sprActor = (n, hVh) => { const d = document.createElement('div'); d.className = 'crit crit3d'; d.style.width = d.style.height = hVh + 'vh'; d.innerHTML = '<div class=\"spr\"></div><div class=\"note\">♪</div>'; document.body.appendChild(d); live.add(d); const sp = d.firstChild; let raf = 0;\n  const a = {d, x: 0, y: 0, f: 1, w: () => d.getBoundingClientRect().width, h: () => d.getBoundingClientRect().height,\n    set(x, y) { this.x = x; this.y = y; d.style.transform = 'translate(' + x + 'px,' + y + 'px)'; },\n    move(x, y, ms, ease) { const an = d.animate([{transform: 'translate(' + this.x + 'px,' + this.y + 'px)'}, {transform: 'translate(' + x + 'px,' + y + 'px)'}], {duration: ms, easing: ease || 'linear', fill: 'forwards'}); this.x = x; this.y = y; return an.finished.catch(() => {}); },\n    face(f) { this.f = f; sp.style.transform = f === 1 ? '' : 'scaleX(-1)'; d.classList.toggle('fl-l', f === -1); },\n    show(an, fr) { const N = SPR[n].anims[an]; sp.style.backgroundImage = 'url(' + R3 + n + '/' + an + '.webp' + V3 + ')'; sp.style.backgroundSize = (N * 100) + '% 100%'; sp.style.backgroundPosition = (N > 1 ? fr / (N - 1) * 100 : 0) + '% 0'; },\n    play(an, ms, opt) { opt = opt || {}; cancelAnimationFrame(raf); const N = SPR[n].anims[an]; const t0 = performance.now(); ms = ms || SPRT[an] || 1000; return new Promise(res => { const tick = () => { if (abort) return res(); let k = (performance.now() - t0) / ms; if (opt.loop) k = k % 1; else if (k >= 1) { this.show(an, opt.rev ? 0 : N - 1); return res(); } let fr = Math.min(N - 1, Math.floor(k * N)); if (opt.rev) fr = N - 1 - fr; this.show(an, fr); raf = requestAnimationFrame(tick); }; tick(); }); },\n    stop() { cancelAnimationFrame(raf); },\n    cls(c, on) { d.classList.toggle(c, on); }, say(t) { d.querySelector('.note').textContent = t; }, kill() { cancelAnimationFrame(raf); d.remove(); live.delete(d); } };\n  return a; };\n// 3D stand-in for actor(): same API, plays the sprite strip that matches the actor's classes\nconst ST3 = ['carry', 'soar', 'fly', 'hop', 'wow', 'sing', 'emptied', 'hatched', 'wobble', 'happy'];\nconst A3 = (n, artFn, wv, hv, cls, layers) => { if (!sprOK[n]) return actor(artFn, wv, hv, cls, layers); sprLoad(n);\n  const cfg = SPR[n], an0 = Object.keys(cfg.anims)[0]; const d = document.createElement('div'); d.className = 'crit crit3d ' + (cls || ''); d.style.width = wv + 'vh'; d.style.height = hv + 'vh';\n  const F = hv * 3.66 / cfg.hc; d.innerHTML = '<div class=\"fl\" style=\"position:absolute;left:' + ((wv - F) / 2) + 'vh;top:' + (hv - .89 * F) + 'vh;width:' + F + 'vh;height:' + F + 'vh\"><div class=\"spr\"></div></div><div class=\"note\">♪</div>'; document.body.appendChild(d); live.add(d);\n  const fl = d.firstChild, sp = fl.firstChild; let raf = 0, one = null, cur = '';\n  const show = (an, fr) => { const N = cfg.anims[an]; sp.style.backgroundImage = 'url(' + R3 + n + '/' + an + '.webp' + V3 + ')'; sp.style.backgroundSize = (N * 100) + '% 100%'; sp.style.backgroundPosition = (N > 1 ? fr / (N - 1) * 100 : 0) + '% 0'; };\n  const pickAn = () => { for (const c of ST3) if (d.classList.contains(c) && cfg.anims[c]) return c; return an0; };\n  const DUR = {fly: 420, carry: 420, soar: 1800, hop: 450, idle: 1600, sing: 1300, wow: 600, happy: 1000, float: 1800, dangle: 1600, wobble: 600, hatched: 1200, boing: 380, roll: 700, tumble: 2600};\n  const t0 = performance.now(); let ax = null, at = 0; const tick = () => { if (abort) return; if (!one && /\\b(fly|carry|soar)\\b/.test(d.className)) { const nw = performance.now(); if (nw - at > 160) { const x = d.getBoundingClientRect().x; if (ax !== null && Math.abs(x - ax) > 3) { const sg = x > ax ? 1 : -1; if (sg !== a.f) a.face(sg); } ax = x; at = nw; } } else ax = null; if (!one) { const an = pickAn(); const N = cfg.anims[an]; const k = ((performance.now() - t0) / (DUR[an] || 1000)) % 1; show(an, Math.floor(k * N)); } raf = requestAnimationFrame(tick); };\n  const tf = (x, y, e) => 'translate(' + x + 'px,' + y + 'px)' + (e || '');\n  const a = {d, x: 0, y: 0, f: 1, w: () => d.getBoundingClientRect().width, h: () => d.getBoundingClientRect().height,\n    set(x, y) { this.x = x; this.y = y; d.style.transform = tf(x, y); },\n    move(x, y, ms, ease, extra) { const an = d.animate([{transform: tf(this.x, this.y, extra && extra[0])}, {transform: tf(x, y, extra && extra[1])}], {duration: ms, easing: ease || 'ease-in-out', fill: 'forwards'}); this.x = x; this.y = y; return an.finished.catch(() => {}); },\n    path(pts, ms, ease) { const kf = [{transform: tf(this.x, this.y)}].concat(pts.map(p => ({transform: tf(p[0], p[1], p[2])}))); const an = d.animate(kf, {duration: ms, easing: ease || 'ease-in-out', fill: 'forwards'}); const l = pts[pts.length - 1]; this.x = l[0]; this.y = l[1]; return an.finished.catch(() => {}); },\n    face(f) { this.f = f; fl.style.transform = f === 1 ? '' : 'scaleX(-1)'; d.classList.toggle('fl-l', f === -1); },\n    async turn(f) { if (f === this.f) return; if (cfg.anims.flip) { const N = cfg.anims.flip, s0 = performance.now(), ms = 420; one = 'flip'; await new Promise(res => { const st = () => { if (abort) return res(); const k = (performance.now() - s0) / ms; if (k >= 1) return res(); show('flip', Math.min(N - 1, Math.floor(k * N))); requestAnimationFrame(st); }; st(); }); this.face(f); one = null; return; } const a1 = fl.animate([{transform: 'scaleX(' + this.f + ')'}, {transform: 'scaleX(0)'}], {duration: 160, fill: 'forwards'}); await a1.finished.catch(() => {}); this.face(f); a1.cancel(); await fl.animate([{transform: 'scaleX(0)'}, {transform: 'scaleX(' + f + ')'}], {duration: 160}).finished.catch(() => {}); },\n    spin(ms) { if (!cfg.anims.spin) return wait(ms); const N = cfg.anims.spin, s0 = performance.now(); one = 'spin'; return new Promise(res => { const st = () => { if (abort) return res(); const k = (performance.now() - s0) / ms; if (k >= 1) { one = null; return res(); } show('spin', Math.min(N - 1, Math.floor(k * N))); requestAnimationFrame(st); }; st(); }); },\n    cls(c, on) { d.classList.toggle(c, on); }, say(t) { d.querySelector('.note').textContent = t; },\n    kill() { cancelAnimationFrame(raf); d.remove(); live.delete(d); } };\n  tick(); return a; };\nconst sprPick = (names) => { const ok = names.filter(n => sprOK[n]); return ok.length ? pick(ok) : null; };\nconst ctr3 = (p, sz, fy) => [p.x + sz / 2, p.y + sz * (fy || .45)];\nconst sing = async (p, txt, pr) => { p.say(txt); p.cls('sing', true); await pr; p.cls('sing', false); };\nconst act3 = async (p, n, act, sz) => { const A = SPR[n].anims; const T = (an) => SPRT[an] || 2400;\n  if (act === 'love') { const pr = p.play('cheer'); for (let k = 0; k < 3; k++) { const [cx, cy] = ctr3(p, sz, .35); burst(cx, cy, LOVE, 3, 'heart', true, 90); await wait(650); } await pr; return; }\n  if (act === 'shine') { const an = A.shine ? 'shine' : 'cheer'; const pr = p.play(an); const [cx, cy] = ctr3(p, sz, .4); burst(cx, cy, ['#ffd54f', '#fff59d', '#ffca28'], 20, 'spark', false, 130); await pr; return; }\n  if (act === 'midnight') { const pr = p.play('midnight'); await wait(T('midnight') * .62); guard(); const [cx, cy] = ctr3(p, sz, .35); burst(cx, cy, PARTY, 34, 'conf', false, 150); await sing(p, 'Happy New Year!', pr); await wait(600); return; }\n  if (act === 'pop') { const pr = p.play('pop'); await wait(T('pop') * .46); guard(); const [cx, cy] = ctr3(p, sz, .12); burst(cx, cy, PARTY, 34, 'conf', false, 150); await pr; return; }\n  if (act === 'fizz') { const pr = p.play('fizz'); await wait(T('fizz') * .6); guard(); const [cx, cy] = ctr3(p, sz, .15); burst(cx, cy, USA, 34, 'spark', false, 130); await pr; return; }\n  if (act === 'open') { const pr = p.play('open'); await wait(T('open') * .38); guard(); const [cx, cy] = ctr3(p, sz, .3); burst(cx, cy, LOVE, 6, 'heart', true, 90); await pr; return; }\n  if (act === 'bloom' || act === 'decorate') { const pr = p.play(act); await wait(T(act) * .5); guard(); const [cx, cy] = ctr3(p, sz, .3); burst(cx, cy, ['#ffd54f', '#fff59d', '#ffca28', '#f48fb1'], 18, 'spark', false, 130); await pr; return; }\n  const SAY = {gobble: 'gobble!', glow: 'hee hee!', sip: pick(['ahh!', 'mmm!']), drum: 'rat-a-tat!', sizzle: 'sizzle!', fix: 'clank!'};\n  if (SAY[act]) return sing(p, SAY[act], p.play(act));\n  await p.play(A[act] ? act : 'look'); };\nconst walker3d = (names, fallback, acts) => { names = [].concat(names); acts = acts || SPR[names[0]].acts;\n  return Object.assign(async () => { const n = sprPick(names); if (!n) return fallback(); await sprLoad(n); guard(); const p = sprActor(n, 30); const W = innerWidth, sz = p.h(); const ltr = Math.random() < .5; const y = floorY() - sz * .89; const x0 = ltr ? -sz : W, mid = W * rnd(.2, .6), x1 = ltr ? W : -sz;\n    p.set(x0, y); p.face(ltr ? 1 : -1); p.play('walk', 0, {loop: true}); await p.move(mid, y, Math.abs(mid - x0) / (W / 9) * 1000); guard(); await p.play('turn'); guard();\n    const own = SPR[n].acts; const act = window.__critAct && own.includes(window.__critAct) ? window.__critAct : pick(own);\n    await act3(p, n, act, sz); const gr = (act === 'bloom' || act === 'decorate') && SPR[n].anims.walk_g ? '_g' : '';\n    guard(); await wait(250); await p.play('turn' + gr, 0, {rev: true}); guard(); p.play('walk' + gr, 0, {loop: true}); await p.move(x1, y, Math.abs(x1 - mid) / (W / 9) * 1000); p.kill(); }, {acts}); };\nconst peek3d = (names, fallback) => async () => { const n = sprPick([].concat(names)); if (!n) return fallback(); await sprLoad(n); guard(); const p = sprActor(n, 30); const W = innerWidth, H = innerHeight, sz = p.h(); const side = pick(['bottom', 'bottom', 'left', 'right']); p.show('look', 0);\n  if (side === 'bottom') { const x = W * rnd(.1, .75) - sz / 2; p.set(x, H + 4); for (let i = 0; i < 2; i++) { await p.move(x, H - sz * .75, 650, 'cubic-bezier(.3,1.5,.5,1)'); guard(); await p.play('look'); guard(); await p.move(x, H + 4, 420, 'ease-in'); guard(); await wait(1100); } }\n  else { const y = floorY() - sz * .89; const out = side === 'left' ? -sz : W, inn = side === 'left' ? -sz * .4 : W - sz * .6; p.face(side === 'left' ? 1 : -1); p.set(out, y); for (let i = 0; i < 2; i++) { await p.move(inn, y, 600, 'cubic-bezier(.3,1.5,.5,1)'); guard(); await p.play(i ? 'cheer' in SPR[n].anims ? 'cheer' : 'spin' : 'look'); guard(); await p.move(out, y, 400, 'ease-in'); guard(); await wait(900); } }\n  p.kill(); };\nconst W3 = {turkeyWalk: 'turkey', clockWalk: 'clock', popperWalk: 'popper', snowmanWalk: 'snowman', heartWalk: 'heart', letterWalk: 'letter', roseWalk: 'plant_rose', shamrockWalk: 'shamrock', potGoldWalk: 'potgold', hatWalk: 'lephat', bunnyWalk: 'bunny', basketWalk: 'basket', starWalk: 'star', firecrackerWalk: 'firecracker', bouquetWalk: 'bouquet', teacupWalk: 'teacup', giftWalk: 'gift', tulipWalk: 'plant_tulip', drumWalk: 'drum', poppyWalk: 'plant_poppy', tieWalk: 'tie', mugWalk: 'mug', grillWalk: 'grill', toolboxWalk: 'toolbox', hardhatWalk: 'hardhat', lunchWalk: 'lunchbox', sunWalk: 'sun', jackWalk: 'jack', pumpkinWalk: 'pumpkin', scarecrowWalk: 'scarecrow', treeWalk: 'tree'};\nconst PLANTS3 = ['plant_violet', 'plant_orchid', 'plant_spider', 'plant_cactus'];\nObject.keys(W3).forEach(k => { if (S[k]) S[k] = walker3d(W3[k], S[k]); });\nS.plantWalk = walker3d(PLANTS3, S.plantWalk, ['look', 'water', 'bloom', 'rest', 'spin']);\nS.plantPeek = peek3d(PLANTS3, S.plantPeek); S.jackPeek = peek3d('jack', S.jackPeek); S.treePeek = peek3d('tree', S.treePeek); S.harvestPeek = peek3d(['turkey', 'pumpkin'], S.harvestPeek);\nconst THEMES = {\n  mothers: ['bouquetWalk', 'teacupWalk', 'giftWalk', 'giftWalk', 'tulipWalk'],\n  memorial: ['drumWalk', 'drumWalk', 'poppyWalk', 'eagle', 'bunting'],\n  fathers: ['tieWalk', 'mugWalk', 'grillWalk', 'grillWalk', 'toolboxWalk'],\n  labor: ['hardhatWalk', 'lunchWalk', 'sunWalk', 'beachballs', 'beachballs'],\n  newyear: ['clockWalk', 'clockWalk', 'popperWalk', 'snowmanWalk', 'fireworks', 'fireworks'],\n  valentine: ['heartWalk', 'heartWalk', 'letterWalk', 'roseWalk', 'candy'],\n  stpat: ['shamrockWalk', 'shamrockWalk', 'potGoldWalk', 'hatWalk', 'rainbow'],\n  easter: ['bunnyWalk', 'bunnyWalk', 'basketWalk', 'eggs', 'hatch', 'hatch'],\n  july: ['starWalk', 'starWalk', 'firecrackerWalk', 'fireworksUSA', 'fireworksUSA', 'bunting'],\n  plants: ['plantWalk', 'plantWalk', 'plantWalk', 'plantPeek', 'bird', 'pair', 'nest'],\n  plantsOnly: ['plantWalk', 'plantWalk', 'plantPeek'], birdsOnly: ['bird', 'pair', 'nest'],\n  halloween: ['jackWalk', 'jackWalk', 'jackPeek', 'ghost', 'ghost', 'bats', 'spiders'],\n  thanksgiving: ['turkeyWalk', 'turkeyWalk', 'pumpkinWalk', 'scarecrowWalk', 'harvestPeek', 'leaves', 'leaves'],\n  christmas: ['treeWalk', 'treeWalk', 'treePeek', 'lights', 'ornaments', 'wreath']\n};\nconst NAMED = {'Demo (play all)': null, 'Off': null, 'Plants only': 'plantsOnly', 'Birds only': 'birdsOnly', 'Plants & birds': 'plants', 'New Year': 'newyear', \"Valentine's Day\": 'valentine', \"St. Patrick's Day\": 'stpat', 'Easter': 'easter', 'Fourth of July': 'july', \"Mother's Day\": 'mothers', 'Memorial Day': 'memorial', \"Father's Day\": 'fathers', 'Labor Day': 'labor', 'Halloween': 'halloween', 'Thanksgiving': 'thanksgiving', 'Christmas': 'christmas'};\nconst easterOf = (Y) => { const a = Y % 19, b = Math.floor(Y / 100), c = Y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31); return [mo, ((h + l - 7 * m + 114) % 31) + 1]; };\nconst nthDow = (Y, M, dow, n) => { const f = new Date(Y, M - 1, 1).getDay(); return 1 + ((dow - f + 7) % 7) + (n - 1) * 7; };\nconst lastDow = (Y, M, dow) => { const last = new Date(Y, M, 0); return last.getDate() - ((last.getDay() - dow + 7) % 7); };\nconst themeFor = (m) => { if (m in NAMED) return NAMED[m]; const now = new Date(), mo = now.getMonth() + 1, dy = now.getDate(), Y = now.getFullYear(); const near = (M, D) => mo === M && dy <= D && dy >= D - 7; if (near(5, nthDow(Y, 5, 0, 2))) return 'mothers'; if (near(5, lastDow(Y, 5, 1))) return 'memorial'; if (near(6, nthDow(Y, 6, 0, 3))) return 'fathers'; if (near(9, nthDow(Y, 9, 1, 1))) return 'labor'; const [em] = easterOf(now.getFullYear()); if (mo === 3) return em === 3 && dy >= 18 ? 'easter' : 'stpat'; return ({1: 'newyear', 2: 'valentine', 4: 'easter', 7: 'july', 10: 'halloween', 11: 'thanksgiving', 12: 'christmas'})[mo] || 'plants'; };\nconst run = async (name) => { busy = true; abort = false; const watch = setInterval(() => { if (!onFace()) { abort = true; live.forEach(x => { x.getAnimations && x.getAnimations().forEach(a => a.cancel()); x.remove(); }); live.clear(); } }, 400);\n  let dog; try { await Promise.race([S[name](), new Promise(res => { dog = setTimeout(() => { abort = true; live.forEach(x => { x.getAnimations && x.getAnimations().forEach(a => a.cancel()); x.remove(); }); live.clear(); res(); }, 75000); })]); } catch (e) {} clearTimeout(dog); clearInterval(watch); live.forEach(x => x.remove()); live.clear(); busy = false; };\nconst DEMO = 'Demo (play all)';\nconst TLAB = {plants: 'Plants & birds', newyear: 'New Year', valentine: \"Valentine's Day\", stpat: \"St. Patrick's Day\", easter: 'Easter', mothers: \"Mother's Day\", memorial: 'Memorial Day', fathers: \"Father's Day\", july: 'Fourth of July', labor: 'Labor Day', halloween: 'Halloween', thanksgiving: 'Thanksgiving', christmas: 'Christmas'};\nconst SLAB = {plantPeek: 'peek-a-boo', jackPeek: 'peek-a-boo', treePeek: 'peek-a-boo', harvestPeek: 'peek-a-boo', potGoldWalk: 'pot of gold', hatWalk: 'green hat', lunchWalk: 'lunch box', beachballs: 'beach balls', pair: 'bird pair', nest: 'nest building', fireworksUSA: 'fireworks', bird: 'bird', plantWalk: 'potted plant', jackWalk: \"jack-o'-lantern\", tieWalk: 'necktie', mugWalk: 'coffee mug', hardhatWalk: 'hard hat', sunWalk: 'sun', starWalk: 'star', drumWalk: 'parade drum'};\nconst DQ = []; Object.keys(TLAB).forEach(t => { const seen = new Set(); THEMES[t].forEach(n => { if (seen.has(n)) return; seen.add(n); const acts = S[n].acts ? [...new Set(S[n].acts)] : [null]; acts.forEach(a => DQ.push({t, n, a})); }); });\nlet di = 0;\nconst label = (txt) => { let el = document.getElementById('critlabel'); if (!el) { el = document.createElement('div'); el.id = 'critlabel'; el.style.cssText = 'position:fixed;top:2.4vh;left:50%;transform:translateX(-50%);z-index:990;pointer-events:none;background:rgba(0,0,0,.55);color:#fff;font:600 2.6vh -apple-system,Roboto,sans-serif;padding:.8vh 2.2vh;border-radius:3vh;transition:opacity .4s;white-space:nowrap'; document.body.appendChild(el); } el.textContent = txt; el.style.opacity = txt ? '1' : '0'; };\nconst curMode = () => { let m = 'Auto (by month)'; try { m = (document.querySelector('home-assistant').hass.states[SEL] || {}).state || m; } catch (x) {} if (window.__critTheme) m = window.__critTheme; return m; };\nconst demoTick = async () => { if (curMode() !== DEMO) { label(''); return; } if (busy || !onFace()) { if (!onFace()) label(''); return; } const it = DQ[di++ % DQ.length]; const nm = SLAB[it.n] || it.n.replace(/Walk$/, '').replace(/([A-Z])/g, ' $1').toLowerCase(); label(TLAB[it.t] + ' \\u00b7 ' + nm + (it.a ? ' \\u00b7 ' + it.a : '') + '  (' + (((di - 1) % DQ.length) + 1) + '/' + DQ.length + ')'); window.__critAct = it.a || ''; await run(it.n); window.__critAct = ''; };\nsetInterval(demoTick, 1800);\nwindow.__critPlay = (name) => { if (busy || !onFace()) return false; if (!name && curMode() === DEMO) return false; let m = 'Auto (by month)'; try { m = (document.querySelector('home-assistant').hass.states[SEL] || {}).state || m; } catch (x) {} if (window.__critTheme) m = window.__critTheme; const th = themeFor(m); if (!th && !name) return false; run(S[name] ? name : pick(THEMES[th || 'plants'])); return true; };\nconst next = () => setTimeout(() => { window.__critPlay(); next(); }, rnd(150, 360) * 1000);\nnext(); setTimeout(() => window.__critPlay(), 15000); let was = false; setInterval(() => { const on = onFace(); if (on && !was && Math.random() < .35) setTimeout(() => window.__critPlay(), rnd(3000, 8000)); was = on; }, 1500);\n})(); }\nconst W = '__WEATHER__'; const CALS = __CALENDARS__;\nconst self = this; window.__echoGlEl = self;\nconst st = window.__echoGl = window.__echoGl || {p: 0, ev: null, at: 0, loading: false, hourly: null, daily: null, sub: false};\nconst rer = () => { const el = window.__echoGlEl; if (el && el.requestUpdate) el.requestUpdate('_config'); };\nconst N = 3;\nwindow.__echoGlSet = (p, anim) => { st.p = Math.max(0, Math.min(N - 1, p)); const r = window.__echoGlEl && window.__echoGlEl.shadowRoot; const c = r && r.querySelector('[data-glstack]'); if (c) { c.style.transition = anim === false ? 'none' : 'transform .5s cubic-bezier(.2,.8,.2,1)'; c.style.transform = 'translateY(' + (-st.p * 100) + '%)'; } if (r) r.querySelectorAll('[data-gldot]').forEach(d => { const on = +d.dataset.gldot === st.p; d.style.height = on ? '3.4vh' : '1.2vh'; d.style.opacity = on ? '1' : '.45'; }); };\nwindow.__echoGoGlance = (p) => { if (window.__echoMoved) return; window.__echoGlSet(p, false); if (window.__echoGoFace) window.__echoGoFace(5); };\nwindow.__echoGlT = (e, ph) => { const t = (e.changedTouches && e.changedTouches[0]) || e; const c = window.__echoGlEl && window.__echoGlEl.shadowRoot && window.__echoGlEl.shadowRoot.querySelector('[data-glstack]'); if (!c) return; if (ph === 1) { st.tx = t.clientX; st.ty = t.clientY; st.v = false; return; } if (st.ty == null) return; const dx = t.clientX - st.tx, dy = t.clientY - st.ty; if (ph === 2) { if (!st.v && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 1.2) st.v = true; if (st.v) { const h = c.parentNode.clientHeight || innerHeight; let off = dy; if ((st.p === 0 && dy > 0) || (st.p === N - 1 && dy < 0)) off = dy * 0.3; c.style.transition = 'none'; c.style.transform = 'translateY(calc(' + (-st.p * 100) + '% + ' + off + 'px))'; } return; } const v = st.v; st.ty = null; st.v = false; if (!v) return; window.__echoMoved = true; window.__echoGlSet(st.p + (dy < -60 ? 1 : dy > 60 ? -1 : 0)); };\nif ((!st.ev || Date.now() - st.at > 1800e3) && !st.loading && CALS.length) { st.loading = true; const s0 = new Date(); s0.setHours(0, 0, 0, 0); const e0 = new Date(s0.getTime() + 120 * 86400e3);\n  Promise.all(CALS.map(([id, col, ic]) => hass.callApi('GET', 'calendars/' + id + '?start=' + s0.toISOString() + '&end=' + e0.toISOString()).then(r => r.map(x => Object.assign({}, x, {col: col, ic: ic}))).catch(() => [])))\n    .then(all => { st.ev = all.flat().sort((a, b) => String(a.start.date || a.start.dateTime).localeCompare(String(b.start.date || b.start.dateTime))); st.at = Date.now(); st.loading = false; rer(); }); }\nif (!st.sub && hass.connection) { st.sub = true; ['hourly', 'daily'].forEach(ft => { try { hass.connection.subscribeMessage(m => { st[ft] = (m && m.forecast) || []; rer(); }, {type: 'weather/subscribe_forecast', entity_id: W, forecast_type: ft}).catch(() => {}); } catch (x) {} }); }\nconst esc = s => String(s == null ? '' : s).replace(/[&<>\"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;'}[c]));\nconst wi = {'clear-night': 'mdi:weather-night', 'cloudy': 'mdi:weather-cloudy', 'fog': 'mdi:weather-fog', 'hail': 'mdi:weather-hail', 'lightning': 'mdi:weather-lightning', 'lightning-rainy': 'mdi:weather-lightning-rainy', 'partlycloudy': 'mdi:weather-partly-cloudy', 'pouring': 'mdi:weather-pouring', 'rainy': 'mdi:weather-rainy', 'snowy': 'mdi:weather-snowy', 'snowy-rainy': 'mdi:weather-snowy-rainy', 'sunny': 'mdi:weather-sunny', 'windy': 'mdi:weather-windy', 'windy-variant': 'mdi:weather-windy-variant', 'exceptional': 'mdi:alert-circle-outline'};\nconst wn = {'clear-night': 'Clear', 'partlycloudy': 'Partly Cloudy', 'lightning-rainy': 'Thunderstorms', 'snowy-rainy': 'Sleet', 'windy-variant': 'Windy', 'exceptional': 'Alert'};\nconst w = states[W] || {state: '', attributes: {}}; const wa = w.attributes || {};\nconst cond = s => wn[s] || String(s || '').replace(/-/g, ' ').replace(/\\b./g, c => c.toUpperCase());\nconst tnow = wa.temperature != null ? Math.round(wa.temperature) : '--';\nconst daily = st.daily || []; const hourly = st.hourly || [];\nconst d0 = daily[0] || {}; const hi = d0.temperature != null ? Math.round(d0.temperature) : null, lo = d0.templow != null ? Math.round(d0.templow) : null;\nconst hl = hi != null ? 'H:' + hi + '°  L:' + (lo != null ? lo + '°' : '--') : '';\nconst night = w.state === 'clear-night' || (() => { const h = new Date().getHours(); return h < 6 || h >= 19; })();\nconst sky = ({sunny: 'linear-gradient(160deg,#3a8ee6,#7cc0f5)', 'clear-night': 'linear-gradient(160deg,#0d1b3d,#28406e)', partlycloudy: night ? 'linear-gradient(160deg,#1c2a4a,#4a5d7e)' : 'linear-gradient(160deg,#4f86c6,#9bbbdc)', cloudy: 'linear-gradient(160deg,#5b6779,#8d98a8)', fog: 'linear-gradient(160deg,#6d7682,#a3aab3)', rainy: 'linear-gradient(160deg,#3d4c63,#6a7d96)', pouring: 'linear-gradient(160deg,#2c3648,#56657c)', snowy: 'linear-gradient(160deg,#7f93ad,#c5d3e3)', lightning: 'linear-gradient(160deg,#2b2d42,#5b5f7a)', 'lightning-rainy': 'linear-gradient(160deg,#2b2d42,#5b5f7a)'})[w.state] || (night ? 'linear-gradient(160deg,#16213e,#3b4a6b)' : 'linear-gradient(160deg,#4a7fbf,#93b6da)');\nconst now = new Date(); const RED = '#ff453a';\nconst tile = (inner, extra) => '<div style=\"position:relative;border-radius:34px;overflow:hidden;box-sizing:border-box;box-shadow:0 12px 40px rgba(0,0,0,.35);' + (extra || 'background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28)') + '\">' + inner + '</div>';\nconst hrs = hourly.filter(x => new Date(x.datetime) >= new Date(now.getTime() - 3600e3)).slice(0, 8);\nconst hourRow = (n, fs) => '<div style=\"display:flex;justify-content:space-between;gap:1vh\">' + hrs.slice(0, n).map((x, i) => { const d = new Date(x.datetime); const lab = i === 0 ? 'Now' : (d.getHours() % 12 || 12) + (d.getHours() < 12 ? 'AM' : 'PM'); return '<div style=\"display:flex;flex-direction:column;align-items:center;gap:.8vh;min-width:0\"><div style=\"font-size:' + fs * 0.62 + 'vh;font-weight:600;opacity:.85\">' + lab + '</div><ha-icon icon=\"' + (wi[x.condition] || 'mdi:weather-cloudy') + '\" style=\"--mdc-icon-size:' + fs + 'vh\"></ha-icon><div style=\"font-size:' + fs * 0.72 + 'vh;font-weight:600\">' + (x.temperature != null ? Math.round(x.temperature) + '°' : '') + '</div></div>'; }).join('') + '</div>';\nconst evs = (st.ev || []).filter(x => { const e = x.end && (x.end.date ? new Date(x.end.date + 'T00:00:00') : new Date(x.end.dateTime)); return !e || e > now; });\nconst evDate = x => x.start.date ? new Date(x.start.date + 'T00:00:00') : new Date(x.start.dateTime);\nconst rel = d => { const t0 = new Date(); t0.setHours(0, 0, 0, 0); const dd = new Date(d); dd.setHours(0, 0, 0, 0); const n = Math.round((dd - t0) / 86400e3); return n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 7 ? dd.toLocaleDateString('en-US', {weekday: 'long'}) : dd.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}); };\n// analog clock\nconst __cf = window.__echoCF ? window.__echoCF(states) : {n: 'System', fam: '-apple-system, Helvetica Neue, Roboto, sans-serif', w: 600, sz: 1};\nconst hA = ((now.getHours() % 12) + now.getMinutes() / 60) * 30, mA = now.getMinutes() * 6;\nconst ticks = Array.from({length: 12}, (_, i) => { const a = i * 30 * Math.PI / 180; return '<line x1=\"' + (50 + 41 * Math.sin(a)).toFixed(2) + '\" y1=\"' + (50 - 41 * Math.cos(a)).toFixed(2) + '\" x2=\"' + (50 + 46 * Math.sin(a)).toFixed(2) + '\" y2=\"' + (50 - 46 * Math.cos(a)).toFixed(2) + '\" stroke=\"rgba(255,255,255,' + (i % 3 ? '.55' : '.95') + ')\" stroke-width=\"' + (i % 3 ? 1.2 : 2.2) + '\" stroke-linecap=\"round\"/>'; }).join('');\nconst nums = [12, 3, 6, 9].map((n, i) => { const a = i * 90 * Math.PI / 180; return '<text x=\"' + (50 + 33 * Math.sin(a)).toFixed(1) + '\" y=\"' + (50 - 33 * Math.cos(a) + 4.2).toFixed(1) + '\" text-anchor=\"middle\" font-size=\"' + (12 * __cf.sz).toFixed(1) + '\" font-weight=\"' + (__cf.n === 'System' && __cf.wt !== 'Thin' && __cf.wt !== 'Bold' ? 600 : __cf.w) + '\" fill=\"white\" font-family=\"' + __cf.fam.replace(/\"/g, '&quot;') + '\">' + n + '</text>'; }).join('');\nconst clockSvg = '<svg viewBox=\"0 0 100 100\" style=\"width:100%;height:100%;display:block\">' + ticks + nums + '<line x1=\"50\" y1=\"50\" x2=\"' + (50 + 21 * Math.sin(hA * Math.PI / 180)).toFixed(2) + '\" y2=\"' + (50 - 21 * Math.cos(hA * Math.PI / 180)).toFixed(2) + '\" stroke=\"white\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"50\" x2=\"' + (50 + 32 * Math.sin(mA * Math.PI / 180)).toFixed(2) + '\" y2=\"' + (50 - 32 * Math.cos(mA * Math.PI / 180)).toFixed(2) + '\" stroke=\"white\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"3.2\" fill=\"' + RED + '\"/><circle cx=\"50\" cy=\"50\" r=\"1.3\" fill=\"#111\"/></svg>';\n// page 0: today\nconst upNext = evs[0] ? '<div style=\"display:flex;align-items:center;gap:1.4vh;margin-top:auto;padding-top:2vh;border-top:1px solid rgba(255,255,255,.22)\"><ha-icon icon=\"' + evs[0].ic + '\" style=\"--mdc-icon-size:3.6vh;color:' + evs[0].col + ';flex:none\"></ha-icon><div style=\"min-width:0\"><div style=\"font-size:2.9vh;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(evs[0].summary) + '</div><div style=\"font-size:2.1vh;opacity:.8\">' + rel(evDate(evs[0])) + '</div></div></div>' : '';\nconst p0 = '<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:3vh;height:100%\">'\n  + tile('<div style=\"position:absolute;inset:0;padding:4vh 4vh;box-sizing:border-box;display:flex;flex-direction:column\"><div style=\"font-size:3.4vh;font-weight:700;color:' + RED + ';letter-spacing:.2vh\">' + now.toLocaleDateString('en-US', {weekday: 'long'}).toUpperCase() + '</div><div style=\"font-size:6vh;font-weight:700;line-height:1.05\">' + now.toLocaleDateString('en-US', {month: 'long', day: 'numeric'}) + '</div><div style=\"flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding-top:2vh\"><div style=\"height:100%;aspect-ratio:1/1;max-width:100%\">' + clockSvg + '</div></div></div>', 'background:rgba(20,20,24,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.22)')\n  + tile('<div style=\"position:absolute;inset:0;padding:4vh 4vh 3.4vh;box-sizing:border-box;display:flex;flex-direction:column;color:white\"><div style=\"display:flex;align-items:flex-start;justify-content:space-between\"><div><div style=\"font-size:3.2vh;font-weight:600;opacity:.95\">' + cond(w.state) + '</div><div style=\"font-size:15vh;font-weight:300;line-height:1;letter-spacing:-.6vh\">' + tnow + '°</div><div style=\"font-size:2.8vh;font-weight:600;opacity:.95\">' + hl + '</div></div><ha-icon icon=\"' + (wi[w.state] || 'mdi:weather-cloudy') + '\" style=\"--mdc-icon-size:10vh;filter:drop-shadow(0 4px 12px rgba(0,0,0,.25))\"></ha-icon></div><div style=\"margin-top:1.4vh;padding-top:1.8vh;border-top:1px solid rgba(255,255,255,.22)\">' + (hrs.length ? hourRow(5, 6.4) : '') + '</div>' + upNext + '</div>', 'background:' + sky + ';border:1px solid rgba(255,255,255,.25)')\n  + '</div>';\n// page 1: calendar month + upcoming\nconst y = now.getFullYear(), mo = now.getMonth(); const first = new Date(y, mo, 1).getDay(); const days = new Date(y, mo + 1, 0).getDate();\nconst evDays = new Set(evs.map(x => { const d = evDate(x); return d.getFullYear() === y && d.getMonth() === mo ? d.getDate() : 0; }));\nlet cells = ''; for (let i = 0; i < first; i++) cells += '<div></div>';\nfor (let d = 1; d <= days; d++) { const today = d === now.getDate(); const wk = (first + d - 1) % 7; cells += '<div style=\"display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative\"><div style=\"width:5.6vh;height:5.6vh;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:3vh;font-weight:' + (today ? 800 : 600) + ';' + (today ? 'background:' + RED + ';color:white' : (wk === 0 || wk === 6 ? 'color:#8e8e93' : 'color:#1c1c1e')) + '\">' + d + '</div>' + (evDays.has(d) && !today ? '<div style=\"position:absolute;bottom:.1vh;width:.8vh;height:.8vh;border-radius:50%;background:' + RED + '\"></div>' : '') + '</div>'; }\nconst month = '<div style=\"position:absolute;inset:0;padding:3.6vh 3.4vh;box-sizing:border-box;display:flex;flex-direction:column;color:#1c1c1e\"><div style=\"font-size:3.4vh;font-weight:800;color:' + RED + ';letter-spacing:.15vh;margin:0 0 1.6vh 1vh\">' + now.toLocaleDateString('en-US', {month: 'long'}).toUpperCase() + ' <span style=\"color:#8e8e93;font-weight:700\">' + y + '</span></div><div style=\"display:grid;grid-template-columns:repeat(7,1fr);font-size:2vh;font-weight:700;color:#8e8e93;text-align:center;margin-bottom:.8vh\">' + ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(x => '<div>' + x + '</div>').join('') + '</div><div style=\"flex:1;display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:1fr\">' + cells + '</div></div>';\nconst list = !st.ev ? '<div style=\"opacity:.7;font-size:3vh\">Loading…</div>' : !evs.length ? '<div style=\"opacity:.8;font-size:3vh\">Nothing coming up</div>' : evs.slice(0, 5).map(x => { const d = evDate(x); const time = x.start.dateTime ? ' · ' + d.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'}) : ''; return '<div style=\"display:flex;gap:1.6vh;padding:1.4vh 0;border-bottom:1px solid rgba(255,255,255,.14)\"><div style=\"width:.7vh;border-radius:999px;background:' + x.col + ';flex:none\"></div><div style=\"min-width:0;flex:1\"><div style=\"font-size:3vh;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(x.summary) + '</div><div style=\"font-size:2.2vh;opacity:.75\">' + rel(d) + time + '</div></div></div>'; }).join('');\nconst p1 = '<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:3vh;height:100%\">' + tile(month, 'background:#fff') + tile('<div style=\"position:absolute;inset:0;padding:3.6vh 3.6vh;box-sizing:border-box;overflow:hidden;color:white\"><div style=\"font-size:2.6vh;letter-spacing:.35vh;opacity:.8;font-weight:800;margin-bottom:.6vh\">UP NEXT</div>' + list + '</div>', 'background:rgba(20,20,24,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.22)') + '</div>';\n// page 2: weather\nconst dayName = s => { const utc = /T00:00:00(\\.0+)?(Z|\\+00:00)$/.test(String(s)); return new Date(s).toLocaleDateString('en-US', utc ? {weekday: 'short', timeZone: 'UTC'} : {weekday: 'short'}); };\nconst dl = daily.slice(0, 5); const allLo = Math.min.apply(null, dl.map(x => x.templow != null ? x.templow : x.temperature).concat([99])), allHi = Math.max.apply(null, dl.map(x => x.temperature).concat([-99]));\nconst rows = dl.map((x, i) => { const lo2 = x.templow != null ? x.templow : x.temperature, hi2 = x.temperature; const span = Math.max(1, allHi - allLo); const l = (lo2 - allLo) / span * 100, r = (hi2 - allLo) / span * 100; return '<div style=\"flex:1;display:grid;grid-template-columns:12vh 6vh 7vh 1fr 7vh;align-items:center;gap:1.8vh;' + (i ? 'border-top:1px solid rgba(255,255,255,.18)' : '') + '\"><div style=\"font-size:3.7vh;font-weight:700\">' + (i === 0 ? 'Today' : dayName(x.datetime)) + '</div><ha-icon icon=\"' + (wi[x.condition] || 'mdi:weather-cloudy') + '\" style=\"--mdc-icon-size:5vh\"></ha-icon><div style=\"font-size:3.7vh;opacity:.75;text-align:right\">' + Math.round(lo2) + '°</div><div style=\"height:1.1vh;border-radius:999px;background:rgba(255,255,255,.22);position:relative\"><div style=\"position:absolute;top:0;bottom:0;left:' + l.toFixed(1) + '%;right:' + (100 - r).toFixed(1) + '%;border-radius:999px;background:linear-gradient(90deg,#8fd3fe,#ffd36b)\"></div></div><div style=\"font-size:3.7vh;font-weight:700\">' + Math.round(hi2) + '°</div></div>'; }).join('');\nconst p2 = tile('<div style=\"position:absolute;inset:0;padding:3.6vh 4.4vh 3vh;box-sizing:border-box;display:flex;flex-direction:column;color:white\"><div style=\"flex:1;min-height:0;display:grid;grid-template-columns:auto 1fr;gap:5vh\"><div style=\"display:flex;flex-direction:column\"><div style=\"font-size:3.6vh;font-weight:700\">__WEATHER_CITY__</div><div style=\"font-size:21vh;font-weight:200;line-height:.95;letter-spacing:-1vh\">' + tnow + '°</div><div style=\"font-size:3.8vh;font-weight:600\">' + cond(w.state) + '</div><div style=\"font-size:3.2vh;font-weight:600;opacity:.95;margin-top:.4vh\">' + hl + '</div><div style=\"font-size:2.6vh;opacity:.85;margin-top:1.4vh;line-height:1.5\">' + (wa.apparent_temperature != null ? 'Feels like ' + Math.round(wa.apparent_temperature) + '°' : '') + (wa.humidity != null ? ' · Humidity ' + Math.round(wa.humidity) + '%' : '') + (wa.wind_speed != null ? '<br>Wind ' + Math.round(wa.wind_speed) + ' ' + (wa.wind_speed_unit || '') : '') + '</div></div><div style=\"display:flex;flex-direction:column;min-height:0\"><div style=\"font-size:2.5vh;letter-spacing:.3vh;font-weight:800;opacity:.8;margin:.6vh 0 .4vh\">5-DAY FORECAST</div>' + (rows ? '<div style=\"flex:1;display:flex;flex-direction:column;min-height:0\">' + rows + '</div>' : '<div style=\"opacity:.75;font-size:3vh\">Loading…</div>') + '</div></div><div style=\"flex:none;margin-top:2vh;padding-top:2.2vh;border-top:1px solid rgba(255,255,255,.28)\">' + (hrs.length ? hourRow(8, 5.2) : '') + '</div></div>', 'height:100%;background:' + sky + ';border:1px solid rgba(255,255,255,.25)');\nconst dots = '<div style=\"position:absolute;right:1.1%;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:1.2vh;align-items:center;z-index:2\">' + [0, 1, 2].map(i => '<div data-gldot=\"' + i + '\" onpointerup=\"window.__echoGlSet(' + i + ')\" style=\"width:1.2vh;height:' + (i === st.p ? '3.4vh' : '1.2vh') + ';border-radius:999px;background:white;opacity:' + (i === st.p ? 1 : .45) + ';transition:height .3s ease, opacity .3s ease;cursor:pointer\"></div>').join('') + '</div>';\nconst page = (h) => '<div style=\"height:100%;flex:none;box-sizing:border-box;padding:4.5vh calc(2.4vw + 2vh) 12.5vh calc(2.4vw + 11vh)\">' + h + '</div>';\nreturn '<div ontouchstart=\"window.__echoGlT(event, 1)\" ontouchmove=\"window.__echoGlT(event, 2)\" ontouchend=\"window.__echoGlT(event, 3)\" style=\"position:absolute;inset:0;overflow:hidden;font-family:-apple-system, \\'SF Pro Display\\', Helvetica Neue, Roboto, sans-serif;color:white;text-align:left\">' + dots + '<div data-glstack style=\"height:100%;display:flex;flex-direction:column;transform:translateY(' + (-st.p * 100) + '%);transition:transform .5s cubic-bezier(.2,.8,.2,1)\">' + page(p0) + page(p1) + page(p2) + '</div></div>';\n]]]"}}],"card_mod":{"style":":host { display:block; height:100vh; position:relative; z-index:1; } .swiper-pagination { bottom: 2.4vh !important; } .swiper-pagination-bullet { background: white !important; opacity: .45 !important; width: 9px; height: 9px; } .swiper-pagination-bullet-active { opacity: 1 !important; }"},"view_layout":{"grid-area":"a"}},{"type":"horizontal-stack","cards":[{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_1","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_1","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_1","input_text.echo_show_view_timer_1_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"max-content"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh max-content max-content"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.6vh"},{"font-weight":"600"},{"opacity":".95"},{"white-space":"nowrap"},{"overflow":"visible"}],"time":[{"min-width":"10vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_1_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_1","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}},{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_2","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_2","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_2","input_text.echo_show_view_timer_2_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"max-content"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh max-content max-content"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.6vh"},{"font-weight":"600"},{"opacity":".95"},{"white-space":"nowrap"},{"overflow":"visible"}],"time":[{"min-width":"10vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_2_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_2","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}},{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_3","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_3","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_3","input_text.echo_show_view_timer_3_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"max-content"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh max-content max-content"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.6vh"},{"font-weight":"600"},{"opacity":".95"},{"white-space":"nowrap"},{"overflow":"visible"}],"time":[{"min-width":"10vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_3_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_3","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}}],"card_mod":{"style":"#root { gap: 12px; flex-wrap: nowrap; } #root > * { flex: 0 0 auto !important; min-width: max-content; }"},"view_layout":{"grid-area":"a","place-self":"start center","margin-top":"2.4vh","z-index":"990"}},{"type":"conditional","conditions":[{"condition":"state","entity":"input_boolean.echo_show_view_timer_ringing","state":"on"}],"card":{"type":"custom:button-card","entity":"input_boolean.echo_show_view_timer_ringing","icon":"mdi:bell-off-outline","name":"[[[ const n = (states['input_text.echo_show_view_timer_ringing_name'] || {}).state; return (n && n !== 'unknown' && n !== '') ? n + ' timer · Stop' : 'Stop'; ]]]","show_state":false,"tap_action":{"action":"perform-action","perform_action":"input_boolean.turn_off","target":{"entity_id":"input_boolean.echo_show_view_timer_ringing"}},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.55)"},{"border-radius":"999px"},{"padding":"2.6vh 4vw"},{"position":"fixed"},{"top":"50%"},{"left":"50%"},{"transform":"translate(-50%,-50%)"},{"width":"auto"},{"min-width":"34vw"},{"z-index":"1000"}],"icon":[{"color":"white"},{"width":"64px"}],"name":[{"color":"white"},{"font-size":"2.1em"},{"font-weight":"600"},{"letter-spacing":"1px"},{"white-space":"nowrap"}],"grid":[{"grid-template-areas":"\"i n\""},{"grid-template-columns":"auto 1fr"},{"column-gap":"18px"}]}},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","entity":"input_boolean.echo_show_view_timer_ringing","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_boolean.echo_show_view_timer_ringing","input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"extra_styles":"\n@keyframes echoTimerGlow { 0%, 100% { opacity: .30; } 50% { opacity: 1; } }\n.echo-timer-glow { position:absolute; inset:0; overflow:hidden; pointer-events:none; }\n.echo-timer-glow-img { position:absolute; inset:-80px; background-size:cover; background-position:center; filter: blur(26px) saturate(3.2) brightness(1.75) contrast(1.15);\n  -webkit-mask-image: radial-gradient(ellipse 62% 60% at center, transparent 58%, #000 88%); mask-image: radial-gradient(ellipse 62% 60% at center, transparent 58%, #000 88%);\n  animation: echoTimerGlow 1.6s ease-in-out infinite; }","styles":{"card":[{"position":"fixed"},{"inset":"0"},{"width":"100vw"},{"height":"100vh"},{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"pointer-events":"none"},{"z-index":"995"},{"padding":"0"},{"border-radius":"0"}],"custom_fields":{"g":[{"position":"absolute"},{"inset":"0"}]}},"custom_fields":{"g":"[[[ if (!(states['input_boolean.echo_show_view_timer_ringing'] && states['input_boolean.echo_show_view_timer_ringing'].state === 'on')) return ''; const bg = (() => { const sel = (hass.states['input_text.echo_show_view_background'] || {}).state; let url; if (sel && !['AUTO','unknown','unavailable',''].includes(sel)) { url = '__WALL__' + encodeURIComponent(sel) + '.jpg'; } else { const v = (hass.states['input_text.echo_show_view_daily_version'] || {}).state || '0'; url = '__WALL__daily.jpg?v=' + v; } return \"url('\" + url + \"')\"; })(); const layer = (bg && bg !== 'none') ? bg : 'radial-gradient(circle, rgba(255,236,210,1), rgba(255,236,210,1))'; return `<div class='echo-timer-glow'><div class='echo-timer-glow-img' style=\"background-image: ${layer}\"></div></div>`; ]]]"},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"custom_fields":{"x":"[[[ if (window.__vpSent !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__vpSent = \"__DASH__\"; try { setTimeout(() => { try {\n  const find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\n  const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; let np = '';\n  if (s) { const slide = s.slides[4]; const bc = slide && slide.querySelector('button-card'); const host = bc || (slide && slide.firstElementChild);\n    const root = host && host.shadowRoot; const cont = root && (root.querySelector('#container') || root.querySelector('ha-card'));\n    const r = cont ? cont.getBoundingClientRect() : null; const sr = slide ? slide.getBoundingClientRect() : null;\n    np = ' sw' + s.width + ' slide' + (sr ? Math.round(sr.width) + 'x' + Math.round(sr.height) : '?') + ' np' + (r ? [r.left,r.top,r.width,r.height].map(Math.round).join(',') : '?') + ' sh' + (cont ? cont.scrollHeight : '?'); }\n  document.querySelector('home-assistant').hass.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: (innerWidth + 'x' + innerHeight + np).slice(0,250)});\n} catch (e) { document.querySelector('home-assistant').hass.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: 'ERR ' + String(e).slice(0,200)}); } }, 6000);  } catch (e) { (window.__esvFE = window.__esvFE || []).push('__vpSent:' + String((e && e.message) || e).slice(0, 60)); } } return ''; ]]]","idle":"[[[ if (window.__echoIdleOn !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoIdleOn = \"__DASH__\"; try { window.__echoLast = Date.now();\n  ['pointerdown','touchstart','touchmove','wheel','keydown','mousedown'].forEach(ev => window.addEventListener(ev, () => { window.__echoLast = Date.now(); }, {capture:true, passive:true}));\n  const find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\n  setInterval(() => { try { if (Date.now() - window.__echoLast < 60000) return; const h = document.querySelector('home-assistant').hass; const st = h.states;\n    const busyTimer = ['1','2','3'].some(i => ['active','paused'].includes((st['timer.echo_show_view_timer_' + i]||{}).state)) || (st['input_boolean.echo_show_view_timer_ringing']||{}).state === 'on';\n    const p = location.pathname;\n    if (p === '/__DASH__/recipe') return; if (p !== '/__DASH__/echo-show') { if (p === '/__DASH__/timer' && busyTimer) return; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:'/__DASH__/echo-show', revert_timeout: 0}); window.__echoLast = Date.now(); return; }\n    const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; if (s) { const li = (window.__echoLogical ? window.__echoLogical(s) : s.activeIndex); if (li !== 1 && li !== 3 && !(li === 2 && busyTimer)) s.slideTo(1, 600); } window.__echoLast = Date.now(); } catch (e) {} }, 5000);  } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoIdleOn:' + String((e && e.message) || e).slice(0, 60)); } }\n  return ''; ]]]","startclock":"[[[ if (window.__echoStartClock !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoStartClock = \"__DASH__\"; try {\n  const find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\n  const toClock = (tries) => { if (location.pathname !== '/__DASH__/echo-show') return; const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper;\n    if (s && s.slides && s.slides.length > 1) { if (s.activeIndex !== 1) s.slideTo(1, 0); } else if (tries > 0) setTimeout(() => toClock(tries - 1), 400); };\n  [300, 1200, 3000].forEach(t => setTimeout(() => toClock(10), t));\n  window.addEventListener('location-changed', () => setTimeout(() => toClock(10), 300));\n  window.addEventListener('popstate', () => setTimeout(() => toClock(10), 300));\n } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoStartClock:' + String((e && e.message) || e).slice(0, 60)); } } return ''; ]]]","minihide":"[[[ if (window.__echoMiniHide !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoMiniHide = \"__DASH__\"; try {\n  const find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\n  const apply = () => { try { const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; const mini = find(document,'[data-echo-mini]'); if (!mini) return; const host = mini.getRootNode().host;\n      const hide = /\\/recipe\\/?$/.test(location.pathname) || (location.pathname === '/__DASH__/echo-show' && s && (window.__echoLogical ? window.__echoLogical(s) : s.activeIndex) === 4); if (host) { host.style.visibility = hide ? 'hidden' : ''; host.style.pointerEvents = hide ? 'none' : ''; } } catch (e) {} };\n  const hook = (tries) => { const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; if (s && !s.__echoMiniHook) { s.__echoMiniHook = 1; s.on('slideChange', apply); s.on('transitionEnd', apply); } else if (!s && tries > 0) setTimeout(() => hook(tries - 1), 500); };\n  hook(20); setInterval(() => { hook(0); apply(); }, 2000); window.addEventListener('location-changed', () => setTimeout(() => { hook(10); apply(); }, 400));\n } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoMiniHide:' + String((e && e.message) || e).slice(0, 60)); } } return ''; ]]]","timerface":"[[[ if (window.__echoTimerFace7 !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoTimerFace7 = \"__DASH__\"; try {\n  const find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\n  const findAll = (r,s,acc=[],d=0)=>{if(!r||d>16)return acc; if(r.querySelectorAll){ r.querySelectorAll(s).forEach(e=>acc.push(e)); r.querySelectorAll('*').forEach(e=>{ if(e.shadowRoot) findAll(e.shadowRoot,s,acc,d+1); }); } return acc;};\n  const busy = () => { const st = document.querySelector('home-assistant').hass.states; return ['1','2','3'].some(i => ['active','paused'].includes((st['timer.echo_show_view_timer_' + i]||{}).state)) || (st['input_boolean.echo_show_view_timer_ringing']||{}).state === 'on'; };\n  const isTimerSlide = el => !!(el && (/vertical-stack/i.test(el.tagName) || (el.querySelector && el.querySelector('hui-vertical-stack-card'))));\n  window.__echoLogical = (s) => { const t = window.__echoTimerSlide; const removed = !(t && t.isConnected); return (removed && s.activeIndex >= 2) ? s.activeIndex + 1 : s.activeIndex; };\n  const sync = (s) => { try { window.__esvSY = (window.__esvSY || 0) + 1;\n      { const cand = Array.from(s.slides).find(isTimerSlide); window.__esvSYc = cand ? (cand === window.__echoTimerSlide ? 'same' : 'new') : 'none'; if (cand && cand !== window.__echoTimerSlide) window.__echoTimerSlide = cand; }\n      const t = window.__echoTimerSlide; if (!t) return; const b = busy();\n      const refresh = () => { s.update(); if (s.pagination) { try { s.pagination.render(); s.pagination.update(); } catch (e) {} } };\n      if (!b && t.isConnected) { const onIt = s.slides[s.activeIndex] === t; t.remove(); refresh(); if (onIt) s.slideTo(1, 0); }\n      else if (b && !t.isConnected) { const cur = s.activeIndex; const clock = s.slides[1]; if (clock) { clock.after(t); refresh(); if (cur >= 2) s.slideTo(cur + 1, 0); } }\n    } catch (e) {} };\n  const caps = () => findAll(document,'hui-horizontal-stack-card').find(e => { const r = e.getRootNode(); return r && r.host && !r.host.closest('swipe-card') && /layout/i.test(r.host.tagName); });\n  const apply = () => { try { window.__esvAP = (window.__esvAP || 0) + 1; if (location.pathname !== '/__DASH__/echo-show') return; const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; if (!s) return; sync(s);\n      const cap = caps(); if (cap) { const idx = window.__echoLogical(s); cap.style.zIndex = '995'; cap.style.pointerEvents = 'auto';\n        cap.style.visibility = idx === 1 ? '' : 'hidden';\n        if (idx === 1) { const mini = find(document,'[data-echo-mini]'); const mh = (mini && mini.style.visibility !== 'hidden' && mini.style.opacity !== '0') ? mini.getBoundingClientRect().height : 0;\n          Object.assign(cap.style, {position:'fixed', top:'auto', left:'50%', transform:'translateX(-50%)', height:'auto', width:'max-content', maxWidth:'96vw', marginTop:'0', bottom: mh > 4 ? 'calc(' + Math.round(mh) + 'px + 4.5vh)' : '5vh'}); }\n        else { Object.assign(cap.style, {position:'', top:'', left:'', transform:'', height:'', width:'', maxWidth:'', bottom:'', marginTop:''}); }\n        if (!cap.__echoTap) { cap.__echoTap = 1; let sx = 0, sy = 0, down = 0;\n          cap.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; down = 1; }, {capture:true, passive:true});\n          cap.addEventListener('pointerup', e => { if (!down) return; down = 0; if (Math.abs(e.clientX - sx) > 12 || Math.abs(e.clientY - sy) > 12) return; if (cap.style.visibility === 'hidden') return; window.__echoLast = Date.now(); apply(); (window.__echoGoTimer || (()=>{}))(12); }, {capture:true, passive:true}); } }\n    } catch (e) {} };\n  var goTimer = window.__echoGoTimer = (tries) => { const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; const t = window.__echoTimerSlide; if (s && t && t.isConnected) { const i = Array.prototype.indexOf.call(s.slides, t); if (i >= 0) { s.slideTo(i, 450); window.__echoLast = Date.now(); return; } } if (tries > 0) setTimeout(() => goTimer(tries - 1), 400); };\n  setInterval(() => { try { const st = document.querySelector('home-assistant').hass.states['input_button.echo_show_view_show_timers']; const val = st ? st.state : ''; if (window.__echoBtnSeen === undefined) { window.__echoBtnSeen = val; return; } if (val !== window.__echoBtnSeen) { window.__echoBtnSeen = val; if (location.pathname === '/__DASH__/echo-show') { setTimeout(() => { apply(); goTimer(12); }, 700); } } if (location.pathname === '/__DASH__/timer') { history.replaceState(null, '', '/__DASH__/echo-show'); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:true}})); setTimeout(() => { apply(); goTimer(12); }, 900); } } catch (e) {} }, 400);\n  const hook = (tries) => { const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; if (s && !s.__echoTimerHook2) { s.__echoTimerHook2 = 1; s.on('slideChange', apply); s.on('transitionEnd', apply); apply(); } else if (!s && tries > 0) setTimeout(() => hook(tries - 1), 300); };\n  hook(30); setInterval(() => { hook(0); apply(); }, 1000); window.addEventListener('location-changed', () => setTimeout(() => { hook(10); apply(); }, 300));\n } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoTimerFace7:' + String((e && e.message) || e).slice(0, 60)); } } return ''; ]]]","saver":"[[[ if (window.__echoWD !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoWD = \"__DASH__\"; try {\n  const WD_LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };\n  const wdHass = () => { const ha = document.querySelector('home-assistant'); return ha && ha.hass; };\n  const wdVisible = () => { let vis = 0; const walk = r => { for (const e of r.querySelectorAll('*')) { if (vis) return; if (e.localName === 'button-card') { const b = e.getBoundingClientRect(); if (b.width > 40 && b.height > 40) { vis = 1; return; } } if (e.shadowRoot) walk(e.shadowRoot); } }; walk(document); return vis; };\n  setTimeout(() => { const why = WD_LS('echoWDreason'); const h = wdHass(); if (why && h) { WD_LS('echoWDreason', null); h.callService('system_log', 'write', { message: 'Echo Show watchdog reloaded the dashboard: ' + why, level: 'warning', logger: 'echo.watchdog' }).catch(() => {}); } }, 20000);\n  let wdBad = 0, wdWhy = '';\n  setInterval(() => {\n    try {\n      if (document.hidden) { wdBad = 0; return; }\n      const h = wdHass();\n      let why = '';\n      if (!h || !h.connection || !h.connection.connected) why = 'lost connection to Home Assistant';\n      else if (/\\/__DASH__\\/echo-show/.test(location.pathname) && !wdVisible()) why = 'page was blank';\n      if (!why) { wdBad = 0; return; }\n      wdBad++; wdWhy = why;\n      if (wdBad < 5) return;\n      const last = +(WD_LS('echoWDlast') || 0);\n      if (Date.now() - last < 5 * 60000) return;\n      fetch('/manifest.json', { cache: 'no-store' }).then(r => {\n        if (!r.ok) return;\n        WD_LS('echoWDlast', String(Date.now()));\n        WD_LS('echoWDreason', wdWhy + ' for over a minute at ' + new Date().toLocaleTimeString());\n        location.reload();\n      }).catch(() => {});\n    } catch (e) {}\n  }, 15000);\n } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoWD:' + String((e && e.message) || e).slice(0, 60)); } }\nif (window.__echoSaver1 !== \"__DASH__\" && (window.__esvIsDev && window.__esvIsDev())) { window.__echoSaver1 = \"__DASH__\"; try {\nconst SAVER_ENABLED = __SAVER_ENABLED__; const IDLE_MS = 5 * 60 * 1000;\nconst COLORS = ['#3f9b5e','#2e8b8b','#2f6fb5','#4b4fb0','#7a4cc2','#c2508f','#d24b4b','#e07a2e','#e8b931','#c9b48a','#8e9aa6','#1c1c1e'];\nconst WAKERS = __WAKE_MOTION__; // motion sensors (binary_sensor ids) that wake the screensaver\nconst hass = () => document.querySelector('home-assistant').hass;\nconst find = (r,s,d=0)=>{if(!r||d>16)return null;const h=r.querySelector&&r.querySelector(s);if(h)return h;for(const e of (r.querySelectorAll?r.querySelectorAll('*'):[])){if(e.shadowRoot){const x=find(e.shadowRoot,s,d+1);if(x)return x;}}return null;};\nwindow.__saverLast = Date.now();\n['pointerdown','touchstart','wheel','keydown'].forEach(ev => window.addEventListener(ev, () => { if (window.__saverOn !== \"__DASH__\") window.__saverLast = Date.now(); }, {capture:true, passive:true}));\nconst lum = (hex) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return (0.2126*r + 0.7152*g + 0.0722*b) / 255; };\nconst ov = document.createElement('div'); ov.id = 'echo-saver';\nov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:none;opacity:0;transition:opacity .6s ease, background-color .35s ease;touch-action:none;user-select:none;-webkit-user-select:none;font-family:-apple-system,\"SF Pro Display\",\"Helvetica Neue\",Roboto,sans-serif;overflow:hidden';\nov.innerHTML = '<div id=\"sv-photo\" style=\"position:absolute;inset:0;background-position:center;background-size:cover;background-repeat:no-repeat;opacity:0;transition:opacity .5s ease\"></div><div id=\"sv-shade\" style=\"position:absolute;inset:0;background:rgba(0,0,0,.24);opacity:0;transition:opacity .5s ease\"></div>' + '<svg viewBox=\"0 0 1600 1000\" preserveAspectRatio=\"xMidYMid slice\" style=\"position:absolute;inset:0;width:100%;height:100%\">'\n + '<g id=\"sv-num\" font-weight=\"300\" text-anchor=\"middle\" font-family=\"-apple-system, \\'SF Pro Display\\', \\'Helvetica Neue\\', Roboto, sans-serif\" style=\"letter-spacing:-24px\">'\n + '<text x=\"800\" y=\"478\" font-size=\"610\">12</text><text x=\"1290\" y=\"722\" font-size=\"610\">3</text><text x=\"800\" y=\"968\" font-size=\"610\">6</text><text x=\"310\" y=\"722\" font-size=\"610\">9</text></g>'\n + '<text id=\"sv-date\" x=\"64\" y=\"952\" font-size=\"46\" font-weight=\"700\" style=\"letter-spacing:3px\"></text>'\n + '</svg>' + '<div id=\"sv-h\" style=\"position:absolute;inset:0;transform-origin:50% 50%;will-change:transform;backface-visibility:hidden;pointer-events:none\"><div style=\"position:absolute;left:calc(50% - 0.7vh);top:calc(50% - 6vh);width:1.4vh;height:6vh;border-radius:0.7vh;background:white;box-shadow:0 0 0 .3vh rgba(0,0,0,.55), 0 .5vh 1.4vh rgba(0,0,0,.5)\"></div><div style=\"position:absolute;left:calc(50% - 1.9vh);top:calc(50% - 25vh);width:3.8vh;height:19.5vh;border-radius:1.9vh;background:white;box-shadow:0 0 0 .3vh rgba(0,0,0,.55), 0 .5vh 1.4vh rgba(0,0,0,.5)\"></div></div><div id=\"sv-m\" style=\"position:absolute;inset:0;transform-origin:50% 50%;will-change:transform;backface-visibility:hidden;pointer-events:none\"><div style=\"position:absolute;left:calc(50% - 0.7vh);top:calc(50% - 6vh);width:1.4vh;height:6vh;border-radius:0.7vh;background:white;box-shadow:0 0 0 .3vh rgba(0,0,0,.55), 0 .5vh 1.4vh rgba(0,0,0,.5)\"></div><div style=\"position:absolute;left:calc(50% - 1.7vh);top:calc(50% - 38vh);width:3.4vh;height:32.5vh;border-radius:1.7vh;background:white;box-shadow:0 0 0 .3vh rgba(0,0,0,.55), 0 .5vh 1.4vh rgba(0,0,0,.5)\"></div></div><div id=\"sv-s\" style=\"position:absolute;inset:0;transform-origin:50% 50%;will-change:transform;backface-visibility:hidden;pointer-events:none\"><div style=\"position:absolute;left:calc(50% - 0.45vh);top:calc(50% - 43vh);width:0.9vh;height:49vh;border-radius:0.45vh;background:#ff9f0a;box-shadow:0 0 0 .2vh rgba(0,0,0,.5), 0 .3vh 1vh rgba(0,0,0,.45)\"></div></div><div style=\"position:absolute;left:calc(50% - 1.9vh);top:calc(50% - 1.9vh);width:3.8vh;height:3.8vh;border-radius:50%;background:white;box-shadow:0 0 0 .3vh rgba(0,0,0,.55)\"></div><div id=\"sv-dot\" style=\"position:absolute;left:calc(50% - .6vh);top:calc(50% - .6vh);width:1.2vh;height:1.2vh;border-radius:50%;background:#3f9b5e\"></div>' + '<div id=\"sv-strip\" style=\"position:absolute;top:0;bottom:0;right:0;width:22vw;opacity:0;transition:opacity .25s ease;pointer-events:none\"></div>'\n + '<div id=\"sv-hint\" style=\"position:absolute;top:50%;right:1vw;transform:translateY(-50%);width:.8vh;height:16vh;border-radius:9px;background:rgba(255,255,255,.45)\"></div>';\ndocument.body.appendChild(ov);\nconst strip = ov.querySelector('#sv-strip');\nconst SZ = 6.2; const SZP = SZ * innerHeight / 100; const TOP0 = innerHeight * 0.02 + SZP / 2; const SP = (innerHeight - 2 * TOP0) / (COLORS.length - 1);\n COLORS.forEach((c, i) => { const s = document.createElement('div'); s.dataset.i = i; s.style.cssText = 'position:absolute;right:3vw;width:' + SZ + 'vh;height:' + SZ + 'vh;margin-top:-' + (SZ/2) + 'vh;border-radius:50%;background:' + c + ';border:3px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.4);transition:top .18s ease, transform .15s ease, opacity .18s ease, border-width .15s ease'; strip.appendChild(s); });\n let anchorJ = 0, anchorC = 0, hideT = null; const slotOf = (y) => Math.max(0, Math.min(COLORS.length - 1, Math.round((y - TOP0) / SP)));\n const layout = (y, c) => { const N = COLORS.length; anchorJ = slotOf(y); anchorC = c; strip.querySelectorAll('div').forEach(el => { const i = +el.dataset.i; const j = ((i - c + anchorJ) % N + N) % N; el.style.top = (TOP0 + j * SP) + 'px'; el.style.opacity = '1'; }); };\n const ring = () => strip.querySelectorAll('div').forEach(el => { const on = +el.dataset.i === cur; el.style.transform = on ? 'scale(1.32)' : 'scale(1)'; el.style.borderWidth = on ? '5px' : '3px'; });\n const showStrip = (ms) => { strip.style.opacity = '1'; clearTimeout(hideT); if (ms) hideT = setTimeout(() => { strip.style.opacity = '0'; }, ms); };\n const pickAt = (y) => { const N = COLORS.length; return ((anchorC + slotOf(y) - anchorJ) % N + N) % N; };\n const save = () => { try { const v = (hass().states['input_text.echo_show_view_saver_color'] || {}).state; if (v !== COLORS[cur]) hass().callService('input_text','set_value',{entity_id:'input_text.echo_show_view_saver_color', value: COLORS[cur]}); } catch (x) {} };\nlet cur = 0; let photo = false;\nconst photoUrl = () => { try { return (hass().states['__VA_SENSOR__'] || {attributes:{}}).attributes.background || ''; } catch (x) { return ''; } };\nconst applyMode = () => { const ph = ov.querySelector('#sv-photo'), sh = ov.querySelector('#sv-shade'), hint = ov.querySelector('#sv-hint'); if (photo) { const u = photoUrl(); if (u) ph.style.backgroundImage = 'url(\"' + u + '\")'; ph.style.opacity = '1'; sh.style.opacity = '1'; ov.querySelector('#sv-num').setAttribute('fill', 'rgba(255,255,255,.92)'); ov.querySelector('#sv-date').setAttribute('fill', 'rgba(255,255,255,.95)'); ov.querySelector('#sv-dot').style.background = '#ffb74d'; hint.style.opacity = '0'; strip.style.opacity = '0'; } else { ph.style.opacity = '0'; sh.style.opacity = '0'; hint.style.opacity = '1'; } };\nconst setPhoto = (on) => { photo = on; paint(cur); try { hass().callService('input_boolean', on ? 'turn_on' : 'turn_off', {entity_id:'input_boolean.echo_show_view_saver_photo_mode'}); } catch (x) {} };\nconst savedColor = () => { const v = (hass().states['input_text.echo_show_view_saver_color'] || {}).state || ''; const i = COLORS.indexOf(v.toLowerCase()); return i >= 0 ? i : 0; };\nconst paint = (i) => { cur = (i + COLORS.length) % COLORS.length; const c = COLORS[cur]; const dark = lum(c) < 0.33; ov.style.backgroundColor = c;\n  ov.querySelector('#sv-num').setAttribute('fill', dark ? 'rgba(255,255,255,.88)' : '#0b0b0c'); ov.querySelector('#sv-date').setAttribute('fill', dark ? 'rgba(255,255,255,.9)' : '#0b0b0c'); ov.querySelector('#sv-dot').style.background = '#ff9f0a';\n  if (typeof ring === 'function') ring(); if (typeof applyMode === 'function') applyMode(); };\nconst DAYS = ['SUN','MON','TUE','WED','THU','FRI','SAT'];\nconst tick = () => { if (window.__saverOn !== \"__DASH__\") return; const n = new Date(); const s = n.getSeconds(), m = n.getMinutes() + s / 60, hh = (n.getHours() % 12) + m / 60;\n  ov.querySelector('#sv-h').style.transform = 'rotate(' + (hh * 30) + 'deg) translateZ(0)'; ov.querySelector('#sv-m').style.transform = 'rotate(' + (m * 6) + 'deg) translateZ(0)'; ov.querySelector('#sv-s').style.transform = 'rotate(' + (s * 6) + 'deg) translateZ(0)';\n  ov.querySelector('#sv-date').textContent = DAYS[n.getDay()] + ' ' + n.getDate(); };\nsetInterval(tick, 1000);\nconst goClock = () => { try { const h = hass(); if (location.pathname !== '/__DASH__/echo-show') h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:'/__DASH__/echo-show', revert_timeout:0}); else { const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; if (s && s.activeIndex !== 1) s.slideTo(1, 0); } } catch (e) {} };\nconst autoOn = () => { const v = (hass().states['input_boolean.echo_show_view_auto_screensaver'] || {}).state; return v === 'on' ? true : v === 'off' ? false : SAVER_ENABLED; };\nconst show = (force) => { if ((!autoOn() && !force) || (window.__saverOn === \"__DASH__\")) return; window.__saverOn = \"__DASH__\"; try { photo = (hass().states['input_boolean.echo_show_view_saver_photo_mode'] || {}).state === 'on'; paint(savedColor()); try { const cf = window.__echoCF && window.__echoCF(hass().states); const g = ov.querySelector('#sv-num'); if (cf && g) { g.setAttribute('font-family', cf.fam); g.setAttribute('font-weight', cf.w); g.style.letterSpacing = cf.n === 'System' && cf.wt === 'Regular' ? '-24px' : Math.round(cf.ls * 610) + 'px'; g.querySelectorAll('text').forEach(x => x.setAttribute('font-size', Math.round(610 * cf.sz))); } } catch (e) {} tick(); ov.style.display = 'block'; requestAnimationFrame(() => { ov.style.opacity = '1'; }); } catch (e) { window.__saverOn = 0; window.__esvSaverErr = String((e && e.message) || e).slice(0, 80); try { ov.style.display = 'none'; ov.style.opacity = '0'; } catch (x) {} } };\nwindow.__esvSaverOv = ov; setInterval(() => { try { if ((window.__saverOn === \"__DASH__\") && ov.style.display !== 'block') { window.__saverStuck = (window.__saverStuck || 0) + 1; if (window.__saverStuck > 2) { window.__saverOn = 0; window.__saverStuck = 0; window.__esvSaverErr = 'cleared stuck flag'; } } else window.__saverStuck = 0; } catch (e) {} }, 1000);           const wake = () => { if (window.__saverOn !== \"__DASH__\") return; window.__saverOn = 0; window.__echoLast = Date.now(); window.__saverLast = Date.now(); goClock(); ov.style.opacity = '0'; setTimeout(() => { if (window.__saverOn !== \"__DASH__\") ov.style.display = 'none'; }, 650); };\nwindow.__echoSaverShow = show; window.__echoSaverWake = wake;\n// go to a home face by its logical number (0 gallery, 1 clock, 2 timers, 3 bird box, 4 now playing, 5 weather, 6 calendar)\nwindow.__echoGoFace = (n) => { try { if (window.__echoMoved) return; const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const sw = sc && sc.swiper; if (!sw) return; const t = window.__echoTimerSlide; const removed = !(t && t.isConnected); sw.slideTo((removed && n >= 2) ? n - 1 : n, 450); window.__echoLast = Date.now(); } catch (x) {} };\n// hidden hold zone: hold the top-left corner of the clock face for 3 seconds to start the screensaver\nlet holdT = null, holdXY = null;\nconst cancelHold = () => { clearTimeout(holdT); holdT = null; holdXY = null; };\nconst holdStart = (x, y) => { try { if ((window.__saverOn === \"__DASH__\") || location.pathname !== '/__DASH__/echo-show') return; if (x > innerWidth * 0.2 || y > innerHeight * 0.25) return;\n    const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const sw = sc && sc.swiper; const li = sw ? (window.__echoLogical ? window.__echoLogical(sw) : sw.activeIndex) : 1; if (li !== 1) return;\n    holdXY = [x, y]; clearTimeout(holdT); holdT = setTimeout(() => { holdT = null; holdXY = null; show(true); }, 3000); } catch (q) {} };\nconst holdMove = (x, y) => { if (holdXY && Math.hypot(x - holdXY[0], y - holdXY[1]) > 22) cancelHold(); };\nwindow.addEventListener('touchstart', e => { const t = e.touches[0]; if (t && e.touches.length === 1) holdStart(t.clientX, t.clientY); else cancelHold(); }, {capture:true, passive:true});\nwindow.addEventListener('touchmove', e => { const t = e.touches[0]; if (t) holdMove(t.clientX, t.clientY); }, {capture:true, passive:true});\nwindow.addEventListener('touchend', cancelHold, {capture:true, passive:true});\nwindow.addEventListener('mousedown', e => holdStart(e.clientX, e.clientY), {capture:true, passive:true});\nwindow.addEventListener('mouseup', cancelHold, {capture:true, passive:true});\nwindow.addEventListener('contextmenu', e => { if (holdXY) e.preventDefault(); }, {capture:true});\n// software mic mute: hold the top-right corner of the clock face for 3 seconds\nconst MUTE = 'switch.__VACA___mute';\nconst badge = document.createElement('div'); badge.id = 'echo-mic-badge';\nbadge.style.cssText = 'position:fixed;top:2.2vh;right:2.2vw;z-index:2147482000;display:none;align-items:center;gap:1vh;padding:1vh 2vh;border-radius:999px;background:rgba(200,40,40,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.35);color:white;font:600 2.6vh -apple-system,Roboto,sans-serif;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.35)';\nbadge.innerHTML = '<ha-icon icon=\"mdi:microphone-off\" style=\"--mdc-icon-size:3.2vh;display:flex\"></ha-icon>Mic off';\ndocument.body.appendChild(badge);\nconst toast = (txt) => { let t = document.getElementById('echo-toast'); if (!t) { t = document.createElement('div'); t.id = 'echo-toast'; t.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147482500;padding:2.4vh 4.4vh;border-radius:999px;background:rgba(20,20,24,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.3);color:white;font:600 3.6vh -apple-system,Roboto,sans-serif;pointer-events:none;transition:opacity .4s ease;opacity:0'; document.body.appendChild(t); } t.textContent = txt; t.style.opacity = '1'; clearTimeout(window.__echoToastT); window.__echoToastT = setTimeout(() => { t.style.opacity = '0'; }, 1800); };\nsetInterval(() => { try { const on = (hass().states[MUTE] || {}).state === 'on'; badge.style.display = on ? 'flex' : 'none'; } catch (x) {} }, 1000);\nlet muteT = null, muteXY = null;\nconst cancelMute = () => { clearTimeout(muteT); muteT = null; muteXY = null; };\nconst muteStart = (x, y) => { try { if ((window.__saverOn === \"__DASH__\") || location.pathname !== '/__DASH__/echo-show') return; if (x < innerWidth * 0.8 || y > innerHeight * 0.25) return;\n    const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const sw = sc && sc.swiper; const li = sw ? (window.__echoLogical ? window.__echoLogical(sw) : sw.activeIndex) : 1; if (li !== 1) return;\n    muteXY = [x, y]; clearTimeout(muteT); muteT = setTimeout(() => { muteT = null; muteXY = null; const hs = hass(); const on = (hs.states[MUTE] || {}).state === 'on'; hs.callService('switch', on ? 'turn_off' : 'turn_on', {entity_id: MUTE}); toast(on ? 'Microphone on' : 'Microphone off'); }, 3000); } catch (q) {} };\nwindow.addEventListener('touchstart', e => { const t = e.touches[0]; if (t && e.touches.length === 1) muteStart(t.clientX, t.clientY); else cancelMute(); }, {capture:true, passive:true});\nwindow.addEventListener('touchmove', e => { const t = e.touches[0]; if (t && muteXY && Math.hypot(t.clientX - muteXY[0], t.clientY - muteXY[1]) > 22) cancelMute(); }, {capture:true, passive:true});\nwindow.addEventListener('touchend', cancelMute, {capture:true, passive:true});\nwindow.addEventListener('mousedown', e => muteStart(e.clientX, e.clientY), {capture:true, passive:true});\nwindow.addEventListener('mouseup', cancelMute, {capture:true, passive:true});\n// frosted home button, bottom-left, on every home face except the clock\nconst homeBtn = document.createElement('div'); homeBtn.id = 'echo-home-btn';\nhomeBtn.style.cssText = 'position:fixed;left:2.4vw;bottom:3vh;z-index:2147481000;width:9vh;height:9vh;border-radius:50%;display:none;align-items:center;justify-content:center;background:rgba(255,255,255,.16);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.3);box-shadow:0 8px 26px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.35);color:white;transition:opacity .25s ease, bottom .25s ease';\nhomeBtn.innerHTML = '<ha-icon icon=\"mdi:home\" style=\"--mdc-icon-size:4.6vh;display:flex\"></ha-icon>';\ndocument.body.appendChild(homeBtn);\nlet hbXY = null;\nhomeBtn.addEventListener('pointerdown', e => { hbXY = [e.clientX, e.clientY]; e.stopPropagation(); }, true);\nhomeBtn.addEventListener('pointerup', e => { e.stopPropagation(); if (!hbXY || Math.hypot(e.clientX - hbXY[0], e.clientY - hbXY[1]) > 18) { hbXY = null; return; } hbXY = null; window.__echoLast = Date.now(); window.__saverLast = Date.now(); const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const sw = sc && sc.swiper; if (sw) sw.slideTo(1, 450); }, true);\n['click','touchstart','touchend','mousedown','mouseup'].forEach(ev => homeBtn.addEventListener(ev, e => e.stopPropagation(), true));\nwindow.__esvTpl = '__BUILD__'; const placeHome = () => { try { window.__esvPH = (window.__esvPH || 0) + 1; window.__esvHB = homeBtn; if ((window.__saverOn === \"__DASH__\") || location.pathname !== '/__DASH__/echo-show') { window.__esvPHr = 'off'; homeBtn.style.display = 'none'; return; }\n    const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const sw = sc && sc.swiper; const li = sw ? (window.__echoLogical ? window.__echoLogical(sw) : sw.activeIndex) : 1;\n    window.__esvPHr = 'li' + li; if (li === 1) { homeBtn.style.display = 'none'; return; }\n    const mini = find(document,'[data-echo-mini]'); const mh = (mini && mini.style.visibility !== 'hidden' && mini.style.opacity !== '0') ? mini.getBoundingClientRect().height : 0;\n    homeBtn.style.bottom = '3vh';\n    homeBtn.style.display = 'flex'; window.__esvPHr = 'flex'; } catch (x) { window.__esvPHr = 'err ' + String(x && x.message).slice(0, 40); } };\nsetInterval(placeHome, 500); window.addEventListener('location-changed', () => setTimeout(placeHome, 300));\nlet drag = null;\n ov.addEventListener('pointerdown', e => { e.stopPropagation(); const visible = strip.style.opacity === '1'; const right = !photo && e.clientX > innerWidth * (visible ? 0.74 : 0.8); drag = {x: e.clientX, y: e.clientY, right, visible, moved: false};\n   if (right) { if (!visible) layout(e.clientY, cur); ring(); showStrip(0); } }, true);\n ov.addEventListener('pointermove', e => { if (!drag) return; e.stopPropagation(); if (Math.abs(e.clientY - drag.y) > 10 || Math.abs(e.clientX - drag.x) > 10) drag.moved = true; if (drag.right && drag.moved) paint(pickAt(e.clientY)); }, true);\n const end = (e) => { if (!drag) return; e.stopPropagation(); e.preventDefault(); const dd = drag; drag = null;\n   if (dd.right) { if (!dd.moved && dd.visible) paint(pickAt(e.clientY)); save(); showStrip(2600); return; }\n   const dx = e.clientX - dd.x, dy = e.clientY - dd.y;\n   if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.3) { setPhoto(!photo); return; }\n   if (dd.moved) return;\n   if (strip.style.opacity === '1') { strip.style.opacity = '0'; return; }\n   wake(); };\n ov.addEventListener('pointerup', end, true); ov.addEventListener('pointercancel', (e) => { drag = null; showStrip(1500); }, true);\n['click','touchstart','touchend','mousedown','mouseup'].forEach(ev => ov.addEventListener(ev, e => e.stopPropagation(), true));\nlet lastLight = null; const prevW = {}; let lastSat = null; let lastBtn;\nsetInterval(() => { try { const st = hass().states;\n    const sat = (st['assist_satellite.__VACA__'] || {}).state; if (sat && sat !== 'idle') { window.__saverLast = Date.now(); if ((window.__saverOn === \"__DASH__\")) wake(); }\n    const ringing = (st['input_boolean.echo_show_view_timer_ringing'] || {}).state === 'on'; const busyTimer = ['1','2','3'].some(i => ['active','paused'].includes((st['timer.echo_show_view_timer_' + i]||{}).state));\n    if (ringing && (window.__saverOn === \"__DASH__\")) wake();\n    const wb = (st['input_button.echo_show_view_wake_screen'] || {}).state; if (window.__lastWakeBtn === undefined) window.__lastWakeBtn = wb; else if (wb !== window.__lastWakeBtn) { window.__lastWakeBtn = wb; if ((window.__saverOn === \"__DASH__\")) wake(); }\n    WAKERS.forEach(w => { const v = (st[w] || {}).state; if (prevW[w] === 'off' && v === 'on' && (window.__saverOn === \"__DASH__\")) wake(); prevW[w] = v; });\n    const lux = parseFloat((st['sensor.__VACA___light_level'] || {}).state); if (isFinite(lux)) { if ((window.__saverOn === \"__DASH__\")) { if (window.__luxBase == null) window.__luxBase = lux; const b = window.__luxBase, diff = Math.abs(lux - b); if (diff > 40 && (lux > b * 1.8 || lux < b * 0.5)) { window.__luxBase = null; wake(); } } else window.__luxBase = null; lastLight = lux; }\n    const btn = (st['input_button.echo_show_view_start_screensaver'] || {}).state; if (lastBtn === undefined) lastBtn = btn; else if (btn !== lastBtn) { lastBtn = btn; if (window.__saverOn !== \"__DASH__\") { show(true); return; } }\n    { const ao = autoOn(); if (ao && window.__autoPrev === false) window.__saverLast = Date.now(); window.__autoPrev = ao; }\n    if (window.__saverOn) return;\n    const p = location.pathname; const sc = (window.__esvSC ? window.__esvSC() : find(document,'swipe-card')); const s = sc && sc.swiper; const li = s ? (window.__echoLogical ? window.__echoLogical(s) : s.activeIndex) : 1;\n    const blocked = p === '/__DASH__/recipe' || ringing || busyTimer || (p === '/__DASH__/echo-show' && li === 3);\n    if (blocked) window.__saverLast = Math.max(window.__saverLast, Date.now() - IDLE_MS + 60000); else if (Date.now() - window.__saverLast > IDLE_MS) show();\n  } catch (e) {} }, 2000);\n } catch (e) { (window.__esvFE = window.__esvFE || []).push('__echoSaver1:' + String((e && e.message) || e).slice(0, 60)); } } return ''; ]]]"},"styles":{"card":[{"position":"fixed"},{"width":"1px"},{"height":"1px"},{"opacity":"0"},{"pointer-events":"none"},{"top":"0"},{"left":"0"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume"],"styles":{"card":[{"position":"fixed"},{"left":"50%"},{"transform":"translateX(-50%)"},{"bottom":"2.2vh"},{"width":"min(calc(100vw - 2 * (2.4vw + 11vh)), 880px)"},{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"padding":"0"},{"z-index":"985"},{"display":"[[[ return (x => !!x && !(window.__echoMiniDis && window.__echoMiniDis.t === x.entity_id && !(x.state === 'playing' && new Date(x.last_changed).getTime() > window.__echoMiniDis.at)) && (x.state === 'playing' || (x.state === 'paused' && Date.now() - new Date(x.last_changed).getTime() < 1800000) || (x.state === 'idle' && !!(x.attributes.media_title || x.attributes.entity_picture) && Date.now() - new Date(x.last_changed).getTime() < 1800000)))(states[__TARGET_FN_Q__(states)]) ? 'block' : 'none'; ]]]"}],"custom_fields":{"mini":[{"pointer-events":"auto"},{"width":"100%"}]}},"custom_fields":{"mini":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nwindow.__echoNp = (svc) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('media_player', svc, {entity_id: '__MA_PLAYER__'});\nwindow.__echoVol = (v) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: Number(v)});\nwindow.__echoVolStep = (d) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const s = h.states['number.__VACA___music_volume']; if (!s) return h.callService('media_player', d > 0 ? 'volume_up' : 'volume_down', {entity_id: '__MA_PLAYER__'}); const mx = Number(s.attributes.max || 15); h.callService('number','set_value',{entity_id:'number.__VACA___music_volume', value: Math.max(0, Math.min(mx, (Number(s.state)||0) + d))}); };\nwindow.__echoGo = (p) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const rep = m => h.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: String(m).slice(0,250)}).catch(()=>{}); try { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:false}, bubbles:true, composed:true})); rep('GO frontend ' + p + ' now=' + location.pathname); } catch (e) { rep('GO fe err ' + e); } setTimeout(() => { if (location.pathname !== p || !document.querySelector('home-assistant')) {} ; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:p, revert_timeout:0}).then(() => rep('GO va ok ' + p)).catch(e => rep('GO va err ' + (e && (e.message || e.code)))); }, 600); };\nif (window.__echoMiniDis === undefined) { try { window.__echoMiniDis = JSON.parse(localStorage.getItem('echoMiniDis') || 'null'); } catch (x) { window.__echoMiniDis = null; } } window.__echoMiniTouch = (e, el, ph) => { const t = (e.changedTouches && e.changedTouches[0]) || e; if (ph === 1) { el.__x0 = t.clientX; el.__y0 = t.clientY; el.style.transition = 'none'; return; } if (el.__x0 == null) return; const dx = t.clientX - el.__x0, dy = t.clientY - el.__y0; if (ph === 2) { if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) { el.style.transform = 'translateX(' + dx + 'px)'; el.style.opacity = String(Math.max(0.15, 1 - Math.abs(dx) / 450)); } return; } el.__x0 = null; el.style.transition = 'transform .25s ease, opacity .25s ease'; if (Math.abs(dx) > 120 && Math.abs(dx) > Math.abs(dy) * 1.5) { window.__echoMoved = true; el.style.transform = 'translateX(' + (dx > 0 ? 110 : -110) + 'vw)'; el.style.opacity = '0'; const st = document.querySelector('home-assistant').hass.states; window.__echoMiniDis = {t: window.__echoTarget ? window.__echoTarget(st) : '', at: Date.now()}; try { localStorage.setItem('echoMiniDis', JSON.stringify(window.__echoMiniDis)); } catch (x) {} setTimeout(() => { el.style.visibility = 'hidden'; }, 260); } else { el.style.transform = ''; el.style.opacity = ''; } }; window.__echoOpenNp = () => { if (window.__echoMoved) return; if (/\\/echo-show\\/?$/.test(location.pathname) && window.__echoGoFace) return window.__echoGoFace(4); window.__echoGo('/__DASH__/music'); }; __SONOS_JS__window.__echoTrackStart = window.__echoTrackStart || {}; window.__echoTrackLookup = (eid, title) => { const key = eid + '|' + title; if (window.__echoTrackStart[key] !== undefined) return; window.__echoTrackStart[key] = null; try { const h = document.querySelector('home-assistant').hass; h.connection.sendMessagePromise({type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [eid], minimal_response: false, no_attributes: false, significant_changes_only: false}).then(r => { const rows = (r && r[eid]) || []; let start = null; for (let i = rows.length - 1; i >= 0; i--) { const a = rows[i].a || {}; if (a.media_title === title) start = (rows[i].lu || rows[i].lc) * 1000; else if (a.media_title !== undefined) break; } window.__echoTrackStart[key] = start || Date.now(); }).catch(() => { window.__echoTrackStart[key] = Date.now(); }); } catch (x) { window.__echoTrackStart[key] = Date.now(); } }; window.__echoProgHtml = (s, root, mini) => { try { if (root) { (window.__echoProgRoots = window.__echoProgRoots || new Set()).add(root.shadowRoot || root); } } catch (x) {} const a = (s && s.attributes) || {}; const dur = Number(a.media_duration) || 0; if (!dur || !['playing', 'paused'].includes(s.state)) return ''; let pos = Number(a.media_position) || 0, at = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now(), key = ''; if (a.media_position == null || (pos <= 1 && dur > 30 && !a.media_position_updated_at)) { key = s.entity_id + '|' + (a.media_title || ''); window.__echoTrackLookup(s.entity_id, a.media_title || ''); pos = 0; at = window.__echoTrackStart[key] || Date.now(); } const bar = '<div style=\"height:' + (mini ? '.5vh' : '.9vh') + ';border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;' + (mini ? 'flex:1;min-width:4vh' : '') + '\"><div class=\"pf\" style=\"height:100%;width:0;background:rgba(255,255,255,.92);border-radius:999px\"></div></div>'; const data = ' data-prog=\"1\" data-key=\"' + key.replace(/\"/g, '') + '\" data-dur=\"' + dur + '\" data-pos=\"' + pos + '\" data-at=\"' + at + '\" data-play=\"' + (s.state === 'playing' ? 1 : 0) + '\"'; if (mini) return '<div' + data + ' style=\"display:flex;align-items:center;gap:1vh;margin-top:.5vh;font-size:1.6vh;opacity:.85;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span>' + bar + '<span class=\"pr\"></span></div>'; return '<div' + data + ' style=\"margin-top:2vh\"><div>' + bar + '</div><div style=\"display:flex;justify-content:space-between;font-size:1.9vh;opacity:.8;margin-top:.7vh;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span><span class=\"pr\"></span></div></div>'; }; if (window.__echoProgT2 !== \"__DASH__\") { window.__echoProgT2 = \"__DASH__\"; clearInterval(window.__echoProgT); window.__echoProgT = setInterval(() => { const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }; (window.__echoProgRoots || new Set()).forEach(r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('[data-prog]').forEach(el => { const k = el.dataset.key; const at = k && window.__echoTrackStart[k] ? window.__echoTrackStart[k] : +el.dataset.at; const dur = +el.dataset.dur, pos = Math.min(dur, +el.dataset.pos + (el.dataset.play === '1' ? (Date.now() - at) / 1000 : 0)); const f = el.querySelector('.pf'), e = el.querySelector('.pe'), q = el.querySelector('.pr'); if (f) f.style.width = (dur ? pos / dur * 100 : 0).toFixed(2) + '%'; if (e) e.textContent = fmt(pos); if (q) q.textContent = '-' + fmt(dur - pos); }); }); }, 1000); } window.__echoTarget = __TARGET_FN__; const __T = window.__echoTarget(states); window.__echoNp = (svc) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; return h.callService('media_player', svc, {entity_id: window.__echoTarget(h.states)}); }; window.__echoVolTarget = (st) => { const t = window.__echoTarget(st); if (t === '__MA_PLAYER__') return t; return window.__echoSonosCo ? window.__echoSonosCo(st) : t; }; window.__echoVolInfo = (st) => { const t = window.__echoVolTarget(st); const pd = window.__echoVolP; let r; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) { const n = st['number.__VACA___music_volume'] || {state:'0', attributes:{}}; r = {t: t, v: Number(n.state) || 0, max: Number(n.attributes.max || 15), min: 0, step: 1}; } else { const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); const avg = gm.length ? gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length : 0; r = {t: t, v: Math.round(avg * 100), max: 100, min: 0, step: 2}; } if (pd && pd.t === t && Date.now() - pd.at < 2500) r.v = pd.v; return r; }; window.__echoVol = (v) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; const st = h.states; const i = window.__echoVolInfo(st); const t = i.t; v = Math.max(i.min, Math.min(i.max, Math.round(Number(v)))); window.__echoVolP = {t: t, v: v, at: Date.now()}; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) return h.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: v}); const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); if (gm.length < 2) return h.callService('media_player', 'volume_set', {entity_id: t, volume_level: v / 100}); const avg = gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length; const dv = v / 100 - avg; return Promise.all(gm.map(m => h.callService('media_player', 'volume_set', {entity_id: m, volume_level: Math.max(0, Math.min(1, Math.round(((Number(st[m].attributes.volume_level) || 0) + dv) * 100) / 100))}))); }; window.__echoVolStep = (d) => { if (window.__echoMoved) return; const i = window.__echoVolInfo(document.querySelector('home-assistant').hass.states); window.__echoVol(i.v + d * i.step); }; const s = states[__T] || {state:'off', attributes:{}}; const a = s.attributes; const on = ['playing','paused'].includes(s.state) || (s.state === 'idle' && !!(a.media_title || a.entity_picture) && Date.now() - new Date(s.last_changed).getTime() < 1800000); const noSkip = !String(a.media_content_id || '').startsWith('x-sonos') && (String(a.media_content_id || '').toLowerCase().includes('pandora') || ['p-cdn.', 'pandora.com'].some(k => String(a.entity_picture || '').includes(k)));\nconst v = window.__echoVolInfo(states).v;\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst b = (icon, onclick, big) => '<div ontouchstart=\"event.stopPropagation()\" ontouchmove=\"event.stopPropagation()\" onpointerdown=\"event.stopPropagation()\" onmousedown=\"event.stopPropagation()\" onpointerup=\"' + onclick + '\" style=\"width:' + (big ? '7.4vh' : '6.2vh') + ';height:' + (big ? '7.4vh' : '6.2vh') + ';border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;cursor:pointer;background:' + (big ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.16)') + '\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (big ? '4.2vh' : '3.3vh') + ';color:' + (big ? '#111' : 'white') + '\"></ha-icon></div>';\nconst art = on && a.entity_picture ? '<img src=\"' + esc(a.entity_picture) + '\" style=\"width:7.6vh;height:7.6vh;border-radius:50%;object-fit:cover;flex:none\">' : '<div style=\"width:7.6vh;height:7.6vh;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;flex:none\"><ha-icon icon=\"mdi:music-note\" style=\"--mdc-icon-size:3.6vh\"></ha-icon></div>';\nconst txt = on ? '<div style=\"font-size:2.3vh;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_title) + '</div><div style=\"font-size:1.9vh;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_artist) + '</div>' + window.__echoProgHtml(s, this, true) : '<div style=\"font-size:2.3vh;font-weight:600\">Music</div><div style=\"font-size:1.9vh;opacity:.8\">Tap ▶ to resume or open the Library</div>';\nreturn '<div data-echo-mini ontouchstart=\"window.__echoMiniTouch(event, this, 1)\" ontouchmove=\"window.__echoMiniTouch(event, this, 2)\" ontouchend=\"window.__echoMiniTouch(event, this, 3)\" style=\"display:flex;align-items:center;gap:1.4vh;padding:1.1vh 1.6vh 1.1vh 1.1vh;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);color:white;text-align:left;box-sizing:border-box;width:100%\">' + '<div onpointerup=\"window.__echoOpenNp()\" style=\"display:flex;align-items:center;gap:1.4vh;flex:1;min-width:0;cursor:pointer\">' + art + '<div style=\"flex:1;min-width:0\">' + txt + '</div></div>'\n  + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\") + '</div>' : b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\")) + b(s.state === 'playing' ? 'mdi:pause' : 'mdi:play', \"window.__echoNp('media_play_pause')\", true) + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-next', \"window.__echoNp('media_next_track')\") + '</div>' : b('mdi:skip-next', \"window.__echoNp('media_next_track')\"))\n  + '<div style=\"width:1px;height:5vh;background:rgba(255,255,255,.25);margin:0 .4vh\"></div>' + b('mdi:volume-minus', 'window.__echoVolStep(-1)') + '<div style=\"font-size:2.2vh;font-weight:600;width:3vh;text-align:center\">' + v + '</div>' + b('mdi:volume-plus', 'window.__echoVolStep(1)') + (window.__echoSpkOpen ? b('mdi:speaker-multiple', 'window.__echoSpkOpen()') : '') + b('mdi:music-box-multiple-outline', \"window.__echoGo('/__DASH__/library')\") + '</div>';\n]]]"},"view_layout":{"grid-area":"a"}}]}],"kiosk_mode":{"hide_header":true,"hide_sidebar":true},"path":"echo-show","title":"Echo Show","type":"panel","visible":[{"user":"04b0532f30094a76bdf9cd168a9226bb"},{"user":"b51b7c4426334fd2a72ca8049aee2d78"},{"user":"c26b03d127e3494db97e67b0bfb5f91a"}],"background":"#000000"},{"path":"music","title":"Now Playing","type":"panel","background":"#000000","kiosk_mode":{"hide_header":true,"hide_sidebar":true},"visible":[{"user":"04b0532f30094a76bdf9cd168a9226bb"},{"user":"b51b7c4426334fd2a72ca8049aee2d78"},{"user":"c26b03d127e3494db97e67b0bfb5f91a"}],"cards":[{"type":"custom:layout-card","layout_type":"custom:grid-layout","layout":{"grid-template-columns":"100%","grid-template-rows":"100vh","grid-template-areas":"\"a\"","margin":"0","padding":"0","grid-gap":"0px"},"cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"styles":{"card":[{"background-image":"[[[ const sel = (hass.states['input_text.echo_show_view_background'] || {}).state; let url; if (sel && !['AUTO','unknown','unavailable',''].includes(sel)) { url = '__WALL__' + encodeURIComponent(sel) + '.jpg'; } else { const v = (hass.states['input_text.echo_show_view_daily_version'] || {}).state || '0'; url = '__WALL__daily.jpg?v=' + v; } return \"url('\" + url + \"'), linear-gradient(160deg, #23395d 0%, #3a5a8c 45%, #8e9eab 100%)\"; ]]]"},{"background-size":"cover"},{"background-position":"center"},{"background-color":"#000"},{"position":"fixed"},{"inset":"0"},{"height":"100vh"},{"width":"100vw"},{"border":"none"},{"border-radius":"0"},{"box-shadow":"none"},{"z-index":"0"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume"],"tap_action":{"action":"none"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"padding":"0"},{"border-radius":"0"},{"overflow":"hidden"},{"position":"fixed"},{"inset":"0"},{"height":"100vh"},{"width":"100vw"},{"z-index":"5"}],"custom_fields":{"np":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"auto"}]}},"custom_fields":{"np":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nconst P = '__MA_PLAYER__', VOL = 'number.__VACA___music_volume';\nwindow.__echoNp = (svc) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('media_player', svc, {entity_id: '__MA_PLAYER__'});\nwindow.__echoVol = (v) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: Number(v)});\nwindow.__echoVolStep = (d) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const s = h.states['number.__VACA___music_volume']; if (!s) return h.callService('media_player', d > 0 ? 'volume_up' : 'volume_down', {entity_id: '__MA_PLAYER__'}); const mx = Number(s.attributes.max || 15); h.callService('number','set_value',{entity_id:'number.__VACA___music_volume', value: Math.max(0, Math.min(mx, (Number(s.state)||0) + d))}); };\nwindow.__echoGo = (p) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const rep = m => h.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: String(m).slice(0,250)}).catch(()=>{}); try { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:false}, bubbles:true, composed:true})); rep('GO frontend ' + p + ' now=' + location.pathname); } catch (e) { rep('GO fe err ' + e); } setTimeout(() => { if (location.pathname !== p || !document.querySelector('home-assistant')) {} ; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:p, revert_timeout:0}).then(() => rep('GO va ok ' + p)).catch(e => rep('GO va err ' + (e && (e.message || e.code)))); }, 600); };\n__SONOS_JS__window.__echoTrackStart = window.__echoTrackStart || {}; window.__echoTrackLookup = (eid, title) => { const key = eid + '|' + title; if (window.__echoTrackStart[key] !== undefined) return; window.__echoTrackStart[key] = null; try { const h = document.querySelector('home-assistant').hass; h.connection.sendMessagePromise({type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [eid], minimal_response: false, no_attributes: false, significant_changes_only: false}).then(r => { const rows = (r && r[eid]) || []; let start = null; for (let i = rows.length - 1; i >= 0; i--) { const a = rows[i].a || {}; if (a.media_title === title) start = (rows[i].lu || rows[i].lc) * 1000; else if (a.media_title !== undefined) break; } window.__echoTrackStart[key] = start || Date.now(); }).catch(() => { window.__echoTrackStart[key] = Date.now(); }); } catch (x) { window.__echoTrackStart[key] = Date.now(); } }; window.__echoProgHtml = (s, root, mini) => { try { if (root) { (window.__echoProgRoots = window.__echoProgRoots || new Set()).add(root.shadowRoot || root); } } catch (x) {} const a = (s && s.attributes) || {}; const dur = Number(a.media_duration) || 0; if (!dur || !['playing', 'paused'].includes(s.state)) return ''; let pos = Number(a.media_position) || 0, at = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now(), key = ''; if (a.media_position == null || (pos <= 1 && dur > 30 && !a.media_position_updated_at)) { key = s.entity_id + '|' + (a.media_title || ''); window.__echoTrackLookup(s.entity_id, a.media_title || ''); pos = 0; at = window.__echoTrackStart[key] || Date.now(); } const bar = '<div style=\"height:' + (mini ? '.5vh' : '.9vh') + ';border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;' + (mini ? 'flex:1;min-width:4vh' : '') + '\"><div class=\"pf\" style=\"height:100%;width:0;background:rgba(255,255,255,.92);border-radius:999px\"></div></div>'; const data = ' data-prog=\"1\" data-key=\"' + key.replace(/\"/g, '') + '\" data-dur=\"' + dur + '\" data-pos=\"' + pos + '\" data-at=\"' + at + '\" data-play=\"' + (s.state === 'playing' ? 1 : 0) + '\"'; if (mini) return '<div' + data + ' style=\"display:flex;align-items:center;gap:1vh;margin-top:.5vh;font-size:1.6vh;opacity:.85;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span>' + bar + '<span class=\"pr\"></span></div>'; return '<div' + data + ' style=\"margin-top:2vh\"><div>' + bar + '</div><div style=\"display:flex;justify-content:space-between;font-size:1.9vh;opacity:.8;margin-top:.7vh;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span><span class=\"pr\"></span></div></div>'; }; if (window.__echoProgT2 !== \"__DASH__\") { window.__echoProgT2 = \"__DASH__\"; clearInterval(window.__echoProgT); window.__echoProgT = setInterval(() => { const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }; (window.__echoProgRoots || new Set()).forEach(r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('[data-prog]').forEach(el => { const k = el.dataset.key; const at = k && window.__echoTrackStart[k] ? window.__echoTrackStart[k] : +el.dataset.at; const dur = +el.dataset.dur, pos = Math.min(dur, +el.dataset.pos + (el.dataset.play === '1' ? (Date.now() - at) / 1000 : 0)); const f = el.querySelector('.pf'), e = el.querySelector('.pe'), q = el.querySelector('.pr'); if (f) f.style.width = (dur ? pos / dur * 100 : 0).toFixed(2) + '%'; if (e) e.textContent = fmt(pos); if (q) q.textContent = '-' + fmt(dur - pos); }); }); }, 1000); } window.__echoTarget = __TARGET_FN__; const __T = window.__echoTarget(states); window.__echoNp = (svc) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; return h.callService('media_player', svc, {entity_id: window.__echoTarget(h.states)}); }; window.__echoVolTarget = (st) => { const t = window.__echoTarget(st); if (t === '__MA_PLAYER__') return t; return window.__echoSonosCo ? window.__echoSonosCo(st) : t; }; window.__echoVolInfo = (st) => { const t = window.__echoVolTarget(st); const pd = window.__echoVolP; let r; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) { const n = st['number.__VACA___music_volume'] || {state:'0', attributes:{}}; r = {t: t, v: Number(n.state) || 0, max: Number(n.attributes.max || 15), min: 0, step: 1}; } else { const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); const avg = gm.length ? gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length : 0; r = {t: t, v: Math.round(avg * 100), max: 100, min: 0, step: 2}; } if (pd && pd.t === t && Date.now() - pd.at < 2500) r.v = pd.v; return r; }; window.__echoVol = (v) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; const st = h.states; const i = window.__echoVolInfo(st); const t = i.t; v = Math.max(i.min, Math.min(i.max, Math.round(Number(v)))); window.__echoVolP = {t: t, v: v, at: Date.now()}; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) return h.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: v}); const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); if (gm.length < 2) return h.callService('media_player', 'volume_set', {entity_id: t, volume_level: v / 100}); const avg = gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length; const dv = v / 100 - avg; return Promise.all(gm.map(m => h.callService('media_player', 'volume_set', {entity_id: m, volume_level: Math.max(0, Math.min(1, Math.round(((Number(st[m].attributes.volume_level) || 0) + dv) * 100) / 100))}))); }; window.__echoVolStep = (d) => { if (window.__echoMoved) return; const i = window.__echoVolInfo(document.querySelector('home-assistant').hass.states); window.__echoVol(i.v + d * i.step); }; const s = states[__T] || {state:'off', attributes:{}}; const a = s.attributes; const on = ['playing','paused'].includes(s.state) || (s.state === 'idle' && !!(a.media_title || a.entity_picture) && Date.now() - new Date(s.last_changed).getTime() < 1800000); const noSkip = !String(a.media_content_id || '').startsWith('x-sonos') && (String(a.media_content_id || '').toLowerCase().includes('pandora') || ['p-cdn.', 'pandora.com'].some(k => String(a.entity_picture || '').includes(k)));\nconst __vi = window.__echoVolInfo(states); const v = {state: String(__vi.v), attributes: {max: __vi.max, min: __vi.min}}; const vmax = __vi.max, vmin = __vi.min, vv = __vi.v;\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst cl = n => 'display:-webkit-box;-webkit-line-clamp:' + n + ';-webkit-box-orient:vertical;overflow:hidden';\nconst btn = (icon, onclick, big) => '<div onpointerup=\"' + onclick + '\" style=\"width:' + (big ? '10vh' : '8vh') + ';height:' + (big ? '10vh' : '8vh') + ';border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;background:' + (big ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.16)') + ';border:1px solid rgba(255,255,255,' + (big ? '0' : '.2') + ')\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (big ? '5.4vh' : '4vh') + ';color:' + (big ? '#111' : 'white') + '\"></ha-icon></div>';\nconst art = on && a.entity_picture ? '<img src=\"' + esc(a.entity_picture) + '\" style=\"height:100%;aspect-ratio:1/1;max-width:48%;object-fit:cover;border-radius:28px;box-shadow:0 16px 44px rgba(0,0,0,.5);display:block;flex:none\">' : '<div style=\"height:100%;aspect-ratio:1/1;max-width:48%;border-radius:28px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;flex:none\"><ha-icon icon=\"mdi:music-note\" style=\"--mdc-icon-size:18vh;color:rgba(255,255,255,.6)\"></ha-icon></div>'; const info = on ? '<div style=\"font-size:2vh;letter-spacing:.3vh;opacity:.7;font-weight:700\">' + (s.state === 'playing' ? 'NOW PLAYING' : 'PAUSED') + '</div><div style=\"font-size:6vh;font-weight:800;line-height:1.08;margin-top:1vh;' + cl(2) + '\">' + esc(a.media_title) + '</div><div style=\"font-size:3.4vh;opacity:.85;margin-top:.8vh;' + cl(1) + '\">' + esc(a.media_artist) + '</div>' + window.__echoProgHtml(s, this) : '<div style=\"font-size:5vh;font-weight:800\">Nothing playing</div><div style=\"font-size:2.8vh;opacity:.75;margin-top:1vh\">Say \"play some music\" or open the Library</div>';\nconst bb = (icon, onclick, sz, pri) => '<div onpointerup=\"' + onclick + '\" style=\"width:' + sz + 'vh;height:' + sz + 'vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;background:' + (pri ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.16)') + ';border:1px solid rgba(255,255,255,' + (pri ? '0' : '.22') + ')\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (sz * 0.55).toFixed(1) + 'vh;color:' + (pri ? '#111' : 'white') + '\"></ha-icon></div>'; const skp = (icon, svc) => noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + bb(icon, '', 11) + '</div>' : bb(icon, \"window.__echoNp('\" + svc + \"')\", 11); const controls = '<div style=\"display:flex;align-items:center;justify-content:center;gap:4.5vh;margin-top:3.4vh\">' + skp('mdi:skip-previous', 'media_previous_track') + bb(s.state === 'playing' ? 'mdi:pause' : 'mdi:play', \"window.__echoNp('media_play_pause')\", 15, true) + skp('mdi:skip-next', 'media_next_track') + '</div>';\nwindow.__echoVolBar = (e, el) => { if (window.__echoMoved) return; const r = el.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); window.__echoVol(Math.round(vmin + f * (vmax - vmin))); };\nconst pct = vmax > vmin ? Math.round((vv - vmin) / (vmax - vmin) * 100) : 0;\nconst vol = '<div style=\"display:flex;align-items:center;gap:1.6vh;margin-top:3.2vh\">' + btn('mdi:volume-minus', 'window.__echoVolStep(-1)') + '<div onpointerup=\"window.__echoVolBar(event, this)\" style=\"flex:1;height:6.4vh;border-radius:999px;background:rgba(255,255,255,.18);position:relative;overflow:hidden;cursor:pointer\"><div style=\"position:absolute;left:0;top:0;bottom:0;width:' + pct + '%;background:rgba(255,255,255,.92);border-radius:999px\"></div><div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:1vh;font-size:2.4vh;font-weight:700;color:' + (pct > 55 ? '#111' : 'white') + '\"><ha-icon icon=\"mdi:volume-high\" style=\"--mdc-icon-size:2.8vh\"></ha-icon>' + vv + '</div></div>' + btn('mdi:volume-plus', 'window.__echoVolStep(1)') + '</div>'; const pl = (icon, label, onclick) => '<div onpointerup=\"' + onclick + '\" style=\"flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:1.2vh;height:7.4vh;padding:0 2vh;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);font-size:2.5vh;font-weight:700;cursor:pointer;white-space:nowrap;overflow:hidden;box-sizing:border-box\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:3.6vh;flex:none\"></ha-icon><span style=\"overflow:hidden;text-overflow:ellipsis\">' + label + '</span></div>'; const pills = '<div style=\"display:flex;gap:1.6vh;margin-top:2.6vh\">' + (window.__echoSpkOpen ? pl('mdi:speaker-multiple', 'Speakers' + (window.__echoSpkLabel ? ' &middot; ' + esc(window.__echoSpkLabel(states)) : ''), 'window.__echoSpkOpen()') : '') + pl('mdi:music-box-multiple-outline', 'Library', \"window.__echoGo('/__DASH__/library')\") + '</div>'; return '<div style=\"position:absolute;top:5vh;bottom:8vh;left:calc(3vw + 9vh);right:3vw;' + 'background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);' + 'border-radius:36px;padding:4vh;box-sizing:border-box;display:flex;align-items:center;gap:4.5vh;font-family:-apple-system, Helvetica Neue, Roboto, sans-serif;color:white;text-align:left\">' + art + '<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center\">' + info + controls + vol + pills + '</div></div>';\n]]]"},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","icon":"mdi:home","show_name":false,"tap_action":{"action":"navigate","navigation_path":"/__DASH__/echo-show"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"border-radius":"50%"},{"width":"9vh"},{"height":"9vh"},{"padding":"0"},{"position":"fixed"},{"bottom":"3vh"},{"left":"2.4vw"},{"z-index":"20"}],"icon":[{"color":"white"},{"width":"50%"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","icon":"mdi:music-box-multiple-outline","show_name":false,"tap_action":{"action":"navigate","navigation_path":"/__DASH__/library"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"border-radius":"50%"},{"width":"8vh"},{"height":"8vh"},{"padding":"0"},{"position":"fixed"},{"top":"14vh"},{"left":"2.4vw"},{"z-index":"20"}],"icon":[{"color":"white"},{"width":"50%"}]},"view_layout":{"grid-area":"a"}}]}]},{"path":"library","title":"Music Library","type":"panel","background":"#000000","kiosk_mode":{"hide_header":true,"hide_sidebar":true},"visible":[{"user":"04b0532f30094a76bdf9cd168a9226bb"},{"user":"b51b7c4426334fd2a72ca8049aee2d78"},{"user":"c26b03d127e3494db97e67b0bfb5f91a"}],"cards":[{"type":"custom:layout-card","layout_type":"custom:grid-layout","layout":{"grid-template-columns":"100%","grid-template-rows":"100vh","grid-template-areas":"\"a\"","margin":"0","padding":"0","grid-gap":"0px"},"cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"styles":{"card":[{"background-image":"[[[ const sel = (hass.states['input_text.echo_show_view_background'] || {}).state; let url; if (sel && !['AUTO','unknown','unavailable',''].includes(sel)) { url = '__WALL__' + encodeURIComponent(sel) + '.jpg'; } else { const v = (hass.states['input_text.echo_show_view_daily_version'] || {}).state || '0'; url = '__WALL__daily.jpg?v=' + v; } return \"url('\" + url + \"'), linear-gradient(160deg, #23395d 0%, #3a5a8c 45%, #8e9eab 100%)\"; ]]]"},{"background-size":"cover"},{"background-position":"center"},{"background-color":"#000"},{"position":"fixed"},{"inset":"0"},{"height":"100vh"},{"width":"100vw"},{"border":"none"},{"border-radius":"0"},{"box-shadow":"none"},{"z-index":"0"},{"filter":"brightness(.5) saturate(1.35)"},{"transform":"scale(1.15)"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","icon":"mdi:home","show_name":false,"tap_action":{"action":"navigate","navigation_path":"/__DASH__/echo-show"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"border-radius":"50%"},{"width":"9vh"},{"height":"9vh"},{"padding":"0"},{"position":"fixed"},{"bottom":"3vh"},{"left":"2.4vw"},{"z-index":"20"}],"icon":[{"color":"white"},{"width":"50%"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","icon":"mdi:play-circle-outline","show_name":false,"tap_action":{"action":"navigate","navigation_path":"/__DASH__/music"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"border-radius":"50%"},{"width":"8vh"},{"height":"8vh"},{"padding":"0"},{"position":"fixed"},{"top":"14vh"},{"left":"2.4vw"},{"z-index":"20"}],"icon":[{"color":"white"},{"width":"50%"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"border-radius":"36px"},{"position":"fixed"},{"overflow":"hidden"},{"z-index":"10"},{"text-align":"left"},{"top":"3vh"},{"left":"calc(3vw + 9vh)"},{"width":"calc(100vw - 6vw - 9vh)"},{"height":"94vh"},{"max-width":"none"},{"padding":"0"},{"box-sizing":"border-box"}],"grid":[{"display":"block"},{"position":"absolute"},{"inset":"2.6vh 2.4%"},{"width":"auto"},{"height":"auto"}],"custom_fields":{"lib":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"auto"}]}},"custom_fields":{"lib":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nconst P = '__MA_PLAYER__'; const SON = window.__echoSonosCo ? window.__echoSonosCo(hass.states) : '__SONOS_PLAYER__', GRP = '__SONOS_GROUP__'; const hasS = !!hass.states[SON], hasG = !!hass.states[GRP];\nconst st = window.__echoLib = window.__echoLib || {tab: window.__echoSonosCo ? 'sonos' : 'radio', data:{}, loading:{}, toast:''}; if (!st.dest || (st.dest === 'group' && !hasG)) st.dest = 'echo'; if (st.tab === 'sonos' && !hasS) st.tab = 'radio'; if (!st.picked && window.__echoSonosCo && hasS) st.tab = 'sonos'; window.__echoSonosFavs = async (h, ent) => { const br = (id, ty) => h.callWS({type:'media_player/browse_media', entity_id: ent, media_content_id: id, media_content_type: ty}); const out = []; const walk = async (n, d) => { for (const c of (n.children || [])) { if (c.can_expand && d < 2 && c.media_content_type !== 'favorite_item_id') { try { await walk(await br(c.media_content_id, c.media_content_type), d + 1); } catch (e) {} } else if (c.can_play) out.push(c); } }; await walk(await br('', 'favorites'), 0); const nm = s => String(s || '').toLowerCase().replace(/^(spotify|amazon|pandora|apple music|iheart|tunein)\\s*-\\s*/, '').replace(/['\\u2019]/g, '').replace(/\\(my station\\)|\\bradio\\b|\\bstation\\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); out.forEach(c => { if (c.thumbnail) return; const k = nm(c.title); if (!k) return; const m = out.find(x => x.thumbnail && nm(x.title) === k) || out.find(x => x.thumbnail && (' ' + nm(x.title)).endsWith(' ' + k)) || out.find(x => x.thumbnail && (' ' + nm(x.title) + ' ').includes(' ' + k + ' ')); if (m) c.thumbnail = m.thumbnail; }); return {children: out}; };\nconst self = this; window.__echoLibEl = self;\nconst rer = () => { const el = window.__echoLibEl; if (el && el.requestUpdate) el.requestUpdate('_config'); };\nlet tabs = [['radio','Pandora Stations','mdi:radio'],['playlists','Playlists','mdi:playlist-music'],['artists','Artists','mdi:account-music'],['albums','Albums','mdi:album'],['tracks','Songs','mdi:music-note']].concat(hasS ? [['sonos', window.__echoSonosCo ? 'Favorites' : (hass.states[SON].attributes.friendly_name || 'Sonos') + ' Sonos', 'mdi:speaker']] : []); if (window.__echoSonosCo) tabs = tabs.filter(x => x[0] === 'sonos').concat(tabs.filter(x => x[0] !== 'sonos'));\nif (!st.data[st.tab] && !st.loading[st.tab]) { st.loading[st.tab] = true; const t = st.tab;\n  (t === 'sonos' ? window.__echoSonosFavs(hass, SON) : hass.callWS({type:'media_player/browse_media', entity_id:P, media_content_id:t, media_content_type:'music_assistant'}))\n    .then(r => { st.data[t] = r.children || []; st.loading[t] = false; rer(); })\n    .catch(e => { st.data[t] = []; st.loading[t] = false; rer(); }); }\nwindow.__echoLibTab = t => { if (window.__echoMoved) return; st.tab = t; st.picked = 1; rer(); };\nwindow.__echoLibRefresh = () => { if (window.__echoMoved) return; st.data = {}; rer(); };\nwindow.__echoLibDest = d => { if (window.__echoMoved) return; st.dest = d; rer(); }; window.__echoLibPlay = el => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; if (el.dataset.type === 'favorite_item_id') { if ((h.states[P] || {}).state === 'playing') h.callService('media_player','media_pause',{entity_id:P}).catch(()=>{}); if ((h.states[GRP] || {}).state === 'playing') h.callService('media_player','media_pause',{entity_id:GRP}).catch(()=>{}); h.callService('media_player','play_media',{entity_id:SON, media_content_id:el.dataset.id, media_content_type:'favorite_item_id'}).catch(err => { st.toast = 'Could not play: ' + ((err && (err.message || err.code)) || 'error'); rer(); }); st.toast = 'Playing ' + el.dataset.name + ' on ' + ((h.states[SON] || {attributes:{}}).attributes.friendly_name || 'Sonos'); rer(); setTimeout(() => { st.toast = ''; rer(); }, 3500); return; } const D = window.__echoSonosCo ? (window.__echoMaFor(window.__echoSonosCo(h.states)) || P) : (st.dest === 'group' && hasG ? GRP : P); h.callService('media_player','media_stop',{entity_id:D}).catch(()=>{}).then(() => new Promise(r => setTimeout(r, 1500))).then(() => h.callService('music_assistant','play_media',{entity_id:D, media_id:el.dataset.id, media_type:(['radio','playlist','album','artist','track','podcast','audiobook'].includes(el.dataset.type) ? el.dataset.type : undefined), enqueue:'replace'})).catch(err => { st.toast = 'Could not play: ' + ((err && (err.message || err.code)) || 'error'); rer(); }); st.toast = 'Playing ' + el.dataset.name; rer(); setTimeout(() => { st.toast = ''; rer(); }, 3500); };\nconst esc = s => String(s == null ? '' : s).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst tabHtml = tabs.map(([k,n,ic]) => `<div onpointerup=\"window.__echoLibTab('${k}')\" style=\"display:inline-flex;align-items:center;gap:.8vh;padding:1vh 1.7vh;border-radius:999px;cursor:pointer;flex:none;white-space:nowrap;font-size:2vh;font-weight:600;${st.tab === k ? 'background:rgba(255,255,255,.92);color:#111' : 'background:rgba(255,255,255,.12);color:white'}\"><ha-icon icon=\"${ic}\" style=\"--mdc-icon-size:2.8vh\"></ha-icon>${n}</div>`).join('');\nconst pill = (k, n, ic) => `<div onpointerup=\"window.__echoLibDest('${k}')\" style=\"display:inline-flex;align-items:center;gap:.8vh;padding:.9vh 1.8vh;border-radius:999px;cursor:pointer;font-size:1.9vh;font-weight:600;${st.dest === k ? 'background:rgba(255,255,255,.92);color:#111' : 'background:rgba(255,255,255,.12);color:white'}\"><ha-icon icon=\"${ic}\" style=\"--mdc-icon-size:2.4vh\"></ha-icon>${n}</div>`; const destHtml = hasG && st.tab !== 'sonos' ? `<div style=\"display:flex;align-items:center;gap:1vh;margin:-1vh 0 2vh;flex:none\"><div style=\"font-size:1.9vh;opacity:.75;margin-right:.6vh\">Play on</div>${pill('echo', 'This Echo', 'mdi:tablet')}${pill('group', esc(hass.states[GRP].attributes.friendly_name || 'Group'), 'mdi:speaker-multiple')}</div>` : (st.tab === 'sonos' ? `<div style=\"font-size:1.9vh;opacity:.75;margin:-1vh 0 2vh;flex:none\">Plays on ${esc(window.__echoSpkLabel ? window.__echoSpkLabel(hass.states) : ((hass.states[SON] || {attributes:{}}).attributes.friendly_name || 'Sonos'))} using Sonos's own Pandora - pause and skip work normally.</div>` : ''); const items = st.data[st.tab];\nlet body;\nif (!items) body = '<div style=\"opacity:.7;font-size:2.6vh;padding:4vh\">Loading…</div>';\nelse if (!items.length) body = `<div style=\"opacity:.8;font-size:2.6vh;padding:4vh;line-height:1.6\">Nothing here yet.${st.tab === 'radio' ? '' : st.tab === 'sonos' ? '<br>Add stations to My Sonos (Favorites) in the Sonos app and they will show up here.' : '<br>Add Spotify or a music folder in Music Assistant → Settings → Providers and it will show up here.'}</div>`;\nelse body = '<div style=\"display:grid;grid-template-columns:repeat(5, minmax(0, 1fr));gap:2vh\">' + items.map(c => { window.__echoFixArt = window.__echoFixArt || (u => { if (!u) return ''; u = String(u).replace(/^https?:\\/\\/mediaserver-cont-[^\\/]+\\.pandora\\.com\\//, 'https://content-images.p-cdn.com/'); if (/p-cdn\\./.test(u)) u = u.replace(/_90W_90H\\./, '_500W_500H.'); return u; }); const img = (() => { const t = String(c.title || ''); let hh = 0; for (const ch of t) hh = (hh * 31 + ch.charCodeAt(0)) % 360; const ph = `<div style=\"position:absolute;inset:0;background:linear-gradient(135deg,hsl(${hh},55%,42%),hsl(${(hh + 50) % 360},60%,22%));display:flex;align-items:flex-end;padding:1.4vh;box-sizing:border-box;font-size:2.3vh;font-weight:800;line-height:1.1;color:white;text-shadow:0 1px 6px rgba(0,0,0,.4);overflow:hidden\">${esc(t.replace(/\\s*\\(my station\\)$/i, ''))}</div>`; const u = window.__echoFixArt(c.thumbnail); return `<div style=\"position:relative;width:100%;aspect-ratio:1/1;border-radius:18px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.35)\">${ph}${u ? `<img src=\"${esc(u)}\" loading=\"lazy\" referrerpolicy=\"no-referrer\" onerror=\"this.remove()\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block\">` : ''}</div>`; })();\n  return `<div onpointerup=\"window.__echoLibPlay(this)\" data-id=\"${esc(c.media_content_id)}\" data-type=\"${esc(c.media_content_type)}\" data-name=\"${esc(c.title)}\" style=\"cursor:pointer;text-align:left\">${img}<div style=\"font-size:2.1vh;font-weight:600;margin-top:1vh;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden\">${esc(c.title)}</div></div>`; }).join('') + '</div>';\nconst toast = st.toast ? `<div style=\"position:fixed;bottom:5vh;left:50%;transform:translateX(-50%);padding:1.6vh 3.2vh;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);background:rgba(20,20,24,.6);font-size:2.4vh;font-weight:600;z-index:5\">${esc(st.toast)}</div>` : '';\nreturn `<div style=\"position:absolute;inset:0;display:flex;flex-direction:column;min-width:0;min-height:0\"><div style=\"display:flex;align-items:center;gap:1.2vh;flex-wrap:wrap;row-gap:1vh;margin-bottom:2.2vh;flex:none\" ontouchstart=\"event.stopPropagation()\"><div style=\"font-size:3.8vh;font-weight:700;margin-right:1vh;flex:none\">Music</div>${tabHtml}<div onpointerup=\"window.__echoLibRefresh()\" style=\"margin-left:auto;padding:1.1vh;border-radius:50%;background:rgba(255,255,255,.12);cursor:pointer;display:flex;flex:none\"><ha-icon icon=\"mdi:refresh\" style=\"--mdc-icon-size:3vh\"></ha-icon></div></div>${destHtml}<div style=\"flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;padding-bottom:2vh;-webkit-overflow-scrolling:touch\">${body}</div></div>${toast}`;\n]]]"},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume"],"styles":{"card":[{"position":"fixed"},{"left":"50%"},{"transform":"translateX(-50%)"},{"bottom":"2.2vh"},{"width":"min(calc(100vw - 2 * (2.4vw + 11vh)), 880px)"},{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"padding":"0"},{"z-index":"985"},{"display":"[[[ return (x => !!x && !(window.__echoMiniDis && window.__echoMiniDis.t === x.entity_id && !(x.state === 'playing' && new Date(x.last_changed).getTime() > window.__echoMiniDis.at)) && (x.state === 'playing' || (x.state === 'paused' && Date.now() - new Date(x.last_changed).getTime() < 1800000) || (x.state === 'idle' && !!(x.attributes.media_title || x.attributes.entity_picture) && Date.now() - new Date(x.last_changed).getTime() < 1800000)))(states[__TARGET_FN_Q__(states)]) ? 'block' : 'none'; ]]]"}],"custom_fields":{"mini":[{"pointer-events":"auto"},{"width":"100%"}]}},"custom_fields":{"mini":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nwindow.__echoNp = (svc) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('media_player', svc, {entity_id: '__MA_PLAYER__'});\nwindow.__echoVol = (v) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: Number(v)});\nwindow.__echoVolStep = (d) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const s = h.states['number.__VACA___music_volume']; if (!s) return h.callService('media_player', d > 0 ? 'volume_up' : 'volume_down', {entity_id: '__MA_PLAYER__'}); const mx = Number(s.attributes.max || 15); h.callService('number','set_value',{entity_id:'number.__VACA___music_volume', value: Math.max(0, Math.min(mx, (Number(s.state)||0) + d))}); };\nwindow.__echoGo = (p) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const rep = m => h.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: String(m).slice(0,250)}).catch(()=>{}); try { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:false}, bubbles:true, composed:true})); rep('GO frontend ' + p + ' now=' + location.pathname); } catch (e) { rep('GO fe err ' + e); } setTimeout(() => { if (location.pathname !== p || !document.querySelector('home-assistant')) {} ; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:p, revert_timeout:0}).then(() => rep('GO va ok ' + p)).catch(e => rep('GO va err ' + (e && (e.message || e.code)))); }, 600); };\nif (window.__echoMiniDis === undefined) { try { window.__echoMiniDis = JSON.parse(localStorage.getItem('echoMiniDis') || 'null'); } catch (x) { window.__echoMiniDis = null; } } window.__echoMiniTouch = (e, el, ph) => { const t = (e.changedTouches && e.changedTouches[0]) || e; if (ph === 1) { el.__x0 = t.clientX; el.__y0 = t.clientY; el.style.transition = 'none'; return; } if (el.__x0 == null) return; const dx = t.clientX - el.__x0, dy = t.clientY - el.__y0; if (ph === 2) { if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) { el.style.transform = 'translateX(' + dx + 'px)'; el.style.opacity = String(Math.max(0.15, 1 - Math.abs(dx) / 450)); } return; } el.__x0 = null; el.style.transition = 'transform .25s ease, opacity .25s ease'; if (Math.abs(dx) > 120 && Math.abs(dx) > Math.abs(dy) * 1.5) { window.__echoMoved = true; el.style.transform = 'translateX(' + (dx > 0 ? 110 : -110) + 'vw)'; el.style.opacity = '0'; const st = document.querySelector('home-assistant').hass.states; window.__echoMiniDis = {t: window.__echoTarget ? window.__echoTarget(st) : '', at: Date.now()}; try { localStorage.setItem('echoMiniDis', JSON.stringify(window.__echoMiniDis)); } catch (x) {} setTimeout(() => { el.style.visibility = 'hidden'; }, 260); } else { el.style.transform = ''; el.style.opacity = ''; } }; window.__echoOpenNp = () => { if (window.__echoMoved) return; if (/\\/echo-show\\/?$/.test(location.pathname) && window.__echoGoFace) return window.__echoGoFace(4); window.__echoGo('/__DASH__/music'); }; __SONOS_JS__window.__echoTrackStart = window.__echoTrackStart || {}; window.__echoTrackLookup = (eid, title) => { const key = eid + '|' + title; if (window.__echoTrackStart[key] !== undefined) return; window.__echoTrackStart[key] = null; try { const h = document.querySelector('home-assistant').hass; h.connection.sendMessagePromise({type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [eid], minimal_response: false, no_attributes: false, significant_changes_only: false}).then(r => { const rows = (r && r[eid]) || []; let start = null; for (let i = rows.length - 1; i >= 0; i--) { const a = rows[i].a || {}; if (a.media_title === title) start = (rows[i].lu || rows[i].lc) * 1000; else if (a.media_title !== undefined) break; } window.__echoTrackStart[key] = start || Date.now(); }).catch(() => { window.__echoTrackStart[key] = Date.now(); }); } catch (x) { window.__echoTrackStart[key] = Date.now(); } }; window.__echoProgHtml = (s, root, mini) => { try { if (root) { (window.__echoProgRoots = window.__echoProgRoots || new Set()).add(root.shadowRoot || root); } } catch (x) {} const a = (s && s.attributes) || {}; const dur = Number(a.media_duration) || 0; if (!dur || !['playing', 'paused'].includes(s.state)) return ''; let pos = Number(a.media_position) || 0, at = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now(), key = ''; if (a.media_position == null || (pos <= 1 && dur > 30 && !a.media_position_updated_at)) { key = s.entity_id + '|' + (a.media_title || ''); window.__echoTrackLookup(s.entity_id, a.media_title || ''); pos = 0; at = window.__echoTrackStart[key] || Date.now(); } const bar = '<div style=\"height:' + (mini ? '.5vh' : '.9vh') + ';border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;' + (mini ? 'flex:1;min-width:4vh' : '') + '\"><div class=\"pf\" style=\"height:100%;width:0;background:rgba(255,255,255,.92);border-radius:999px\"></div></div>'; const data = ' data-prog=\"1\" data-key=\"' + key.replace(/\"/g, '') + '\" data-dur=\"' + dur + '\" data-pos=\"' + pos + '\" data-at=\"' + at + '\" data-play=\"' + (s.state === 'playing' ? 1 : 0) + '\"'; if (mini) return '<div' + data + ' style=\"display:flex;align-items:center;gap:1vh;margin-top:.5vh;font-size:1.6vh;opacity:.85;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span>' + bar + '<span class=\"pr\"></span></div>'; return '<div' + data + ' style=\"margin-top:2vh\"><div>' + bar + '</div><div style=\"display:flex;justify-content:space-between;font-size:1.9vh;opacity:.8;margin-top:.7vh;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span><span class=\"pr\"></span></div></div>'; }; if (window.__echoProgT2 !== \"__DASH__\") { window.__echoProgT2 = \"__DASH__\"; clearInterval(window.__echoProgT); window.__echoProgT = setInterval(() => { const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }; (window.__echoProgRoots || new Set()).forEach(r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('[data-prog]').forEach(el => { const k = el.dataset.key; const at = k && window.__echoTrackStart[k] ? window.__echoTrackStart[k] : +el.dataset.at; const dur = +el.dataset.dur, pos = Math.min(dur, +el.dataset.pos + (el.dataset.play === '1' ? (Date.now() - at) / 1000 : 0)); const f = el.querySelector('.pf'), e = el.querySelector('.pe'), q = el.querySelector('.pr'); if (f) f.style.width = (dur ? pos / dur * 100 : 0).toFixed(2) + '%'; if (e) e.textContent = fmt(pos); if (q) q.textContent = '-' + fmt(dur - pos); }); }); }, 1000); } window.__echoTarget = __TARGET_FN__; const __T = window.__echoTarget(states); window.__echoNp = (svc) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; return h.callService('media_player', svc, {entity_id: window.__echoTarget(h.states)}); }; window.__echoVolTarget = (st) => { const t = window.__echoTarget(st); if (t === '__MA_PLAYER__') return t; return window.__echoSonosCo ? window.__echoSonosCo(st) : t; }; window.__echoVolInfo = (st) => { const t = window.__echoVolTarget(st); const pd = window.__echoVolP; let r; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) { const n = st['number.__VACA___music_volume'] || {state:'0', attributes:{}}; r = {t: t, v: Number(n.state) || 0, max: Number(n.attributes.max || 15), min: 0, step: 1}; } else { const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); const avg = gm.length ? gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length : 0; r = {t: t, v: Math.round(avg * 100), max: 100, min: 0, step: 2}; } if (pd && pd.t === t && Date.now() - pd.at < 2500) r.v = pd.v; return r; }; window.__echoVol = (v) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; const st = h.states; const i = window.__echoVolInfo(st); const t = i.t; v = Math.max(i.min, Math.min(i.max, Math.round(Number(v)))); window.__echoVolP = {t: t, v: v, at: Date.now()}; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) return h.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: v}); const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); if (gm.length < 2) return h.callService('media_player', 'volume_set', {entity_id: t, volume_level: v / 100}); const avg = gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length; const dv = v / 100 - avg; return Promise.all(gm.map(m => h.callService('media_player', 'volume_set', {entity_id: m, volume_level: Math.max(0, Math.min(1, Math.round(((Number(st[m].attributes.volume_level) || 0) + dv) * 100) / 100))}))); }; window.__echoVolStep = (d) => { if (window.__echoMoved) return; const i = window.__echoVolInfo(document.querySelector('home-assistant').hass.states); window.__echoVol(i.v + d * i.step); }; const s = states[__T] || {state:'off', attributes:{}}; const a = s.attributes; const on = ['playing','paused'].includes(s.state) || (s.state === 'idle' && !!(a.media_title || a.entity_picture) && Date.now() - new Date(s.last_changed).getTime() < 1800000); const noSkip = !String(a.media_content_id || '').startsWith('x-sonos') && (String(a.media_content_id || '').toLowerCase().includes('pandora') || ['p-cdn.', 'pandora.com'].some(k => String(a.entity_picture || '').includes(k)));\nconst v = window.__echoVolInfo(states).v;\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst b = (icon, onclick, big) => '<div ontouchstart=\"event.stopPropagation()\" ontouchmove=\"event.stopPropagation()\" onpointerdown=\"event.stopPropagation()\" onmousedown=\"event.stopPropagation()\" onpointerup=\"' + onclick + '\" style=\"width:' + (big ? '7.4vh' : '6.2vh') + ';height:' + (big ? '7.4vh' : '6.2vh') + ';border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;cursor:pointer;background:' + (big ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.16)') + '\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (big ? '4.2vh' : '3.3vh') + ';color:' + (big ? '#111' : 'white') + '\"></ha-icon></div>';\nconst art = on && a.entity_picture ? '<img src=\"' + esc(a.entity_picture) + '\" style=\"width:7.6vh;height:7.6vh;border-radius:50%;object-fit:cover;flex:none\">' : '<div style=\"width:7.6vh;height:7.6vh;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;flex:none\"><ha-icon icon=\"mdi:music-note\" style=\"--mdc-icon-size:3.6vh\"></ha-icon></div>';\nconst txt = on ? '<div style=\"font-size:2.3vh;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_title) + '</div><div style=\"font-size:1.9vh;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_artist) + '</div>' + window.__echoProgHtml(s, this, true) : '<div style=\"font-size:2.3vh;font-weight:600\">Music</div><div style=\"font-size:1.9vh;opacity:.8\">Tap ▶ to resume or open the Library</div>';\nreturn '<div data-echo-mini ontouchstart=\"window.__echoMiniTouch(event, this, 1)\" ontouchmove=\"window.__echoMiniTouch(event, this, 2)\" ontouchend=\"window.__echoMiniTouch(event, this, 3)\" style=\"display:flex;align-items:center;gap:1.4vh;padding:1.1vh 1.6vh 1.1vh 1.1vh;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);color:white;text-align:left;box-sizing:border-box;width:100%\">' + '<div onpointerup=\"window.__echoOpenNp()\" style=\"display:flex;align-items:center;gap:1.4vh;flex:1;min-width:0;cursor:pointer\">' + art + '<div style=\"flex:1;min-width:0\">' + txt + '</div></div>'\n  + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\") + '</div>' : b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\")) + b(s.state === 'playing' ? 'mdi:pause' : 'mdi:play', \"window.__echoNp('media_play_pause')\", true) + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-next', \"window.__echoNp('media_next_track')\") + '</div>' : b('mdi:skip-next', \"window.__echoNp('media_next_track')\"))\n  + '<div style=\"width:1px;height:5vh;background:rgba(255,255,255,.25);margin:0 .4vh\"></div>' + b('mdi:volume-minus', 'window.__echoVolStep(-1)') + '<div style=\"font-size:2.2vh;font-weight:600;width:3vh;text-align:center\">' + v + '</div>' + b('mdi:volume-plus', 'window.__echoVolStep(1)') + (window.__echoSpkOpen ? b('mdi:speaker-multiple', 'window.__echoSpkOpen()') : '') + b('mdi:music-box-multiple-outline', \"window.__echoGo('/__DASH__/library')\") + '</div>';\n]]]"},"view_layout":{"grid-area":"a"}}]}]},{"path":"recipe","title":"Recipe","type":"panel","background":"#000000","kiosk_mode":{"hide_header":true,"hide_sidebar":true},"visible":[{"user":"04b0532f30094a76bdf9cd168a9226bb"},{"user":"b51b7c4426334fd2a72ca8049aee2d78"},{"user":"c26b03d127e3494db97e67b0bfb5f91a"}],"cards":[{"type":"custom:layout-card","layout_type":"custom:grid-layout","layout":{"grid-template-columns":"100%","grid-template-rows":"100vh","grid-template-areas":"\"a\"","margin":"0","padding":"0","grid-gap":"0px"},"cards":[{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_text.echo_show_view_background","input_text.echo_show_view_daily_version"],"styles":{"card":[{"background-image":"[[[ const sel = (hass.states['input_text.echo_show_view_background'] || {}).state; let url; if (sel && !['AUTO','unknown','unavailable',''].includes(sel)) { url = '__WALL__' + encodeURIComponent(sel) + '.jpg'; } else { const v = (hass.states['input_text.echo_show_view_daily_version'] || {}).state || '0'; url = '__WALL__daily.jpg?v=' + v; } return \"url('\" + url + \"'), linear-gradient(160deg, #23395d 0%, #3a5a8c 45%, #8e9eab 100%)\"; ]]]"},{"background-size":"cover"},{"background-position":"center"},{"background-color":"#000"},{"position":"fixed"},{"inset":"0"},{"height":"100vh"},{"width":"100vw"},{"border":"none"},{"border-radius":"0"},{"box-shadow":"none"},{"z-index":"0"},{"filter":"brightness(.55) saturate(1.35)"},{"transform":"scale(1.15)"}]},"view_layout":{"grid-area":"a"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["input_text.echo_show_view_recipe_url","sensor.echo_show_view_recipe"],"styles":{"card":[{"position":"fixed"},{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"z-index":"10"},{"top":"2.5vh"},{"left":"2vw"},{"width":"calc(100vw - 4vw)"},{"height":"95vh"},{"max-width":"none"},{"padding":"0"},{"box-sizing":"border-box"}],"custom_fields":{"r":[{"position":"absolute"},{"inset":"0"},{"pointer-events":"auto"},{"white-space":"normal"}]}},"custom_fields":{"r":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nconst self = this; window.__echoRecipeEl = self;\nconst rer = () => { const el = window.__echoRecipeEl; if (el && el.requestUpdate) el.requestUpdate('_config'); };\nconst url0 = (states['input_text.echo_show_view_recipe_url'] || {}).state || ''; const url = url0.startsWith('long:') ? String(((states['__VA_SENSOR__'] || {}).attributes || {}).recipe_url_long || '') : url0;\nconst okUrl = /^https?:\\/\\//.test(url);\nconst rs = states['sensor.echo_show_view_recipe'] || {state:'none', attributes:{}};\nconst ra = rs.attributes || {};\nconst st = window.__echoRecipeUI = window.__echoRecipeUI || {};\nif (st.url !== url) { st.url = url; st.mode = 'auto'; st.checked = {}; st.step = -1; st.scroll = null; st.view = 'cover'; st.si = 0; }\nconst __scList = (root) => root ? Array.from(root.querySelectorAll('div')).filter(x => x.style && x.style.overflowY === 'auto') : [];\n{ const __cur = __scList(self.shadowRoot); if (__cur.length && !st.__restoring) st.scroll = __cur.map(x => x.scrollTop); }\nconst __restore = () => { if (!st.scroll) return; const sc = __scList(self.shadowRoot); sc.forEach((x, i) => { if (st.scroll[i] != null && Math.abs(x.scrollTop - st.scroll[i]) > 1) x.scrollTop = st.scroll[i]; }); };\nst.__restoring = 1; [0, 30, 120, 300].forEach(t => setTimeout(() => { __restore(); if (t === 300) st.__restoring = 0; }, t)); requestAnimationFrame(() => requestAnimationFrame(__restore));\nif (!st.__scrollHook) { st.__scrollHook = 1; }\nconst haveRecipe = rs.state === 'ok' && ra.url === url;\nconst loading = rs.state === 'loading' && ra.url === url;\nconst showRecipe = haveRecipe && st.mode !== 'web';\nconst failed = ['error','not_found'].includes(rs.state) && ra.url === url;\nwindow.__echoRecipe = {\n  close: () => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; h.callService('input_boolean','turn_off',{entity_id:'input_boolean.echo_show_view_recipe_open'}); h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:'/__DASH__/echo-show', revert_timeout:0}); },\n  toggle: () => { if (window.__echoMoved) return; st.mode = (st.mode === 'web') ? 'auto' : 'web'; rer(); },\n  reload: (el) => { if (window.__echoMoved) return; const f = el.getRootNode().querySelector('iframe[data-echo-recipe]'); if (f && st.mode === 'web') { const s = f.src; f.src = 'about:blank'; setTimeout(() => { f.src = s; }, 100); } else { document.querySelector('home-assistant').hass.callService('pyscript','echo_show_view_fetch_recipe',{url, sensor: 'sensor.echo_show_view_recipe'}); } },\n  ing: (i, el) => { if (window.__echoMoved) return; st.checked[i] = !st.checked[i]; if (!el) { rer(); return; } const on = !!st.checked[i]; el.style.opacity = on ? '.45' : ''; const ic = el.querySelector('ha-icon'); if (ic) ic.setAttribute('icon', on ? 'mdi:check-circle' : 'mdi:circle-outline'); const tx = el.children[1]; if (tx) tx.style.textDecoration = on ? 'line-through' : ''; },\n  step: (i, el) => { if (window.__echoMoved) return; st.step = (st.step === i) ? -1 : i; if (!el || !el.parentElement) { rer(); return; } el.parentElement.querySelectorAll('[data-step]').forEach(x => { const cur = +x.dataset.step === st.step; x.style.background = cur ? 'rgba(255,183,77,.28)' : 'rgba(255,255,255,.06)'; x.style.border = '1px solid ' + (cur ? 'rgba(255,183,77,.8)' : 'transparent'); const b = x.firstElementChild; if (b) { b.style.background = cur ? '#ffb74d' : 'rgba(255,255,255,.16)'; b.style.color = cur ? '#111' : 'inherit'; } }); }\n};\nconst frac = s => String(s).replace(/(\\d+)?\\.(\\d+)/g, (m) => { const v = parseFloat(m); if (!isFinite(v)) return m; const w = Math.floor(v); const f = v - w; const table = [[0,''],[1/8,'⅛'],[1/4,'¼'],[1/3,'⅓'],[3/8,'⅜'],[1/2,'½'],[5/8,'⅝'],[2/3,'⅔'],[3/4,'¾'],[7/8,'⅞'],[1,'']]; let best = table[0]; for (const e of table) if (Math.abs(f - e[0]) < Math.abs(f - best[0])) best = e; if (Math.abs(f - best[0]) > 0.04) return String(Math.round(v * 100) / 100); const whole = best[0] === 1 ? w + 1 : w; return (whole ? whole + (best[1] ? ' ' : '') : '') + (best[1] || (whole ? '' : '0')); });\nconst __dec = (s) => { s = String(s == null ? '' : s); if (s.indexOf('&') < 0) return s; const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };\nconst esc = x => __dec(x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nlet host = ''; try { host = new URL(url).hostname.replace(/^www\\./, ''); } catch (e) {}\nconst b = (icon, label, fn, solid) => '<div onpointerup=\"' + fn + '\" style=\"display:flex;align-items:center;gap:1vh;padding:1.1vh 2vh;border-radius:999px;cursor:pointer;flex:none;font-size:3vh;font-weight:600;background:' + (solid ? 'rgba(255,255,255,.92);color:#111' : 'rgba(255,255,255,.16);color:white') + '\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:3.6vh\"></ha-icon>' + label + '</div>';\nconst chip = t => t ? '<span style=\"display:inline-flex;align-items:center;padding:.5vh 1.4vh;border-radius:999px;background:rgba(255,255,255,.14);font-size:2.5vh;font-weight:600;margin-right:.8vh\">' + esc(t) + '</span>' : '';\nconst title = showRecipe ? (ra.title || 'Recipe') : (host || 'Recipe');\nconst sub = showRecipe ? (chip(ra.yield ? 'Makes ' + frac(ra.yield) : '') + chip(ra.prep ? 'Prep ' + ra.prep : '') + chip(ra.cook ? 'Cook ' + ra.cook : '') + chip(ra.total ? 'Total ' + ra.total : '') + '<span style=\"font-size:2.3vh;opacity:.65\">' + esc(ra.source || host) + '</span>')\n  : (loading ? '<span style=\"font-size:2.5vh;opacity:.8\">Finding the recipe…</span>' : '<span style=\"font-size:2.3vh;opacity:.7\">' + (failed ? (rs.state === 'not_found' ? 'No recipe data on this page' : 'Site blocked the recipe reader') : 'Page blank? This site blocks embedding') + '</span>');\nconst thumb = showRecipe && ra.image ? '<img src=\"' + esc(ra.image) + '\" referrerpolicy=\"no-referrer\" style=\"width:7vh;height:7vh;border-radius:14px;object-fit:cover;flex:none\">' : '<ha-icon icon=\"mdi:chef-hat\" style=\"--mdc-icon-size:4.8vh;flex:none\"></ha-icon>';\nconst btns = ((haveRecipe || failed) ? b(st.mode === 'web' ? 'mdi:format-list-checks' : 'mdi:web', st.mode === 'web' ? (haveRecipe ? 'Recipe' : 'Back') : 'Web page', 'window.__echoRecipe.toggle()') : '') + b('mdi:qrcode', 'Send another', 'window.__esvShowQR && window.__esvShowQR()') + b('mdi:refresh', 'Reload', 'window.__echoRecipe.reload(this)') + b('mdi:close', 'Close', 'window.__echoRecipe.close()', true);\nconst header = '<div style=\"display:flex;align-items:center;gap:1.2vh;padding:1.6vh 1.6vh 1.6vh 2vh;flex:none;min-width:0\">' + thumb + '<div style=\"flex:1;min-width:0\"><div style=\"font-size:3.9vh;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(title) + '</div><div style=\"margin-top:.5vh;white-space:nowrap;overflow:hidden\">' + sub + '</div></div>' + btns + '</div>';\n\nst.view = st.view || 'cover'; st.si = st.si || 0;\nObject.assign(window.__echoRecipe, {\n  go: (v) => { if (window.__echoMoved) return; st.view = v; if (v === 'cook' && !(st.si >= 0)) st.si = 0; rer(); },\n  nx: (dlt) => { if (window.__echoMoved) return; const n = (ra.steps || []).filter(t => !String(t).startsWith('§ ')).length; const ni = st.si + dlt; if (ni >= n) { st.view = 'cover'; st.si = 0; } else st.si = Math.max(0, ni); rer(); },\n  su: (e) => { const p = window.__pdp; if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 1.3) return; const n = (ra.steps || []).filter(t => !String(t).startsWith('§ ')).length; st.si = Math.min(n - 1, Math.max(0, st.si + (dx < 0 ? 1 : -1))); rer(); }\n});\nif (showRecipe) {\n  // cook times: highlight durations in orange; tap one to start a named timer on the Echo\n  const NUMW = {a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, 'forty-five': 45, fifty: 50, sixty: 60, ninety: 90};\n  const FRW = {'½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3};\n  const VERBS = ['bake', 'roast', 'simmer', 'boil', 'cook', 'rest', 'chill', 'rise', 'proof', 'fry', 'saute', 'sauté', 'sear', 'brown', 'marinate', 'cool', 'steam', 'broil', 'grill', 'knead', 'soak', 'freeze', 'refrigerate', 'stir', 'whisk', 'mix', 'beat', 'blend', 'toast', 'reduce', 'microwave', 'poach', 'braise', 'smoke', 'stand', 'set', 'thaw', 'melt', 'caramelize', 'heat', 'preheat', 'blanch', 'steep', 'brew', 'dry', 'drain'];\n  const DUR = /((?:\\d+(?:\\.\\d+)?\\s*[½¼¾⅓⅔]?|[½¼¾⅓⅔])|\\b(?:an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty-five|forty|fifty|sixty|ninety)\\b)(\\s*(?:-|–|—|to|or)\\s*\\d+(?:\\.\\d+)?\\s*[½¼¾⅓⅔]?)?\\s*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\\b(?:\\s*(?:and\\s+)?(\\d+)\\s*(?:minutes?|mins?)\\b)?/gi;\n  const numOf = (s) => { s = String(s).trim().toLowerCase(); if (NUMW[s] != null) return NUMW[s]; const m = s.match(/^(\\d+(?:\\.\\d+)?)?\\s*([½¼¾⅓⅔])?$/); if (!m) return 0; return (m[1] ? parseFloat(m[1]) : 0) + (m[2] ? FRW[m[2]] : 0); };\n  const unitOf = (u) => /^h/i.test(u) ? 3600 : /^m/i.test(u) ? 60 : 1;\n  const tName = (txt, at, n) => { const before = txt.slice(0, at); const sent = before.slice(Math.max(before.lastIndexOf('.'), before.lastIndexOf(';'), before.lastIndexOf('!')) + 1).toLowerCase(); let best = null, bi = -1; VERBS.forEach(v => { const re = new RegExp('\\\\b' + v + '(?:s|es)?\\\\b', 'g'); let m; while ((m = re.exec(sent))) if (m.index > bi && !/\\b(?:a|an|the|until|of)\\s+$/.test(sent.slice(0, m.index))) { bi = m.index; best = v; } }); if (!best) { const after = txt.slice(at).toLowerCase().split(/[.;!]/)[0]; VERBS.some(v => { if (new RegExp('\\\\b' + v).test(after)) { best = v; return true; } return false; }); } return best ? best.charAt(0).toUpperCase() + best.slice(1).replace('é', 'e') : 'Step ' + n; };\n  const hlDur = (txt, n) => { txt = String(txt); let out = '', last = 0, m; DUR.lastIndex = 0; while ((m = DUR.exec(txt))) { const secs = Math.round(numOf(m[1]) * unitOf(m[3]) + (m[4] ? +m[4] * 60 : 0)); out += esc(txt.slice(last, m.index)); if (secs > 0 && secs <= 86400) { const nm = tName(txt, m.index, n); out += '<span onpointerup=\"event.stopPropagation(); window.__echoRecipe.tmr(' + secs + ', \\'' + esc(nm).replace(/'/g, '') + '\\', this)\" style=\"color:#ffb74d;font-weight:800;text-decoration:underline;text-decoration-thickness:.35vh;text-underline-offset:.6vh;cursor:pointer;white-space:nowrap\">' + esc(m[0]) + '<ha-icon icon=\"mdi:timer-outline\" style=\"--mdc-icon-size:.9em;margin-left:.25em;vertical-align:-.08em\"></ha-icon></span>'; } else out += esc(m[0]); last = m.index + m[0].length; } return out + esc(txt.slice(last)); };\n  window.__echoRecipe.tmr = (secs, name, el) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const S = h.states; const slot = [1, 2, 3].find(i => (S['timer.echo_show_view_timer_' + i] || {}).state === 'idle');\n    const toast = (msg, ok) => { let d = document.getElementById('echo-rtoast'); if (!d) { d = document.createElement('div'); d.id = 'echo-rtoast'; document.body.appendChild(d); } d.style.cssText = 'position:fixed;left:50%;top:13vh;transform:translateX(-50%);z-index:2147482000;padding:1.8vh 3.6vh;border-radius:999px;font:600 3.2vh -apple-system,Roboto,sans-serif;color:' + (ok ? '#111' : 'white') + ';background:' + (ok ? '#ffb74d' : 'rgba(30,30,34,.92)') + ';box-shadow:0 8px 28px rgba(0,0,0,.4);transition:opacity .4s;opacity:1;pointer-events:none'; d.textContent = msg; clearTimeout(d.__t); d.__t = setTimeout(() => { d.style.opacity = '0'; }, 2600); };\n    if (!slot) { toast('All three timers are already running', false); return; }\n    const hh = Math.floor(secs / 3600), mm = Math.floor(secs % 3600 / 60), ss = secs % 60; const dur = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');\n    h.callService('input_text', 'set_value', {entity_id: 'input_text.echo_show_view_timer_' + slot + '_name', value: name}).then(() => h.callService('timer', 'start', {entity_id: 'timer.echo_show_view_timer_' + slot, duration: dur}));\n    toast(name + ' timer set · ' + (hh ? hh + ' hr ' : '') + (mm ? mm + ' min' : '') + (!hh && !mm ? ss + ' sec' : ''), true); if (el) { el.style.transition = 'transform .15s'; el.style.display = 'inline-block'; el.style.transform = 'scale(1.12)'; setTimeout(() => { el.style.transform = ''; }, 180); } };\n  if (window.__echoRtmrBar !== \"__DASH__\") { window.__echoRtmrBar = \"__DASH__\"; const bar = document.createElement('div'); bar.id = 'echo-rtmrs'; bar.style.cssText = 'position:fixed;top:3.4vh;right:22vh;z-index:2147481000;display:flex;gap:1.2vh;pointer-events:none;font:700 2.9vh -apple-system,Roboto,sans-serif;color:#111'; document.body.appendChild(bar);\n    setInterval(() => { try { const h = document.querySelector('home-assistant').hass; const S = h.states; if (!/\\/recipe\\/?$/.test(location.pathname)) { bar.style.display = 'none'; return; } const items = [1, 2, 3].map(i => { const t = S['timer.echo_show_view_timer_' + i] || {}; if (!['active', 'paused'].includes(t.state)) return null; const a = t.attributes || {}; let left; if (t.state === 'active' && a.finishes_at) left = (new Date(a.finishes_at) - Date.now()) / 1000; else { const p = String(a.remaining || '0:0:0').split(':').map(Number); left = p[0] * 3600 + p[1] * 60 + p[2]; } left = Math.max(0, Math.ceil(left)); const nm = (S['input_text.echo_show_view_timer_' + i + '_name'] || {}).state || 'Timer'; const f = Math.floor(left / 3600) ? Math.floor(left / 3600) + ':' + String(Math.floor(left % 3600 / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0') : Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); return '<div style=\"display:flex;align-items:center;gap:.8vh;padding:1.1vh 2vh;border-radius:999px;background:' + (t.state === 'paused' ? 'rgba(255,255,255,.75)' : '#ffb74d') + ';box-shadow:0 6px 20px rgba(0,0,0,.35)\"><ha-icon icon=\"mdi:timer-outline\" style=\"--mdc-icon-size:3vh\"></ha-icon>' + esc(nm) + ' ' + f + '</div>'; }).filter(Boolean); bar.style.display = items.length ? 'flex' : 'none'; bar.innerHTML = items.join(''); } catch (e) {} }, 1000); }\n  const glass = 'background:rgba(255,255,255,.16);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 8px 28px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.3);';\n  const rb = (icon, fn, extra) => '<div onpointerup=\"' + fn + '\" style=\"width:8vh;height:8vh;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;' + glass + (extra || '') + '\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:4.2vh;width:4.2vh;height:4.2vh;display:flex;flex:none\"></ha-icon></div>';\n  const pill = (icon, label, fn, solid, extra) => '<div onpointerup=\"' + fn + '\" style=\"display:flex;align-items:center;justify-content:center;gap:1.4vh;height:9vh;padding:0 4vh;border-radius:999px;cursor:pointer;font-size:3.3vh;font-weight:600;' + (solid ? 'background:rgba(255,255,255,.94);color:#111;' : glass + 'color:white;') + (extra || '') + '\"><span style=\"display:inline-flex;align-items:center;gap:1.2vh;margin:0 auto\">' + (/chevron-right/.test(icon) ? '<span style=\"flex:none;white-space:nowrap\">' + label + '</span>' + '<ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:4vh;width:4vh;height:4vh;display:flex;flex:none;margin:0\"></ha-icon>' : '<ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:4vh;width:4vh;height:4vh;display:flex;flex:none;margin:0\"></ha-icon>' + '<span style=\"flex:none;white-space:nowrap\">' + label + '</span>') + '</span></div>';\n  const photo = ra.image ? '<div style=\"position:absolute;inset:0;background:center/cover no-repeat url(&quot;' + esc(ra.image) + '&quot;);' + (st.view === 'cover' ? '' : 'filter:brightness(.42) saturate(1.2);') + 'z-index:0\"></div>' : '<div style=\"position:absolute;inset:0;background:linear-gradient(135deg,#3a2a1a,#1a1a1f);z-index:0\"></div>';\n  const steps = []; let sec = ''; (ra.steps || []).forEach(t => { t = String(t); if (t.startsWith('§ ')) sec = t.slice(2); else { steps.push({t, sec}); sec = ''; } });\n  const nIng = (ra.ingredients || []).length;\n  let srcName = ra.source || host; if (/^(share\\.google|goo\\.gl|g\\.co|bit\\.ly|t\\.co|tinyurl\\.com|a\\.co|pin\\.it)$/i.test(srcName) && ra.image) { try { srcName = new URL(ra.image).hostname.replace(/^(www|cdn|images?|static|assets|media)\\./i, ''); } catch (e) {} }\n  const meta = [srcName, ra.total || ra.cook || '', ra.yield ? 'Serves ' + frac(ra.yield) : ''].filter(Boolean).map(esc).join(' · ');\n  const topBar = (left, mid, right) => '<div style=\"position:absolute;top:2.4vh;left:2.4vh;right:2.4vh;display:flex;align-items:center;gap:1.6vh;z-index:3\">' + left + '<div style=\"flex:1;min-width:0\">' + (mid || '') + '</div>' + (right || '') + '</div>';\n  let inner = '';\n  if (st.view === 'ings') {\n    const rows = (ra.ingredients || []).map((t, i) => '<div onpointerup=\"window.__echoRecipe.ing(' + i + ', this)\" style=\"display:grid;grid-template-columns:4.4vh 1fr;column-gap:1.6vh;align-items:center;padding:1.3vh .4vh;border-bottom:1px solid rgba(255,255,255,.12);cursor:pointer;break-inside:avoid;' + (st.checked[i] ? 'opacity:.45;' : '') + '\"><div style=\"width:4.4vh;height:4.4vh;display:flex;align-items:center;justify-content:center\"><ha-icon icon=\"' + (st.checked[i] ? 'mdi:check-circle' : 'mdi:circle-outline') + '\" style=\"--mdc-icon-size:4.2vh;display:block\"></ha-icon></div><div style=\"font-size:3.4vh;line-height:1.35;min-width:0;overflow-wrap:anywhere;' + (st.checked[i] ? 'text-decoration:line-through' : '') + '\">' + esc(frac(t)) + '</div></div>').join('');\n    inner = topBar(rb('mdi:chevron-left', \"window.__echoRecipe.go('cover')\"), '<div style=\"font-size:4.6vh;font-weight:700;line-height:1.1\">Ingredients</div><div style=\"font-size:2.6vh;opacity:.75;margin-top:.3vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + nIng + ' items · ' + esc(ra.title || '') + '</div>', rb('mdi:close', 'window.__echoRecipe.close()'))\n      + '<div style=\"position:absolute;top:13.5vh;bottom:14vh;left:2.4vh;right:2.4vh;border-radius:28px;padding:1vh 3vh;overflow-y:auto;scrollbar-width:none;z-index:2;' + glass + '\" ontouchstart=\"event.stopPropagation()\"><div style=\"columns:' + (nIng > 7 ? 2 : 1) + ';column-gap:5vh\">' + rows + '</div></div>'\n      + '<div style=\"position:absolute;left:0;right:0;bottom:2.6vh;display:flex;justify-content:center;z-index:3\">' + pill('mdi:chef-hat', 'Start Cooking', \"window.__echoRecipe.go('cook')\", true, 'min-width:40%') + '</div>';\n  } else if (st.view === 'cook' && steps.length) {\n    const i = Math.min(st.si, steps.length - 1); const s = steps[i]; const L = s.t.length;\n    const fs = L > 420 ? 3.4 : L > 260 ? 4 : L > 140 ? 4.6 : 5.2;\n    const bars = steps.map((x, k) => '<div style=\"flex:1;height:.7vh;border-radius:9px;background:' + (k <= i ? '#ffb74d' : 'rgba(255,255,255,.25)') + '\"></div>').join('');\n    inner = topBar(rb('mdi:chevron-left', \"window.__echoRecipe.go('cover')\"), '<div style=\"font-size:3vh;font-weight:700\">Step ' + (i + 1) + ' of ' + steps.length + (s.sec ? '<span style=\"font-weight:500;opacity:.75\"> · ' + esc(s.sec) + '</span>' : '') + '</div><div style=\"display:flex;gap:.6vh;margin-top:1vh\">' + bars + '</div>', rb('mdi:close', 'window.__echoRecipe.close()'))\n      + '<div onpointerup=\"window.__echoRecipe.su(event)\" style=\"position:absolute;top:14vh;bottom:15vh;left:6vh;right:6vh;display:flex;align-items:center;z-index:2;overflow-y:auto;scrollbar-width:none\" ontouchstart=\"event.stopPropagation()\"><div style=\"font-size:' + fs + 'vh;font-weight:600;line-height:1.38;text-shadow:0 2px 14px rgba(0,0,0,.45);overflow-wrap:anywhere;margin:auto 0\">' + hlDur(frac(s.t), i + 1) + '</div></div>'\n      + '<div style=\"position:absolute;left:2.4vh;right:2.4vh;bottom:2.6vh;display:flex;align-items:center;gap:1.6vh;z-index:3\">' + pill('mdi:format-list-bulleted', 'Ingredients', \"window.__echoRecipe.go('ings')\") + '<div style=\"flex:1\"></div>' + (i > 0 ? rb('mdi:chevron-left', 'window.__echoRecipe.nx(-1)', 'width:9vh;height:9vh') : '') + pill(i === steps.length - 1 ? 'mdi:check' : 'mdi:chevron-right', i === steps.length - 1 ? 'Done' : 'Next', 'window.__echoRecipe.nx(1)', true, 'min-width:22%') + '</div>';\n  } else {\n    const ts = (ra.title || 'Recipe').length; const tfs = ts > 60 ? 5 : ts > 36 ? 5.8 : 6.8;\n    inner = '<div style=\"position:absolute;inset:0;background:linear-gradient(to bottom, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 42%, rgba(0,0,0,.72) 100%);z-index:1\"></div>'\n      + topBar(rb('mdi:close', 'window.__echoRecipe.close()'), '', rb('mdi:qrcode', 'window.__esvShowQR && window.__esvShowQR()') + rb('mdi:refresh', 'window.__echoRecipe.reload(this)') + rb('mdi:web', 'window.__echoRecipe.toggle()'))\n      + '<div style=\"position:absolute;left:4vh;right:4vh;bottom:3vh;z-index:3\">'\n      + '<div style=\"font-size:' + tfs + 'vh;font-weight:800;line-height:1.08;letter-spacing:-.1vh;text-shadow:0 2px 18px rgba(0,0,0,.5);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden\">' + esc(ra.title || 'Recipe') + '</div>'\n      + '<div style=\"font-size:2.9vh;opacity:.88;margin-top:1vh;text-shadow:0 1px 10px rgba(0,0,0,.5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + meta + '</div>'\n      + '<div style=\"display:flex;gap:2vh;margin-top:2.6vh\">' + pill('mdi:format-list-bulleted', 'Ingredients', \"window.__echoRecipe.go('ings')\", false, 'flex:1') + pill('mdi:chef-hat', 'Start Cooking', \"window.__echoRecipe.go('cook')\", false, 'flex:1') + '</div></div>';\n  }\n  return '<div style=\"position:absolute;inset:0;border-radius:28px;overflow:hidden;white-space:normal;color:white;text-align:left;font-family:-apple-system, \\'SF Pro Display\\', \\'Helvetica Neue\\', Roboto, sans-serif;box-shadow:0 10px 36px rgba(0,0,0,.35)\">' + photo + inner + '</div>';\n}\nlet body;\nif (showRecipe) {\n  const ings = (ra.ingredients || []).map((t, i) => '<div onpointerup=\"window.__echoRecipe.ing(' + i + ', this)\" style=\"display:grid;grid-template-columns:4vh 1fr;column-gap:1.4vh;align-items:center;padding:1.1vh .4vh;border-bottom:1px solid rgba(255,255,255,.1);cursor:pointer;' + (st.checked[i] ? 'opacity:.45;' : '') + '\"><div style=\"width:4vh;height:4vh;display:flex;align-items:center;justify-content:center\"><ha-icon icon=\"' + (st.checked[i] ? 'mdi:check-circle' : 'mdi:circle-outline') + '\" style=\"--mdc-icon-size:3.8vh;display:block\"></ha-icon></div><div style=\"font-size:3.4vh;line-height:1.35;min-width:0;overflow-wrap:anywhere;' + (st.checked[i] ? 'text-decoration:line-through' : '') + '\">' + esc(frac(t)) + '</div></div>').join('');\n  let n = 0;\n  const steps = (ra.steps || []).map((t, i) => { if (String(t).startsWith('§ ')) return '<div style=\"font-size:2.9vh;font-weight:700;letter-spacing:.25vh;opacity:.75;margin:2vh 0 .6vh\">' + esc(String(t).slice(2)).toUpperCase() + '</div>'; n++; const cur = st.step === i;\n    return '<div data-step=\"' + i + '\" onpointerup=\"window.__echoRecipe.step(' + i + ', this)\" style=\"display:flex;gap:1.8vh;align-items:flex-start;padding:1.4vh 1.4vh;margin:.6vh 0;border-radius:18px;cursor:pointer;background:' + (cur ? 'rgba(255,183,77,.28)' : 'rgba(255,255,255,.06)') + ';border:1px solid ' + (cur ? 'rgba(255,183,77,.8)' : 'transparent') + '\"><div style=\"flex:none;width:4.6vh;height:4.6vh;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:3.1vh;font-weight:700;background:' + (cur ? '#ffb74d;color:#111' : 'rgba(255,255,255,.16)') + '\">' + n + '</div><div style=\"font-size:3.4vh;line-height:1.4;flex:1;min-width:0;overflow-wrap:anywhere\">' + esc(t) + '</div></div>'; }).join('');\n  body = '<div style=\"flex:1;min-height:0;min-width:0;display:flex;gap:2.4vh;padding:0 2vh 2vh 2vh\">'\n    + '<div style=\"width:36%;min-width:0;flex:none;display:flex;flex-direction:column;min-height:0\"><div style=\"font-size:2.9vh;font-weight:700;letter-spacing:.3vh;opacity:.75;margin-bottom:.8vh;flex:none\">INGREDIENTS</div><div style=\"flex:1;min-height:0;overflow-y:auto;scrollbar-width:none\" ontouchstart=\"event.stopPropagation()\">' + ings + '</div></div>'\n    + '<div style=\"flex:1;min-width:0;display:flex;flex-direction:column;min-height:0\"><div style=\"font-size:2.9vh;font-weight:700;letter-spacing:.3vh;opacity:.75;margin-bottom:.8vh;flex:none\">STEPS <span style=\"font-weight:500;letter-spacing:0;opacity:.8\">· tap a step to highlight it</span></div><div style=\"flex:1;min-height:0;overflow-y:auto;scrollbar-width:none\" ontouchstart=\"event.stopPropagation()\">' + steps + '</div></div></div>';\n} else if (failed && st.mode !== 'web') {\n  const msgTitle = rs.state === 'not_found' ? 'The Echo couldn\\u2019t read this recipe' : esc(host) + ' won\\u2019t let the Echo read it';\n  const msgBody = 'Send it from your phone instead: open the recipe in your browser and tap <b>Send to Echo</b> (iPhone or Android), or use your iPhone Shortcut. Tap <b>Set up phone</b> for the code that adds the button.<div style=\"font-size:2.5vh;opacity:.7;margin-top:1.2vh\">Some sites also stay blank as a web page here.</div>';\n  body = '<div style=\"flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.4vh;padding:4vh;text-align:center\"><ha-icon icon=\"mdi:shield-lock-outline\" style=\"--mdc-icon-size:10.8vh;opacity:.85\"></ha-icon><div style=\"font-size:4.7vh;font-weight:700\">' + msgTitle + '</div><div style=\"font-size:3.1vh;opacity:.8;max-width:70%;line-height:1.5\">' + msgBody + '</div><div style=\"display:flex;gap:1.6vh;margin-top:1vh;flex-wrap:wrap;justify-content:center\">' + b('mdi:qrcode', 'Set up phone', 'window.__esvShowQR && window.__esvShowQR(\\u0027setup\\u0027)', true) + b('mdi:refresh', 'Try again', 'window.__echoRecipe.reload(this)') + b('mdi:web', 'Web page', 'window.__echoRecipe.toggle()') + '</div></div>';\n} else if (okUrl && !loading) {\n  body = '<div style=\"flex:1;min-height:0;position:relative\"><iframe data-echo-recipe src=\"' + esc(url) + '\" style=\"position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0 0 26px 26px;background:white\" referrerpolicy=\"no-referrer\" allow=\"fullscreen\"></iframe>' + ((haveRecipe || failed) ? '<div onpointerup=\"window.__echoRecipe.toggle()\" style=\"position:absolute;left:50%;bottom:3vh;transform:translateX(-50%);display:flex;align-items:center;gap:1.2vh;padding:1.6vh 3.2vh;border-radius:999px;cursor:pointer;font-size:3.6vh;font-weight:700;color:white;background:rgba(20,20,24,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.35);box-shadow:0 10px 30px rgba(0,0,0,.45);\"><ha-icon icon=\"mdi:arrow-left\" style=\"--mdc-icon-size:4.1vh\"></ha-icon>' + (haveRecipe ? 'Back to recipe' : 'Back') + '</div>' : '') + '</div>';\n} else if (loading) {\n  body = '<div style=\"flex:1;display:flex;align-items:center;justify-content:center;gap:2vh;font-size:3.9vh;opacity:.85\"><ha-icon icon=\"mdi:chef-hat\" style=\"--mdc-icon-size:6vh\"></ha-icon>Finding the recipe…</div>';\n} else {\n  body = '<div style=\"flex:1;display:flex;align-items:center;justify-content:center;font-size:3.9vh;opacity:.8;text-align:center;padding:4vh\">No page yet.<br>On your phone, tap Share → Home Assistant (Android) or Show on Echo (iPhone).</div>';\n}\nconst photoBg = (showRecipe && ra.image) ? '<div style=\"position:absolute;inset:-8%;background:center/cover no-repeat url(&quot;' + esc(ra.image) + '&quot;);filter:brightness(.5) saturate(1.3);z-index:0\"></div><div style=\"position:absolute;inset:0;background:rgba(0,0,0,.18);z-index:0\"></div>' : '';\nreturn '<div style=\"position:absolute;inset:0;border-radius:28px;overflow:hidden;white-space:normal\">' + photoBg + '<div style=\"position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;border-radius:28px;overflow:hidden;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);color:white;text-align:left\">' + header + body + '</div></div>';\n]]]"},"view_layout":{"grid-area":"a"}},{"type":"horizontal-stack","cards":[{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_1","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_1","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_1","input_text.echo_show_view_timer_1_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"auto"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh auto auto"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.4vh"},{"font-weight":"500"},{"opacity":".85"},{"white-space":"nowrap"}],"time":[{"min-width":"9vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_1_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_1","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}},{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_2","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_2","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_2","input_text.echo_show_view_timer_2_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"auto"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh auto auto"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.4vh"},{"font-weight":"500"},{"opacity":".85"},{"white-space":"nowrap"}],"time":[{"min-width":"9vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_2_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_2","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}},{"type":"conditional","conditions":[{"condition":"state","entity":"timer.echo_show_view_timer_3","state_not":"idle"}],"card":{"type":"custom:button-card","entity":"timer.echo_show_view_timer_3","show_name":false,"show_icon":false,"show_state":false,"triggers_update":["timer.echo_show_view_timer_3","input_text.echo_show_view_timer_3_name"],"hold_action":{"action":"none"},"tap_action":{"action":"perform-action","perform_action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},"styles":{"card":[{"background":"rgba(255,255,255,.14)"},{"backdrop-filter":"blur(12px) saturate(170%)"},{"-webkit-backdrop-filter":"blur(12px) saturate(170%)"},{"border":"1px solid rgba(255,255,255,.28)"},{"box-shadow":"0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35)"},{"color":"white"},{"font-family":"-apple-system, 'SF Pro Display', 'Helvetica Neue', Roboto, sans-serif"},{"background":"rgba(20,20,24,.45)"},{"border-radius":"999px"},{"padding":".9vh 2.2vh .9vh 1vh"},{"width":"auto"},{"overflow":"hidden"},{"clip-path":"inset(0 round 999px)"}],"grid":[{"grid-template-areas":"\"ring nm time\""},{"grid-template-columns":"5.4vh auto auto"},{"column-gap":"1.4vh"},{"align-items":"center"}],"custom_fields":{"nm":[{"font-size":"2.4vh"},{"font-weight":"500"},{"opacity":".85"},{"white-space":"nowrap"}],"time":[{"min-width":"9vh"}]}},"custom_fields":{"ring":"[[[ const ts = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.length === 3 ? p[0]*3600 + p[1]*60 + p[2] : p.length === 2 ? p[0]*60 + p[1] : +p[0] || 0; }; const s = entity; const dur = ts(s.attributes.duration) || 1; let rem = s.state === 'active' && s.attributes.finishes_at ? Math.max(0,(new Date(s.attributes.finishes_at) - Date.now())/1000) : ts(s.attributes.remaining); const fr = Math.min(1, rem/dur); const R = 44, C = 2*Math.PI*R; const from = C*(1-fr); const id = 'r' + Math.random().toString(36).slice(2,8); const run = s.state === 'active' ? 'running' : 'paused'; const ringSvg = `<svg viewBox=\"0 0 100 100\" style=\"width:5.4vh;height:5.4vh;transform:rotate(-90deg);display:block\"><style>@keyframes ${id}{from{stroke-dashoffset:${from}}to{stroke-dashoffset:${C}}}</style><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"rgba(255,255,255,.22)\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"50\" r=\"${R}\" fill=\"none\" stroke=\"#ffb74d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"${C}\" style=\"stroke-dashoffset:${from};animation:${id} ${rem}s linear forwards;animation-play-state:${run}\"/></svg>`; return ringSvg; ]]]","nm":"[[[ const n = (states['input_text.echo_show_view_timer_3_name']||{}).state; return (n && n !== 'Timer' && n !== 'unknown') ? n : 'Timer'; ]]]","time":{"card":{"type":"tile","entity":"timer.echo_show_view_timer_3","state_content":["remaining_time"],"vertical":false,"hide_state":false,"tap_action":{"action":"none"},"icon_tap_action":{"action":"none"},"card_mod":{"style":{".":"ha-card { background:none !important; border:none !important; box-shadow:none !important; --tile-color: white; } ha-tile-icon, ha-tile-badge { display:none !important; } .content { padding: 0 !important; justify-content:center; }","ha-tile-info$":".primary { display:none !important; } .secondary { font-size:3vh !important; color:white !important; font-weight:600 !important; font-variant-numeric: tabular-nums; line-height:1.1 !important; }"}}}}}}}],"card_mod":{"style":"#root { gap: 12px; }"},"view_layout":{"grid-area":"a","place-self":"start center","margin-top":"2.4vh","z-index":"990"}},{"type":"custom:button-card","show_name":false,"show_icon":false,"show_state":false,"tap_action":{"action":"none"},"hold_action":{"action":"none"},"triggers_update":["sensor.echo_show_view_now_playing","__SONOS_PLAYER__","__SONOS_GROUP__","number.__VACA___music_volume"],"styles":{"card":[{"position":"fixed"},{"left":"50%"},{"transform":"translateX(-50%)"},{"bottom":"2.2vh"},{"width":"min(calc(100vw - 2 * (2.4vw + 11vh)), 880px)"},{"background":"none"},{"border":"none"},{"box-shadow":"none"},{"padding":"0"},{"z-index":"985"},{"display":"[[[ return (x => !!x && !(window.__echoMiniDis && window.__echoMiniDis.t === x.entity_id && !(x.state === 'playing' && new Date(x.last_changed).getTime() > window.__echoMiniDis.at)) && (x.state === 'playing' || (x.state === 'paused' && Date.now() - new Date(x.last_changed).getTime() < 1800000) || (x.state === 'idle' && !!(x.attributes.media_title || x.attributes.entity_picture) && Date.now() - new Date(x.last_changed).getTime() < 1800000)))(states[__TARGET_FN_Q__(states)]) ? 'block' : 'none'; ]]]"}],"custom_fields":{"mini":[{"pointer-events":"auto"},{"width":"100%"}]}},"custom_fields":{"mini":"[[[\nif (window.__echoTapInit !== \"__DASH__\") { window.__echoTapInit = \"__DASH__\"; window.addEventListener('pointerdown', e => { window.__pdp = [e.clientX, e.clientY]; }, true); window.addEventListener('pointerup', e => { const p = window.__pdp || [e.clientX, e.clientY]; window.__echoMoved = Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 18; }, true); }\n\nwindow.__echoNp = (svc) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('media_player', svc, {entity_id: '__MA_PLAYER__'});\nwindow.__echoVol = (v) => window.__echoMoved ? null : document.querySelector('home-assistant').hass.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: Number(v)});\nwindow.__echoVolStep = (d) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const s = h.states['number.__VACA___music_volume']; if (!s) return h.callService('media_player', d > 0 ? 'volume_up' : 'volume_down', {entity_id: '__MA_PLAYER__'}); const mx = Number(s.attributes.max || 15); h.callService('number','set_value',{entity_id:'number.__VACA___music_volume', value: Math.max(0, Math.min(mx, (Number(s.state)||0) + d))}); };\nwindow.__echoGo = (p) => { if (window.__echoMoved) return; const h = document.querySelector('home-assistant').hass; const rep = m => h.callService('input_text','set_value',{entity_id:'input_text.echo_show_view_viewport', value: String(m).slice(0,250)}).catch(()=>{}); try { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', {detail:{replace:false}, bubbles:true, composed:true})); rep('GO frontend ' + p + ' now=' + location.pathname); } catch (e) { rep('GO fe err ' + e); } setTimeout(() => { if (location.pathname !== p || !document.querySelector('home-assistant')) {} ; h.callService('view_assist','navigate',{device:'__VA_SENSOR__', path:p, revert_timeout:0}).then(() => rep('GO va ok ' + p)).catch(e => rep('GO va err ' + (e && (e.message || e.code)))); }, 600); };\nif (window.__echoMiniDis === undefined) { try { window.__echoMiniDis = JSON.parse(localStorage.getItem('echoMiniDis') || 'null'); } catch (x) { window.__echoMiniDis = null; } } window.__echoMiniTouch = (e, el, ph) => { const t = (e.changedTouches && e.changedTouches[0]) || e; if (ph === 1) { el.__x0 = t.clientX; el.__y0 = t.clientY; el.style.transition = 'none'; return; } if (el.__x0 == null) return; const dx = t.clientX - el.__x0, dy = t.clientY - el.__y0; if (ph === 2) { if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) { el.style.transform = 'translateX(' + dx + 'px)'; el.style.opacity = String(Math.max(0.15, 1 - Math.abs(dx) / 450)); } return; } el.__x0 = null; el.style.transition = 'transform .25s ease, opacity .25s ease'; if (Math.abs(dx) > 120 && Math.abs(dx) > Math.abs(dy) * 1.5) { window.__echoMoved = true; el.style.transform = 'translateX(' + (dx > 0 ? 110 : -110) + 'vw)'; el.style.opacity = '0'; const st = document.querySelector('home-assistant').hass.states; window.__echoMiniDis = {t: window.__echoTarget ? window.__echoTarget(st) : '', at: Date.now()}; try { localStorage.setItem('echoMiniDis', JSON.stringify(window.__echoMiniDis)); } catch (x) {} setTimeout(() => { el.style.visibility = 'hidden'; }, 260); } else { el.style.transform = ''; el.style.opacity = ''; } }; window.__echoOpenNp = () => { if (window.__echoMoved) return; if (/\\/echo-show\\/?$/.test(location.pathname) && window.__echoGoFace) return window.__echoGoFace(4); window.__echoGo('/__DASH__/music'); }; __SONOS_JS__window.__echoTrackStart = window.__echoTrackStart || {}; window.__echoTrackLookup = (eid, title) => { const key = eid + '|' + title; if (window.__echoTrackStart[key] !== undefined) return; window.__echoTrackStart[key] = null; try { const h = document.querySelector('home-assistant').hass; h.connection.sendMessagePromise({type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [eid], minimal_response: false, no_attributes: false, significant_changes_only: false}).then(r => { const rows = (r && r[eid]) || []; let start = null; for (let i = rows.length - 1; i >= 0; i--) { const a = rows[i].a || {}; if (a.media_title === title) start = (rows[i].lu || rows[i].lc) * 1000; else if (a.media_title !== undefined) break; } window.__echoTrackStart[key] = start || Date.now(); }).catch(() => { window.__echoTrackStart[key] = Date.now(); }); } catch (x) { window.__echoTrackStart[key] = Date.now(); } }; window.__echoProgHtml = (s, root, mini) => { try { if (root) { (window.__echoProgRoots = window.__echoProgRoots || new Set()).add(root.shadowRoot || root); } } catch (x) {} const a = (s && s.attributes) || {}; const dur = Number(a.media_duration) || 0; if (!dur || !['playing', 'paused'].includes(s.state)) return ''; let pos = Number(a.media_position) || 0, at = a.media_position_updated_at ? new Date(a.media_position_updated_at).getTime() : Date.now(), key = ''; if (a.media_position == null || (pos <= 1 && dur > 30 && !a.media_position_updated_at)) { key = s.entity_id + '|' + (a.media_title || ''); window.__echoTrackLookup(s.entity_id, a.media_title || ''); pos = 0; at = window.__echoTrackStart[key] || Date.now(); } const bar = '<div style=\"height:' + (mini ? '.5vh' : '.9vh') + ';border-radius:999px;background:rgba(255,255,255,.22);overflow:hidden;' + (mini ? 'flex:1;min-width:4vh' : '') + '\"><div class=\"pf\" style=\"height:100%;width:0;background:rgba(255,255,255,.92);border-radius:999px\"></div></div>'; const data = ' data-prog=\"1\" data-key=\"' + key.replace(/\"/g, '') + '\" data-dur=\"' + dur + '\" data-pos=\"' + pos + '\" data-at=\"' + at + '\" data-play=\"' + (s.state === 'playing' ? 1 : 0) + '\"'; if (mini) return '<div' + data + ' style=\"display:flex;align-items:center;gap:1vh;margin-top:.5vh;font-size:1.6vh;opacity:.85;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span>' + bar + '<span class=\"pr\"></span></div>'; return '<div' + data + ' style=\"margin-top:2vh\"><div>' + bar + '</div><div style=\"display:flex;justify-content:space-between;font-size:1.9vh;opacity:.8;margin-top:.7vh;font-variant-numeric:tabular-nums\"><span class=\"pe\"></span><span class=\"pr\"></span></div></div>'; }; if (window.__echoProgT2 !== \"__DASH__\") { window.__echoProgT2 = \"__DASH__\"; clearInterval(window.__echoProgT); window.__echoProgT = setInterval(() => { const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }; (window.__echoProgRoots || new Set()).forEach(r => { if (!r || !r.querySelectorAll) return; r.querySelectorAll('[data-prog]').forEach(el => { const k = el.dataset.key; const at = k && window.__echoTrackStart[k] ? window.__echoTrackStart[k] : +el.dataset.at; const dur = +el.dataset.dur, pos = Math.min(dur, +el.dataset.pos + (el.dataset.play === '1' ? (Date.now() - at) / 1000 : 0)); const f = el.querySelector('.pf'), e = el.querySelector('.pe'), q = el.querySelector('.pr'); if (f) f.style.width = (dur ? pos / dur * 100 : 0).toFixed(2) + '%'; if (e) e.textContent = fmt(pos); if (q) q.textContent = '-' + fmt(dur - pos); }); }); }, 1000); } window.__echoTarget = __TARGET_FN__; const __T = window.__echoTarget(states); window.__echoNp = (svc) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; return h.callService('media_player', svc, {entity_id: window.__echoTarget(h.states)}); }; window.__echoVolTarget = (st) => { const t = window.__echoTarget(st); if (t === '__MA_PLAYER__') return t; return window.__echoSonosCo ? window.__echoSonosCo(st) : t; }; window.__echoVolInfo = (st) => { const t = window.__echoVolTarget(st); const pd = window.__echoVolP; let r; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) { const n = st['number.__VACA___music_volume'] || {state:'0', attributes:{}}; r = {t: t, v: Number(n.state) || 0, max: Number(n.attributes.max || 15), min: 0, step: 1}; } else { const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); const avg = gm.length ? gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length : 0; r = {t: t, v: Math.round(avg * 100), max: 100, min: 0, step: 2}; } if (pd && pd.t === t && Date.now() - pd.at < 2500) r.v = pd.v; return r; }; window.__echoVol = (v) => { if (window.__echoMoved) return null; const h = document.querySelector('home-assistant').hass; const st = h.states; const i = window.__echoVolInfo(st); const t = i.t; v = Math.max(i.min, Math.min(i.max, Math.round(Number(v)))); window.__echoVolP = {t: t, v: v, at: Date.now()}; if (t === '__MA_PLAYER__' && st['number.__VACA___music_volume']) return h.callService('number', 'set_value', {entity_id: 'number.__VACA___music_volume', value: v}); const p = st[t] || {attributes:{}}; const gm = (p.attributes.group_members || [t]).filter(m => st[m]); if (gm.length < 2) return h.callService('media_player', 'volume_set', {entity_id: t, volume_level: v / 100}); const avg = gm.reduce((x, m) => x + (Number(st[m].attributes.volume_level) || 0), 0) / gm.length; const dv = v / 100 - avg; return Promise.all(gm.map(m => h.callService('media_player', 'volume_set', {entity_id: m, volume_level: Math.max(0, Math.min(1, Math.round(((Number(st[m].attributes.volume_level) || 0) + dv) * 100) / 100))}))); }; window.__echoVolStep = (d) => { if (window.__echoMoved) return; const i = window.__echoVolInfo(document.querySelector('home-assistant').hass.states); window.__echoVol(i.v + d * i.step); }; const s = states[__T] || {state:'off', attributes:{}}; const a = s.attributes; const on = ['playing','paused'].includes(s.state) || (s.state === 'idle' && !!(a.media_title || a.entity_picture) && Date.now() - new Date(s.last_changed).getTime() < 1800000); const noSkip = !String(a.media_content_id || '').startsWith('x-sonos') && (String(a.media_content_id || '').toLowerCase().includes('pandora') || ['p-cdn.', 'pandora.com'].some(k => String(a.entity_picture || '').includes(k)));\nconst v = window.__echoVolInfo(states).v;\nconst esc = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst b = (icon, onclick, big) => '<div ontouchstart=\"event.stopPropagation()\" ontouchmove=\"event.stopPropagation()\" onpointerdown=\"event.stopPropagation()\" onmousedown=\"event.stopPropagation()\" onpointerup=\"' + onclick + '\" style=\"width:' + (big ? '7.4vh' : '6.2vh') + ';height:' + (big ? '7.4vh' : '6.2vh') + ';border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;cursor:pointer;background:' + (big ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.16)') + '\"><ha-icon icon=\"' + icon + '\" style=\"--mdc-icon-size:' + (big ? '4.2vh' : '3.3vh') + ';color:' + (big ? '#111' : 'white') + '\"></ha-icon></div>';\nconst art = on && a.entity_picture ? '<img src=\"' + esc(a.entity_picture) + '\" style=\"width:7.6vh;height:7.6vh;border-radius:50%;object-fit:cover;flex:none\">' : '<div style=\"width:7.6vh;height:7.6vh;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;flex:none\"><ha-icon icon=\"mdi:music-note\" style=\"--mdc-icon-size:3.6vh\"></ha-icon></div>';\nconst txt = on ? '<div style=\"font-size:2.3vh;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_title) + '</div><div style=\"font-size:1.9vh;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">' + esc(a.media_artist) + '</div>' + window.__echoProgHtml(s, this, true) : '<div style=\"font-size:2.3vh;font-weight:600\">Music</div><div style=\"font-size:1.9vh;opacity:.8\">Tap ▶ to resume or open the Library</div>';\nreturn '<div data-echo-mini ontouchstart=\"window.__echoMiniTouch(event, this, 1)\" ontouchmove=\"window.__echoMiniTouch(event, this, 2)\" ontouchend=\"window.__echoMiniTouch(event, this, 3)\" style=\"display:flex;align-items:center;gap:1.4vh;padding:1.1vh 1.6vh 1.1vh 1.1vh;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.28);box-shadow:0 10px 36px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.35);color:white;text-align:left;box-sizing:border-box;width:100%\">' + '<div onpointerup=\"window.__echoOpenNp()\" style=\"display:flex;align-items:center;gap:1.4vh;flex:1;min-width:0;cursor:pointer\">' + art + '<div style=\"flex:1;min-width:0\">' + txt + '</div></div>'\n  + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\") + '</div>' : b('mdi:skip-previous', \"window.__echoNp('media_previous_track')\")) + b(s.state === 'playing' ? 'mdi:pause' : 'mdi:play', \"window.__echoNp('media_play_pause')\", true) + (noSkip ? '<div style=\"opacity:.25;pointer-events:none\">' + b('mdi:skip-next', \"window.__echoNp('media_next_track')\") + '</div>' : b('mdi:skip-next', \"window.__echoNp('media_next_track')\"))\n  + '<div style=\"width:1px;height:5vh;background:rgba(255,255,255,.25);margin:0 .4vh\"></div>' + b('mdi:volume-minus', 'window.__echoVolStep(-1)') + '<div style=\"font-size:2.2vh;font-weight:600;width:3vh;text-align:center\">' + v + '</div>' + b('mdi:volume-plus', 'window.__echoVolStep(1)') + (window.__echoSpkOpen ? b('mdi:speaker-multiple', 'window.__echoSpkOpen()') : '') + b('mdi:music-box-multiple-outline', \"window.__echoGo('/__DASH__/library')\") + '</div>';\n]]]"},"view_layout":{"grid-area":"a"}}]}]}],"title":"Echo Show View"},"helpers":{"input_text":{"echo_show_view_cameras":{"icon":"mdi:cctv","max":255},"echo_show_view_background":{"max":100,"initial":"AUTO","icon":"mdi:image-outline"},"echo_show_view_daily_version":{"max":32,"icon":"mdi:image-refresh"},"echo_show_view_timer_1_name":{"max":40},"echo_show_view_timer_2_name":{"max":40},"echo_show_view_timer_3_name":{"max":40},"echo_show_view_timer_ringing_name":{"max":40},"echo_show_view_recipe_url":{"max":255,"icon":"mdi:chef-hat"},"echo_show_view_saver_color":{"max":16,"icon":"mdi:palette"},"echo_show_view_viewport":{"max":255},"echo_show_view_setup_applied":{"max":100,"icon":"mdi:cog-outline"}},"input_select":{"echo_show_view_clock_font":{"icon":"mdi:format-font","options":["System"]},"echo_show_view_camera_layout":{"icon":"mdi:view-grid","options":["1","2","3","4"]},"echo_show_view_clock_weight":{"icon":"mdi:format-bold","options":["Thin","Regular","Bold"]},"echo_show_view_characters":{"icon":"mdi:flower-tulip","options":["Auto (by month)","Demo (play all)","Plants & birds","New Year","Valentine's Day","St. Patrick's Day","Easter","Mother's Day","Memorial Day","Father's Day","Fourth of July","Labor Day","Halloween","Thanksgiving","Christmas","Plants only","Birds only","Off"]}},"input_boolean":{"echo_show_view_timer_ringing":{"icon":"mdi:bell-ring"},"echo_show_view_recipe_open":{"icon":"mdi:chef-hat"},"echo_show_view_saver_photo_mode":{"icon":"mdi:image"},"echo_show_view_clock_24h":{"icon":"mdi:hours-24"},"echo_show_view_auto_screensaver":{"icon":"mdi:sleep"}},"input_button":{"echo_show_view_show_timers":{"icon":"mdi:timer-outline"},"echo_show_view_start_screensaver":{"icon":"mdi:clock-outline"},"echo_show_view_share_qr":{"icon":"mdi:qrcode"},"echo_show_view_wake_screen":{"icon":"mdi:gesture-tap"}},"timer":{"echo_show_view_timer_1":{"icon":"mdi:timer-outline","restore":true},"echo_show_view_timer_2":{"icon":"mdi:timer-outline","restore":true},"echo_show_view_timer_3":{"icon":"mdi:timer-outline","restore":true}}},"autos":[{"id":"echo_show_view_play_music_by_voice","alias":"Echo Show - Play music by voice","description":"Voice: 'play X' searches every Music Assistant source (Pandora stations first, then artists, playlists, albums, songs) and plays the best match on the Echo Show.","triggers":[{"trigger":"conversation","command":["play [some] {station} [radio]","play [the] {station} station"]}],"conditions":[{"condition":"template","value_template":"{{ trigger.platform != 'conversation' or trigger.device_id == device_id('assist_satellite.__VACA__') }}"}],"actions":[{"variables":{"mode":"__MUSIC_MODE__","co":"{% set r = '__SONOS_PLAYER__' %}{% set gm = state_attr(r, 'group_members') or [] %}{{ gm[0] if gm else r }}","player":"{% if mode == 'sonos' %}{% set ns = namespace(rid='', m='') %}{% for i in device_attr(device_id(co), 'identifiers') | default([], true) | list %}{% if i[0] == 'sonos' %}{% set ns.rid = i[1] %}{% endif %}{% endfor %}{% for e in integration_entities('music_assistant') if e.startswith('media_player.') %}{% for i in device_attr(device_id(e), 'identifiers') | default([], true) | list %}{% if i[1] == ns.rid and not ns.m %}{% set ns.m = e %}{% endif %}{% endfor %}{% endfor %}{{ ns.m or '__MA_PLAYER__' }}{% else %}__MA_PLAYER__{% endif %}","raw":"{{ trigger.slots.station | trim | regex_replace('(?i)\\s*radio$', '') }}","query":"{{ \"Today's Hits\" if raw | lower in ['music','something','anything'] else raw }}"}},{"variables":{"fav":"{% set ns = namespace(exact='', part='') %}{% if mode == 'sonos' %}{% set q = raw | lower | trim %}{% for k, v in (state_attr('__SONOS_FAVORITES__', 'items') or {}).items() %}{% set n = v | lower | regex_replace('\\\\s*\\\\(my station\\\\)$', '') | regex_replace('\\\\s*radio$', '') | trim %}{% if n == q and not ns.exact %}{% set ns.exact = k %}{% elif q in n and not ns.part %}{% set ns.part = k %}{% endif %}{% endfor %}{% endif %}{{ ns.exact or ns.part }}"}},{"if":[{"condition":"template","value_template":"{{ fav | length > 0 }}"}],"then":[{"action":"media_player.play_media","target":{"entity_id":"{{ co }}"},"data":{"media_content_id":"{{ fav }}","media_content_type":"favorite_item_id"}},{"set_conversation_response":"Playing {{ (state_attr('__SONOS_FAVORITES__', 'items') or {}).get(fav, raw) }} on {{ state_attr(co, 'friendly_name') }}"},{"stop":"Played a Sonos favorite"}]},{"action":"music_assistant.search","data":{"config_entry_id":"{{ config_entry_id(player) }}","name":"{{ query }}","media_type":["radio","artist","playlist","album","track"],"limit":3},"response_variable":"found"},{"variables":{"c_uri":"{% set f = found %}{% if f.radio | count > 0 %}{% set x = f.radio[0] %}{% elif f.artists | count > 0 %}{% set x = f.artists[0] %}{% elif f.playlists | count > 0 %}{% set x = f.playlists[0] %}{% elif f.albums | count > 0 %}{% set x = f.albums[0] %}{% elif f.tracks | count > 0 %}{% set x = f.tracks[0] %}{% else %}{% set x = none %}{% endif %}{{ x.uri if x else '' }}","c_type":"{% set f = found %}{% if f.radio | count > 0 %}{% set x = f.radio[0] %}{% elif f.artists | count > 0 %}{% set x = f.artists[0] %}{% elif f.playlists | count > 0 %}{% set x = f.playlists[0] %}{% elif f.albums | count > 0 %}{% set x = f.albums[0] %}{% elif f.tracks | count > 0 %}{% set x = f.tracks[0] %}{% else %}{% set x = none %}{% endif %}{{ x.media_type if x else '' }}","c_name":"{% set f = found %}{% if f.radio | count > 0 %}{% set x = f.radio[0] %}{% elif f.artists | count > 0 %}{% set x = f.artists[0] %}{% elif f.playlists | count > 0 %}{% set x = f.playlists[0] %}{% elif f.albums | count > 0 %}{% set x = f.albums[0] %}{% elif f.tracks | count > 0 %}{% set x = f.tracks[0] %}{% else %}{% set x = none %}{% endif %}{{ x.name if x else '' }}"}},{"if":[{"condition":"template","value_template":"{{ c_uri | length > 0 }}"}],"then":[{"action":"media_player.media_stop","target":{"entity_id":"{{ player }}"},"continue_on_error":true},{"delay":{"milliseconds":1500}},{"action":"music_assistant.play_media","target":{"entity_id":"{{ player }}"},"data":{"media_id":"{{ c_uri }}","media_type":"{{ c_type }}","radio_mode":"{{ c_type in ['artist','track'] }}"}},{"set_conversation_response":"Playing {{ c_name }}{{ ' radio' if c_type in ['artist','track'] else '' }}"}],"else":[{"set_conversation_response":"I couldn't find anything for {{ query }}"}]}],"mode":"single"},{"id":"echo_show_view_music_overlay_gestures","alias":"Echo Show - Music overlay gestures","description":"Say 'show the music player' to open the full music screen. (Up/down swipes retired — faces are swiped left/right now.)","triggers":[{"trigger":"conversation","command":["show [the] music [player]","show [the] (player|controls)","open [the] music [player]","what's playing"],"id":"voice_show"}],"conditions":[{"condition":"template","value_template":"{{ trigger.platform != 'conversation' or trigger.device_id == device_id('assist_satellite.__VACA__') }}"}],"actions":[{"choose":[{"conditions":[{"condition":"trigger","id":"voice_show"}],"sequence":[{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":120}},{"variables":{"tp":"{% if '__MUSIC_MODE__' == 'sonos' %}{% set r = '__SONOS_PLAYER__' %}{% set gm = state_attr(r, 'group_members') or [] %}{{ gm[0] if gm else r }}{% else %}__MA_PLAYER__{% endif %}"}},{"set_conversation_response":"{% set t = state_attr(tp,'media_title') %}{{ ('Now playing ' ~ t ~ ' by ' ~ state_attr(tp,'media_artist')) if t else 'Here are your music controls' }}"}]}]}],"mode":"queued"},{"id":"echo_show_view_voice_timers","alias":"Echo Show - Voice timers (on screen)","description":"Voice timers backed by timer helpers so they show as live countdowns on the Echo Show screen. Up to 3 at once.","triggers":[{"trigger":"conversation","id":"set","command":["set [a|an] timer for {dur}","start [a|an] timer for {dur}","set [a|an] {name} timer for {dur}","start [a|an] {name} timer for {dur}","(set|start) [a|an] {dur} timer"]},{"trigger":"conversation","id":"cancel_all","command":["(cancel|stop|clear) [the|my|all] [of] [the|my] timer[s]"]},{"trigger":"conversation","id":"cancel_named","command":["(cancel|stop|clear) [the|my] {name} timer"]},{"trigger":"conversation","id":"left","command":["how much time is left [on] [the|my] [timer[s]]","how long is left [on] [the|my] [timer[s]]","how much time [is] left","timer status","check [the|my] timer[s]","(show|display|list) [me] [the|my|all] [of] [the|my] timer[s]","what timers [do I have] [running|set]","what [are] [my] timers","(do I have|are there) [any] timers [running|set]"]},{"trigger":"conversation","id":"stop_alarm","command":["stop [the] (alarm|ringing|beeping|sound)","(turn off|silence|quiet) [the] (alarm|timer)","stop","enough","ok stop"]}],"conditions":[{"condition":"template","value_template":"{{ trigger.platform != 'conversation' or trigger.device_id == device_id('assist_satellite.__VACA__') }}"}],"actions":[{"choose":[{"conditions":[{"condition":"trigger","id":"set"}],"sequence":[{"variables":{"secs":"{% set s = (trigger.slots.dur | default('') | lower | replace('-', ' ') | replace(',', ' ') | replace('half an hour','30 minutes') | replace('half a minute','30 seconds') | replace('half hour','30 minutes')) %}{% set nums = {'a':1,'an':1,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,'thirteen':13,'fourteen':14,'fifteen':15,'sixteen':16,'seventeen':17,'eighteen':18,'nineteen':19,'twenty':20,'thirty':30,'forty':40,'fifty':50,'sixty':60,'ninety':90} %}{% set units = {'hour':3600,'hours':3600,'hr':3600,'hrs':3600,'minute':60,'minutes':60,'min':60,'mins':60,'second':1,'seconds':1,'sec':1,'secs':1} %}{% set ns = namespace(total=0, num=0, last=0) %}{% for t in s.split() %}{% if t in units %}{% set ns.total = ns.total + (ns.num if ns.num else 1) * units[t] %}{% set ns.last = units[t] %}{% set ns.num = 0 %}{% elif t == 'half' and ns.last %}{% set ns.total = ns.total + ns.last * 0.5 %}{% set ns.num = 0 %}{% elif t in nums %}{% set ns.num = ns.num + nums[t] %}{% elif t | regex_match('^[0-9]+([.][0-9]+)?$') %}{% set ns.num = ns.num + (t | float) %}{% endif %}{% endfor %}{% if ns.total == 0 and ns.num %}{% set ns.total = ns.num * 60 %}{% endif %}{{ ns.total | int }}","label":"{{ (trigger.slots.name | default('') | trim | title) if trigger.slots.name is defined else '' }}"}},{"variables":{"slot":"{% set ns = namespace(s=0) %}{% for i in [3,2,1] %}{% if states('timer.echo_show_view_timer_' ~ i) == 'idle' %}{% set ns.s = i %}{% endif %}{% endfor %}{{ ns.s }}"}},{"if":[{"condition":"template","value_template":"{{ secs | int <= 0 }}"}],"then":[{"set_conversation_response":"Sorry, I didn't catch how long to set the timer for"},{"stop":"bad duration"}]},{"if":[{"condition":"template","value_template":"{{ slot | int == 0 }}"}],"then":[{"set_conversation_response":"You already have three timers running"},{"stop":"no slot"}]},{"action":"input_text.set_value","target":{"entity_id":"input_text.echo_show_view_timer_{{ slot }}_name"},"data":{"value":"{{ label if label else 'Timer' }}"}},{"action":"timer.start","target":{"entity_id":"timer.echo_show_view_timer_{{ slot }}"},"data":{"duration":"{{ '%02d:%02d:%02d' % (secs | int // 3600, (secs | int % 3600) // 60, secs | int % 60) }}"}},{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":0}},{"delay":{"milliseconds":1500}},{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},{"variables":{"secs":"{{ secs | int }}"}},{"variables":{"said":"{% set h = secs // 3600 %}{% set m = (secs % 3600) // 60 %}{% set s = secs % 60 %}{% set p = [] %}{% if h %}{% set p = p + [h ~ (' hour' if h == 1 else ' hours')] %}{% endif %}{% if m %}{% set p = p + [m ~ (' minute' if m == 1 else ' minutes')] %}{% endif %}{% if s %}{% set p = p + [s ~ (' second' if s == 1 else ' seconds')] %}{% endif %}{{ p | join(' and ') }}"}},{"set_conversation_response":"{{ (label ~ ' timer' if label else 'Timer') }} set for {{ said }}"}]},{"conditions":[{"condition":"trigger","id":"cancel_all"}],"sequence":[{"action":"input_boolean.turn_off","target":{"entity_id":"input_boolean.echo_show_view_timer_ringing"}},{"variables":{"n":"{{ [\"timer.echo_show_view_timer_1\",\"timer.echo_show_view_timer_2\",\"timer.echo_show_view_timer_3\"] | select('is_state','active') | list | count + ([\"timer.echo_show_view_timer_1\",\"timer.echo_show_view_timer_2\",\"timer.echo_show_view_timer_3\"] | select('is_state','paused') | list | count) }}"}},{"action":"timer.cancel","target":{"entity_id":["timer.echo_show_view_timer_1","timer.echo_show_view_timer_2","timer.echo_show_view_timer_3"]}},{"set_conversation_response":"{{ 'No timers are running' if n | int == 0 else ('Timer cancelled' if n | int == 1 else 'All ' ~ n ~ ' timers cancelled') }}"}]},{"conditions":[{"condition":"trigger","id":"cancel_named"}],"sequence":[{"variables":{"want":"{{ trigger.slots.name | lower | trim }}","match":"{% set ns = namespace(t='') %}{% for i in [1,2,3] %}{% if states('timer.echo_show_view_timer_' ~ i) != 'idle' and states('input_text.echo_show_view_timer_' ~ i ~ '_name') | lower == (trigger.slots.name | lower | trim) %}{% set ns.t = 'timer.echo_show_view_timer_' ~ i %}{% endif %}{% endfor %}{{ ns.t }}"}},{"if":[{"condition":"template","value_template":"{{ match != '' }}"}],"then":[{"action":"timer.cancel","target":{"entity_id":"{{ match }}"}},{"set_conversation_response":"{{ want | title }} timer cancelled"}],"else":[{"set_conversation_response":"I couldn't find a {{ want }} timer"}]}]},{"conditions":[{"condition":"trigger","id":"left"}],"sequence":[{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":0}},{"delay":{"milliseconds":1500}},{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}},{"set_conversation_response":"{% set ns = namespace(p=[]) %}{% for i in [1,2,3] %}{% set t = 'timer.echo_show_view_timer_' ~ i %}{% if states(t) in ['active','paused'] %}{% set fa = state_attr(t,'finishes_at') %}{% set r = ((as_timestamp(fa) - as_timestamp(now())) | int) if fa else 0 %}{% set m = r // 60 %}{% set s = r % 60 %}{% set nm = states('input_text.echo_show_view_timer_' ~ i ~ '_name') %}{% set ns.p = ns.p + [(nm if nm not in ['','unknown','Timer'] else 'Your') ~ ' timer has ' ~ ((m ~ ' minute' ~ ('s' if m != 1 else '') ~ ' and ') if m else '') ~ s ~ ' second' ~ ('s' if s != 1 else '') ~ ' left'] %}{% endif %}{% endfor %}{{ (ns.p | join('. ')) if ns.p else 'You have no timers running' }}"}]},{"conditions":[{"condition":"trigger","id":"stop_alarm"}],"sequence":[{"action":"input_boolean.turn_off","target":{"entity_id":"input_boolean.echo_show_view_timer_ringing"}},{"set_conversation_response":"Okay"}]}]}],"mode":"queued"},{"id":"echo_show_view_timer_finished","alias":"Echo Show - Timer finished announcement","description":"Timer finished: show the timer screen (held), pause any music, glow + repeating alert until STOP/\"stop\"/~30 s, then go home and resume the music.","triggers":[{"trigger":"event","event_type":"timer.finished","event_data":{}}],"conditions":[{"condition":"template","value_template":"{{ trigger.event.data.entity_id in [\"timer.echo_show_view_timer_1\",\"timer.echo_show_view_timer_2\",\"timer.echo_show_view_timer_3\"] }}"}],"actions":[{"variables":{"nm":"{% set n = states('input_text.' ~ trigger.event.data.entity_id.split('.')[1] ~ '_name') %}{{ n if n not in ['','unknown','unavailable','Timer'] else '' }}","tp":"{% if '__MUSIC_MODE__' == 'sonos' %}{% set r = '__SONOS_PLAYER__' %}{% set gm = state_attr(r, 'group_members') or [] %}{{ gm[0] if gm else r }}{% else %}__MA_PLAYER__{% endif %}","was_playing":"{{ is_state(tp,'playing') }}","old_mode":"{{ state_attr('__VA_SENSOR__','mode') or 'normal' }}"}},{"if":[{"condition":"not","conditions":[{"condition":"state","entity_id":"sensor.__VACA___current_path","state":"/__DASH__/timer"}]}],"then":[{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":0}},{"delay":{"milliseconds":1500}},{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}}]},{"action":"view_assist.set_state","target":{"entity_id":"__VA_SENSOR__"},"data":{"mode":"hold"},"continue_on_error":true},{"action":"input_text.set_value","target":{"entity_id":"input_text.echo_show_view_timer_ringing_name"},"data":{"value":"{{ nm if nm else '' }}"}},{"action":"input_boolean.turn_on","target":{"entity_id":"input_boolean.echo_show_view_timer_ringing"}},{"if":[{"condition":"template","value_template":"{{ was_playing }}"}],"then":[{"action":"media_player.media_pause","target":{"entity_id":"{{ tp }}"},"continue_on_error":true},{"delay":{"milliseconds":400}}]},{"repeat":{"while":[{"condition":"state","entity_id":"input_boolean.echo_show_view_timer_ringing","state":"on"},{"condition":"template","value_template":"{{ repeat.index <= 14 }}"}],"sequence":[{"action":"assist_satellite.announce","target":{"entity_id":"assist_satellite.__VACA__"},"data":{"media_id":"__TIMER_SOUND__","preannounce":false},"continue_on_error":true},{"if":[{"condition":"not","conditions":[{"condition":"state","entity_id":"sensor.__VACA___current_path","state":"/__DASH__/timer"}]}],"then":[{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":0}},{"delay":{"milliseconds":1500}},{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_show_timers"}}]},{"wait_template":"{{ is_state('input_boolean.echo_show_view_timer_ringing','off') }}","timeout":{"milliseconds":400},"continue_on_timeout":true}]}},{"delay":{"milliseconds":800}},{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show"}},{"delay":{"milliseconds":800}},{"action":"input_boolean.turn_off","target":{"entity_id":"input_boolean.echo_show_view_timer_ringing"}},{"delay":{"seconds":3}},{"action":"view_assist.set_state","target":{"entity_id":"__VA_SENSOR__"},"data":{"mode":"{{ 'normal' if old_mode == 'hold' else old_mode }}"},"continue_on_error":true},{"delay":{"seconds":1}},{"if":[{"condition":"template","value_template":"{{ was_playing }}"}],"then":[{"delay":{"milliseconds":1200}},{"action":"media_player.media_play","target":{"entity_id":"{{ tp }}"},"continue_on_error":true}]},{"delay":{"seconds":7}},{"action":"homeassistant.update_entity","target":{"entity_id":"__MA_PLAYER__"},"continue_on_error":true}],"mode":"queued"},{"id":"echo_show_view_show_shared_page","alias":"Echo Show - Show shared web page (recipes)","description":"Shows a web page on the Echo Show Recipe screen. Sources: Android HA app Share (mobile_app.share), iPhone Shortcut (event echo_show_view_show_url {url}), NFC tags 'echo-recipe-close' and 'echo-recipe-last'. Links longer than 255 chars open in the Echo's full browser. iPhone Shortcut can POST {\"url\": ...} to webhook __WEBHOOK_ID__ (local network only).","triggers":[{"trigger":"event","event_type":"mobile_app.share","id":"share"},{"trigger":"event","event_type":"echo_show_view_show_url","id":"share"},{"trigger":"tag","tag_id":"echo-recipe-close","id":"close"},{"trigger":"tag","tag_id":"echo-recipe-last","id":"last"},{"trigger":"conversation","command":["(close|hide|exit|dismiss) [the|my] recipe","(close|hide) [the|my] web page","I'm done with [the|my] recipe"],"id":"close"},{"trigger":"conversation","command":["(show|open|display|bring up|pull up|go to) [me] [the|my] [last|latest|previous|recent|current] recipe","what was [the|my] last recipe","(back to|return to) [the|my] recipe"],"id":"last"},{"trigger":"webhook","webhook_id":"__WEBHOOK_ID__","allowed_methods":["POST","GET"],"local_only":true,"id":"share"}],"conditions":[{"condition":"template","value_template":"{{ trigger.platform != 'conversation' or trigger.device_id == device_id('assist_satellite.__VACA__') }}"},{"condition":"template","value_template":"{{ trigger.platform != 'event' or (trigger.event.data.echo | default('') | string | lower) in ['__ECHO_ID__', '__VA_SENSOR__'] or ((trigger.event.data.echo | default('')) == '' and __SHARE_DEFAULT__) }}"}],"actions":[{"choose":[{"conditions":[{"condition":"trigger","id":"share"}],"sequence":[{"variables":{"u":"{% if trigger.platform == 'webhook' %}{% set raw = ((trigger.json or {}).get('url', '') if trigger.json is mapping else '') ~ ' ' ~ ((trigger.query or {}).get('url', '')) ~ ' ' ~ (trigger.data.get('url', '') if trigger.data is mapping else '') %}{% else %}{% set raw = (trigger.event.data.url | default('', true)) ~ ' ' ~ (trigger.event.data.text | default('', true)) ~ ' ' ~ (trigger.event.data.subject | default('', true)) %}{% endif %}{% set ns = namespace(u='') %}{% for x in (raw | regex_findall('https?://[^\\s\"<>]+')) %}{% if not ns.u and not (x | regex_search('^https?://([a-z0-9-]+\\.)*(apps\\.apple\\.com|itunes\\.apple\\.com|play\\.google\\.com|google\\.com/chrome|goo\\.gl/ios|g\\.co/chrome)', ignorecase=True)) %}{% set ns.u = x | regex_replace('[).,;]+$', '') %}{% endif %}{% endfor %}{{ ns.u }}"}},{"condition":"template","value_template":"{{ u | length > 0 }}"},{"variables":{"u":"{%- set x = u | regex_replace('([?&])(utm_[A-Za-z_]+|fbclid|gclid|gbraid|wbraid|dclid|msclkid|mc_cid|mc_eid|igshid|_hsenc|_hsmi|ref_src|cmpid|share_id)=[^&#]*', '\\\\1') -%} {%- set x = x | regex_replace('&&+', '&') | regex_replace('\\\\?&+', '?') | regex_replace('[?&]+(#|$)', '\\\\1') -%} {{ x if x | length <= 255 else x | regex_replace('#.*$', '') }}"}},{"if":[{"condition":"template","value_template":"{{ u | length <= 255 }}"}],"then":[{"action":"input_text.set_value","target":{"entity_id":"input_text.echo_show_view_recipe_url"},"data":{"value":"{{ u }}"}}],"else":[{"action":"view_assist.set_state","target":{"entity_id":"__VA_SENSOR__"},"data":{"recipe_url_long":"{{ u }}"}},{"action":"input_text.set_value","target":{"entity_id":"input_text.echo_show_view_recipe_url"},"data":{"value":"long:{{ now().timestamp() | int }}"}}]},{"if":[{"condition":"template","value_template":"{{ true }}"}],"then":[{"action":"input_boolean.turn_on","target":{"entity_id":"input_boolean.echo_show_view_recipe_open"}},{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/recipe","revert_timeout":0}},{"action":"pyscript.echo_show_view_fetch_recipe","data":{"url":"{{ u }}","sensor":"sensor.echo_show_view_recipe","payload":"{% if trigger.platform == 'webhook' %}{% set j = trigger.json if trigger.json is mapping else {} %}{% set q = trigger.query if trigger.query is mapping else {} %}{{ j.get('payload') or q.get('payload') or '' }}{% endif %}"},"continue_on_error":true}]},{"if":[{"condition":"template","value_template":"{{ trigger.platform == 'conversation' }}"}],"then":[{"set_conversation_response":"Here it is"}]}]},{"conditions":[{"condition":"trigger","id":"last"}],"sequence":[{"variables":{"lu":"{% set v = states('input_text.echo_show_view_recipe_url') %}{{ state_attr('__VA_SENSOR__', 'recipe_url_long') or '' if v.startswith('long:') else v }}"}},{"if":[{"condition":"template","value_template":"{{ lu | regex_search('^https?://') }}"}],"then":[{"action":"input_boolean.turn_on","target":{"entity_id":"input_boolean.echo_show_view_recipe_open"}},{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/recipe","revert_timeout":0}},{"if":[{"condition":"template","value_template":"{{ trigger.platform == 'conversation' }}"}],"then":[{"set_conversation_response":"Here is your last recipe"}]},{"if":[{"condition":"template","value_template":"{{ state_attr('sensor.echo_show_view_recipe','url') != lu or states('sensor.echo_show_view_recipe') in ['error','unknown','unavailable'] }}"}],"then":[{"action":"pyscript.echo_show_view_fetch_recipe","data":{"url":"{{ lu }}","sensor":"sensor.echo_show_view_recipe"},"continue_on_error":true}]}],"else":[{"if":[{"condition":"template","value_template":"{{ trigger.platform == 'conversation' }}"}],"then":[{"set_conversation_response":"There's no recipe saved yet"}]}]}]},{"conditions":[{"condition":"trigger","id":"close"}],"sequence":[{"action":"input_boolean.turn_off","target":{"entity_id":"input_boolean.echo_show_view_recipe_open"}},{"action":"view_assist.navigate","data":{"device":"__VA_SENSOR__","path":"/__DASH__/echo-show","revert_timeout":0}},{"if":[{"condition":"template","value_template":"{{ trigger.platform == 'conversation' }}"}],"then":[{"set_conversation_response":"Closed"}]}]}]}],"mode":"queued"},{"id":"echo_show_view_refresh_after_drop","alias":"Echo Show - Refresh after connection drop or HA restart","description":"Refreshes the Echo dashboard when the VACA app reconnects after being offline more than 20 seconds, or after Home Assistant restarts, so a dropped Wi-Fi connection can't leave the screen blank. If the dashboard doesn't answer afterwards (for example 'Error loading the dashboard strategy'), it refreshes again, up to 3 times.","triggers":[{"trigger":"state","entity_id":"binary_sensor.__VACA___connected","from":"off","to":"on","id":"reconnect"},{"trigger":"homeassistant","event":"start","id":"start"}],"conditions":[{"condition":"template","value_template":"{{ trigger.id == 'start' or (as_timestamp(trigger.to_state.last_changed) - as_timestamp(trigger.from_state.last_changed)) > 20 }}"}],"actions":[{"delay":"{{ '00:01:00' if trigger.id == 'start' else '00:00:15' }}"},{"wait_template":"{{ is_state('binary_sensor.__VACA___connected', 'on') }}","timeout":"00:05:00","continue_on_timeout":false},{"repeat":{"sequence":[{"action":"button.press","target":{"entity_id":"button.__VACA___refresh"}},{"delay":"00:00:45"},{"action":"input_text.set_value","target":{"entity_id":"input_text.echo_show_view_viewport"},"data":{"value":"?"}},{"wait_template":"{{ not is_state('input_text.echo_show_view_viewport', '?') }}","timeout":"00:00:15"}],"until":[{"condition":"template","value_template":"{{ not is_state('input_text.echo_show_view_viewport', '?') or repeat.index >= 3 }}"}]}}],"mode":"single"},{"id":"echo_show_view_sync_va_path","alias":"Echo Show - Keep View Assist screen in sync","description":"When the Echo reports a different screen than View Assist has on record (timeouts, start-on-Clock, refreshes), update View Assist's record so later 'go to screen' commands aren't skipped.","triggers":[{"trigger":"state","entity_id":"sensor.__VACA___current_path"},{"trigger":"time_pattern","seconds":"/30"}],"conditions":[{"condition":"template","value_template":"{{ states('sensor.__VACA___current_path') | regex_search('^/') and states('sensor.__VACA___current_path') != state_attr('__VA_SENSOR__','current_path') }}"}],"actions":[{"delay":{"seconds":2}},{"condition":"template","value_template":"{{ states('sensor.__VACA___current_path') != state_attr('__VA_SENSOR__','current_path') }}"},{"action":"view_assist.set_state","target":{"entity_id":"__VA_SENSOR__"},"data":{"current_path":"{{ states('sensor.__VACA___current_path') }}"}}],"mode":"restart"},{"id":"echo_show_view_sync_va_background","alias":"Echo Show - Sync View Assist background with picker","description":"Copies the chosen wallpaper (or the daily picture) onto View Assist so its own screens use the same background.","triggers":[{"trigger":"state","entity_id":"input_text.echo_show_view_background"},{"trigger":"state","entity_id":"input_text.echo_show_view_daily_version"},{"trigger":"homeassistant","event":"start"},{"trigger":"time_pattern","minutes":"/10"}],"conditions":[],"actions":[{"delay":{"seconds":2}},{"variables":{"bg":"{% set sel = states('input_text.echo_show_view_background') %}{% if sel not in ['AUTO','unknown','unavailable',''] %}__WALL__{{ sel | urlencode }}.jpg{% else %}__WALL__daily.jpg?v={{ states('input_text.echo_show_view_daily_version') }}{% endif %}"}},{"condition":"template","value_template":"{{ state_attr('__VA_SENSOR__','background') != bg }}"},{"action":"view_assist.set_state","target":{"entity_id":"__VA_SENSOR__"},"data":{"background":"{{ bg }}"}}],"mode":"restart"},{"id":"echo_show_view_wallpapers","alias":"Echo Show - Wallpapers and daily picture","description":"Reads the background folder, makes screen-sized copies and thumbnails, and fetches the daily picture (needs the Pyscript extras).","triggers":[{"trigger":"homeassistant","event":"start","id":"start"},{"trigger":"time_pattern","minutes":"/10","id":"scan"},{"trigger":"time_pattern","minutes":5,"id":"daily"}],"conditions":[],"actions":[{"if":[{"condition":"trigger","id":"start"}],"then":[{"delay":{"seconds":20}}]},{"action":"pyscript.echo_show_view_scan_wallpapers","data":{"source":"__BG_SOURCE__","cache":"__BG_CACHE__","sensor":"sensor.echo_show_view_wallpapers"},"continue_on_error":true},{"if":[{"condition":"template","value_template":"{{ __DAILY_PICTURE__ and trigger.id in ['start', 'daily'] }}"}],"then":[{"action":"pyscript.echo_show_view_daily_refresh","data":{"cache":"__BG_CACHE__","sensor":"sensor.echo_show_view_wallpapers","version":"input_text.echo_show_view_daily_version","market":"__BING_MARKET__"},"continue_on_error":true}]}],"mode":"queued"},{"id":"echo_show_view_share_code","alias":"Echo Show - Show recipe share code","description":"Shows a QR code on this Echo that guests scan to send it a recipe from their phone.","triggers":[{"trigger":"conversation","command":["(show|open|display) [me] [the] (recipe|share|sharing) [qr] code","(show|open|display) [the] qr code","(share|send) a recipe","how do i (share|send) a recipe"]}],"conditions":[{"condition":"template","value_template":"{{ trigger.platform != 'conversation' or trigger.device_id == device_id('assist_satellite.__VACA__') }}"}],"actions":[{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_share_qr"}},{"set_conversation_response":"Scan the code with your phone's camera"}],"mode":"single"},{"id":"echo_show_view_wake_on_lights","alias":"Echo Show - Wake screensaver on lights","description":"Wakes the Echo screensaver when one of the listed lights turns on/off or a listed button event fires.","triggers":[{"trigger":"state","entity_id":"__WAKE_LIGHTS__","from":["on","off"],"to":["on","off"]},{"trigger":"state","entity_id":"__WAKE_EVENTS__","not_to":["unavailable","unknown"]}],"conditions":[],"actions":[{"action":"input_button.press","target":{"entity_id":"input_button.echo_show_view_wake_screen"}}],"mode":"single","max_exceeded":"silent"}],"nowPlaying":"{{ (states('__MA_PLAYER__') ~ '|' ~ (state_attr('__MA_PLAYER__','media_title') or '') ~ '|' ~ (state_attr('__MA_PLAYER__','media_artist') or '') ~ '|' ~ (state_attr('__MA_PLAYER__','entity_picture') or ''))[:250] }}","target":"((st) => { const E = '@@MA@@', S = '@@SON@@', G = '@@GRP@@'; const g = st[G], so = st[S], e = st[E]; if (g && g.state === 'playing') return G; if (e && e.state === 'playing') return E; if (so && so.state === 'playing') return S; const c = [[G, g, 10000], [E, e, 5000], [S, so, 0]].filter(([k, x]) => x && Date.now() - new Date(x.last_changed).getTime() < 1800000 && (x.state === 'paused' || (x.state === 'idle' && (x.attributes.media_title || x.attributes.entity_picture)))); c.sort((p, q) => (new Date(q[1].last_changed).getTime() + q[2]) - (new Date(p[1].last_changed).getTime() + p[2])); return c.length ? c[0][0] : E; })","sonosTarget":"((st) => { const E = '@@MA@@', R = '@@ROOM@@'; const e = st[E]; if (e && e.state === 'playing') return E; let s = window.__echoSel; if (!s) { try { s = localStorage.getItem('echoSonosSel'); } catch (x) {} } if (!s || !st[s]) s = R; const gm = (st[s] || {attributes:{}}).attributes.group_members; const co = gm && gm[0] && st[gm[0]] ? gm[0] : s; const c = st[co]; if (c && String(c.attributes.media_content_id || '').indexOf(':8097/') >= 0 && window.__echoMaFor) { const m = window.__echoMaFor(co); if (m && st[m]) return m; } return co; })","sonosJs":"const __SPK = [\"@@SPK@@\"], __ROOM = '@@ROOM@@'; const __he = x => String(x == null ? '' : x).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c])); const __hh = () => document.querySelector('home-assistant').hass; window.__echoSonosSel = (st) => { let s = window.__echoSel; if (!s) { try { s = localStorage.getItem('echoSonosSel'); } catch (x) {} } return s && st[s] ? s : __ROOM; }; window.__echoSonosCo = (st) => { const s = window.__echoSonosSel(st); const gm = (st[s] || {attributes:{}}).attributes.group_members; return gm && gm[0] && st[gm[0]] ? gm[0] : s; }; window.__echoSpkList = (st) => { const h = __hh(); const l = __SPK.length ? __SPK : Object.values(h.entities || {}).filter(x => x.platform === 'sonos' && x.entity_id.startsWith('media_player.')).map(x => x.entity_id); return l.filter(e => st[e] && st[e].state !== 'unavailable'); }; window.__echoMaFor = (eid) => { const h = __hh(); const en = (h.entities || {})[eid]; const d = en && (h.devices || {})[en.device_id]; const id = d && (d.identifiers || []).find(i => i[0] === 'sonos'); if (!id) return null; const m = Object.values(h.entities).find(x => x.platform === 'music_assistant' && x.entity_id.startsWith('media_player.') && (((h.devices || {})[x.device_id] || {}).identifiers || []).some(i => i[1] === id[1])); return m ? m.entity_id : null; }; window.__echoSpkName = (st, e) => (st[e] && st[e].attributes.friendly_name) || e; window.__echoSpkLabel = (st) => { const co = window.__echoSonosCo(st); const gm = (st[co] || {attributes:{}}).attributes.group_members || [co]; return window.__echoSpkName(st, co) + (gm.length > 1 ? ' + ' + (gm.length - 1) : ''); }; window.__echoSpkAct = (act, e) => { if (window.__echoMoved) return; const h = __hh(); const st = h.states; const co = window.__echoSonosCo(st); let p = null; if (act === 'sel') { window.__echoSel = e; try { localStorage.setItem('echoSonosSel', e); } catch (x) {} p = h.callService('homeassistant', 'update_entity', {entity_id: e}); } else if (act === 'join') p = h.callService('media_player', 'join', {entity_id: co, group_members: [e]}); else if (act === 'unjoin') p = h.callService('media_player', 'unjoin', {entity_id: e}); else if (act === 'all') p = h.callService('media_player', 'join', {entity_id: co, group_members: window.__echoSpkList(st).filter(x => x !== co)}); else if (act === 'none') p = Promise.all(((st[co] || {attributes:{}}).attributes.group_members || []).filter(x => x !== co).map(x => h.callService('media_player', 'unjoin', {entity_id: x}))); else if (act === 'vup' || act === 'vdn') { const pv = (window.__echoSpkPend = window.__echoSpkPend || {})[e]; const v = pv && Date.now() - pv.at < 2500 ? pv.v : Number((st[e] || {attributes:{}}).attributes.volume_level) || 0; const nv = Math.max(0, Math.min(1, Math.round((v + (act === 'vup' ? 0.02 : -0.02)) * 100) / 100)); window.__echoSpkPend[e] = {v: nv, at: Date.now()}; p = h.callService('media_player', 'volume_set', {entity_id: e, volume_level: nv}); } if (p && p.catch) p.catch(err => { window.__echoSpkMsg = 'Could not do that: ' + ((err && (err.message || err.code)) || 'error'); window.__echoSpkRender(); setTimeout(() => { window.__echoSpkMsg = ''; window.__echoSpkRender(); }, 4000); }); window.__echoSpkRender(); }; window.__echoSpkOpen = () => { if (window.__echoMoved) return; window.__echoSpkIsOpen = true; window.__echoSpkRender(); }; window.__echoSpkClose = () => { if (window.__echoMoved) return; window.__echoSpkIsOpen = false; const d = document.getElementById('echoSpk'); if (d) d.remove(); }; window.__echoSpkRender = () => { if (!window.__echoSpkIsOpen) return; const st = __hh().states; let d = document.getElementById('echoSpk'); if (!d) { d = document.createElement('div'); d.id = 'echoSpk'; d.setAttribute('style', 'position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:-apple-system, Helvetica Neue, Roboto, sans-serif;color:white;text-align:left'); ['touchstart', 'touchmove'].forEach(t => d.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); document.body.appendChild(d); } const co = window.__echoSonosCo(st), gm = (st[co] || {attributes:{}}).attributes.group_members || [co]; const chip = (on, label, act, e) => `<div onpointerup=\"window.__echoSpkAct('${act}','${e}')\" style=\"padding:1vh 2vh;border-radius:999px;font-size:2vh;font-weight:600;white-space:nowrap;cursor:pointer;${on ? 'background:rgba(255,255,255,.92);color:#111' : 'background:rgba(255,255,255,.14);color:white;border:1px solid rgba(255,255,255,.25)'}\">${label}</div>`; const vb = (icon, act, e) => `<div onpointerup=\"window.__echoSpkAct('${act}','${e}')\" style=\"width:6vh;height:6vh;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none\"><ha-icon icon=\"${icon}\" style=\"--mdc-icon-size:3.2vh\"></ha-icon></div>`; const rows = window.__echoSpkList(st).map(e => { const s = st[e], a = s.attributes, inG = gm.includes(e), isCo = e === co; const sub = s.state === 'playing' || s.state === 'paused' ? (s.state === 'paused' ? 'Paused · ' : '') + __he(a.media_title || '') + (a.media_artist ? ' · ' + __he(a.media_artist) : '') : (s.state === 'idle' ? 'Idle' : __he(s.state)); return `<div style=\"display:flex;align-items:center;gap:1.6vh;padding:1.4vh 1.8vh;border-radius:20px;${inG ? 'background:rgba(255,255,255,.12)' : ''}\"><div onpointerup=\"window.__echoSpkAct('sel','${e}')\" style=\"flex:1;min-width:0;cursor:pointer\"><div style=\"font-size:2.7vh;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${isCo ? '<ha-icon icon=\"mdi:speaker\" style=\"--mdc-icon-size:2.6vh;margin-right:.8vh;color:#4fc3f7\"></ha-icon>' : ''}${__he(window.__echoSpkName(st, e))}</div><div style=\"font-size:1.8vh;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${sub}</div></div>${isCo ? (gm.length > 1 ? '<div style=\"font-size:1.9vh;opacity:.7;padding:0 1vh\">Controls</div>' : '') : chip(inG, inG ? '&#10003; Grouped' : '+ Group', inG ? 'unjoin' : 'join', e)}${vb('mdi:volume-minus', 'vdn', e)}<div style=\"font-size:2.2vh;font-weight:600;width:5vh;text-align:center\">${Math.round(((window.__echoSpkPend || {})[e] && Date.now() - window.__echoSpkPend[e].at < 2500 ? window.__echoSpkPend[e].v : Number(a.volume_level) || 0) * 100)}</div>${vb('mdi:volume-plus', 'vup', e)}</div>`; }).join(''); const msg = window.__echoSpkMsg ? `<div style=\"margin-top:1.4vh;font-size:2vh;color:#ffb74d\">${__he(window.__echoSpkMsg)}</div>` : ''; d.innerHTML = `<div style=\"width:min(88vw, 1000px);max-height:88vh;display:flex;flex-direction:column;background:rgba(28,28,32,.86);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:3vh 3vh 2.4vh;box-sizing:border-box;box-shadow:0 20px 60px rgba(0,0,0,.5)\"><div style=\"display:flex;align-items:center;gap:1.4vh;margin-bottom:1.6vh;flex:none\"><div style=\"font-size:3.6vh;font-weight:700;flex:1\">Speakers</div>${chip(false, 'Group all', 'all', '')}${chip(false, 'Ungroup', 'none', '')}${chip(true, 'Done', 'close', '')}</div><div style=\"font-size:1.9vh;opacity:.7;margin-bottom:1.2vh;flex:none\">Tap a speaker's name to control it. Grouped speakers play in sync.</div><div style=\"overflow-y:auto;flex:1;min-height:0;scrollbar-width:none\">${rows}</div>${msg}</div>`; d.querySelectorAll('[onpointerup*=\"close\"]').forEach(x => x.setAttribute('onpointerup', 'window.__echoSpkClose()')); }; window.__echoSpkRender(); ","clockFonts":["System","Rounded","Condensed","Block","Digital","Elegant","Modern","Retro"],"charOptions":["Auto (by month)","Demo (play all)","Plants & birds","New Year","Valentine's Day","St. Patrick's Day","Easter","Mother's Day","Memorial Day","Father's Day","Fourth of July","Labor Day","Halloween","Thanksgiving","Christmas","Plants only","Birds only","Off"]};
const esvQRLib = (function () { // qrcode-generator 2.0.4 (MIT) by Kazuhiko Arase - https://github.com/kazuhikoarase/qrcode-generator
// Bundled into dist/ha-show-view.js by tools/build_strategy.py.
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();
 return typeof qrcode === 'function' ? qrcode : null; })();
let ESV_BASE = '/hacsfiles/ha-show-view/';
try { ESV_BASE = new URL('./', import.meta.url).pathname; } catch (e) { /* loaded without a module URL */ }

const CARDS = [
  ['button-card', 'button-card', 'Button Card'],
  ['layout-card', 'layout-card', 'Layout Card'],
  ['swipe-card', 'swipe-card', 'Swipe Card'],
  ['card-mod', 'card-mod', 'card-mod'],
];
const CAL_COLORS = ['#80deea', '#ffb74d', '#a5d6a7', '#ce93d8', '#f48fb1', '#fff59d', '#90caf9', '#bcaaa4'];
const HELPER_FIELDS = {
  input_text: ['min', 'max', 'initial', 'icon', 'mode', 'pattern'],
  input_select: ['options', 'initial', 'icon'],
  input_boolean: ['initial', 'icon'],
  input_button: ['icon'],
  timer: ['duration', 'icon', 'restore'],
};

const esvSlug = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const esvEsc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const esvPrefix = (slug) => 'echo_show_view_' + slug + '_';
const esvTitle = (objid) => objid.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const esvList = (v) => (Array.isArray(v) ? v : String(v || '').split(/[\s,]+/)).map((x) => String(x).trim()).filter(Boolean);
const esvDash = () => (location.pathname.split('/')[1] || 'lovelace');

/* Is this browser the Echo's own screen? Jailbroken Echos (VACA app) are recognised by their browser.
   A stock Echo opens the dashboard in Silk with ?esv_device=1 once; that browser is then remembered for
   this dashboard (?esv_device=0 forgets it). Phones with the Home Assistant app never count. */
window.__esvIsDev = window.__esvIsDev || (() => {
  const ua = navigator.userAgent;
  if (/Home ?Assistant\//i.test(ua)) return false;
  if (/Echo Show|; wv\)/.test(ua)) return true;
  try {
    const k = 'esvDevice:' + (location.pathname.split('/')[1] || '');
    if (/[?&]esv_device=1\b/.test(location.search)) localStorage.setItem(k, '1');
    if (/[?&]esv_device=0\b/.test(location.search)) localStorage.removeItem(k);
    return localStorage.getItem(k) === '1';
  } catch (e) { return false; }
});
const esvBrowser = (s) => (s && s.device) === 'browser';

/* Recipe sharing for guests: each Echo's QR code opens share.html with that Echo's share key. */
function esvBaseUrl(hass) {
  const u = (hass && hass.auth && hass.auth.data && hass.auth.data.hassUrl) || location.origin;
  return String(u).replace(/\/$/, '');
}
function esvShareUrl(s, hass, base) {
  if (!s || !s.webhook_id) return '';
  return (base || s.share_base || esvBaseUrl(hass)) + ESV_BASE + 'share.html?k=' + encodeURIComponent(s.webhook_id) + '&n=' + encodeURIComponent(s.label || '') + '&v=' + ESV_BUILD.split('.').pop();
}
function esvQRSvg(text) {
  if (!esvQRLib || !text) return '';
  const q = esvQRLib(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 3, scalable: true }).replace('<svg ', '<svg style="width:100%;height:100%;display:block;background:#fff;border-radius:12px" ');
}
function esvShowQR(s, hass, mode) {
  const setup = mode === 'setup';
  const url = esvShareUrl(s, hass) + (setup ? '#setup' : '');
  if (!url) return;
  let d = document.getElementById('esv-qr');
  if (d) d.remove();
  d = document.createElement('div');
  d.id = 'esv-qr';
  d.style.cssText = 'position:fixed;inset:0;z-index:2147483200;background:rgba(10,8,6,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;gap:5vw;color:#fff;font-family:-apple-system,Roboto,sans-serif';
  d.innerHTML = '<div style="width:62vh;height:62vh;padding:1.4vh;background:#fff;border-radius:2.4vh;box-shadow:0 2vh 6vh rgba(0,0,0,.5)">' + esvQRSvg(url) + '</div>'
    + '<div style="max-width:40vw"><div style="font-size:5.2vh;font-weight:700;line-height:1.15">' + (setup ? 'Set up your phone' : 'Send a recipe<br>to this Echo') + '</div>'
    + '<div style="font-size:3vh;line-height:1.5;margin-top:2.4vh;opacity:.85">' + (setup ? '1. Scan with your phone\u2019s camera<br>2. Follow the iPhone or Android steps<br>3. On any recipe, tap <b>Send to Echo</b>' : '1. Scan with your phone\u2019s camera<br>2. Paste the recipe\u2019s link<br>3. Tap Send') + '</div>'
    + '<div style="font-size:2.2vh;margin-top:3vh;opacity:.55">Works on this home\u2019s Wi-Fi. Tap anywhere to close.</div></div>';
  ['touchstart', 'touchmove'].forEach((ev) => d.addEventListener(ev, (e) => e.stopPropagation(), { passive: true }));
  d.addEventListener('pointerup', (e) => { e.stopPropagation(); d.remove(); }, true);
  document.body.appendChild(d);
  const ru = 'input_text.' + esvPrefix(s.slug) + 'recipe_url';
  const rs = 'sensor.' + esvPrefix(s.slug) + 'recipe';
  d.__esvRecipeSig = (st) => ((st[ru] || {}).last_changed || '') + '|' + ((st[rs] || {}).last_updated || '');
  d.__esvRecipe = d.__esvRecipeSig((hass && hass.states) || {});
  window.__echoLast = Date.now();
  clearTimeout(window.__esvQRT);
  window.__esvQRT = setTimeout(() => { if (d.isConnected) d.remove(); }, 180000);
}

/* Entity ids in the templates use echo_show_view_<thing>; each Echo gets echo_show_view_<slug>_<thing>. */
function esvRename(text, P) {
  return text.replace(/\b(input_text|input_select|input_boolean|input_button|timer|sensor|automation)\.echo_show_view_/g, (m, d) => d + '.' + P);
}

function esvValues(s, hass) {
  const ma = s.music_player;
  const son = s.sonos_player || 'media_player.none';
  const grp = s.sonos_group || 'media_player.none';
  let tfn;
  let sjs = '';
  if ((s.music_mode || 'echo') === 'sonos') {
    tfn = T.sonosTarget.split('@@MA@@').join(ma).split('@@ROOM@@').join(son);
    sjs = T.sonosJs.split('["@@SPK@@"]').join(JSON.stringify(esvList(s.sonos_speakers))).split('@@ROOM@@').join(son);
  } else {
    tfn = T.target.split('@@MA@@').join(ma).split('@@SON@@').join(son).split('@@GRP@@').join(grp);
  }
  const hassUrl = ((hass && hass.auth && hass.auth.data && hass.auth.data.hassUrl) || location.origin).replace(/\/$/, '');
  const cams = esvList(s.cameras);
  return [
    ['__TARGET_FN_Q__', tfn],
    ['__TARGET_FN__', tfn],
    ['__SONOS_JS__', sjs],
    ['__VACA__', s.vaca || 'esv_none_' + s.slug],
    ['__VA_SENSOR__', s.va_sensor || 'sensor.esv_none_' + s.slug],
    ['__MA_PLAYER__', ma],
    ['__WEATHER_CITY__', esvEsc(s.weather_city || 'My Location')],
    ['__WEATHER__', s.weather],
    ['__CRIT3D_BASE__', ESV_BASE + 'critters3d/'],
    ['__CAMERA_CHOICES__', cams.join(',')],
    ['__CAMERA__', cams[0] || 'camera.none'],
    ['__DASH__', s.dash || esvDash()],
    ['__WEBHOOK_ID__', s.webhook_id || 'echo-show-view-unset'],
    ['__CALENDARS__', JSON.stringify((s.calendars || []).map((c, i) => [c.entity, c.color || CAL_COLORS[i % CAL_COLORS.length], c.icon || 'mdi:calendar']))],
    ['__WAKE_MOTION__', JSON.stringify(esvList(s.wake_motion))],
    ['__SAVER_ENABLED__', s.screensaver === false ? 'false' : 'true'],
    ['__MUSIC_MODE__', s.music_mode || 'echo'],
    ['__SONOS_FAVORITES__', s.sonos_favorites || 'sensor.sonos_favorites'],
    ['__SONOS_PLAYER__', son],
    ['__SONOS_GROUP__', grp],
    ['__CLOCK_FONT__', s.clock_font || 'System'],
    ['__CLOCK_WEIGHT__', s.clock_weight || 'Regular'],
    ['__WALL__', '/local/echo-show-view/' + s.slug + '/'],
    ['__BG_SOURCE__', s.bg_source || '/config/www/echo-show-view/wallpapers'],
    ['__BG_CACHE__', '/config/www/echo-show-view/' + s.slug],
    ['__TIMER_SOUND__', hassUrl + ESV_BASE + 'sounds/echo_timer_alert_b.wav'],
    ['__DAILY_PICTURE__', s.daily_picture === false ? 'false' : 'true'],
    ['__BING_MARKET__', s.bing_market || 'en-US'],
    ['__ECHO_ID__', s.slug],
    ['__SHARE_DEFAULT__', s.android_share === false ? 'false' : 'true'],
    ['__BUILD__', ESV_BUILD],
  ];
}

/* Fill a JSON-encoded template: every value is escaped for use inside a JSON string. */
function esvFill(obj, s, hass) {
  let text = esvRename(JSON.stringify(obj), esvPrefix(s.slug));
  for (const [k, v] of esvValues(s, hass)) text = text.split(k).join(JSON.stringify(String(v)).slice(1, -1));
  const left = text.match(/__[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*__/g);
  if (left) console.warn('Echo Show View: unfilled', [...new Set(left)]);
  return JSON.parse(text);
}

function esvSetupView(message) {
  return {
    path: 'setup', title: 'Setup', panel: true,
    cards: [{ type: 'custom:echo-show-view-setup', message: message || '' }],
  };
}

class EchoShowViewStrategy extends HTMLElement {
  static async generate(config, hass) {
    if (!T) return { views: [esvSetupView('The Echo Show View file did not load correctly. Reinstall it from the Marketplace.')] };
    const s = config || {};
    if (!(s.vaca || esvBrowser(s)) || !s.slug || !s.installed) return { title: 'Echo Show View', views: [esvSetupView()] };
    // The swipe card on screen. Home Assistant can keep a previous dashboard's page loaded but hidden,
    // so the first swipe card in the page is not always the one you're looking at.
    window.__esvSC = () => {
      const ok = (e) => { if (!e || !e.isConnected) return false; const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      if (ok(window.__esvSCc)) return window.__esvSCc;
      const all = [];
      const walk = (r, d) => { if (!r || d > 18) return; if (r.querySelectorAll) { r.querySelectorAll('swipe-card').forEach((e) => all.push(e)); r.querySelectorAll('*').forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot, d + 1); }); } };
      walk(document, 0);
      window.__esvSCn = all.length;
      const v = all.find(ok);
      if (v) window.__esvSCc = v;
      return v || all[0] || null;
    };
    try {
      // Troubleshooting ping: set input_text.<prefix>viewport to "?" and the Echo answers with its status.
      if (!window.__esvPing) {
        window.__esvPing = 1;
        const errs = [];
        window.addEventListener('error', (ev) => errs.push(String(ev.message || '?').slice(0, 70) + '@' + String(ev.filename || '').split('/').pop().split('?')[0] + ':' + ev.lineno));
        const vpId = 'input_text.' + esvPrefix(s.slug) + 'viewport';
        setInterval(() => { try {
          const h = document.querySelector('home-assistant').hass;
          if (!h || (h.states[vpId] || {}).state !== '?' || !window.__esvIsDev()) return;
          const f = (k) => (window[k] ? 1 : 0);
          const fd = (r, sel, d = 0) => { if (!r || d > 16) return null; const x = r.querySelector && r.querySelector(sel); if (x) return x; for (const e of (r.querySelectorAll ? r.querySelectorAll('*') : [])) { if (e.shadowRoot) { const y = fd(e.shadowRoot, sel, d + 1); if (y) return y; } } return null; };
          const sc = window.__esvSC(); const sw = sc && sc.swiper;
          const hb = document.getElementById('echo-home-btn');
          const v = 'p=' + location.pathname + ' ua' + (window.__esvIsDev() ? 1 : 0) + (esvBrowser(s) ? 'b' : '') + ' vp' + f('__vpSent') + ' id' + f('__echoIdleOn') + ' sc' + f('__echoStartClock') + ' tf' + f('__echoTimerFace7') + ' sv' + f('__echoSaver1') + ' wd' + f('__echoWD')
            + ' on' + f('__saverOn') + (window.__esvSaverOv ? '(' + window.__esvSaverOv.style.display + '/' + window.__esvSaverOv.style.opacity + ')' : '') + ' hb' + (hb ? hb.style.display || 'set' : 0) + ' i' + (sw ? sw.activeIndex : '-') + '/' + (sw ? sw.slides.length : '-') + ' L' + (window.__echoLogical && sw ? window.__echoLogical(sw) : '-')
            + ' ts' + (window.__echoTimerSlide ? (window.__echoTimerSlide.isConnected ? 'c' : 'd') : 0) + ' sw' + (window.__esvSCn || '?') + ' g' + (window.__esvGen || 0) + ' t:' + (sw ? Array.from(sw.slides).map((x) => (x.tagName || '').toLowerCase().replace('hui-', '').replace('-card', '').slice(0, 6)).join(',') : '') + ' w' + innerWidth + 'x' + innerHeight + ' up' + Math.round(performance.now() / 1000) + ' tpl' + (window.__esvTpl || '-').split('.').pop() + '/' + ESV_BUILD.split('.').pop() + ' PH' + (window.__esvPH || 0) + ':' + (window.__esvPHr || '') + (window.__esvHB ? (window.__esvHB === hb ? '=' : '!') + window.__esvHB.style.display : '') + ' nHB' + document.querySelectorAll('#echo-home-btn').length + ' AP' + (window.__esvAP || 0) + ' SY' + (window.__esvSY || 0) + ':' + (window.__esvSYc || '') + (window.__esvFE ? ' FE:' + window.__esvFE.join(' | ') : '') + (window.__esvSaverErr ? ' sverr:' + window.__esvSaverErr : '') + ' e:' + errs.slice(-2).join(' | ');
          h.callService('input_text', 'set_value', { entity_id: vpId, value: v.slice(0, 255) }).catch(() => null);
        } catch (x) { /* ignore */ } }, 3000);
      }
    } catch (e) { /* ignore */ }
    window.__esvGen = (window.__esvGen || 0) + 1;
    // Recipe share code: the Recipe page's QR button and the "show the recipe code" voice command.
    window.__esvShowQR = (mode) => esvShowQR(s, document.querySelector('home-assistant').hass, mode);
    // Small frosted QR button, bottom-right on every face of the Echo (the Recipe page has its own in the top bar).
    if (window.__esvQRBtn !== s.slug && window.__esvIsDev()) {
      window.__esvQRBtn = s.slug;
      const dashName = s.dash || esvDash();
      let qb = document.getElementById('esv-qr-btn');
      if (!qb) {
        qb = document.createElement('div');
        qb.id = 'esv-qr-btn';
        qb.style.cssText = 'position:fixed;right:2.4vw;bottom:3vh;z-index:2147481000;width:9vh;height:9vh;border-radius:50%;display:none;align-items:center;justify-content:center;background:rgba(255,255,255,.16);backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);border:1px solid rgba(255,255,255,.3);box-shadow:0 8px 26px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.35);color:#fff;cursor:pointer';
        qb.innerHTML = '<ha-icon icon="mdi:qrcode" style="--mdc-icon-size:4.6vh;display:flex"></ha-icon>';
        let xy = null;
        qb.addEventListener('pointerdown', (e) => { xy = [e.clientX, e.clientY]; e.stopPropagation(); }, true);
        qb.addEventListener('pointerup', (e) => { e.stopPropagation(); if (!xy || Math.hypot(e.clientX - xy[0], e.clientY - xy[1]) > 18) { xy = null; return; } xy = null; if (window.__esvShowQR) window.__esvShowQR(); }, true);
        ['click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach((ev) => qb.addEventListener(ev, (e) => e.stopPropagation(), true));
        document.body.appendChild(qb);
      }
      setInterval(() => { try {
        const show = location.pathname === '/' + dashName + '/echo-show' && window.__saverOn !== dashName && !document.getElementById('esv-qr');
        qb.style.display = show ? 'flex' : 'none';
      } catch (e) { /* ignore */ } }, 500);
    }
    if (window.__esvQRWatch !== s.slug) {
      window.__esvQRWatch = s.slug;
      const btn = 'input_button.' + esvPrefix(s.slug) + 'share_qr';
      let seen;
      setInterval(() => { try {
        if (location.pathname.split('/')[1] !== (s.dash || esvDash())) return;
        const st = document.querySelector('home-assistant').hass.states;
        // A new recipe arrived: open the Recipe page here too, in case View Assist's link to the screen is down.
        if (window.__esvIsDev()) {
          const ru = st['input_text.' + esvPrefix(s.slug) + 'recipe_url'] || {};
          const ro = (st['input_boolean.' + esvPrefix(s.slug) + 'recipe_open'] || {}).state;
          const sig = ru.last_changed || '';
          if (window.__esvRecipeSeen === undefined) window.__esvRecipeSeen = sig;
          else if (sig !== window.__esvRecipeSeen) {
            window.__esvRecipeSeen = sig;
            const target = '/' + (s.dash || esvDash()) + '/recipe';
            if (ro === 'on' && location.pathname !== target) {
              setTimeout(() => { if (location.pathname !== target) { history.pushState(null, '', target); window.dispatchEvent(new CustomEvent('location-changed')); } }, 2500);
            }
          }
        }
        const qr = document.getElementById('esv-qr');
        if (qr && qr.__esvRecipeSig && qr.__esvRecipeSig(st) !== qr.__esvRecipe) qr.remove();
        const v = (st[btn] || {}).state;
        if (seen === undefined) { seen = v; return; }
        if (v !== seen) { seen = v; window.__esvShowQR(); }
      } catch (e) { /* ignore */ } }, 700);
    }
    const dash = esvFill(T.dash, s, hass);
    const views = dash.views || [];
    views.push(Object.assign(esvSetupView(), { subview: true }));
    return { title: s.label ? 'Echo Show - ' + s.label : 'Echo Show View', views };
  }
}
customElements.get('ll-strategy-dashboard-echo-show-view') || customElements.define('ll-strategy-dashboard-echo-show-view', EchoShowViewStrategy);

/* ------------------------------------------------------------------ setup wizard */
class EchoShowViewSetup extends HTMLElement {
  setConfig(c) { this._cfg = c || {}; }
  getCardSize() { return 12; }
  set hass(h) {
    this._hass = h;
    if (!this._started) { this._started = true; this._load(); }
  }

  async _load() {
    this.innerHTML = '<div style="padding:24px;font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif)">Loading setup…</div>';
    try {
      const r = await this._hass.callWS({ type: 'lovelace/config', url_path: esvDash() === 'lovelace' ? null : esvDash() });
      this._saved = (r && r.strategy) || {};
    } catch (e) { this._saved = {}; }
    this._s = Object.assign({ cameras: [], calendars: [], clock_font: 'System', clock_weight: 'Regular', clock_24h: false,
      characters: 'Auto (by month)', screensaver: true, music_mode: 'echo', daily_picture: true, bing_market: 'en-US',
      bg_source: '/config/www/echo-show-view/wallpapers' }, this._saved);
    await Promise.race([Promise.all(CARDS.map(([el]) => customElements.whenDefined(el))), new Promise((r) => setTimeout(r, 2500))]);
    this._render();
  }

  _echos() {
    const h = this._hass;
    return Object.values(h.entities || {})
      .filter((e) => e.platform === 'vaca' && e.entity_id.startsWith('assist_satellite.'))
      .map((e) => {
        const sat = e.entity_id;
        const va = Object.keys(h.states).find((id) => id.startsWith('sensor.') && (h.states[id].attributes || {}).mic_device === sat) || '';
        const dev = (h.devices || {})[e.device_id] || {};
        const vname = va ? String(h.states[va].attributes.friendly_name || '') : '';
        const label = (vname.includes(' - ') ? vname.split(' - ').pop() : (dev.name_by_user || dev.name || sat.split('.')[1])).replace(/^VACA[_ ]*/i, '');
        return { sat, vaca: sat.split('.')[1], va, label, name: vname || dev.name_by_user || dev.name || sat };
      });
  }

  _ids(domain) { return Object.keys(this._hass.states).filter((id) => id.startsWith(domain + '.')).sort(); }
  _fname(id) { const st = this._hass.states[id]; return (st && st.attributes.friendly_name) || id; }

  _render() {
    const h = this._hass;
    const s = this._s;
    const echos = this._echos();
    const br = esvBrowser(s);
    if (!br && !s.vaca && echos.length === 1) this._pick(echos[0]);
    const missing = CARDS.filter(([el]) => !customElements.get(el));
    const pys = (h.services || {}).pyscript || {};
    const extras = !!(pys.echo_show_view_scan_wallpapers && pys.echo_show_view_fetch_recipe);
    const opt = (list, cur, blank) => (blank ? '<option value="">' + esvEsc(blank) + '</option>' : '') + list.map((v) => {
      const [val, lab] = Array.isArray(v) ? v : [v, v];
      return '<option value="' + esvEsc(val) + '"' + (val === cur ? ' selected' : '') + '>' + esvEsc(lab) + '</option>';
    }).join('');
    const ents = (d) => this._ids(d).map((id) => [id, this._fname(id) + '  (' + id + ')']);
    const SRC = { music_assistant: 'Music Assistant', sonos: 'Sonos', vaca: 'Echo speaker (VACA)', cast: 'Chromecast', alexa_media: 'Alexa (Alexa Media Player)' };
    const players = (platforms, cur) => this._ids('media_player').filter((id) => {
      const p = ((h.entities || {})[id] || {}).platform;
      return id === cur || (platforms.includes(p) && h.states[id].state !== 'unavailable');
    }).map((id) => {
      const p = ((h.entities || {})[id] || {}).platform;
      return [id, this._fname(id) + ' — ' + (SRC[p] || p || 'other') + '  (' + id + ')'];
    }).sort((a, b) => (a[0].includes(s.vaca || '#') ? -1 : 0) - (b[0].includes(s.vaca || '#') ? -1 : 0) || a[1].localeCompare(b[1]));
    const checks = (name, ids, chosen) => '<div class="esv-checks">' + ids.map((id) => '<label><input type="checkbox" data-list="' + name + '" value="' + esvEsc(id) + '"' + (chosen.includes(id) ? ' checked' : '') + '> ' + esvEsc(this._fname(id)) + '</label>').join('') + '</div>';
    const calIds = (s.calendars || []).map((c) => c.entity);
    const fonts = T.clockFonts.concat(s.clock_font && !T.clockFonts.includes(s.clock_font) ? [s.clock_font] : []);
    this.innerHTML = `
<style>
 .esv{max-width:900px;margin:0 auto;padding:20px 20px 60px;font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif);color:var(--primary-text-color)}
 .esv h1{font-size:26px;margin:4px 0 4px}.esv .sub{opacity:.75;margin-bottom:18px}
 .esv section{background:var(--card-background-color, #1c1c1e);border-radius:14px;padding:16px 18px;margin:14px 0;box-shadow:var(--ha-card-box-shadow, none);border:1px solid var(--divider-color, #333)}
 .esv h2{font-size:18px;margin:0 0 10px}.esv label.f{display:block;margin:10px 0 4px;font-weight:500}
 .esv select,.esv input[type=text]{width:100%;box-sizing:border-box;padding:9px 10px;border-radius:8px;border:1px solid var(--divider-color, #555);background:var(--secondary-background-color, #2a2a2e);color:inherit;font-size:15px}
 .esv .hint{font-size:13px;opacity:.7;margin-top:4px}.esv .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 .esv .esv-checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:4px 14px;max-height:220px;overflow:auto;padding:4px 0}
 .esv .ok{color:#66bb6a}.esv .bad{color:#ef5350}.esv .warn{color:#ffb74d}
 .esv button{background:var(--primary-color, #03a9f4);color:#fff;border:0;border-radius:10px;padding:12px 22px;font-size:16px;font-weight:600;cursor:pointer}
 .esv button[disabled]{opacity:.5}.esv pre{white-space:pre-wrap;font-size:13px;background:rgba(0,0,0,.25);padding:10px;border-radius:8px;max-height:260px;overflow:auto}
</style>
<div class="esv">
 <h1>Echo Show View setup</h1>
 <div class="sub">${s.installed ? 'Change the settings for this Echo, then save. Open this page again any time at <b>/' + esvEsc(esvDash()) + '/setup</b>.' : 'Answer these questions and save. Everything else is created for you.'}</div>
 ${this._cfg.message ? '<section class="bad">' + esvEsc(this._cfg.message) + '</section>' : ''}
 <section><h2>1. Required cards</h2>
  ${CARDS.map(([el, , name]) => '<div class="' + (customElements.get(el) ? 'ok">✓ ' : 'bad">✗ ') + esvEsc(name) + '</div>').join('')}
  ${missing.length ? '<div class="hint">Install the missing ones from <b>Settings → Marketplace</b> (Dashboard), then reload this page.</div>' : ''}
  <div style="margin-top:8px" class="${extras ? 'ok' : 'warn'}">${extras ? '✓ Pyscript extras found (recipe reader, background folder, daily picture)' : '○ Pyscript extras not found. Recipes, background folders and the daily picture need them (see docs/EXTRAS.md). Everything else works without them.'}</div>
 </section>
 <section><h2>2. Which Echo</h2>
  <label class="f">Kind of Echo</label><select data-k="device" ${s.installed ? 'disabled' : ''}>${opt([['vaca', 'Echo running LineageOS with the VACA app'], ['browser', 'Stock Echo Show (Amazon software, Silk browser)']], br ? 'browser' : 'vaca')}</select>
  <div class="hint">${br ? 'For Echo Shows that keep Amazon\'s software (Echo Show 10, 11, 15, 21 and others). The dashboard runs in the Silk browser and Alexa stays the voice assistant. Home Assistant voice, View Assist and the VACA controls are not available. See docs/STOCK_ECHO.md.' : 'For Echo Shows converted to LineageOS with the View Assist Companion App.'}${s.installed ? ' (fixed after the first save)' : ''}</div>
  ${br ? '' : `${echos.length ? '' : '<div class="bad">No VACA (View Assist Companion App) devices found. Add the Echo to Home Assistant first.</div>'}
  <label class="f">Echo Show</label><select data-k="vaca">${opt(echos.map((e) => [e.vaca, e.name]), s.vaca, 'Choose…')}</select>`}
  <div class="row"><div><label class="f">Name for this Echo</label><input type="text" data-k="label" value="${esvEsc(s.label || '')}">
   <div class="hint">Used in helper and automation names.</div></div>
   <div><label class="f">Short id</label><input type="text" data-k="slug" value="${esvEsc(s.slug || '')}" ${s.installed ? 'disabled' : ''}>
   <div class="hint">Entities become <b>…echo_show_view_${esvEsc(s.slug || 'id')}_…</b>${s.installed ? ' (fixed after the first save)' : ''}</div></div></div>
  <label class="f">Sidebar icon</label>
  <div style="display:flex;gap:10px;align-items:center"><ha-icon id="esv-icon-prev" icon="${esvEsc(s.icon || 'mdi:tablet-dashboard')}" style="--mdc-icon-size:32px"></ha-icon>
   <input type="text" data-k="icon" value="${esvEsc(s.icon || 'mdi:tablet-dashboard')}" placeholder="mdi:tablet-dashboard"></div>
  <div class="hint">Any icon from <b>pictogrammers.com/library/mdi</b>, written as mdi:name. For example mdi:tablet-dashboard, mdi:tablet, mdi:monitor-speaker, mdi:chef-hat.</div>
  ${br ? `<label class="f">This Echo in Alexa Media Player</label><select data-k="alexa_player">${opt(players(['alexa_media'], s.alexa_player), s.alexa_player, 'Choose…')}</select>
   <div class="hint">Needs the <b>Alexa Media Player</b> integration (Marketplace). Home Assistant uses it to bring the dashboard back when Alexa takes over the screen.</div>
   <div class="row"><div><label class="f">Alexa routine that opens the dashboard</label><input type="text" data-k="alexa_routine" value="${esvEsc(s.alexa_routine || '')}" placeholder="Open Echo dashboard">
    <div class="hint">The exact name of the routine in the Alexa app. It opens this address in Silk (with a skill such as MyPage):<br><b>${esvEsc(esvBaseUrl(h) + '/' + esvDash() + '/echo-show?esv_device=1')}</b></div></div>
   <div><label class="f">Bring it back after (minutes)</label><input type="text" data-k="reopen_minutes" value="${esvEsc(String(s.reopen_minutes || 3))}">
    <div class="hint">How long the Echo may show something else (an Alexa answer, a video) before the dashboard reopens. 0 = never.</div></div></div>`
    : `<label class="f">View Assist display</label><select data-k="va_sensor">${opt(this._ids('sensor').filter((id) => (h.states[id].attributes || {}).mic_device).map((id) => [id, this._fname(id)]), s.va_sensor, 'Choose…')}</select>`}
 </section>
 <section><h2>3. Music and weather</h2>
  <label class="f">Music player for this Echo</label><select data-k="music_player">${opt(players(br ? ['music_assistant', 'alexa_media'] : ['music_assistant', 'vaca'], s.music_player), s.music_player, 'Choose…')}</select>
  <div class="hint">${br ? 'The Echo itself in <b>Alexa Media Player</b>, or a <b>Music Assistant</b> player.' : 'Best: the Echo\'s own <b>Music Assistant</b> player (add the Echo as a player in Music Assistant first). The plain "Echo speaker (VACA)" player works, but voice "play …" and the music library need Music Assistant.'}</div>
  <label class="f">Music mode</label><select data-k="music_mode">${opt([['echo', 'Echo speaker (Music Assistant)'], ['sonos', 'Sonos remote']], s.music_mode)}</select>
  ${s.music_mode === 'sonos' ? `<label class="f">Sonos speaker in this room</label><select data-k="sonos_player">${opt(players(['sonos'], s.sonos_player), s.sonos_player, 'Choose…')}</select>
   <label class="f">Sonos speakers in the Echo's Speakers panel</label>${checks('sonos_speakers', this._ids('media_player').filter((id) => ((h.entities || {})[id] || {}).platform === 'sonos'), esvList(s.sonos_speakers))}
   <div class="hint">Tick the speakers this Echo should list and group. If you have Sonos in more than one home, tick only this home's. None ticked = every Sonos speaker.</div>
   <label class="f">Sonos favorites sensor</label><input type="text" data-k="sonos_favorites" value="${esvEsc(s.sonos_favorites || 'sensor.sonos_favorites')}">`
    : `<label class="f">Speaker group (optional)</label><select data-k="sonos_group">${opt(players(['music_assistant'], s.sonos_group), s.sonos_group, 'None')}</select>
   <div class="hint">A Music Assistant group that includes this Echo. Leave it on None if you don't have one.</div>`}
  <div class="row"><div><label class="f">Weather</label><select data-k="weather">${opt(ents('weather'), s.weather, 'Choose…')}</select></div>
   <div><label class="f">Town name shown</label><input type="text" data-k="weather_city" value="${esvEsc(s.weather_city || '')}" placeholder="My Location"></div></div>
 </section>
 <section><h2>4. Cameras and calendars</h2>
  <label class="f">Cameras you can pick on the camera page</label>${checks('cameras', this._ids('camera'), esvList(s.cameras))}
  <div class="hint">The first one ticked shows first.</div>
  <label class="f">Calendars</label>${checks('calendars', this._ids('calendar'), calIds)}
 </section>
 <section><h2>5. Clock and screensaver</h2>
  <div class="row"><div><label class="f">Clock font</label><select data-k="clock_font">${opt(fonts, s.clock_font)}</select></div>
   <div><label class="f">Weight</label><select data-k="clock_weight">${opt(['Thin', 'Regular', 'Bold'], s.clock_weight)}</select></div></div>
  <div class="row"><div><label class="f">Clock</label><select data-k="clock_24h">${opt([['false', '12-hour'], ['true', '24-hour']], String(!!s.clock_24h))}</select></div>
   <div><label class="f">Characters</label><select data-k="characters">${opt(T.charOptions, s.characters)}</select></div></div>
  <label class="f">Screensaver after 5 minutes</label><select data-k="screensaver">${opt([['true', 'On'], ['false', 'Off']], String(s.screensaver !== false))}</select>
  <label class="f">Lights that wake it (entity ids, comma separated)</label><input type="text" data-k="wake_lights" value="${esvEsc(esvList(s.wake_lights).join(', '))}">
  <label class="f">Buttons that wake it (event entities)</label><input type="text" data-k="wake_events" value="${esvEsc(esvList(s.wake_events).join(', '))}">
  <label class="f">Motion sensors that wake it</label><input type="text" data-k="wake_motion" value="${esvEsc(esvList(s.wake_motion).join(', '))}">
 </section>
 <section><h2>6. Backgrounds</h2>
  <label class="f">Background folder</label>
  <div style="display:flex;gap:10px"><input type="text" data-k="bg_source" value="${esvEsc(s.bg_source)}"><button id="esv-check" type="button" style="flex:none;padding:8px 14px;font-size:14px" ${extras ? '' : 'disabled'}>Check folder</button></div>
  <div id="esv-check-out" class="hint"></div>
  <div class="hint">Any folder Home Assistant can read: <b>/config/www/…</b>, <b>/media/…</b> (a NAS share added under Settings → System → Storage, or a mounted Google Drive).
   To change pictures with the calendar, use <b>{month}</b> (December), <b>{month_lower}</b>, <b>{mon}</b> (Dec), <b>{month_num}</b> (12) or <b>{year}</b>, for example <b>/config/www/{month}</b> or <b>/media/photos/{year}/{month}</b>. Screen-sized copies are made for the Echo. Needs the Pyscript extras.</div>
  <div class="row"><div><label class="f">Daily picture (Bing) as "Auto"</label><select data-k="daily_picture">${opt([['true', 'On'], ['false', 'Off']], String(s.daily_picture !== false))}</select></div>
   <div><label class="f">Picture region</label><input type="text" data-k="bing_market" value="${esvEsc(s.bing_market || 'en-US')}"></div></div>
 </section>
 <section><h2>7. Sharing recipes from a phone</h2>
  ${s.webhook_id ? `<label class="f">This Echo's share address (iPhone Shortcut)</label>
   <div style="display:flex;gap:10px"><input type="text" readonly id="esv-hook" value="${esvEsc(((h.auth && h.auth.data && h.auth.data.hassUrl) || location.origin) + '/api/webhook/' + s.webhook_id)}"><button id="esv-copy" type="button" style="flex:none;padding:8px 14px;font-size:14px">Copy</button></div>
   <div class="hint">Use this address in a Shortcut named after this Echo (for example "Show on ${esvEsc(s.label || 'Echo')}"). Each Echo has its own address, so a recipe only goes to the Echo you pick. Keep it private. See docs/PHONE_SHARING.md.</div>
   <label class="f">Guest QR code</label>
   <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="width:180px;height:180px">${esvQRSvg(esvShareUrl(s, h))}</div>
    <div style="flex:1;min-width:220px"><div class="hint" style="margin-top:0">Guests scan this with their phone camera, paste a recipe link and tap Send. No app needed; they must be on your home Wi-Fi. The same code shows on the Echo from the Recipe page's QR button, or say "show the recipe code".</div>
    <button id="esv-print" type="button" style="margin-top:10px;padding:8px 14px;font-size:14px">Print this code</button>
    ${/\.local$/.test(new URL(esvBaseUrl(h)).hostname) ? '<div class="hint warn">This page is open at a .local address, which many Android phones can\'t open. For the code, open setup at your Home Assistant\'s IP address (for example http://192.168.1.10:8123) and save again.</div>' : ''}</div></div>`
    : '<div class="hint">The share address appears here after the first save.</div>'}
  <label class="f">Android "Share → Home Assistant" goes to this Echo</label><select data-k="android_share">${opt([['true', 'Yes'], ['false', 'No']], String(s.android_share !== false))}</select>
  <div class="hint">Only for phones with the Home Assistant app, whose share button doesn't say which Echo. Set Yes on one Echo and No on the others. Everyone else can use the QR code or the phone steps in docs/PHONE_SHARING.md, no app needed.</div>
 </section>
 <section><button id="esv-save" ${echos.length || br ? '' : 'disabled'}>${s.installed ? 'Save changes' : 'Create everything'}</button>
  <pre id="esv-log" style="display:none"></pre></section>
</div>`;
    this.querySelectorAll('[data-k]').forEach((el) => el.addEventListener('change', () => this._read(el)));
    this.querySelectorAll('[data-list]').forEach((el) => el.addEventListener('change', () => this._readList(el.dataset.list)));
    this.querySelector('#esv-save').addEventListener('click', () => this._save());
    const cp = this.querySelector('#esv-copy');
    if (cp) cp.addEventListener('click', () => { const i = this.querySelector('#esv-hook'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } cp.textContent = 'Copied'; });
    const pr = this.querySelector('#esv-print');
    if (pr) pr.addEventListener('click', () => {
      const w = window.open('', '_blank');
      if (!w) return;
      w.document.write('<!DOCTYPE html><title>Send a recipe</title><body style="font-family:-apple-system,Roboto,sans-serif;text-align:center;padding:40px"><h1 style="font-size:34px;margin:0 0 6px">Send a recipe to the ' + esvEsc(s.label || '') + ' Echo</h1><p style="font-size:18px;margin:0 0 24px">Scan with your phone camera, paste the recipe link, tap Send.</p><div style="width:360px;height:360px;margin:0 auto">' + esvQRSvg(esvShareUrl(s, this._hass)) + '</div><p style="font-size:14px;color:#666;margin-top:20px">Works on this home\'s Wi-Fi.</p></body>');
      w.document.close(); setTimeout(() => w.print(), 300);
    });
    const chk = this.querySelector('#esv-check');
    if (chk) chk.addEventListener('click', () => this._checkFolder());
  }

  _pick(e) {
    const h = this._hass;
    const s = this._s;
    s.vaca = e.vaca;
    s.va_sensor = e.va;
    if (!s.installed) {
      s.label = e.label;
      s.slug = esvSlug(e.label) || esvSlug(e.vaca);
    }
    const va = (h.states[e.va] || {}).attributes || {};
    if (!s.music_player) {
      const ma = this._ids('media_player').find((id) => ((h.entities || {})[id] || {}).platform === 'music_assistant'
        && esvSlug(this._fname(id)).includes(esvSlug(e.label)));
      s.music_player = ma || va.musicplayer_device || '';
    }
    if (!s.weather) s.weather = va.weather_entity || this._ids('weather')[0] || '';
  }

  _read(el) {
    const k = el.dataset.k;
    const v = el.value;
    if (k === 'device') {
      this._s.device = v === 'browser' ? 'browser' : 'vaca';
      if (this._s.device === 'browser') { delete this._s.vaca; delete this._s.va_sensor; }
      this._render();
      return;
    }
    if (k === 'alexa_player') {
      this._s.alexa_player = v;
      if (!this._s.installed && !this._s.label) this._s.label = this._fname(v);
      if (!this._s.installed && !this._s.slug) this._s.slug = esvSlug(this._s.label);
      if (!this._s.music_player) this._s.music_player = v;
      if (!this._s.weather) this._s.weather = this._ids('weather')[0] || '';
      this._render();
      return;
    }
    if (k === 'reopen_minutes') { this._s.reopen_minutes = Math.max(0, Math.min(120, parseInt(v, 10) || 0)); return; }
    if (k === 'vaca') {
      const e = this._echos().find((x) => x.vaca === v);
      if (e) { this._s.music_player = ''; this._pick(e); }
      this._render();
      return;
    }
    if (['clock_24h', 'screensaver', 'daily_picture', 'android_share'].includes(k)) this._s[k] = v === 'true';
    else if (k === 'slug') { this._s.slug = esvSlug(v); this._s.slugTouched = true; }
    else if (k === 'label' && esvBrowser(this._s) && !this._s.installed && !this._s.slugTouched) { this._s.label = v; this._s.slug = esvSlug(v); const sl = this.querySelector('[data-k="slug"]'); if (sl) sl.value = this._s.slug; }
    else if (k === 'icon') {
      this._s.icon = v.trim();
      const pv = this.querySelector('#esv-icon-prev');
      if (pv) pv.setAttribute('icon', this._s.icon || 'mdi:tablet-dashboard');
    }
    else this._s[k] = v;
    if (k === 'music_mode') this._render();
  }

  _readList(name) {
    const vals = [...this.querySelectorAll('[data-list="' + name + '"]:checked')].map((x) => x.value);
    if (name === 'calendars') {
      const old = this._s.calendars || [];
      this._s.calendars = vals.map((e, i) => old.find((c) => c.entity === e) || { entity: e, color: CAL_COLORS[i % CAL_COLORS.length], icon: 'mdi:calendar' });
    } else this._s[name] = vals;
  }

  async _checkFolder() {
    const out = this.querySelector('#esv-check-out');
    const s = this._s;
    if (!s.slug) { out.innerHTML = '<span class="bad">Choose the Echo first.</span>'; return; }
    const sensor = 'sensor.esv_check_' + s.slug;
    out.innerHTML = 'Checking…';
    try {
      await this._hass.callService('pyscript', 'echo_show_view_scan_wallpapers', { source: s.bg_source, cache: '/config/www/echo-show-view/' + s.slug, sensor, count_only: true });
      await new Promise((r) => setTimeout(r, 2500));
      const st = document.querySelector('home-assistant').hass.states[sensor];
      const a = (st && st.attributes) || {};
      out.innerHTML = a.message ? '<span class="bad">' + esvEsc(a.message) + '</span>'
        : '<span class="' + ((a.files || []).length ? 'ok' : 'warn') + '">Found ' + (a.files || []).length + ' pictures in ' + esvEsc(a.source || '') + '</span>';
    } catch (e) { out.innerHTML = '<span class="bad">' + esvEsc((e && e.message) || e) + '</span>'; }
  }

  _log(msg, cls) {
    const el = this.querySelector('#esv-log');
    el.style.display = 'block';
    el.innerHTML += (cls ? '<span class="' + cls + '">' : '') + esvEsc(msg) + (cls ? '</span>' : '') + '\n';
    el.scrollTop = el.scrollHeight;
  }

  async _save() {
    const btn = this.querySelector('#esv-save');
    const s = this._s;
    const need = esvBrowser(s)
      ? [['label', 'name'], ['alexa_player', 'Alexa Media Player device'], ['alexa_routine', 'Alexa routine'], ['music_player', 'music player'], ['weather', 'weather'], ['slug', 'short id']]
      : [['vaca', 'Echo Show'], ['va_sensor', 'View Assist display'], ['music_player', 'music player'], ['weather', 'weather'], ['slug', 'short id']];
    const miss = need.filter(([k]) => !s[k]).map(([, n]) => n);
    if (s.music_mode === 'sonos' && !s.sonos_player) miss.push('Sonos speaker');
    if (miss.length) { this._log('Please choose: ' + miss.join(', '), 'bad'); return; }
    if (!/^\/[A-Za-z0-9 _./{}-]+$/.test(s.bg_source || '') || s.bg_source.includes('..')) { this._log('Background folder should be a full path such as /config/www/{month} or /media/echo-backgrounds', 'bad'); return; }
    btn.disabled = true;
    try {
      await esvInstall(this._hass, s, this._saved, (m, c) => this._log(m, c));
      this._log('All done. Opening the dashboard…', 'ok');
      setTimeout(() => { location.href = '/' + esvDash() + '/echo-show'; }, 2500);
    } catch (e) {
      this._log('Stopped: ' + ((e && (e.message || e.code)) || e), 'bad');
      btn.disabled = false;
    }
  }
}
customElements.get('echo-show-view-setup') || customElements.define('echo-show-view-setup', EchoShowViewSetup);

/* ------------------------------------------------------------------ installer */
async function esvWaitState(hass, id, ms) {
  const end = Date.now() + (ms || 6000);
  while (Date.now() < end) {
    const h = document.querySelector('home-assistant');
    if (((h && h.hass) || hass).states[id]) return true;
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function esvInstall(hass, s, prev, log) {
  const P = esvPrefix(s.slug);
  const label = s.label || s.slug;
  const first = !prev || !prev.installed;
  if (!s.webhook_id) s.webhook_id = 'echo-show-view-' + Array.from(crypto.getRandomValues(new Uint8Array(8))).map((b) => b.toString(16).padStart(2, '0')).join('');
  s.dash = esvDash();
  if (s.dash === 'lovelace') throw new Error('Make a separate dashboard for the Echo (Settings → Dashboards → Add dashboard), not the default Overview.');

  // 1. helpers
  log('Helpers…');
  const fonts = T.clockFonts.concat(s.clock_font && !T.clockFonts.includes(s.clock_font) ? [s.clock_font] : []);
  let made = 0;
  for (const [domain, items] of Object.entries(T.helpers)) {
    let stored = null;
    for (const [key, spec] of Object.entries(items)) {
      const objid = key.replace(/^echo_show_view_/, P);
      const eid = domain + '.' + objid;
      const data = { name: esvTitle(objid) };
      for (const f of HELPER_FIELDS[domain]) if (spec[f] !== undefined && spec[f] !== null) data[f] = spec[f];
      if (key === 'echo_show_view_clock_font') data.options = fonts;
      if (domain === 'input_select') data.options = data.options.map(String);
      if (!hass.states[eid]) {
        const r = await hass.callWS(Object.assign({ type: domain + '/create' }, data));
        if (r && r.id !== objid) log('  note: ' + eid + ' was created as ' + domain + '.' + r.id, 'warn');
        made += 1;
      } else if (domain === 'input_select') {
        stored = stored || await hass.callWS({ type: domain + '/list' }).catch(() => []);
        const it = stored.find((x) => x.id === objid);
        if (it && JSON.stringify(it.options) !== JSON.stringify(data.options)) {
          await hass.callWS(Object.assign({ type: domain + '/update', [domain + '_id']: objid }, data));
        }
      }
    }
  }
  log('  ' + made + ' created', 'ok');
  await esvWaitState(hass, 'input_select.' + P + 'clock_font');

  // 2. starting values
  const live = () => document.querySelector('home-assistant').hass;
  const sel = (id, opt) => live().callService('input_select', 'select_option', { entity_id: id, option: opt });
  const changed = (k) => first || JSON.stringify(prev[k]) !== JSON.stringify(s[k]);
  log('Settings…');
  if (changed('clock_font')) await sel('input_select.' + P + 'clock_font', s.clock_font || 'System');
  if (changed('clock_weight')) await sel('input_select.' + P + 'clock_weight', s.clock_weight || 'Regular');
  if (changed('characters')) await sel('input_select.' + P + 'characters', s.characters || 'Auto (by month)');
  if (changed('clock_24h')) await live().callService('input_boolean', s.clock_24h ? 'turn_on' : 'turn_off', { entity_id: 'input_boolean.' + P + 'clock_24h' });
  if (changed('screensaver')) await live().callService('input_boolean', s.screensaver !== false ? 'turn_on' : 'turn_off', { entity_id: 'input_boolean.' + P + 'auto_screensaver' });
  if (changed('cameras')) {
    const cams = esvList(s.cameras);
    await live().callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'cameras', value: cams.slice(0, 1).join(',') || ' ' });
    await sel('input_select.' + P + 'camera_layout', '1');
  }
  if (first && (live().states['input_text.' + P + 'background'] || {}).state !== 'AUTO') {
    await live().callService('input_text', 'set_value', { entity_id: 'input_text.' + P + 'background', value: 'AUTO' });
  }

  // 3. now-playing sensor (a template helper)
  const np = 'sensor.' + P + 'now_playing';
  const npState = T.nowPlaying.split('__MA_PLAYER__').join(s.music_player);
  const ent = await hass.callWS({ type: 'config/entity_registry/get', entity_id: np }).catch(() => null);
  if (!ent) {
    log('Now-playing sensor…');
    let f = await hass.callApi('POST', 'config/config_entries/flow', { handler: 'template', show_advanced_options: false });
    if (f.type === 'menu') f = await hass.callApi('POST', 'config/config_entries/flow/' + f.flow_id, { next_step_id: 'sensor' });
    await hass.callApi('POST', 'config/config_entries/flow/' + f.flow_id, { name: P + 'now_playing', state: npState });
  } else if (changed('music_player') && ent.config_entry_id) {
    const f = await hass.callApi('POST', 'config/config_entries/options/flow', { handler: ent.config_entry_id });
    await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, { state: npState });
  }

  // 4. automations
  log('Automations…');
  const pys = (live().services || {}).pyscript || {};
  const autos = esvFill(T.autos, s, hass);
  const want = [];
  const drop = [];
  for (const a of autos) {
    const base = a.id;
    a.id = base.replace(/^echo_show_view_/, P);
    a.alias = String(a.alias).replace(/^Echo Show -/, 'Echo Show View (' + label + ') -');
    if (base === 'echo_show_view_wake_on_lights') {
      const lights = esvList(s.wake_lights);
      const events = esvList(s.wake_events);
      a.triggers = a.triggers.filter((t) => (t.entity_id === '__WAKE_LIGHTS__' && lights.length) || (t.entity_id === '__WAKE_EVENTS__' && events.length))
        .map((t) => Object.assign(t, { entity_id: t.entity_id === '__WAKE_LIGHTS__' ? lights : events }));
      if (!a.triggers.length || s.screensaver === false) { drop.push(a.id); continue; }
    }
    if (base === 'echo_show_view_wallpapers' && !pys.echo_show_view_scan_wallpapers) { drop.push(a.id); continue; }
    if (esvBrowser(s)) {
      // No VACA app or View Assist on a stock Echo: drop what only they can do, and strip their steps from the rest.
      if (ESV_VACA_ONLY.includes(base)) { drop.push(a.id); continue; }
      esvStripVaca(a, s);
    }
    want.push(a);
  }
  if (esvBrowser(s)) {
    const ra = esvReopenAutomation(s, P, label);
    if (ra) want.push(ra); else drop.push(P + 'reopen_dashboard');
  }
  for (const a of want) {
    await hass.callApi('POST', 'config/automation/config/' + a.id, a);
    log('  ✓ ' + a.alias);
  }
  for (const id of drop) {
    const exists = Object.values(live().states).some((x) => x.entity_id.startsWith('automation.') && x.attributes.id === id);
    if (exists) { await hass.callApi('DELETE', 'config/automation/config/' + id).catch(() => null); log('  removed ' + id); }
  }

  // 5. kick the background folder once
  if (pys.echo_show_view_scan_wallpapers) {
    live().callService('pyscript', 'echo_show_view_scan_wallpapers', { source: s.bg_source, cache: '/config/www/echo-show-view/' + s.slug, sensor: 'sensor.' + P + 'wallpapers' }).catch(() => null);
    if (s.daily_picture !== false && pys.echo_show_view_daily_refresh) {
      live().callService('pyscript', 'echo_show_view_daily_refresh', { cache: '/config/www/echo-show-view/' + s.slug, sensor: 'sensor.' + P + 'wallpapers', version: 'input_text.' + P + 'daily_version', market: s.bing_market || 'en-US' }).catch(() => null);
    }
  }

  // 6. save the dashboard
  log('Saving the dashboard…');
  if (!/\.local$/.test(new URL(esvBaseUrl(hass)).hostname)) s.share_base = esvBaseUrl(hass);
  const cfg = Object.assign({}, s, { type: 'custom:echo-show-view', installed: ESV_VERSION });
  delete cfg.slugTouched;
  await hass.callWS({ type: 'lovelace/config/save', url_path: s.dash, config: { strategy: cfg } });

  // 6b. sidebar icon
  try {
    const icon = /^mdi:[a-z0-9-]+$/.test(s.icon || '') ? s.icon : 'mdi:tablet-dashboard';
    const ds = await hass.callWS({ type: 'lovelace/dashboards/list' });
    const d = ds.find((x) => x.url_path === s.dash);
    if (d && d.icon !== icon) { await hass.callWS({ type: 'lovelace/dashboards/update', dashboard_id: d.id, icon }); log('Sidebar icon set to ' + icon); }
  } catch (e) { log('Could not set the sidebar icon: ' + ((e && e.message) || e), 'warn'); }

  if (esvBrowser(s)) {
    log('Stock Echo: in the Alexa app, make the routine "' + s.alexa_routine + '" open ' + esvBaseUrl(hass) + '/' + s.dash + '/echo-show?esv_device=1 (see docs/STOCK_ECHO.md).', 'ok');
    return;
  }

  // 7. point View Assist at this dashboard (keeps every other View Assist option as it was)
  try {
    await esvPointViewAssist(hass, s);
    // View Assist restores an old saved home screen after restarts; set it to this dashboard too.
    await live().callService('view_assist', 'set_state', { entity_id: s.va_sensor, home_screen: '/' + s.dash + '/echo-show' }).catch(() => null);
    log('View Assist now opens /' + s.dash + '/echo-show on this Echo', 'ok');
    const btn = 'button.' + s.vaca + '_refresh';
    if (live().states[btn]) await live().callService('button', 'press', { entity_id: btn });
  } catch (e) {
    log('Could not set View Assist (' + ((e && (e.message || e.code)) || e) + '). Set it by hand: View Assist → this display → Configure → Dashboard options → home screen /' + s.dash + '/echo-show', 'warn');
  }
}

/* Stock Echo (browser mode) helpers. */
const ESV_VACA_ONLY = ['echo_show_view_play_music_by_voice', 'echo_show_view_music_overlay_gestures', 'echo_show_view_voice_timers',
  'echo_show_view_refresh_after_drop', 'echo_show_view_sync_va_path', 'echo_show_view_sync_va_background', 'echo_show_view_share_code'];

function esvStripVaca(a, s) {
  const strip = (list) => list.flatMap((step) => {
    if (!step || typeof step !== 'object') return [step];
    const act = String(step.action || '');
    // Say it through Alexa instead of playing the VACA chime.
    if (act === 'assist_satellite.announce') return [{ action: 'notify.alexa_media', data: { message: "{{ (nm | default('Your timer')) ~ ' is done.' }}", target: [s.alexa_player], data: { type: 'announce' } } }];
    if (act.startsWith('view_assist.') || act.startsWith('assist_satellite.')) return [];
    if (Array.isArray(step.choose)) step.choose.forEach((c) => { if (c && Array.isArray(c.sequence)) c.sequence = strip(c.sequence); });
    for (const k of ['default', 'then', 'else', 'sequence', 'parallel']) if (Array.isArray(step[k])) step[k] = strip(step[k]);
    if (step.repeat && Array.isArray(step.repeat.sequence)) step.repeat.sequence = strip(step.repeat.sequence);
    return [step];
  });
  a.actions = strip(a.actions || []);
  return a;
}

/* Brings the dashboard back on a stock Echo: every minute Home Assistant asks the dashboard to answer
   (the viewport helper set to "?"). If it stays unanswered for the chosen minutes, Alexa runs the routine
   that opens the dashboard in Silk. */
function esvReopenAutomation(s, P, label) {
  const mins = Math.max(0, Math.min(120, parseInt(s.reopen_minutes == null ? 3 : s.reopen_minutes, 10) || 0));
  if (!mins || !s.alexa_player || !s.alexa_routine) return null;
  const vp = 'input_text.' + P + 'viewport';
  return {
    id: P + 'reopen_dashboard',
    alias: 'Echo Show View (' + label + ') - Reopen the dashboard',
    description: 'Stock Echo: when the dashboard has not answered for ' + mins + ' minutes (Alexa took over the screen), run the Alexa routine "' + s.alexa_routine + '" that opens it again.',
    mode: 'single',
    triggers: [{ trigger: 'time_pattern', minutes: '/1' }, { trigger: 'homeassistant', event: 'start' }],
    conditions: [],
    actions: [{
      if: [{ condition: 'template', value_template: "{{ is_state('" + vp + "', '?') and (now() - states." + vp + ".last_changed).total_seconds() > " + (mins * 60 - 20) + ' }}' }],
      then: [
        { action: 'media_player.play_media', target: { entity_id: s.alexa_player }, data: { media_content_type: 'routine', media_content_id: s.alexa_routine } },
        { action: 'input_text.set_value', target: { entity_id: vp }, data: { value: 'reopened' } },
      ],
      else: [{ if: [{ condition: 'template', value_template: "{{ not is_state('" + vp + "', '?') }}" }], then: [{ action: 'input_text.set_value', target: { entity_id: vp }, data: { value: '?' } }] }],
    }],
  };
}

function esvSuggested(schema) {
  const out = {};
  for (const f of schema || []) {
    if (f.type === 'expandable') out[f.name] = esvSuggested(f.schema);
    else if (f.description && f.description.suggested_value !== undefined && f.description.suggested_value !== null) out[f.name] = f.description.suggested_value;
    else if (f.default !== undefined) out[f.name] = f.default;
  }
  return out;
}

async function esvPointViewAssist(hass, s) {
  const reg = await hass.callWS({ type: 'config/entity_registry/get', entity_id: s.va_sensor });
  const entry = reg && reg.config_entry_id;
  if (!entry) throw new Error('no View Assist entry for ' + s.va_sensor);
  let f = await hass.callApi('POST', 'config/config_entries/options/flow', { handler: entry, show_advanced_options: true });
  try {
    if (f.type === 'menu') {
      if (!(f.menu_options || []).includes('dashboard_options')) throw new Error('this View Assist version has no dashboard options');
      f = await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, { next_step_id: 'dashboard_options' });
    }
    const names = (f.data_schema || []).map((x) => x.name);
    if (!names.includes('home')) throw new Error('no home screen option');
    const data = esvSuggested(f.data_schema);
    data.dashboard = '/' + s.dash;
    data.home = '/' + s.dash + '/echo-show';
    if (names.includes('music')) data.music = '/' + s.dash + '/echo-show';
    const r = await hass.callApi('POST', 'config/config_entries/options/flow/' + f.flow_id, data);
    if (r.type !== 'create_entry') throw new Error((r.errors && JSON.stringify(r.errors)) || r.type);
  } catch (e) {
    await hass.callApi('DELETE', 'config/config_entries/options/flow/' + f.flow_id).catch(() => null);
    throw e;
  }
}

window.customCards = window.customCards || [];
console.info('%c ECHO-SHOW-VIEW %c ' + ESV_VERSION + ' ', 'color:#fff;background:#1e88e5;font-weight:700', 'color:#1e88e5');
