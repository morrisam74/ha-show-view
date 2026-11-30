import {kit, anims} from './lib.js';
export function chars(THREE) {
  const K = kit(THREE); const {M, mesh, sph, cyl, cap, tor, box, lathe, extr, heartShape, starShape, WHITE, BLACK, PINK, INK, face, limbs, group} = K;
  const C = {};
  const mk = () => { const root = new THREE.Group(), body = new THREE.Group(); root.add(body); return {root, body}; };
  C.clock = () => {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const RED = M('#e53935'), GOLD = M('#ffc93c');
    const prof = []; const Rr = .86, D = .42, rr = .2; for (let i = 0; i <= 20; i++) { const a = -Math.PI / 2 + i * Math.PI / 20; prof.push(new THREE.Vector2(Rr - rr + Math.cos(a) * rr * 1.02, Math.sin(a) * D)); }
    const caseG = new THREE.LatheGeometry([new THREE.Vector2(0, -D), ...prof, new THREE.Vector2(0, D)], 64);
    body.add(mesh(caseG, RED, [0, 1.3, 0], null, [Math.PI / 2, 0, 0]));
    body.add(mesh(cyl(.7, .7, .04, 64), M('#fffaf0'), [0, 1.3, D - .01], null, [Math.PI / 2, 0, 0]));
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; body.add(mesh(new THREE.BoxGeometry(.045, k % 3 ? .07 : .14, .02), INK, [Math.sin(a) * .6, 1.3 + Math.cos(a) * .6, D + .02], null, [0, 0, -a])); }
    const hands = new THREE.Group(); hands.position.set(0, 1.3, D + .04); body.add(hands);
    const hr = new THREE.Group(); hr.add(mesh(new THREE.BoxGeometry(.06, .36, .025), INK, [0, .16, 0])); const mn = new THREE.Group(); mn.add(mesh(new THREE.BoxGeometry(.04, .52, .025), INK, [0, .24, .015])); mn.rotation.z = -.95;
    hands.add(hr, mn, mesh(sph(.05, 16), GOLD, [0, 0, .03]));
    body.add(mesh(cyl(.3, .3, .08, 32), GOLD, [0, 1.3, -D - .02], null, [Math.PI / 2, 0, 0]));
    [-1, 1].forEach(sd => { const bg = new THREE.Group(); bg.position.set(sd * .5, 2.0, 0); bg.rotation.z = -sd * .55; body.add(bg); bg.add(mesh(cyl(.035, .035, .18, 12), GOLD, [0, .02, 0]), mesh(sph(.26, 32), GOLD, [0, .2, 0], [1, .75, 1]), mesh(sph(.05, 12), GOLD, [0, .4, 0])); });
    const hat = new THREE.Group(); hat.position.set(0, 2.18, 0); hat.rotation.z = .12; body.add(hat);
    hat.add(mesh(new THREE.ConeGeometry(.27, .66, 40), M('#8e5cd6'), [0, .33, 0]));
    [0, 1].forEach(k => hat.add(mesh(new THREE.TorusGeometry(.215 - k * .085, .03, 10, 40), M('#ffd54f'), [0, .16 + k * .2, 0], null, [Math.PI / 2, 0, 0])));
    hat.add(mesh(sph(.1, 20), M('#ffd54f'), [0, .7, 0]));
    const f = face({y: 1.14, zf: D + .06, gap: .2, er: .15}); body.add(f);
    const P = limbs(body, {hipX: .3, hipY: .5, legLen: .48, shX: .88, shY: 1.15, armLen: .46});
    return {root, body, parts: {hands, hr, mn, face: f, hat, ...P}, h: 2.95,
      reset: ch => { ch.parts.hr.rotation.z = 0; ch.parts.mn.rotation.z = -.95; },
      anims: {midnight: (ch, t, G) => { G.look(ch, 0); const P = ch.parts; const S = Math.sin, PI = Math.PI, ease = x => x * x * (3 - 2 * x); G.reset(ch);
        if (t < .6) { const e = ease(t / .6); P.mn.rotation.z = -.95 + .95 * e - 2 * PI * 4 * e; P.hr.rotation.z = -2 * PI * e; ch.body.position.y = .02 * Math.abs(S(PI * 24 * t)); }
        else { P.mn.rotation.z = 0; P.hr.rotation.z = 0; const k = (t - .6) / .4; ch.body.position.y = k > .45 ? .45 * S(PI * Math.min(1, (k - .45) / .55)) : 0; G.armsUp(ch, k > .45 ? S(PI * Math.min(1, (k - .45) / .55)) : 0); } }}};
  };
  C.turkey = () => {
    const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const BR = M('#8b5a2b'), LBR = M('#c98b4f'), HEAD = M('#b98763');
    body.add(mesh(sph(.72), BR, [0, 1.02, -.02], [1, .92, 1]), mesh(sph(.48), LBR, [0, .94, .4], [1, .92, .55]));
    const cols = ['#c62828', '#ef6c00', '#f9a825', '#8d6e63', '#f9a825', '#ef6c00', '#c62828'];
    const tail = new THREE.Group(); tail.position.set(0, 1.05, -.5); tail.rotation.x = -.18; body.add(tail);
    cols.forEach((c, i) => { const a = (-78 + i * 26) * Math.PI / 180; const f = new THREE.Group(); f.rotation.z = -a; f.position.z = -Math.abs(i - 3) * .02; tail.add(f);
      f.add(mesh(sph(.3, 28), M(c), [0, .9, 0], [.58, 1.55, .13])); });
    const wl = mesh(sph(.34, 28), M('#6d4423'), [-.68, 1.0, .02], [.32, .78, .62]); wl.rotation.z = -.28; const wr = wl.clone(); wr.position.x = .68; wr.rotation.z = .28; body.add(wl, wr);
    const head = new THREE.Group(); head.position.set(0, 1.78, .3); body.add(head);
    head.add(mesh(cap(.17, .2, 20), HEAD, [0, -.25, -.05], null, [.3, 0, 0]), mesh(sph(.42), HEAD));
    const f = face({y: .06, zf: .32, gap: .17, er: .145, R: .42, mouth: false}); head.add(f);
    head.add(mesh(new THREE.ConeGeometry(.11, .3, 24), M('#ffb300', {}), [0, -.1, .52], null, [Math.PI / 2, 0, 0]));
    head.add(mesh(cap(.06, .18, 12), M('#e53935'), [.11, -.3, .42], null, [0, 0, -.2]));
    const hat = new THREE.Group(); hat.position.set(0, .36, -.02); hat.rotation.x = -.14; head.add(hat);
    hat.add(mesh(cyl(.56, .56, .05, 48), M('#263238', {})), mesh(cyl(.3, .36, .58, 40), M('#37474f', {}), [0, .3, 0]), mesh(cyl(.365, .37, .13, 40), M('#1a2226'), [0, .1, 0]), mesh(new THREE.BoxGeometry(.15, .11, .03), M('#fdd835'), [0, .1, .37]));
    const P = {};
    [['l', -1], ['r', 1]].forEach(([k, sd]) => { const g = new THREE.Group(); g.position.set(sd * .26, .45, 0); const OR = M('#ff9800');
      g.add(mesh(cap(.045, .32, 10), OR, [0, -.2, 0])); [-.55, 0, .55].forEach(a => { const t = mesh(cap(.035, .16, 8), OR, [Math.sin(a) * .1, -.4, Math.cos(a) * .1 + .02]); t.rotation.order = 'YXZ'; t.rotation.set(Math.PI / 2, a, 0); g.add(t); }); body.add(g); P['leg' + k] = g; });
    return {root, body, parts: {head, tail, face: f, wl, wr, headY: 1.78, ...P}, h: 2.95,
      anims: {gobble: (ch, t, G) => { G.reset(ch); const P = ch.parts, S = Math.sin, PI = Math.PI; const w = S(PI * 6 * t); P.head.rotation.x = -.3 * Math.abs(w); P.head.position.y = P.headY + .06 * w; ch.body.position.y = .03 * Math.abs(w); P.tail.scale.setScalar(1 + .05 * S(PI * 2 * t)); },
        strut: (ch, t, G) => { G.reset(ch); const P = ch.parts, S = Math.sin, PI = Math.PI; const k = Math.min(1, S(PI * t) * 1.6); P.tail.scale.setScalar(1 + .25 * k); ch.root.rotation.y = .5 * S(2 * PI * t); ch.body.rotation.x = -.08 * k; }}};
  };
  const LEGS = (body, o = {}) => limbs(body, Object.assign({hipX: .26, hipY: .5, legLen: .48, shX: .6, shY: 1.1, armLen: .46}, o));
  const S = Math.sin, PI = Math.PI;
  // ---- New Year ----
  C.popper = () => { const {root, body} = mk(); const Y = M('#fdd835'), RD = M('#e53935');
    body.add(mesh(new THREE.ConeGeometry(.7, 1.6, 48), Y, [0, 1.3, 0]));
    [.75, 1.15, 1.55].forEach(y => { const r = .7 * (1 - (y - .5) / 1.6); body.add(mesh(tor(r + .005, .045, PI * 2, 10, 48), RD, [0, y, 0], [1, 1, 1], [PI / 2, 0, 0])); });
    body.add(mesh(tor(.7, .06, PI * 2, 10, 48), M('#ff8a65'), [0, .52, 0], null, [PI / 2, 0, 0]));
    const tas = group(body, [0, 2.08, 0]); ['#ec407a', '#ab47bc', '#29b6f6', '#ec407a', '#66bb6a'].forEach((c, i) => { const a = (i - 2) * .38; const g = group(tas, null, [0, 0, a]); g.add(mesh(cap(.035, .32, 8), M(c), [0, .2, 0])); }); tas.add(mesh(sph(.08, 16), M('#ec407a')));
    const f = face({y: 1.02, zf: .44, gap: .15, er: .13, R: .5}); body.add(f); f.rotation.x = -.2;
    const P = LEGS(body, {shX: .47, shY: 1.0}); return {root, body, parts: {face: f, tas, ...P}, h: 2.95,
      reset: ch => { ch.parts.tas.scale.setScalar(1); ch.parts.tas.rotation.y = 0; },
      anims: {pop: (ch, t, A) => { A.reset(ch); const P = ch.parts; if (t < .45) { const k = A.ease(t / .45); ch.body.scale.set(1 + .08 * k, 1 - .12 * k, 1 + .08 * k); ch.body.rotation.z = .05 * S(PI * 30 * t) * k; }
        else if (t < .75) { const k = (t - .45) / .3; ch.body.position.y = .45 * S(PI * k); P.tas.scale.setScalar(1 + .9 * S(PI * Math.min(1, k * 1.5))); P.tas.rotation.y = 6 * k; A.armsUp(ch, S(PI * k)); }
        else { const e = A.ease((t - .75) / .25); ch.root.rotation.y = 2 * PI * e; A.armsUp(ch, .4 * S(PI * e)); } }}}; };
  C.snowman = () => { const {root, body} = mk(); const SN = M('#f3f6fb');
    body.add(mesh(sph(.52), SN, [0, .8, 0], [1, .95, 1]), mesh(sph(.37), SN, [0, 1.58, 0]));
    [.95, .72].forEach(y => body.add(mesh(sph(.055, 16), M('#222'), [0, y, .5 - (.95 - y) * .1])));
    body.add(mesh(tor(.3, .09, PI * 2, 12, 36), M('#e53935'), [0, 1.28, 0], [1, 1, .9], [PI / 2, 0, 0]), mesh(box(.16, .45, .08, .03), M('#e53935'), [.2, 1.05, .3], null, [0, 0, .25]));
    const hat = group(body, [0, 1.9, 0], [0, 0, .1]); hat.add(mesh(cyl(.4, .4, .05, 40), M('#212121')), mesh(cyl(.25, .27, .45, 36), M('#212121'), [0, .24, 0]), mesh(cyl(.275, .275, .08, 36), M('#c62828'), [0, .07, 0]));
    const head = group(body, [0, 1.58, 0]); head.add(mesh(new THREE.ConeGeometry(.06, .3, 20), M('#ff8f00'), [0, -.02, .48], null, [PI / 2, 0, 0]));
    const f = face({y: 0.04, zf: .35, gap: .13, er: .1, R: .37, cheeks: true}); head.add(f); f.userData.mouth && (f.userData.mouth.position.y -= .03);
    const P = limbs(body, {hipX: .22, hipY: .35, legLen: .33, legC: '#455a64', shX: .46, shY: 1.12, armLen: .55, armR: .03, armC: '#6d4c41', handR: .07});
    return {root, body, parts: {face: f, head, hat, ...P}, h: 2.95}; };
  // ---- Valentine's ----
  C.heart = () => { const {root, body} = mk(); body.add(mesh(extr(heartShape(.6), .3, .3), M('#e53935'), [0, 1.3, 0]));
    const f = face({y: 1.38, zf: .43, gap: .2, er: .15}); body.add(f); const P = LEGS(body, {hipX: .24, hipY: .55, legLen: .52, shX: .78, shY: 1.2}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.letter = () => { const {root, body} = mk(); body.add(mesh(box(1.45, 1.0, .42, .12), M('#fff4e0'), [0, 1.2, 0]));
    [-1, 1].forEach(sd => { const L = Math.hypot(.72, .62); body.add(mesh(new THREE.BoxGeometry(L, .035, .02), M('#c9b89a'), [sd * .36, 1.39, .215], null, [0, 0, sd * Math.atan2(.62, .72)])); });
    body.add(mesh(extr(heartShape(.13), .04, .02), M('#e53935'), [0, 1.03, .23]));
    const f = face({y: 1.48, zf: .21, gap: .2, er: .12, mouth: false}); body.add(f);
    const P = LEGS(body, {hipX: .3, hipY: .72, legLen: .7, shX: .74, shY: 1.15}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  // ---- St. Patrick's ----
  C.shamrock = () => { const {root, body} = mk(); const G = M('#43a047'); [90, 210, 330].forEach(d => { const a = d * PI / 180; body.add(mesh(extr(heartShape(.33), .16, .16), G, [Math.cos(a) * .4, 1.32 + Math.sin(a) * .4, 0], null, [0, 0, a - PI / 2])); });
    body.add(mesh(cap(.05, .5, 8), M('#2e7d32'), [.12, .78, -.05], null, [0, 0, .3]));
    const f = face({y: 1.32, zf: .26, gap: .16, er: .13}); body.add(f); const P = LEGS(body, {hipX: .2, hipY: .78, legLen: .74, shX: .55, shY: 1.15, armLen: .42}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.potgold = () => { const {root, body} = mk(); const BL = M('#3b3b44');
    body.add(mesh(lathe([[0, .48], [.42, .5], [.64, .62], [.73, .88], [.7, 1.14], [.6, 1.3], [.58, 1.32]]), BL));
    body.add(mesh(tor(.6, .07, PI * 2, 12, 48), BL, [0, 1.33, 0], null, [PI / 2, 0, 0]), mesh(cyl(.58, .58, .04, 48), M('#f9a825'), [0, 1.33, 0]), mesh(sph(.5), M('#ffca28'), [0, 1.33, 0], [1, .42, 1]));
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .18 + (i % 3) * .12; body.add(mesh(cyl(.11, .11, .03, 24), M('#ffd54f'), [Math.cos(a) * r, 1.48 + (i % 2) * .04, Math.sin(a) * r * .8], null, [.5 + i * .3, i, .3])); }
    const f = face({y: .92, zf: .72, gap: .19, er: .14, R: .72}); body.add(f); const P = LEGS(body, {hipX: .3, hipY: .55, legLen: .5, shX: .7, shY: 1.0}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.lephat = () => { const {root, body} = mk(); const G = M('#2e7d32');
    body.add(mesh(cyl(.88, .88, .07, 56), G, [0, .64, 0]), mesh(cyl(.5, .56, 1.15, 48), G, [0, 1.25, 0]), mesh(cyl(.565, .57, .22, 48), M('#1b1b1b'), [0, .82, 0]));
    body.add(mesh(box(.3, .22, .05, .02), M('#fdd835'), [0, .82, .57]), mesh(box(.16, .1, .06, .01), M('#1b1b1b'), [0, .82, .58]));
    body.add(mesh(extr(heartShape(.07), .02, .01), M('#66bb6a'), [.36, 1.0, .44], null, [0, .6, 0]));
    const f = face({y: 1.32, zf: .53, gap: .17, er: .14, R: .53}); body.add(f); const P = LEGS(body, {hipX: .25, hipY: .6, legLen: .55, shX: .55, shY: 1.15}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  // ---- Easter ----
  C.bunny = () => { const {root, body} = mk(); const W = M('#f7f4f0'), PK = M('#f8bbd0');
    body.add(mesh(sph(.52), W, [0, 1.0, 0], [1, 1.08, .95]), mesh(sph(.32), M('#ffffff'), [0, .95, .3], [1, 1.1, .5]), mesh(sph(.16, 20), W, [0, .82, -.5]));
    const head = group(body, [0, 1.78, 0]); head.add(mesh(sph(.43), W));
    [-1, 1].forEach(sd => { const e = group(head, [sd * .17, .35, -.05], [0, 0, -sd * .15]); e.add(mesh(cap(.11, .5, 16), W, [0, .32, 0], [1, 1, .6]), mesh(cap(.06, .4, 12), PK, [0, .32, .05], [1, 1, .4])); });
    head.add(mesh(sph(.06, 16), M('#f06292'), [0, -.07, .43]));
    const f = face({y: .05, zf: .4, gap: .15, er: .12, R: .43}); head.add(f);
    const P = limbs(body, {hipX: .25, hipY: .55, legLen: .48, legC: '#f7f4f0', legR: .08, shoeC: '#f3e5e9', shX: .48, shY: 1.25, armLen: .38, armC: '#f7f4f0', armR: .06});
    return {root, body, parts: {face: f, head, headY: 1.78, ...P}, h: 2.95}; };
  C.basket = () => { const {root, body} = mk(); const T = M('#c8955a'), D = M('#9c6b3a');
    body.add(mesh(lathe([[0, .52], [.5, .52], [.66, .62], [.74, .9], [.8, 1.25]]), T)); [.68, .9, 1.1].forEach(y => body.add(mesh(tor(.72 + (y - .7) * .2, .025, PI * 2, 8, 48), D, [0, y, 0], null, [PI / 2, 0, 0])));
    body.add(mesh(tor(.8, .06, PI * 2, 10, 48), D, [0, 1.26, 0], null, [PI / 2, 0, 0]), mesh(tor(.72, .05, PI, 10, 40), D, [0, 1.26, 0]), mesh(cyl(.76, .76, .03, 48), M('#8bc34a'), [0, 1.22, 0]));
    [['#fff176', -.32, .1], ['#f48fb1', .05, -.15], ['#b39ddb', .34, .12], ['#80deea', .08, .32], ['#ffcc80', -.25, -.3]].forEach(([c, x, z], i) => body.add(mesh(sph(.17, 24), M(c), [x, 1.36, z], [1, 1.3, 1], [.3 * (i - 2), 0, .2 * i])));
    const f = face({y: .92, zf: .73, gap: .19, er: .14, R: .73}); body.add(f); const P = LEGS(body, {hipX: .28, hipY: .56, legLen: .52, shX: .76, shY: 1.0}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  // ---- Fourth of July ----
  C.star = () => { const {root, body} = mk(); body.add(mesh(extr(starShape(.78, .38), .22, .22), M('#1e5bc6'), [0, 1.3, 0]));
    const f = face({y: 1.34, zf: .36, gap: .17, er: .14}); body.add(f); const P = limbs(body, {hipX: .3, hipY: .62, legLen: .56}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.firecracker = () => { const {root, body} = mk(); const RD = M('#e53935'), WH = M('#fafafa');
    body.add(mesh(cyl(.4, .4, 1.3, 48), RD, [0, 1.15, 0])); [.82, 1.45].forEach(y => body.add(mesh(cyl(.405, .405, .12, 48), WH, [0, y, 0])));
    body.add(mesh(cyl(.41, .41, .16, 48), M('#1e5bc6'), [0, 1.76, 0]), mesh(cyl(.34, .38, .04, 48), M('#cfd8dc'), [0, 1.85, 0]));
    const fuse = group(body, [0, 1.86, 0]); fuse.add(mesh(cap(.03, .28, 8), M('#4e342e'), [0, .16, 0], null, [0, 0, .25]));
    const spark = group(fuse, [-.08, .34, 0]); spark.add(mesh(extr(starShape(.13, .06, 6), .03, .02), M('#ffd54f', {emissive: '#ffb300', emissiveIntensity: .6})));
    const f = face({y: 1.15, zf: .4, gap: .15, er: .13, R: .4}); body.add(f); const P = LEGS(body, {hipX: .22, hipY: .52, legLen: .5, shX: .42, shY: 1.18});
    return {root, body, parts: {face: f, fuse, spark, ...P}, h: 2.95, reset: ch => { ch.parts.fuse.scale.set(1, 1, 1); ch.parts.spark.scale.setScalar(1); ch.parts.spark.visible = true; },
      anims: {fizz: (ch, t, A) => { A.reset(ch); const P = ch.parts; if (t < .6) { const k = t / .6; ch.body.rotation.z = .05 * S(PI * 36 * t); P.fuse.scale.y = 1 - .6 * k; P.spark.scale.setScalar(1 + .6 * Math.abs(S(PI * 14 * t))); P.spark.rotation.z = 10 * t; A.look(ch, .05 * S(PI * 8 * t)); }
        else { P.spark.visible = false; P.fuse.scale.y = .4; const e = A.ease((t - .6) / .4); ch.root.rotation.y = 2 * PI * e; ch.body.position.y = .35 * S(PI * e); A.armsUp(ch, S(PI * e)); } }}}; };
  // ---- shared bits ----
  const petalGeo = (L, w, tip = .0) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(-w * 1.1, L * .25, -w * .9, L * (.95 - tip), 0, L); s.bezierCurveTo(w * .9, L * (.95 - tip), w * 1.1, L * .25, 0, 0);
    const g = new THREE.ExtrudeGeometry(s, {depth: .004, bevelEnabled: true, bevelThickness: .012, bevelSize: .008, bevelSegments: 2, curveSegments: 14}); return g; };
  const PG = {}; const petal = (L, w, tip) => PG[L + ',' + w + ',' + tip] || (PG[L + ',' + w + ',' + tip] = petalGeo(L, w, tip));
  const flower = (col, r = .16, n = 5, ctr = '#fdd835') => { const g = new THREE.Group(); const pm = M(col), pm2 = M(col); pm2.color.offsetHSL(0, 0, -.06);
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2; const pv = group(g, null, [0, 0, a]); const m = mesh(petal(r * 1.15, r * .5), i % 2 ? pm : pm2, [0, r * .12, 0], null, [-.35, 0, 0]); pv.add(m); }
    g.add(mesh(sph(r * .3, 16), M(ctr), [0, 0, r * .08], [1, 1, .6])); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; g.add(mesh(sph(r * .07, 8), M(ctr === '#212121' ? '#424242' : '#e65100'), [Math.cos(a) * r * .2, Math.sin(a) * r * .2, r * .2])); } return g; };
  const leaf = (len = .3, w = .12, col = '#43a047') => mesh(sph(.5, 20), M(col), null, [w, len, w * .35]);
  const steamG = (y) => { const g = group(null, [0, y, 0]); [-.18, .05, .25].forEach((x, i) => { const s = group(g, [x, 0, 0]); for (let k = 0; k < 8; k++) s.add(mesh(sph(.06 - k * .003, 12), M('#eceff1', {transparent: true, opacity: .8}), [.07 * S(k * .9 + i), k * .055, 0])); }); return g; };
  const cloudG = () => { const g = new THREE.Group(); [[-.25, 0, .2], [0, .1, .26], [.25, 0, .2], [.05, -.06, .2]].forEach(([x, y, r]) => g.add(mesh(sph(r, 24), M('#eef3f8'), [x, y, 0]))); const drops = []; for (let i = 0; i < 6; i++) { const d = mesh(sph(.035, 10), M('#4fc3f7'), [-.3 + i * .12, -.2, 0], [1, 1.8, 1]); g.add(d); drops.push(d); } g.userData.drops = drops; return g; };
  // a walking flower pot; top(group) builds the plant
  const potChar = (topFn, potC = '#d9774a', rimC = '#c1653c') => { const {root, body} = mk();
    body.add(mesh(lathe([[0, .52], [.4, .52], [.5, 1.12], [.5, 1.12]]), M(potC)), mesh(cyl(.56, .55, .18, 48), M(rimC), [0, 1.2, 0]), mesh(cyl(.5, .5, .03, 40), M('#5d4037'), [0, 1.28, 0]));
    const top = group(body, [0, 1.28, 0]); topFn(top); const sprouts = [-1, 1].map(sd => { const c = top.clone(); c.position.set(sd * .3, 1.28, -.08); c.rotation.z = -sd * .35; c.scale.setScalar(.001); c.visible = false; body.add(c); return c; });
    const f = face({y: .86, zf: .47, gap: .16, er: .13, R: .47}); body.add(f); f.rotation.x = .08;
    const cloud = cloudG(); cloud.position.set(0, 2.85, .2); body.add(cloud); cloud.visible = false;
    const P = limbs(body, {hipX: .22, hipY: .54, legLen: .5, shX: .48, shY: .95, armLen: .44});
    return {root, body, parts: {face: f, top, cloud, sprouts, ...P}, h: 2.95,
      reset: ch => { ch.parts.top.scale.setScalar(1); ch.parts.cloud.visible = false; ch.parts.sprouts.forEach(s => { s.visible = !!ch.grown; s.scale.setScalar(ch.grown ? .6 : .001); }); const op = ch.parts.top.userData.open; if (op) op(.65); },
      anims: {water: (ch, t, A) => { A.reset(ch); const P = ch.parts, c = P.cloud; const vis = t > .05 && t < .8; c.visible = vis; c.scale.setScalar(Math.min(1, (t - .05) / .1, (.8 - t) / .1));
          c.userData.drops.forEach((d, i) => { const f = (t * 5 + i * .37) % 1; d.position.y = -.2 - f * .75; d.visible = t < .7; });
          A.sit(ch, A.ease(Math.min(1, t / .15, (1 - t) / .12))); A.look(ch, 0); P.face.userData.eyes.forEach(e => e.userData.pupil.position.y = .02 * Math.min(1, t * 5));
          if (t > .72) { const k = S(PI * (t - .72) / .28); A.armsUp(ch, k); P.top.scale.setScalar(1 + .15 * k); } const op = P.top.userData.open; if (op) op(.65 + .45 * A.ease(Math.min(1, Math.max(0, (t - .3) / .5)))); },
        bloom: (ch, t, A) => { A.reset(ch); const P = ch.parts; if (t < .45) { const k = t / .45; ch.body.scale.set(1 + .05 * k, 1 - .08 * k, 1); ch.body.rotation.z = .03 * S(PI * 30 * t) * k; P.top.scale.setScalar(1 - .1 * k); }
          else { const k = (t - .45) / .55; const b = 1 + .45 * S(PI * Math.min(1, k * 1.3)); P.top.scale.setScalar(Math.max(1, b)); const op = P.top.userData.open; if (op) op(.65 + .45 * S(PI * Math.min(1, k * 1.2))); P.sprouts.forEach((s, i) => { const g = Math.max(0, Math.min(1, (k - .1 - i * .12) / .3)); s.visible = g > .01; s.scale.setScalar(Math.max(.001, .6 * (g < 1 ? A.ease(g) * 1.15 : 1))); }); A.armsUp(ch, S(PI * k)); ch.body.position.y = .18 * Math.abs(S(PI * 2 * k)); } }}}; };
  const P_ = {
    tulip: (g) => { g.add(mesh(cap(.03, .7, 8), M('#2e7d32'), [0, .38, 0])); [-1, 1].forEach(sd => { const l = leaf(.36, .14); l.position.set(sd * .12, .3, 0); l.rotation.z = -sd * .45; g.add(l); });
      const h = group(g, [0, .74, 0]); [['#ec407a', 0, .1, 1], ['#f06292', PI / 3, .16, .92]].forEach(([c, o, tilt, s]) => { for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + o; const pv = group(h, [Math.cos(a) * .03, 0, Math.sin(a) * .03], [0, PI / 2 - a, 0]); pv.add(mesh(petal(.36 * s, .15 * s, .25), M(c), null, null, [tilt, 0, 0])); } }); h.add(mesh(sph(.07, 12), M('#fdd835'), [0, .08, 0])); },
    rose: (g) => { g.add(mesh(cap(.035, .7, 8), M('#2e7d32'), [0, .38, 0])); [-1, 1].forEach(sd => { const l = leaf(.24, .14); l.position.set(sd * .14, .4 - sd * .08, 0); l.rotation.z = -sd * .9; g.add(l); });
      const h = group(g, [0, .86, 0]); h.add(mesh(sph(.08, 20), M('#b71c1c'), [0, .06, 0], [1, 1.4, 1])); const pets = [];
      [[3, .02, .12, '#b71c1c', 0], [5, .05, .17, '#d32f2f', .6], [7, .08, .22, '#e53935', .2]].forEach(([n, r, s, c, o], ring) => { const mm = M(c, {side: THREE.DoubleSide}); const pg = new THREE.SphereGeometry(s, 20, 14, PI / 2 - .75, 1.5, .25, 1.35); pg.translate(0, -s * .02, -s); for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + o; const pv = group(h, [Math.cos(a) * r, -.05 * ring, Math.sin(a) * r], [0, PI / 2 - a, 0]); pv.add(mesh(pg, mm)); pets.push({pv, ring}); } });
      h.scale.setScalar(1.3); h.rotation.x = .75; g.userData.open = (k) => pets.forEach(({pv, ring}) => { pv.rotation.x = [.05, .3, .7][ring] + [.2, .45, .75][ring] * k; pv.scale.setScalar(1 + .3 * k); }); g.userData.open(.65); },
    poppy: (g) => { [[-.2, .55, -.3], [.05, .7, .1], [.25, .5, .35]].forEach(([x, h, a]) => { g.add(mesh(cap(.022, h, 8), M('#558b2f'), [x * .5, h / 2, 0], null, [0, 0, -a * .5])); const fl = flower('#e53935', .17, 5, '#212121'); fl.position.set(x + Math.sin(a * .5) * .2 * -1 + x * .2, h + .05, .05); fl.rotation.x = -.35; g.add(fl); }); },
    violet: (g) => { for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; const l = mesh(sph(.16, 18), M('#388e3c'), [Math.cos(a) * .28, .08, Math.sin(a) * .28], [1, .4, 1.2], [0, -a, .3]); g.add(l); }
      [[0, .3, .05], [-.2, .24, .12], [.2, .25, .1], [.05, .22, -.18]].forEach(([x, y, z]) => { const f = flower('#8e24aa', .11, 5, '#fdd835'); f.position.set(x, y, z); f.rotation.x = -.6; g.add(f); }); },
    orchid: (g) => { [-1, 1].forEach(sd => { const l = leaf(.4, .16, '#2e7d32'); l.position.set(sd * .18, .1, .05); l.rotation.set(-.2, 0, -sd * 1.2); g.add(l); });
      const stem = group(g, [0, 0, 0]); for (let i = 0; i < 6; i++) stem.add(mesh(cap(.02, .14, 6), M('#6d4c41'), [.02 * i * i * .4, .1 + i * .13, 0], null, [0, 0, -.1 * i]));
      [[.08, .55], [.18, .72], [.32, .85], [.48, .9]].forEach(([x, y], i) => { const f = flower(i % 2 ? '#f8bbd0' : '#f48fb1', .13, 5, '#ad1457'); f.position.set(x, y, .06); f.rotation.x = -.2; g.add(f); }); },
    spider: (g) => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .32; const l = group(g, [0, .05, 0], [0, i * 2.4, 0]); l.rotation.z = .25 + (i % 3) * .3; l.rotation.order = 'YZX'; l.add(mesh(cap(.04, .45, 8), M(i % 2 ? '#7cb342' : '#9ccc65'), [0, .3, 0], [1.6, 1, .5])); } },
    cactus: (g) => { const G = M('#43a047'); g.add(mesh(cap(.2, .55, 20), G, [0, .45, 0])); [[-1, .45, .3], [1, .35, .25]].forEach(([sd, y, l]) => { const a = group(g, [sd * .2, y, 0]); a.add(mesh(cap(.09, .12, 12), G, [sd * .1, 0, 0], null, [0, 0, PI / 2]), mesh(cap(.09, l, 12), G, [sd * .2, l / 2, 0])); });
      const f = flower('#ec407a', .12, 6, '#fff176'); f.position.set(0, .9, .02); g.add(f); },
  };
  Object.keys(P_).forEach(k => { C['plant_' + k] = () => potChar(P_[k], k === 'rose' || k === 'tulip' ? '#f48fb1' : k === 'poppy' ? '#9e9e9e' : '#d9774a', k === 'rose' || k === 'tulip' ? '#ec407a' : k === 'poppy' ? '#757575' : '#c1653c'); });
  // ---- Mother's Day ----
  C.bouquet = () => { const {root, body} = mk(); body.add(mesh(new THREE.ConeGeometry(.6, 1.25, 40, 1, true), M('#f8bbd0', {side: THREE.DoubleSide}), [0, 1.18, 0], null, [PI, 0, 0]));
    const bow = group(body, [0, .78, .25]); bow.add(mesh(sph(.07, 14), M('#e91e63')), mesh(sph(.12, 16), M('#e91e63'), [-.13, 0, 0], [1, .6, .5]), mesh(sph(.12, 16), M('#e91e63'), [.13, 0, 0], [1, .6, .5]));
    const top = group(body, [0, 1.8, 0]); for (let i = 0; i < 6; i++) { const l = leaf(.22, .12); const a = i / 6 * PI * 2; l.position.set(Math.cos(a) * .4, 0, Math.sin(a) * .4); l.rotation.set(Math.sin(a) * .8, 0, -Math.cos(a) * .8); top.add(l); }
    [['#fdd835', 0, .2, .15], ['#ab47bc', -.28, .1, .12], ['#f06292', .28, .1, .12], ['#fdd835', -.15, .12, -.25], ['#ab47bc', .18, .15, -.2], ['#f06292', 0, .05, .38], ['#fdd835', -.36, .02, .3], ['#ab47bc', .38, .02, .3]].forEach(([c, x, y, z]) => { const f = flower(c, .15, 5, c === '#fdd835' ? '#ff8f00' : '#fff59d'); f.position.set(x, y, z); f.lookAt(x * 3, 2, z * 3 + 2); top.add(f); });
    const f = face({y: 1.32, zf: .35, gap: .14, er: .12, R: .38}); body.add(f); f.rotation.x = .2;
    const P = LEGS(body, {hipX: .12, hipY: .62, legLen: .6, shX: .4, shY: 1.25, armLen: .44}); return {root, body, parts: {face: f, top, ...P}, h: 2.95}; };
  C.teacup = () => { const {root, body} = mk(); const W = M('#fbfbfd', {side: THREE.DoubleSide});
    body.add(mesh(cyl(.85, .7, .07, 56), M('#bbdefb'), [0, .6, 0]), mesh(lathe([[0, .64], [.3, .64], [.56, .8], [.7, 1.1], [.74, 1.4]], 56), W), mesh(cyl(.7, .7, .02, 48), M('#8d5524'), [0, 1.3, 0]));
    body.add(mesh(tor(.74, .03, PI * 2, 8, 56), M('#64b5f6'), [0, 1.4, 0], null, [PI / 2, 0, 0]), mesh(tor(.705, .035, PI * 2, 8, 56), M('#1e88e5'), [0, 1.18, 0], null, [PI / 2, 0, 0]), mesh(tor(.2, .05, PI * 1.4, 10, 24), W, [.74, 1.05, 0], null, [0, 0, -PI * .7]));
    const steam = steamG(1.5); body.add(steam); const f = face({y: .98, zf: .66, gap: .17, er: .13, R: .66}); body.add(f);
    const P = LEGS(body, {hipX: .24, hipY: .58, legLen: .55, shX: .64, shY: 1.0}); return mugAnims({root, body, parts: {face: f, steam, ...P}, h: 2.95}); };
  const mugAnims = (ch) => Object.assign(ch, {reset: c => { c.parts.steam.scale.setScalar(1); c.parts.steam.position.y = c.parts.steam.userData.y0 ?? (c.parts.steam.userData.y0 = c.parts.steam.position.y); },
    anims: {sip: (c, t, A) => { A.reset(c); const k = Math.min(1, S(PI * t) * 2); c.body.rotation.x = -.22 * k; c.body.position.y = .04 * S(PI * 6 * t) * k; c.parts.steam.scale.setScalar(1 + .5 * k); c.parts.steam.position.y += .15 * ((t * 3) % 1); A.armsUp(c, .5 * k, .1 * S(PI * 6 * t)); }}});
  C.gift = () => { const {root, body} = mk(); const PKc = M('#f48fb1'), Y = M('#fdd835');
    body.add(mesh(box(1.1, .9, 1.0, .06), PKc, [0, 1.0, 0]), mesh(box(.2, .92, 1.02, .02), Y, [0, 1.0, 0]), mesh(box(1.12, .92, .2, .02), Y, [0, 1.0, 0]));
    const lid = group(body, [0, 1.48, 0]); lid.add(mesh(box(1.2, .22, 1.1, .05), PKc), mesh(box(.21, .24, 1.12, .02), Y), mesh(box(1.22, .24, .21, .02), Y));
    [-1, 1].forEach(sd => lid.add(mesh(tor(.15, .05, PI * 2, 10, 24), Y, [sd * .16, .25, 0], [1, .8, 1], [0, 0, sd * .5]))); lid.add(mesh(sph(.08, 16), Y, [0, .2, 0]));
    const f = face({y: .95, zf: .52, gap: .25, er: .13}); body.add(f); f.position.x = 0;
    const P = LEGS(body, {hipX: .28, hipY: .56, legLen: .52, shX: .6, shY: 1.08}); return {root, body, parts: {face: f, lid, ...P}, h: 2.95, reset: ch => { ch.parts.lid.position.set(0, 1.48, 0); ch.parts.lid.rotation.set(0, 0, 0); },
      anims: {open: (ch, t, A) => { A.reset(ch); const P = ch.parts; if (t < .3) { const k = t / .3; ch.body.scale.set(1 + .05 * k, 1 - .07 * k, 1); ch.body.rotation.z = .04 * S(PI * 26 * t); }
        else { const k = Math.min(1, (t - .3) / .25), back = t > .8 ? A.ease((t - .8) / .2) : 0; const u = k * (1 - back); P.lid.position.y = 1.48 + .75 * S(PI / 2 * u) ; P.lid.position.x = .25 * u; P.lid.rotation.z = -.5 * u; A.armsUp(ch, u); ch.body.position.y = .12 * Math.abs(S(PI * 4 * t)) * u; } }}}; };
  // ---- Memorial Day ----
  C.drum = () => { const {root, body} = mk(); const RD = M('#d32f2f'), GD = M('#fbc02d'), WH = M('#f5f5f5');
    body.add(mesh(cyl(.62, .62, .8, 56), RD, [0, 1.05, 0]), mesh(cyl(.6, .6, .03, 56), WH, [0, 1.46, 0])); [.65, 1.45].forEach(y => body.add(mesh(tor(.63, .045, PI * 2, 10, 56), GD, [0, y, 0], null, [PI / 2, 0, 0])));
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, sd = i % 2 ? 1 : -1; const m = mesh(cyl(.018, .018, .86, 6), WH, [Math.sin(a) * .63, 1.05, Math.cos(a) * .63], null, [0, a, sd * .45]); body.add(m); }
    const f = face({y: 1.08, zf: .64, gap: .18, er: .13, R: .64}); body.add(f);
    const P = LEGS(body, {hipX: .26, hipY: .62, legLen: .58, shX: .66, shY: 1.3, armLen: .42});
    const sticks = []; ['arml', 'armr'].forEach(k => { const s = mesh(cap(.025, .5, 8), M('#bcaaa4'), [0, -P.arml.userData.len - .05, .25], null, [PI / 2 - .3, 0, 0]); s.add(mesh(sph(.045, 10), M('#d7ccc8'), [0, .28, 0])); P[k].add(s); sticks.push(s); });
    return {root, body, parts: {face: f, ...P}, h: 2.95,
      anims: {drum: (ch, t, A) => { A.reset(ch); const P = ch.parts; const w = S(PI * 16 * t); P.arml.rotation.set(-1.0 + .4 * w, 0, -.35); P.armr.rotation.set(-1.0 - .4 * w, 0, .35); ch.body.position.y = .05 * Math.abs(S(PI * 8 * t)); A.look(ch, .03 * S(PI * 4 * t)); }}}; };
  // ---- Father's Day ----
  C.tie = () => { const {root, body} = mk(); const NV = M('#283593'), Y = M('#fdd835');
    const sh = new THREE.Shape(); sh.moveTo(-.13, .55); sh.lineTo(.13, .55); sh.lineTo(.36, -.55); sh.lineTo(0, -.85); sh.lineTo(-.36, -.55); sh.closePath();
    const blade = mesh(extr(sh, .12, .12), NV, [0, 1.25, 0]); body.add(blade); body.add(mesh(box(.42, .3, .32, .08), NV, [0, 1.95, 0]));
    [-1, 1].forEach(sd => body.add(mesh(box(.42, .28, .08, .03), M('#fafafa'), [sd * .27, 2.05, .02], null, [0, 0, -sd * .7])));
    [[-.1, 1.5], [.12, 1.3], [-.15, 1.05], [.15, .85], [0, .65]].forEach(([x, y]) => body.add(mesh(sph(.05, 12), Y, [x, y, .25], [1, 1, .4])));
    const f = face({y: 1.28, zf: .25, gap: .14, er: .12}); body.add(f); const P = LEGS(body, {hipX: .15, hipY: .55, legLen: .52, shX: .3, shY: 1.55, armLen: .45}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.mug = () => { const {root, body} = mk(); const T = M('#26a69a');
    body.add(mesh(cyl(.55, .52, 1.0, 48), T, [0, 1.05, 0]), mesh(cyl(.5, .5, .02, 40), M('#4e342e'), [0, 1.53, 0]), mesh(tor(.53, .04, PI * 2, 8, 48), T, [0, 1.55, 0], null, [PI / 2, 0, 0]), mesh(tor(.26, .07, PI * 1.3, 12, 24), T, [.56, 1.08, 0], null, [0, 0, -PI * .65]));
    body.add(mesh(extr(heartShape(.09), .03, .02), M('#ef5350'), [0, .78, .55]));
    const steam = steamG(1.68); body.add(steam); const f = face({y: 1.12, zf: .55, gap: .17, er: .13, R: .55}); body.add(f);
    const P = LEGS(body, {hipX: .24, hipY: .58, legLen: .55, shX: .55, shY: 1.15}); P.armr.visible = false; return mugAnims({root, body, parts: {face: f, steam, ...P}, h: 2.95}); };
  C.grill = () => { const {root, body} = mk(); const BK = M('#37383f'), DK = M('#202126');
    body.add(mesh(new THREE.SphereGeometry(.62, 48, 24, 0, PI * 2, PI / 2, PI / 2), BK, [0, 1.15, 0]), mesh(tor(.62, .04, PI * 2, 8, 48), DK, [0, 1.15, 0], null, [PI / 2, 0, 0]));
    const lid = group(body, [0, 1.15, 0]); lid.add(mesh(new THREE.SphereGeometry(.63, 48, 24, 0, PI * 2, 0, PI / 2), BK), mesh(cyl(.05, .05, .1, 12), M('#9e9e9e'), [0, .66, 0]), mesh(box(.3, .08, .1, .03), M('#795548'), [0, .74, 0]));
    const smoke = group(body, [0, 1.9, 0]); for (let i = 0; i < 5; i++) smoke.add(mesh(sph(.09 + i * .015, 14), M('#cfd8dc', {transparent: true, opacity: .8}), [S(i * 1.7) * .15, i * .13, 0]));
    const f = face({y: .92, zf: .6, gap: .17, er: .13, R: .6}); body.add(f); f.rotation.x = .25;
    const P = LEGS(body, {hipX: .26, hipY: .6, legLen: .56, shX: .62, shY: 1.0}); return {root, body, parts: {face: f, lid, smoke, ...P}, h: 2.95,
      reset: ch => { ch.parts.lid.rotation.set(0, 0, 0); ch.parts.lid.position.set(0, 1.15, 0); ch.parts.smoke.visible = false; },
      anims: {sizzle: (ch, t, A) => { A.reset(ch); const P = ch.parts; const k = Math.min(1, S(PI * t) * 2.2); P.lid.position.set(0, 1.15 + .15 * k, -.15 * k); P.lid.rotation.x = -.7 * k; P.smoke.visible = k > .3; P.smoke.position.y = 1.7 + .5 * ((t * 3) % 1); P.smoke.scale.setScalar(.6 + .6 * ((t * 3) % 1)); A.armsUp(ch, .6 * k, .15 * S(PI * 10 * t)); ch.body.position.y = .06 * Math.abs(S(PI * 8 * t)) * k; }}}; };
  C.toolbox = () => { const {root, body} = mk(); const RD = M('#e53935');
    body.add(mesh(box(1.3, .72, .7, .06), RD, [0, .98, 0]), mesh(box(1.34, .16, .74, .04), M('#c62828'), [0, 1.36, 0]), mesh(tor(.28, .05, PI, 8, 24), M('#424242'), [0, 1.44, 0]));
    const wr = group(body, [-.35, 1.45, 0], [0, 0, .35]); wr.add(mesh(cap(.04, .45, 8), M('#9e9e9e'), [0, .25, 0]), mesh(tor(.08, .035, PI * 1.5, 8, 16), M('#9e9e9e'), [0, .55, 0]));
    const sd = group(body, [.38, 1.45, 0], [0, 0, -.25]); sd.add(mesh(cyl(.06, .07, .25, 16), M('#fbc02d'), [0, .33, 0]), mesh(cyl(.02, .02, .25, 8), M('#bdbdbd'), [0, .12, 0]));
    body.add(mesh(box(.14, .1, .06, .02), M('#bdbdbd'), [0, 1.3, .38]));
    const f = face({y: .96, zf: .36, gap: .2, er: .13}); body.add(f);
    const P = LEGS(body, {hipX: .3, hipY: .64, legLen: .6, shX: .68, shY: 1.05});
    const ham = group(P.armr, [0, -P.armr.userData.len - .05, .05], [PI / 2, 0, 0]); ham.add(mesh(cyl(.03, .03, .45, 8), M('#8d6e63'), [0, .2, 0]), mesh(box(.28, .1, .1, .02), M('#757575'), [0, .44, 0])); ham.visible = false;
    return {root, body, parts: {face: f, ham, ...P}, h: 2.95, reset: ch => { ch.parts.ham.visible = false; },
      anims: {fix: (ch, t, A) => { A.reset(ch); const P = ch.parts; P.ham.visible = true; const w = Math.abs(S(PI * 8 * t)); P.armr.rotation.set(-1.9 + 1.0 * w, 0, .25); ch.body.position.y = .03 * w; ch.body.rotation.z = .03 * w; if (t > .85) { P.ham.visible = false; } }}}; };
  // ---- Labor Day ----
  C.hardhat = () => { const {root, body} = mk(); const Y = M('#fbc02d');
    body.add(mesh(sph(.55), M('#f2c79b'), [0, 1.25, 0], [1, .95, .95]));
    const hat = group(body, [0, 1.42, 0], [-.05, 0, 0]); hat.add(mesh(new THREE.SphereGeometry(.6, 48, 24, 0, PI * 2, 0, PI / 2), Y), mesh(cyl(.72, .74, .05, 48), Y, [0, 0, .08], [1, 1, 1.12]), mesh(box(.14, .2, 1.0, .06), M('#f9a825'), [0, .52, 0]));
    const f = face({y: 1.15, zf: .52, gap: .17, er: .14, R: .55}); body.add(f);
    const P = LEGS(body, {hipX: .22, hipY: .78, legLen: .74, shX: .5, shY: 1.08, armLen: .42}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.lunchbox = () => { const {root, body} = mk(); const B = M('#1e88e5');
    body.add(mesh(box(1.2, .72, .62, .08), B, [0, .98, 0]), mesh(new THREE.CylinderGeometry(.31, .31, 1.18, 40, 1, false, 0, PI), M('#42a5f5'), [0, 1.33, 0], [1, .9, 1], [0, 0, PI / 2]));
    body.add(mesh(tor(.22, .045, PI, 8, 24), M('#424242'), [0, 1.62, 0])); [-1, 1].forEach(sd => body.add(mesh(box(.1, .16, .06, .02), M('#cfd8dc'), [sd * .4, 1.3, .32])));
    const f = face({y: .96, zf: .32, gap: .18, er: .13}); body.add(f); const P = LEGS(body, {hipX: .3, hipY: .64, legLen: .6, shX: .64, shY: 1.05}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.sun = () => { const {root, body} = mk(); body.add(mesh(sph(.55), M('#fdd835'), [0, 1.42, 0]));
    const rays = group(body, [0, 1.42, 0]); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; rays.add(mesh(new THREE.ConeGeometry(.1, .3, 16), M(i % 2 ? '#ffb300' : '#ffca28'), [Math.cos(a) * .7, Math.sin(a) * .7, 0], [1, 1, .6], [0, 0, a - PI / 2])); }
    const gl = group(body, [0, 1.5, .5]); [-1, 1].forEach(sd => gl.add(mesh(box(.3, .2, .06, .05), M('#111'), [sd * .17, 0, 0]))); gl.add(mesh(box(.12, .04, .04, .01), M('#111'), [0, .05, 0]));
    const f = face({y: 1.42, zf: .52, gap: .17, er: .13, R: .55, eyes: false, brows: false}); body.add(f);
    const P = LEGS(body, {hipX: .22, hipY: .9, legLen: .86, shX: .6, shY: 1.25, armLen: .42}); return {root, body, parts: {face: f, rays, ...P}, h: 2.95, reset: ch => { ch.parts.rays.rotation.z = 0; ch.parts.rays.scale.setScalar(1); },
      anims: {shine: (ch, t, A) => { A.reset(ch); const k = Math.min(1, S(PI * t) * 2); ch.parts.rays.rotation.z = -PI / 6 * 2 * t; ch.parts.rays.scale.setScalar(1 + .25 * k * Math.abs(S(PI * 4 * t))); A.armsUp(ch, k, .2 * S(PI * 8 * t)); ch.body.position.y = .15 * Math.abs(S(PI * 3 * t)) * k; }}}; };
  // ---- Halloween / Thanksgiving ----
  const pumpkinBody = (body, y, carve) => { const OR = M('#fb8c00'); body.add(mesh(sph(.56), OR, [0, y, 0], [1, .97, 1])); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; body.add(mesh(sph(.32, 28), i % 2 ? OR : M('#f57c00'), [Math.sin(a) * .4, y, Math.cos(a) * .4], [1, 1.68, .95], [0, a, 0])); }
    body.add(mesh(cyl(.06, .09, .25, 12), M('#558b2f'), [0, y + .62, 0], null, [0, 0, .25])); };
  C.jack = () => { const {root, body} = mk(); const y = 1.2; pumpkinBody(body, y);
    const CV = M('#3e2723', {emissive: '#000000'}); const tri = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(0, h / 2); s.closePath(); return s; };
    const faceG = group(body, [0, y, .68]); const carved = [];
    [-1, 1].forEach(sd => { const e = mesh(extr(tri(.26, .24), .03, .015), CV, [sd * .2, .12, 0], null, [-.15, sd * .3, 0]); faceG.add(e); carved.push(e); });
    const n = mesh(extr(tri(.12, .1), .03, .015), CV, [0, -.02, .03]); faceG.add(n); carved.push(n);
    const ms = new THREE.Shape(); ms.moveTo(-.33, .02); [[-.22, -.08], [-.16, 0], [-.08, -.1], [0, -.02], [.08, -.1], [.16, 0], [.22, -.08], [.33, .02], [.22, -.2], [-.22, -.2]].forEach(([a, b]) => ms.lineTo(a, b)); ms.closePath();
    const mo = mesh(extr(ms, .03, .015), CV, [0, -.18, -.02], null, [.2, 0, 0]); faceG.add(mo); carved.push(mo);
    const P = LEGS(body, {hipX: .25, hipY: .65, legLen: .6, shX: .78, shY: 1.15}); return {root, body, parts: {carved, ...P}, h: 2.95,
      reset: ch => ch.parts.carved.forEach(m => { m.material.color.set('#3e2723'); m.material.emissive.set('#000000'); }),
      anims: {glow: (ch, t, A) => { A.reset(ch); const k = Math.min(1, S(PI * t) * 2.5) * (.75 + .25 * S(PI * 14 * t)); ch.parts.carved.forEach(m => { m.material.color.set('#ffd54f'); m.material.emissive.setRGB(1 * k, .6 * k, .1 * k); m.material.color.lerpColors(new THREE.Color('#3e2723'), new THREE.Color('#ffe082'), k); });
        ch.body.position.y = t < .3 ? .25 * S(PI * t / .3) : 0; A.armsUp(ch, .5 * Math.min(1, S(PI * t) * 2), .2 * S(PI * 8 * t)); }}}; };
  C.pumpkin = () => { const {root, body} = mk(); const y = 1.2; pumpkinBody(body, y); const l = leaf(.18, .16, '#689f38'); l.position.set(.15, y + .64, 0); l.rotation.z = -1.1; body.add(l);
    const f = face({y: y, zf: .68, gap: .18, er: .14, R: .7}); body.add(f); const P = LEGS(body, {hipX: .25, hipY: .65, legLen: .6, shX: .78, shY: 1.15}); return {root, body, parts: {face: f, ...P}, h: 2.95}; };
  C.scarecrow = () => { const {root, body} = mk(); const RD = M('#c62828'), ST = M('#f2c94c');
    body.add(mesh(cyl(.36, .42, .9, 32), RD, [0, 1.2, 0])); for (let i = 0; i < 3; i++) body.add(mesh(cyl(.37 + i * .02, .37 + i * .02, .04, 32), M('#7f1d1d'), [0, .9 + i * .25, 0]));
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; body.add(mesh(new THREE.BoxGeometry(.04, .9, .04), M('#7f1d1d'), [Math.sin(a) * .39, 1.2, Math.cos(a) * .39], null, [0, a, 0])); }
    body.add(mesh(cyl(.43, .43, .1, 32), M('#8d6e63'), [0, .78, 0]));
    for (let i = 0; i < 7; i++) body.add(mesh(new THREE.ConeGeometry(.04, .2, 6), ST, [-.15 + i * .05, 1.66, .2 - Math.abs(i - 3) * .03]));
    const head = group(body, [0, 1.92, 0]); head.add(mesh(sph(.36), M('#d7b98e')));
    const hat = group(head, [0, .26, 0], [-.1, 0, .12]); hat.add(mesh(cyl(.6, .6, .04, 40), M('#8d6e63')), mesh(cyl(.26, .32, .32, 32), M('#795548'), [0, .17, 0]), mesh(cyl(.325, .325, .06, 32), M('#4e342e'), [0, .05, 0]));
    const f = face({y: -.04, zf: .35, gap: .13, er: .11, R: .36}); head.add(f);
    const P = limbs(body, {hipX: .18, hipY: .78, legLen: .74, legR: .08, legC: '#1e5bb8', shoeC: '#5d4037', shX: .4, shY: 1.55, armLen: .62, armR: .07, armC: '#c62828', handC: '#f2c94c', handR: .11, armA: 1.35});
    return {root, body, parts: {face: f, head, headY: 1.92, ...P}, h: 2.95}; };
  // ---- Christmas ----
  C.tree = () => { const {root, body} = mk(); const G = M('#2e7d32');
    [[.82, .8, .95], [.64, .7, 1.42], [.46, .6, 1.85]].forEach(([r, h, y]) => body.add(mesh(new THREE.ConeGeometry(r, h, 40), G, [0, y, 0])));
    body.add(mesh(cyl(.13, .15, .2, 16), M('#6d4c41'), [0, .52, 0]));
    const star = mesh(extr(starShape(.2, .09), .05, .04), M('#fdd835', {emissive: '#ffb300', emissiveIntensity: .2}), [0, 2.25, 0]); body.add(star);
    const orn = [], extra = []; const cols = ['#e53935', '#fdd835', '#1e88e5', '#ab47bc', '#fb8c00'];
    const onCone = ([r, h, y], a, f, list, i) => { const yy = y - h / 2 + h * f, rr = r * (1 - f) + .03; const m = mesh(sph(.07, 16), M(cols[i % 5], {emissive: '#000000'}), [Math.sin(a) * rr, yy, Math.cos(a) * rr]); body.add(m); list.push(m); };
    [[0, .82, .8, .95, .15], [.9, .82, .8, .95, .2], [-.9, .82, .8, .95, .2], [.5, .64, .7, 1.42, .2], [-.5, .64, .7, 1.42, .25], [0, .46, .6, 1.85, .3]].forEach(([a, r, h, y, f], i) => onCone([r, h, y], a, f, orn, i));
    [[.4, .82, .8, .95, .25], [-.45, .82, .8, .95, .3], [0, .64, .7, 1.42, .3], [.6, .46, .6, 1.85, .3], [-.6, .46, .6, 1.85, .3], [1.3, .82, .8, .95, .2], [-1.3, .82, .8, .95, .2]].forEach(([a, r, h, y, f], i) => onCone([r, h, y], a, f, extra, i + 2));
    body.add(mesh(tor(.62, .025, PI * 1.1, 8, 40), M('#fdd835'), [0, 1.18, .02], [1, 1, 1], [PI / 2 - .25, 0, -.35]), mesh(tor(.45, .025, PI * 1.1, 8, 40), M('#fdd835'), [0, 1.6, .02], null, [PI / 2 - .25, 0, .3]));
    const f = face({y: .92, zf: .42, gap: .15, er: .12, R: .45}); body.add(f); f.rotation.x = -.42;
    const P = limbs(body, {hipX: .22, hipY: .55, legLen: .5, legC: '#c62828', shoeC: '#212121', shX: .7, shY: .85, armLen: .4, armC: '#2e7d32'});
    return {root, body, parts: {face: f, orn, extra, star, ...P}, h: 2.95,
      reset: ch => { ch.parts.extra.forEach(m => { m.visible = !!ch.grown; m.scale.setScalar(1); }); ch.parts.orn.forEach(m => m.material.emissive.set('#000000')); ch.parts.star.scale.setScalar(1); },
      anims: {twinkle: (ch, t, A) => { A.reset(ch); ch.parts.orn.forEach((m, i) => { const on = Math.floor(t * 10 + i) % 2; m.material.emissive.set(on ? m.material.color : '#000000'); }); ch.parts.star.scale.setScalar(1 + .3 * Math.abs(S(PI * 6 * t))); ch.parts.star.rotation.y = 0; A.armsUp(ch, .6 * Math.min(1, S(PI * t) * 2), .15 * S(PI * 8 * t)); },
        decorate: (ch, t, A) => { A.reset(ch); const P = ch.parts; if (t < .35) { const k = t / .35; ch.body.scale.set(1 + .04 * k, 1 - .06 * k, 1); ch.body.rotation.z = .03 * S(PI * 30 * t) * k; }
          else { P.extra.forEach((m, i) => { const st = .35 + i * .04; const k = Math.max(0, Math.min(1, (t - st) / .1)), out = 1; m.visible = k > 0; m.scale.setScalar((k < 1 ? k * 1.3 : 1) * out); }); A.armsUp(ch, Math.min(1, S(PI * (t - .35) / .65) * 1.5)); ch.body.position.y = .1 * Math.abs(S(PI * 4 * t)); } }}}; };
  // ================= non-walking creatures =================
  const BIRDS = {cardinal: {b: '#d32f2f', h: '#d32f2f', belly: '#ef9a9a', w: '#b71c1c', t: '#b71c1c', beak: '#ff9800', crest: true, mask: true},
    bluebird: {b: '#1e6fd9', h: '#1e6fd9', belly: '#ff8a50', w: '#1559b5', t: '#1559b5', beak: '#37474f'},
    chickadee: {b: '#a0a4a8', h: '#f5f5f5', cap: '#212121', bib: true, belly: '#f3e2cc', w: '#7d8287', t: '#6d7277', beak: '#37474f'},
    goldfinch: {b: '#fdd835', h: '#fdd835', cap: '#212121', belly: '#fff176', w: '#212121', t: '#212121', beak: '#ff9800', bars: true},
    chick: {b: '#ffe066', h: '#ffe066', belly: '#fff3a0', w: '#ffd43b', t: '#ffd43b', beak: '#ff9800', tuft: true, small: true},
    eagle: {b: '#5d4037', h: '#fafafa', belly: '#6d4c41', w: '#4e342e', t: '#fafafa', beak: '#fbc02d', big: true}};
  const bird = (kind) => { const K = BIRDS[kind]; const {root, body} = mk(); const s = K.small ? .82 : 1;
    const bd = group(body, [0, 0, 0]); bd.scale.setScalar(s);
    bd.add(mesh(sph(.8), M(K.b), [0, 1.08, -.05], [1, .95, 1.12]), mesh(sph(.62), M(K.belly), [0, 1.0, .3], [1, 1, .55]));
    const head = group(bd, [0, 1.85, .32]); head.add(mesh(sph(.55), M(K.h)));
    if (K.cap) head.add(mesh(new THREE.SphereGeometry(.565, 40, 20, 0, PI * 2, 0, PI * .42), M(K.cap)));
    if (K.bib) head.add(mesh(sph(.3, 20), M('#212121'), [0, -.42, .25], [1, .8, .6]));
    if (K.crest) { const c = mesh(new THREE.ConeGeometry(.2, .55, 20), M(K.h), [0, .62, -.12], null, [-.55, 0, 0]); head.add(c); }
    if (K.mask) head.add(mesh(sph(.22, 20), M('#212121'), [0, -.12, .42], [1.3, .8, .6]));
    if (K.tuft) [-1, 0, 1].forEach(i => head.add(mesh(cap(.04, .2, 6), M(K.h), [i * .06, .6, 0], null, [0, 0, i * .4])));
    const beakU = mesh(new THREE.ConeGeometry(.15, K.big ? .45 : .34, 20), M(K.beak), [0, -.02, .7], [1, 1, .8], [PI / 2, 0, 0]); head.add(beakU);
    if (K.big) beakU.add(mesh(new THREE.ConeGeometry(.08, .2, 12), M(K.beak), [0, .2, -.05], null, [PI * .6, 0, 0]));
    const jaw = group(head, [0, -.1, .55]); jaw.add(mesh(new THREE.ConeGeometry(.1, .24, 16), M(K.beak), [0, 0, .12], [1, 1, .7], [PI / 2, 0, 0]));
    const f = face({y: .08, zf: .5, gap: .21, er: .15, R: .55, mouth: false, brows: !K.small}); head.add(f);
    const wingM = M(K.w); const ws = new THREE.Shape(); [[-.22, 0], [-.3, -.55], [-.12, -1.1], [.06, -.92], [.12, -1.0], [.26, -.78], [.34, -.86], [.44, -.56], [.52, -.62], [.5, -.25], [.3, .04]].forEach(([x, y], i) => i ? ws.lineTo(x, y) : ws.moveTo(x, y)); ws.closePath();
    const wgeo = new THREE.ExtrudeGeometry(ws, {depth: .05, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3, curveSegments: 8});
    const wings = [-1, 1].map(sd => { const p = group(bd, [sd * .7, 1.42, -.1]); const wm = mesh(wgeo, wingM, [sd * .02, 0, 0], K.big ? [1.35, 1.35, 1.35] : null, [0, PI / 2, 0]); p.add(wm); if (K.bars) p.add(mesh(box(.06, .5, .1, .02), M('#fafafa'), [sd * .05, -.55, -.05], null, [.3, 0, 0])); return p; });
    const tail = mesh(sph(.45, 24), M(K.t), [0, 1.0, -1.0], K.big ? [.55, .12, .8] : [.4, .1, .7], [-.55, 0, 0]); bd.add(tail);
    const feetC = M(kind === 'eagle' || kind === 'chick' ? '#fbc02d' : '#8d6e63');
    const legs = [-1, 1].map(sd => { const g = group(bd, [sd * .25, .38, .05]); g.add(mesh(cap(.045, .3, 8), feetC, [0, -.18, 0])); [-.4, 0, .4].forEach(a => g.add(mesh(cap(.035, .16, 6), feetC, [Math.sin(a) * .08, -.36, .1], null, [PI / 2, a, 0]))); return g; });
    const twig = mesh(cap(.035, .9, 6), M('#795548'), [0, -.05, .75], null, [0, 0, PI / 2]); head.add(twig); twig.visible = false;
    const ch = {root, body, parts: {face: f, head, jaw, wings, legs, twig, tail}, h: 2.95, airAnims: ['fly', 'carry', 'soar'], hc: K.crest ? 2.95 : 2.55 * s,
      reset: c => { const P = c.parts; P.wings.forEach((w, i) => w.rotation.set(1.05, 0, 0)); P.legs.forEach(l => { l.scale.set(1, 1, 1); l.rotation.set(0, 0, 0); }); P.jaw.rotation.x = 0; P.head.rotation.set(0, 0, 0); P.twig.visible = false; } };
    const flap = (c, a, fold) => c.parts.wings.forEach((w, i) => { w.rotation.set(fold === undefined ? Math.max(.15, 1.05 - a * 1.5) : fold, 0, (i ? 1 : -1) * a); });
    const side = (c) => { c.root.rotation.y = PI / 2; };
    const flyView = (c) => { c.root.rotation.set(0, PI / 2, 0); c.parts.legs.forEach(l => { l.scale.set(1, .45, 1); l.rotation.x = 1.1; }); c.body.rotation.x = .18; };
    ch.anims = {
      idle: (c, t, A) => { A.reset(c); side(c); c.body.scale.set(1, 1 + .02 * S(2 * PI * t), 1); c.parts.head.rotation.x = .08 * S(2 * PI * t); },
      hop: (c, t, A) => { A.reset(c); side(c); const k = S(PI * t); c.body.position.y = .45 * k; c.parts.legs.forEach(l => l.rotation.x = -.6 * k); flap(c, .5 * k); c.body.rotation.x = -.1 * k; },
      fly: (c, t, A) => { A.reset(c); flyView(c); flap(c, 1.6 + 1.35 * S(2 * PI * t), .15); c.body.position.y = .5 + .12 * S(2 * PI * t + 1); },
      carry: (c, t, A) => { ch.anims.fly(c, t, A); c.parts.twig.visible = true; },
      soar: (c, t, A) => { A.reset(c); flyView(c); flap(c, 2.2 + .5 * S(2 * PI * t), .15); c.body.position.y = .5 + .1 * S(2 * PI * t); c.body.rotation.x = .1 + .05 * S(2 * PI * t); },
      flip: (c, t, A) => { A.reset(c); c.root.rotation.y = PI / 2 - PI * A.ease(t); c.body.position.y = .12 * S(PI * t); },
      sing: (c, t, A) => { A.reset(c); side(c); c.parts.jaw.rotation.x = .55 * Math.abs(S(PI * 4 * t)); c.parts.head.rotation.x = -.3; c.body.position.y = .05 * Math.abs(S(PI * 4 * t)); flap(c, .15 * Math.abs(S(PI * 4 * t))); },
      spin: (c, t, A) => { A.reset(c); const e = A.ease(t); c.root.rotation.y = PI / 2 + 2 * PI * e; c.body.position.y = .3 * S(PI * t); flap(c, .8 * S(PI * t)); }};
    return ch; };
  Object.keys(BIRDS).forEach(k => { C['bird_' + k] = () => bird(k); });
  C.bat = () => { const {root, body} = mk(); const P_ = M('#5e4b73'), D = M('#3f3150');
    body.add(mesh(sph(.55), P_, [0, 1.1, 0], [1, 1.05, .95]), mesh(sph(.32, 24), M('#8a74a3'), [0, .95, .35], [1, 1.1, .5]));
    [-1, 1].forEach(sd => body.add(mesh(new THREE.ConeGeometry(.17, .45, 16), P_, [sd * .3, 1.68, 0], null, [0, 0, -sd * .3]), mesh(new THREE.ConeGeometry(.09, .28, 12), M('#c48bb0'), [sd * .3, 1.64, .07], null, [0, 0, -sd * .3])));
    const f = face({y: 1.22, zf: .5, gap: .19, er: .15, R: .55}); body.add(f); [-1, 1].forEach(sd => body.add(mesh(new THREE.ConeGeometry(.035, .1, 8), M('#ffffff', {unlit: true}), [sd * .07, .98, .52], null, [PI, 0, 0])));
    const ws = new THREE.Shape(); ws.moveTo(0, .25); ws.quadraticCurveTo(.6, .55, 1.25, .5); ws.quadraticCurveTo(1.1, .2, 1.15, -.05); ws.quadraticCurveTo(.95, .0, .85, -.2); ws.quadraticCurveTo(.65, -.05, .5, -.25); ws.quadraticCurveTo(.3, -.1, 0, -.2); ws.closePath();
    const wg = new THREE.ExtrudeGeometry(ws, {depth: .03, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 3, curveSegments: 16});
    const wings = [-1, 1].map(sd => { const p = group(body, [sd * .45, 1.15, -.05]); const m = mesh(wg, D); m.scale.x = sd; p.add(m); return p; });
    [-1, 1].forEach(sd => body.add(mesh(cap(.04, .12, 6), D, [sd * .15, .5, 0])));
    return {root, body, parts: {face: f, wings}, h: 2.95, hc: 1.9, noShadow: true,
      anims: {fly: (c, t, A) => { A.reset(c); c.root.rotation.set(.15, .55, 0); const a = .75 * S(2 * PI * t); c.parts.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * a; w.rotation.y = (i ? -1 : 1) * .25; }); c.body.position.y = -.12 * S(2 * PI * t); }}}; };
  C.ghost = () => { const {root, body} = mk(); const g = lathe([[1.06, .2], [1.04, .35], [.97, .8], [.93, 1.4], [.88, 1.95], [.72, 2.32], [.4, 2.58], [0, 2.65]], 64);
    const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < .25) { const a = Math.atan2(pos.getZ(i), pos.getX(i)); pos.setY(i, y + .13 * S(a * 6)); } } g.computeVertexNormals();
    const sheet = mesh(g, M('#f4f6ff')); sheet.receiveShadow = false; body.add(sheet);
    const f = face({y: 1.78, zf: .9, gap: .27, er: .2, R: .9}); body.add(f);
    const O = mesh(sph(.13, 20), M('#3a2020'), [0, 1.42, .93], [1, 1.3, .4]); body.add(O); O.visible = false;
    return {root, body, parts: {face: f, O}, h: 2.95, hc: 2.7, noShadow: true,
      reset: c => { c.parts.O.visible = false; c.parts.face.userData.mouth.visible = true; c.parts.face.userData.eyes.forEach(e => e.scale.set(1, 1, 1)); c.parts.face.userData.brows.forEach(b => b.position.y = c.parts.face.userData.browY ?? (c.parts.face.userData.browY = b.position.y)); },
      anims: {float: (c, t, A) => { A.reset(c); c.body.position.y = .1 * S(2 * PI * t); c.body.rotation.z = .05 * S(2 * PI * t + 1); A.look(c, .03 * S(2 * PI * t)); },
        wow: (c, t, A) => { A.reset(c); const P = c.parts.face.userData; c.parts.O.visible = true; P.mouth.visible = false; P.eyes.forEach(e => e.scale.setScalar(1.25)); P.brows.forEach(b => b.position.y += .08); c.body.rotation.z = .04 * S(PI * 10 * t); c.body.position.y = .04 * S(PI * 6 * t); },
        happy: (c, t, A) => { A.reset(c); c.parts.face.userData.eyes.forEach(e => e.scale.set(1, .35, 1)); c.body.position.y = .15 * Math.abs(S(2 * PI * t)); }}}; };
  C.spider = () => { const {root, body} = mk(); const BK = M('#2f2f38');
    body.add(mesh(sph(.6), M('#3a3a46'), [0, 1.0, -.55], [1, .95, 1.1]), mesh(sph(.55), BK, [0, 1.1, 0]));
    const f = face({y: 1.15, zf: .53, gap: .2, er: .16, R: .55}); body.add(f); const O = mesh(sph(.08, 16), M('#3a2020'), [0, .9, .54], [1, 1.3, .4]); body.add(O); O.visible = false;
    const legs = []; [-1, 1].forEach(sd => [.35, .12, -.12, -.35].forEach((z, i) => { const hip = group(body, [sd * .42, 1.05, z], [0, sd * (i - 1.5) * -.35, 0]); const up = group(hip, null, [0, 0, -sd * 1.0]); up.add(mesh(cap(.05, .55, 8), BK, [0, .3, 0]));
      const knee = group(up, [0, .6, 0], [0, 0, -sd * 1.7]); knee.add(mesh(cap(.045, .75, 8), BK, [0, .4, 0])); legs.push({hip, sd, i}); }));
    return {root, body, parts: {face: f, O, legs}, h: 2.95, hc: 2.1, noShadow: true,
      reset: c => { c.parts.O.visible = false; c.parts.face.userData.mouth.visible = true; c.parts.legs.forEach(l => l.hip.rotation.x = 0); },
      anims: {dangle: (c, t, A) => { A.reset(c); c.body.rotation.z = .06 * S(2 * PI * t); c.parts.legs.forEach((l, k) => l.hip.rotation.x = .12 * S(2 * PI * t + k)); },
        wow: (c, t, A) => { A.reset(c); c.parts.O.visible = true; c.parts.face.userData.mouth.visible = false; c.parts.face.userData.eyes.forEach(e => e.scale.setScalar(1.2)); c.parts.legs.forEach((l, k) => l.hip.rotation.x = .3 * S(4 * PI * t + k * 1.3)); c.body.position.y = .05 * S(4 * PI * t); }}}; };
  const eggProfile = (H, R, y0, y1, n = 16) => { const pts = []; for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; const m = H * .43; const u = y < m ? (y - m) / m : (y - m) / (H - m); pts.push([Math.max(.001, R * Math.sqrt(Math.max(0, 1 - u * u))), y]); } return pts; };
  C.hatch = () => { const {root, body} = mk(); const H = 2.2, R = .82, cut = 1.3; const EG = M('#fff3d6'), EGI = M('#efe0bd', {side: THREE.BackSide});
    const zig = (g, yEdge) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i) - yEdge) < 1e-3) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, yEdge + .09 * (Math.abs(((a * 10 / PI) % 2 + 2) % 2 - 1) - .5)); } g.computeVertexNormals(); return g; };
    const bot = group(body); const bg_ = zig(lathe(eggProfile(H, R, 0, cut)), cut); bot.add(mesh(bg_, EG), mesh(bg_, EGI)); bot.traverse(o => { if (o.isMesh) { o.receiveShadow = false; } });
    const top = group(body, [0, cut, 0]); const tg_ = zig(lathe(eggProfile(H, R, cut, H).map(([x, y]) => [x, y - cut])), 0); top.add(mesh(tg_, EG), mesh(tg_, EGI)); top.traverse(o => { if (o.isMesh) { o.receiveShadow = false; } });
    [[.3, .6, .7], [-.4, .9, .6], [.1, 1.7 - cut, .7], [-.25, 1.95 - cut, .5]].forEach(([x, y, z], i) => (i < 2 ? bot : top).add(mesh(sph(.06, 10), M('#d7b98e'), [x, y, z * .95], [1, 1, .4])));
    const chick = group(body, [0, 1.55, 0]); chick.add(mesh(sph(.52), M('#ffe066'))); [-1, 0, 1].forEach(i => chick.add(mesh(cap(.04, .2, 6), M('#ffe066'), [i * .06, .58, 0], null, [0, 0, i * .4])));
    const cjaw = group(chick, [0, -.1, .48]); chick.add(mesh(new THREE.ConeGeometry(.12, .26, 16), M('#ff9800'), [0, 0, .58], null, [PI / 2, 0, 0])); cjaw.add(mesh(new THREE.ConeGeometry(.08, .18, 12), M('#ff9800'), [0, 0, .1], null, [PI / 2, 0, 0]));
    const f = face({y: .1, zf: .48, gap: .19, er: .14, R: .52, mouth: false, brows: false}); chick.add(f);
    return {root, body, parts: {face: f, top, chick, cjaw}, h: 2.95, hc: 2.25,
      reset: c => { const P = c.parts; P.top.position.set(0, cut, 0); P.top.rotation.set(0, 0, 0); P.chick.visible = false; P.chick.position.y = 1.55; P.cjaw.rotation.x = 0; },
      anims: {idle: (c, t, A) => { A.reset(c); },
        wobble: (c, t, A) => { A.reset(c); c.body.rotation.z = .16 * S(2 * PI * t); c.body.position.y = .04 * Math.abs(S(2 * PI * t)); },
        hatched: (c, t, A) => { A.reset(c); const P = c.parts; P.top.position.set(-1.05, .28, .2); P.top.rotation.set(.3, 0, 2.5); P.chick.visible = true; P.chick.position.y = 1.5 + .1 * Math.abs(S(2 * PI * t)); P.cjaw.rotation.x = .5 * Math.abs(S(2 * PI * t)); P.chick.rotation.z = .1 * S(2 * PI * t); },
        emptied: (c, t, A) => { A.reset(c); const P = c.parts; P.top.position.set(-1.05, .28, .2); P.top.rotation.set(.3, 0, 2.5); }}}; };
  // bouncing things (one model per colour)
  const bouncy = (build, hc) => () => { const {root, body} = mk(); const f = build(body); return {root, body, parts: {face: f}, h: 2.95, hc,
    anims: {boing: (c, t, A) => { A.reset(c); const sq = .08 * Math.cos(2 * PI * t); c.body.scale.set(1 + sq, 1 - sq, 1 + sq); c.body.rotation.z = .08 * S(2 * PI * t); },
      happy: (c, t, A) => { A.reset(c); c.parts.face.userData.eyes.forEach(e => e.scale.set(1, .35, 1)); c.body.position.y = .3 * Math.abs(S(2 * PI * t)); c.body.rotation.z = .1 * S(2 * PI * t); }}}; };
  const EGGC = ['#f48fb1', '#ce93d8', '#80deea', '#fff176', '#a5d6a7', '#ffab91'], CANDYC = ['#f8bbd0', '#ce93d8', '#b2ebf2', '#fff59d', '#c5e1a5', '#ffccbc'], ORNC = ['#e53935', '#1e88e5', '#fdd835', '#8e24aa', '#43a047'], BEACHC = ['#e53935', '#ff7043', '#ab47bc', '#26a69a'];
  EGGC.forEach((c, i) => { C['egg_' + i] = bouncy(b => { b.add(mesh(sph(.85), M(c), [0, 1.1, 0], [1, 1.3, 1])); b.add(mesh(tor(.74, .06, PI * 2, 8, 48), M('#ffffff'), [0, .55, 0], null, [PI / 2, 0, 0])); for (let k = 0; k < 7; k++) { const a = k / 7 * PI * 2 + .45; b.add(mesh(sph(.08, 12), M('#ffffff'), [Math.sin(a) * .6, 1.85, Math.cos(a) * .6], [1, 1, .5], [0, a, 0])); }
    const f = face({y: 1.2, zf: .84, gap: .19, er: .15, R: .85}); b.add(f); return f; }, 2.25); });
  CANDYC.forEach((c, i) => { C['candy_' + i] = bouncy(b => { b.add(mesh(sph(.68), M(c), [0, .75, 0])); [-1, 1].forEach(sd => b.add(mesh(new THREE.ConeGeometry(.32, .6, 20), M(c), [sd * .82, .75, 0], [1, 1, .55], [0, 0, sd * PI / 2]))); for (let k = 0; k < 14; k++) { const a = k * 2.4, y = .75 + .55 * S(k * 1.3); const r = Math.sqrt(Math.max(0, .68 * .68 - (y - .75) ** 2)); if (Math.cos(a) > .35 && Math.abs(y - .8) < .32) continue; b.add(mesh(cap(.03, .08, 6), M(['#ffffff', '#ff8a80', '#80d8ff', '#fff59d'][k % 4]), [Math.sin(a) * r, y, Math.cos(a) * r], null, [k, a, k * .7])); }
    const f = face({y: .78, zf: .66, gap: .17, er: .14, R: .68}); b.add(f); return f; }, 1.5); });
  ORNC.forEach((c, i) => { C['orn_' + i] = bouncy(b => { b.add(mesh(sph(.82), M(c), [0, .85, 0]), mesh(cyl(.2, .22, .22, 20), M('#fbc02d'), [0, 1.72, 0]), mesh(tor(.12, .035, PI * 2, 8, 20), M('#fbc02d'), [0, 1.92, 0]), mesh(tor(.66, .06, PI * 2, 8, 48), M('#fdd835'), [0, .35, 0], null, [PI / 2, 0, 0]));
    const f = face({y: 1.0, zf: .8, gap: .2, er: .15, R: .82}); b.add(f); return f; }, 2.05); });
  BEACHC.forEach((c, i) => { C['beach_' + i] = bouncy(b => { const cols = [c, '#ffffff', '#fdd835', c, '#ffffff', '#1e88e5']; cols.forEach((cc, k) => b.add(mesh(new THREE.SphereGeometry(.85, 12, 32, k * PI / 3, PI / 3), M(cc), [0, .85, 0])));
    b.add(mesh(sph(.16, 16), M('#ffffff'), [0, 1.7, 0], [1, .4, 1])); const f = face({y: .9, zf: .83, gap: .2, er: .15, R: .85}); b.add(f); return f; }, 1.75); });
  C.wreath = () => { const {root, body} = mk(); const ring = group(body, [0, 1.12, 0]); const G1 = M('#2e7d32'), G2 = M('#43a047');
    ring.add(mesh(tor(.82, .3, PI * 2, 16, 64), G1)); for (let k = 0; k < 24; k++) { const a = k / 24 * PI * 2; ring.add(mesh(sph(.17, 12), k % 2 ? G2 : M('#1b5e20'), [Math.cos(a) * (.82 + .14 * S(k * 2.3)), Math.sin(a) * (.82 + .14 * S(k * 2.3)), .2 + .05 * S(k)], [1, .6, .5], [0, 0, a])); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2 + .2; [0, .1].forEach(o => ring.add(mesh(sph(.07, 12), M('#e53935'), [Math.cos(a + o) * .85, Math.sin(a + o) * .85, .3 + o * .3]))); }
    const bow = group(body, [0, 2.05, .3]); const RD = M('#d32f2f'); [-1, 1].forEach(sd => { bow.add(mesh(tor(.17, .07, PI * 2, 10, 24), RD, [sd * .2, 0, 0], [1, .7, 1], [0, 0, sd * .4])); bow.add(mesh(box(.12, .45, .06, .03), RD, [sd * .14, -.32, 0], null, [0, 0, sd * .35])); }); bow.add(mesh(sph(.09, 16), RD));
    const f = face({y: 1.12, zf: .15, gap: .2, er: .17}); body.add(f);
    [-1, 1].forEach(sd => body.add(mesh(cap(.05, .1, 6), M('#2b2b2e'), [sd * .25, .12, 0]), mesh(sph(.12, 16), M('#3e2723'), [sd * .25, .05, .07], [1, .6, 1.5])));
    return {root, body, parts: {face: f, ring, bow}, h: 2.95, hc: 2.3,
      reset: c => { c.parts.ring.rotation.z = 0; c.parts.bow.rotation.z = 0; },
      anims: {roll: (c, t, A) => { A.reset(c); c.parts.ring.rotation.z = -PI / 4 * t; c.body.position.y = .03 * Math.abs(S(4 * PI * t)); },
        happy: (c, t, A) => { A.reset(c); c.parts.face.userData.eyes.forEach(e => e.scale.set(1, .35, 1)); c.body.position.y = .2 * Math.abs(S(2 * PI * t)); c.parts.bow.rotation.z = .25 * S(4 * PI * t); }}}; };
  C.nest = () => { const {root, body} = mk(); const TW = M('#8d6e63'), TD = M('#6d4c41');
    const bowl = group(body); bowl.add(mesh(lathe([[.1, .05], [.7, .1], [1.05, .35], [1.25, .7]]), M('#795548', {side: THREE.DoubleSide})), mesh(tor(1.2, .16, PI * 2, 12, 48), TW, [0, .7, 0], null, [PI / 2, 0, 0]));
    const twigs = []; for (let k = 0; k < 18; k++) { const a = k / 18 * PI * 2; const m = mesh(cap(.035, .7, 6), k % 2 ? TW : TD, [Math.cos(a) * 1.05, .5 + (k % 3) * .1, Math.sin(a) * 1.05], null, [.3 * S(k), -a, PI / 2 + .3 * S(k * 1.7)]); body.add(m); twigs.push(m); }
    const eggs = [[-.3, .1], [.25, .05], [0, -.3]].map(([x, z]) => { const e = mesh(sph(.24, 20), M('#90caf9'), [x, .72, z], [1, 1.3, 1], [.3, 0, x]); body.add(e); return e; });
    return {root, body, parts: {bowl, twigs, eggs}, h: 2.95, hc: 1.0,
      anims: {stage: (c, t, A) => { A.reset(c); const s = Math.round(t * 4); const P = c.parts; P.bowl.visible = s >= 2; P.bowl.scale.set(1, s >= 2 ? 1 : .5, 1); P.twigs.forEach((m, k) => m.visible = k < [6, 12, 18, 18, 18][s]); P.eggs.forEach((e, k) => e.visible = s >= 3 && k < (s === 3 ? 2 : 3)); }}}; };
  ['#e64a19', '#fb8c00', '#fbc02d', '#a1662f', '#d32f2f'].forEach((c, i) => { C['leaf_' + i] = () => { const {root, body} = mk(); const s = new THREE.Shape(); const pts = [[0, 1.1], [.22, .55], [.7, .78], [.55, .25], [.95, .05], [.42, -.05], [.5, -.55], [0, -.25], [-.5, -.55], [-.42, -.05], [-.95, .05], [-.55, .25], [-.7, .78], [-.22, .55]]; pts.forEach(([x, y], k) => k ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
    const lf = group(body, [0, 1.2, 0]); lf.add(mesh(extr(s, .03, .03), M(c, {emissive: c, emissiveIntensity: .5}))); [[0, .35, 0, 1.1], [.3, .2, -.9, .6], [-.3, .2, .9, .6]].forEach(([x, y, r, l]) => lf.add(mesh(cap(.015, l * .6, 4), M('#5d2a12'), [x * .6, y, .05], null, [0, 0, r])));
    lf.add(mesh(cap(.03, .4, 6), M('#5d2a12'), [0, -.45, 0]));
    return {root, body, parts: {lf}, h: 2.95, hc: 2.2, noShadow: true, anims: {tumble: (ch, t, A) => { A.reset(ch); ch.parts.lf.rotation.set(2 * PI * t, .7 * S(2 * PI * t), .4 * S(4 * PI * t)); }}}; }; });
  // ---- decorations: rockets, string lights, bunting, rainbow ----
  ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff4081', '#b388ff', '#e53935', '#1e88e5'].forEach(col => { C['rocket_' + col.slice(1)] = () => { const {root, body} = mk(); const c = M(col);
    body.add(mesh(cyl(.32, .32, 1.1, 32), c, [0, 1.15, 0]), mesh(new THREE.ConeGeometry(.32, .55, 32), M('#fafafa'), [0, 1.98, 0]), mesh(tor(.33, .04, PI * 2, 8, 32), M('#fafafa'), [0, .75, 0], null, [PI / 2, 0, 0]));
    for (let k = 0; k < 3; k++) { const a = k / 3 * PI * 2; const fin = mesh(box(.04, .38, .3, .015), c, [Math.sin(a) * .36, .72, Math.cos(a) * .36], null, [0, a, 0]); body.add(fin); }
    const fl = group(body, [0, .58, 0]); fl.add(mesh(new THREE.ConeGeometry(.2, .55, 20), M('#ffb300', {emissive: '#ff6f00', emissiveIntensity: .6}), [0, -.25, 0], null, [PI, 0, 0]), mesh(new THREE.ConeGeometry(.11, .32, 16), M('#fff59d', {emissive: '#ffee58', emissiveIntensity: .8}), [0, -.17, .02], null, [PI, 0, 0]));
    const f = face({y: 1.25, zf: .32, gap: .13, er: .11, R: .32}); body.add(f);
    return {root, body, parts: {face: f, fl}, h: 2.95, hc: 2.3, noShadow: true, anims: {fly: (ch, t, A) => { A.reset(ch); ch.parts.fl.scale.set(1, .8 + .4 * Math.abs(S(PI * 2 * t)), 1); }}}; }; });
  C.lights = () => { const {root, body} = mk(); const pts = []; for (let i = 0; i <= 64; i++) { const x = -2 + 4 * i / 64; pts.push(new THREE.Vector3(x, .3 + .1 * Math.cos(PI * x), 0)); }
    body.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 128, .018, 6), M('#2e4a2e')));
    const bulbs = [['#ff5252', -1.5], ['#ffd740', -.5], ['#40c4ff', .5], ['#69f0ae', 1.5]].map(([c, x]) => { const g = group(body, [x, .3, 0]); g.add(mesh(cyl(.065, .075, .15, 14), M('#2e4a2e'), [0, -.07, 0])); const b = mesh(sph(.12, 24), M(c, {emissive: c, emissiveIntensity: 0}), [0, -.3, 0], [1, 1.5, 1]); g.add(b); g.rotation.z = (x > 0 ? 1 : -1) * .12; return b; });
    return {root, body, parts: {bulbs}, h: 2.95, noShadow: true, vertical: true, ortho: {l: -2, r: 2, t: .5, b: -.5, px: [512, 128]},
      anims: {twinkle: (ch, t, A) => { A.reset(ch); const k = Math.floor(t * 6); ch.parts.bulbs.forEach((b, i) => { const on = (k + i) % 3 !== 0; b.material.emissiveIntensity = on ? .85 : .05; b.material.emissive.copy(b.material.color); }); }}}; };
  C.bunting = () => { const {root, body} = mk(); const pts = []; for (let i = 0; i <= 64; i++) { const x = -2 + 4 * i / 64; pts.push(new THREE.Vector3(x, .42 + .05 * Math.cos(2 * PI * x / (4 / 3)), 0)); }
    body.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 128, .016, 6), M('#6d4c41')));
    const tri = new THREE.Shape(); tri.moveTo(-.48, 0); tri.lineTo(.48, 0); tri.lineTo(0, -.72); tri.closePath(); const tg = new THREE.ExtrudeGeometry(tri, {depth: .02, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 2});
    const flags = [['#e53935', -4 / 3], ['#fafafa', 0], ['#1e5bb8', 4 / 3]].map(([c, x], i) => { const g = group(body, [x, .38, 0]); g.add(mesh(tg, M(c))); if (i === 2) g.add(mesh(extr(starShape(.12, .055), .01, .01), M('#fafafa'), [0, -.25, .04])); return g; });
    return {root, body, parts: {flags}, h: 2.95, noShadow: true, vertical: true, ortho: {l: -2, r: 2, t: .5, b: -.5, px: [512, 128]},
      anims: {flutter: (ch, t, A) => { A.reset(ch); ch.parts.flags.forEach((g, i) => { g.rotation.x = .35 * S(2 * PI * t + i * 1.3); g.rotation.z = .06 * S(2 * PI * t + i); }); }}}; };
  C.rainbow = () => { const {root, body} = mk(); const cols = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#7e57c2']; const bands = cols.map((c, i) => { const m = mesh(new THREE.BufferGeometry(), M(c)); body.add(m); return {m, R: 3.75 - i * .24}; });
    const cloud = (x) => { const g = group(body, [x, .2, .4]); [[-.45, 0, .42], [.45, 0, .42], [0, .3, .55], [0, -.12, .45]].forEach(([a, b, r]) => g.add(mesh(sph(r, 28), M('#fbfcff'), [a, b, 0], [1, .9, .8]))); const f = face({y: .1, zf: .45, gap: .2, er: .14}); g.add(f); return {g, f}; };
    const cl = [cloud(-3.2), cloud(3.2)]; cl.forEach(c => c.g.scale.setScalar(1.25));
    const setArc = (b, a) => { b.m.geometry.dispose(); b.m.geometry = a > .001 ? new THREE.TorusGeometry(b.R, .13, 10, 64, a) : new THREE.BufferGeometry(); b.m.rotation.z = PI - a; };
    return {root, body, parts: {bands, cl}, h: 2.95, noShadow: true, ortho: {l: -4.8, r: 4.8, t: 4.4, b: -.6, px: [480, 250]},
      reset: ch => ch.parts.cl.forEach(c => { c.g.position.y = .2; c.f.userData.eyes.forEach(e => e.scale.set(1, 1, 1)); }),
      anims: {grow: (ch, t, A) => { A.reset(ch); ch.parts.bands.forEach((b, i) => { const k = Math.max(0, Math.min(1, (t - i * .05) / .7)); setArc(b, PI * A.ease(k)); }); },
        happy: (ch, t, A) => { A.reset(ch); ch.parts.bands.forEach(b => setArc(b, PI)); ch.parts.cl.forEach((c, i) => { c.g.position.y = .2 + .15 * Math.abs(S(2 * PI * t + i * 1.5)); c.f.userData.eyes.forEach(e => e.scale.set(1, .35, 1)); }); }}}; };
  //@@MORE
  return C;
}
