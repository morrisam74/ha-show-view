// Shared kit for the cartoon-3D characters. Feet at y=0, facing +z.
export function kit(THREE) {
  const M = (c, o = {}) => { const u = o.unlit; delete o.unlit; const m = new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: .6}, o)); if (u) m.userData.unlit = true; return m; };
  const mesh = (g, m, p, s, r) => { const x = new THREE.Mesh(g, m); if (p) x.position.set(...p); if (s) x.scale.set(...s); if (r) x.rotation.set(...r); x.castShadow = true; x.receiveShadow = true; return x; };
  const sph = (r, seg = 40) => new THREE.SphereGeometry(r, seg, Math.round(seg * .75));
  const cyl = (rt, rb, h, seg = 36) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const cap = (r, l, seg = 16) => new THREE.CapsuleGeometry(r, l, 8, seg);
  const tor = (R, r, arc = Math.PI * 2, s1 = 12, s2 = 40) => new THREE.TorusGeometry(R, r, s1, s2, arc);
  const box = (w, h, d, r = 0) => { if (!r) return new THREE.BoxGeometry(w, h, d); const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r; s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -y); s.lineTo(w / 2, y); s.quadraticCurveTo(w / 2, h / 2, x, h / 2); s.lineTo(-x, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, y); s.lineTo(-w / 2, -y); s.quadraticCurveTo(-w / 2, -h / 2, -x, -h / 2);
    const g = new THREE.ExtrudeGeometry(s, {depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r * .98, bevelSegments: 5, curveSegments: 8}); g.translate(0, 0, -(d - 2 * r) / 2); return g; };
  const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
  const extr = (shape, depth, bev = .06) => { const g = new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 6, curveSegments: 24}); g.center(); return g; };
  const heartShape = (s = 1) => { const h = new THREE.Shape(); h.moveTo(0, -1 * s); h.bezierCurveTo(-.25 * s, -.75 * s, -1.05 * s, -.25 * s, -1.05 * s, .3 * s); h.bezierCurveTo(-1.05 * s, .8 * s, -.45 * s, 1.05 * s, 0, .6 * s); h.bezierCurveTo(.45 * s, 1.05 * s, 1.05 * s, .8 * s, 1.05 * s, .3 * s); h.bezierCurveTo(1.05 * s, -.25 * s, .25 * s, -.75 * s, 0, -1 * s); return h; };
  const starShape = (R, r, n = 5) => { const s = new THREE.Shape(); for (let i = 0; i < n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; const x = Math.cos(a) * q, y = Math.sin(a) * q; i ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); return s; };
  const WHITE = M('#ffffff', {unlit: true}), BLACK = M('#141416', {unlit: true}), PINK = M('#ff7f7f', {transparent: true, opacity: .55}), INK = M('#2a1d18');
  const eye = (r) => { const g = new THREE.Group(); g.add(mesh(sph(r), WHITE, null, [1, 1.2, .62]));
    const pg = new THREE.Group(); pg.add(mesh(sph(r * .52), BLACK, [0, -r * .04, r * .38], [1, 1.12, .55]), mesh(sph(r * .17, 16), WHITE, [r * .2, r * .24, r * .62]));
    g.add(pg); g.userData.pupil = pg; return g; };
  const browArc = (w) => mesh(tor(w, w * .14, Math.PI * .62, 10, 24), INK);
  // o: {y, zf (front z), gap, er, R (curve radius, 0 = flat), mouth, cheeks, brows}
  const face = (o) => {
    const g = new THREE.Group(); g.position.set(0, o.y, 0); const er = o.er, R = o.R || 0;
    const place = (obj, x, y, push = 0) => { if (R) { const a = x / R; obj.position.set(Math.sin(a) * (R + push), y, Math.cos(a) * (R + push) - R + o.zf); obj.rotation.y = a; } else obj.position.set(x, y, o.zf + push); };
    const eyes = [], brows = [];
    [-1, 1].forEach(sd => { if (o.eyes !== false) { const e = eye(er); place(e, sd * o.gap, 0, er * .1); g.add(e); eyes.push(e); }
      if (o.brows !== false) { const b = browArc(er * .95); place(b, sd * o.gap, er * 1.55, er * .2); b.rotateZ(Math.PI * (.5 - .31) + sd * .12); g.add(b); brows.push(b); }
      if (o.cheeks !== false) { const ck = mesh(sph(er * .55, 20), PINK, null, [1.2, .7, .35]); place(ck, sd * o.gap * 1.75, -er * 1.15, er * .02); g.add(ck); } });
    let mouth = null; if (o.mouth !== false) { mouth = mesh(tor(er * .6, er * .11, Math.PI * .8, 10, 24), INK); place(mouth, 0, -er * 1.1, er * .05); mouth.rotateZ(Math.PI * 1.1); g.add(mouth); }
    g.userData = {eyes, brows, mouth}; return g; };
  // standard cartoon legs (with shoes) and arms (with mitten hands)
  const limbs = (body, o) => {
    const P = {};
    [['l', -1], ['r', 1]].forEach(([k, sd]) => {
      const hip = new THREE.Group(); hip.position.set(sd * o.hipX, o.hipY, o.hipZ || 0); body.add(hip);
      hip.add(mesh(cap(o.legR || .055, o.legLen - .1, 10), M(o.legC || '#2b2b2e'), [0, -o.legLen / 2, 0]));
      hip.add(mesh(sph(.13, 24), M(o.shoeC || '#3e2723'), [0, -o.legLen - .03, .07], [1, .62, 1.55])); P['leg' + k] = hip;
      if (o.shY !== undefined) { const sh = new THREE.Group(); sh.position.set(sd * o.shX, o.shY, o.shZ || 0); sh.rotation.z = sd * (o.armA ?? .55); body.add(sh);
        sh.add(mesh(cap(o.armR || .045, o.armLen - .08, 10), M(o.armC || '#6d4c41'), [0, -o.armLen / 2, 0]), mesh(sph(o.handR || .1, 20), M(o.handC || o.armC || '#6d4c41'), [0, -o.armLen - .02, 0], [1, 1.05, .9])); sh.userData.len = o.armLen; P['arm' + k] = sh; } });
    P.legLen = o.legLen; P.armA = o.armA ?? .55; return P; };
  const group = (parent, p, r) => { const g = new THREE.Group(); if (p) g.position.set(...p); if (r) g.rotation.set(...r); if (parent) parent.add(g); return g; };
  return {M, mesh, sph, cyl, cap, tor, box, lathe, extr, heartShape, starShape, WHITE, BLACK, PINK, INK, eye, face, limbs, group};
}

// Generic animations. Characters can add ch.anims[name] and ch.reset(ch).
export function anims(THREE) {
  const S = Math.sin, PI = Math.PI, ease = t => t * t * (3 - 2 * t);
  const look = (ch, x) => { ((ch.parts.face && ch.parts.face.userData.eyes) || []).forEach(e => { e.userData.pupil.position.x = x; }); };
  const reset = (ch) => { const P = ch.parts; ch.root.rotation.set(0, 0, 0); ch.body.position.set(0, 0, 0); ch.body.rotation.set(0, 0, 0); ch.body.scale.set(1, 1, 1);
    ['legl', 'legr'].forEach(k => { if (P[k]) P[k].rotation.set(0, 0, 0); });
    ['arml', 'armr'].forEach((k, i) => { if (P[k]) P[k].rotation.set(0, 0, (i ? 1 : -1) * P.armA); });
    if (P.head) { P.head.rotation.set(0, 0, 0); if (P.headY !== undefined) P.head.position.y = P.headY; } if (P.tail) { P.tail.scale.set(1, 1, 1); P.tail.rotation.y = 0; }
    look(ch, 0); if (ch.reset) ch.reset(ch); };
  const step = (ch, ph, amp = .55) => { const P = ch.parts; if (P.legl) { P.legl.rotation.x = amp * S(2 * PI * ph); P.legr.rotation.x = -amp * S(2 * PI * ph); }
    if (P.arml) { P.arml.rotation.x = -amp * .9 * S(2 * PI * ph); P.armr.rotation.x = amp * .9 * S(2 * PI * ph); }
    if (P.wl) { P.wl.rotation.x = .25 * S(2 * PI * ph); P.wr.rotation.x = -.25 * S(2 * PI * ph); }
    ch.body.position.y = .07 * Math.abs(S(2 * PI * ph)); };
  const armsUp = (ch, k, wave = 0) => { const P = ch.parts; if (!P.arml) return; P.arml.rotation.z = -(P.armA + (2.35 - P.armA) * k) - wave; P.armr.rotation.z = (P.armA + (2.35 - P.armA) * k) + wave; };
  const sit = (ch, k) => { const P = ch.parts; if (!P.legl) return; const L = P.legLen || .45; P.legl.rotation.x = P.legr.rotation.x = -1.45 * k; ch.body.position.y = -L * .82 * k; };
  const G = {
    walk: (ch, t) => { reset(ch); ch.root.rotation.y = PI / 2; step(ch, t); ch.body.rotation.x = .1; look(ch, .03); if (ch.parts.tail) ch.parts.tail.rotation.y = -.75; if (ch.walkPose) ch.walkPose(ch, t); },
    turn: (ch, t) => { reset(ch); const e = ease(t); ch.root.rotation.y = PI / 2 * (1 - e); step(ch, t * .5, .3 * (1 - e)); if (ch.parts.tail) ch.parts.tail.rotation.y = -.75 * (1 - e); },
    spin: (ch, t) => { reset(ch); const e = ease(t); ch.root.rotation.y = 2 * PI * e; ch.body.position.y = .25 * S(PI * t); armsUp(ch, .5 * S(PI * t)); },
    look: (ch, t) => { reset(ch); const k = t < .5 ? t * 2 : 2 - t * 2; const e = ease(Math.min(1, k * 1.4)); ch.root.rotation.y = -1.1 * e; look(ch, -.06 * e); },
    // arms up, two happy bounces
    cheer: (ch, t) => { reset(ch); const k = Math.min(1, S(PI * t) * 2.2); armsUp(ch, k, .25 * S(PI * 8 * t) * k); ch.body.position.y = .22 * Math.abs(S(PI * 3 * t)) * k; const sq = 1 - .06 * S(PI * 6 * t) * k; ch.body.scale.set(2 - sq, sq, 1); },
    rest: (ch, t) => { reset(ch); const k = ease(Math.min(1, S(PI * t) * 2)); sit(ch, k); ch.body.rotation.z = .07 * S(PI * 4 * t) * k; look(ch, .04 * S(PI * 2 * t) * k); },
    wave: (ch, t) => { reset(ch); const P = ch.parts; if (!P.armr) return; const k = Math.min(1, S(PI * t) * 2.5); P.armr.rotation.z = P.armA + (2.5 - P.armA) * k + .45 * S(PI * 8 * t) * k; ch.body.rotation.z = -.05 * k; },
    hop: (ch, t) => { reset(ch); const P = ch.parts; if (t < .75) { const h = t / .75 * 3, f = h % 1; ch.body.position.y = .55 * S(PI * f); const tuck = S(PI * f); if (P.legl) P.legl.rotation.x = P.legr.rotation.x = -.6 * tuck; armsUp(ch, .6 * tuck); }
      else { const e = ease((t - .75) / .25); ch.root.rotation.y = 2 * PI * e; armsUp(ch, .4 * S(PI * e)); } },
  };
  const API = {G, reset, step, look, armsUp, sit, ease};
  API.play = (ch, an, t) => (ch.grown = /_g$/.test(an), an = an.replace(/_g$/, ''), (ch.anims && ch.anims[an] ? ch.anims[an](ch, t, API) : G[an] ? G[an](ch, t) : reset(ch)));
  return API;
}
