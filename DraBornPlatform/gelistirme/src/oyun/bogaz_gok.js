// Harcanan kafalar göğe çıkar: oyuncunun çizdiği vuruşlar tozdan toplanır, yıldız noktaları ve silik tebeşir çizgisiyle takımyıldız olur.
// Tek örnekli ağ, tek çizim. Kapasite baştan ayrılır; kafalar belirirken yalnız diziler dolar.
import * as THREE from 'three';
const { min, max, sin, cos, PI, hypot } = Math, KAP = 2000, UZ = 1500, YILDIZ = 0, TANE = 1, CIZGI = 2;
const yum = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export class GokKafa {
  constructor(sahne) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 0, 1, 0], 3));
    this.A = ['a0', 'a1', 'a2'].map(ad => { const a = new THREE.InstancedBufferAttribute(new Float32Array(KAP * 4), 4); g.setAttribute(ad, a); return a; }); g.instanceCount = 0;
    this.u = { uT: { value: 0 }, uPx: { value: 0.005 }, uSon: { value: 1 } };
    this.o = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      // a0: yeri (çizgide iki ucu); a1: tozun geldiği yer, doğuş, boy; a2: tür, tohum, parlaklık, ömür
      vertexShader: /* glsl */`in vec4 a0, a1, a2; uniform float uT, uPx; out vec2 q; flat out vec3 k; out float s;
        void main(){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); q = vec2(0.0); k = vec3(0.0); s = 0.0; float t = uT - a1.z, r = a2.y; if(t < 0.0 || t > a2.w) return; float son = 1.0 - smoothstep(a2.w - 0.9, a2.w, t); vec2 p;
          if(a2.x > 1.5){ vec2 d = a0.zw - a0.xy; float L = max(length(d), 1e-4), f = clamp(t/0.10, 0.0, 1.0), w = max(a1.w, uPx*1.1); d /= L; p = a0.xy + d*(L*f*position.x + (position.x*2.0 - 1.0)*w*0.3) + vec2(-d.y, d.x)*w*position.y; q = vec2(0.0, position.y); s = r + L*position.x; k = vec3(a2.x, a2.z*min(1.0, a1.w/(uPx*0.8))*(0.86 + 0.14*sin(uT*1.1 + r*0.7)), r); }
          else { float f = clamp(t/(0.95 + 0.55*fract(r*7.31)), 0.0, 1.0), e = 1.0 - (1.0 - f)*(1.0 - f)*(1.0 - f), a = r*39.0 + f*3.4; p = mix(a1.xy, a0.xy, e) + vec2(cos(a), sin(a))*sin(f*3.14159)*(0.10 + 0.32*fract(r*3.7));
            float yan = 1.0 + 0.9*exp(-max(t - 1.5, 0.0)*2.2)*step(1.0, f), kir = a2.x < 0.5 ? 1.0 + 0.30*sin(uT*(1.7 + 2.6*fract(r*5.1)) + r*50.0)*sin(uT*0.9 + r*23.0) : 1.0, b = max(a1.w, uPx*1.6)*(a2.x < 0.5 ? 4.6*mix(0.45, 1.0, f) : 1.6);
            vec2 c = vec2(position.x*2.0 - 1.0, position.y); p += c*b; q = c; k = vec3(a2.x, a2.z*smoothstep(0.0, 0.10, f)*yan*kir, r); }
          k.y *= son; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(p, 0.0, 1.0); }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q; flat in vec3 k; in float s; uniform float uSon; out vec4 o; float hs(float n){ return fract(sin(n*12.9898)*43758.5453); } float gr(float x){ float i = floor(x), f = x - i; return mix(hs(i), hs(i + 1.0), f*f*(3.0 - 2.0*f)); }
        void main(){ vec3 c = vec3(0.92, 0.905, 0.85); float a, ek = 0.0;
          if(k.x > 1.5){ float n = 0.6*gr(s*58.0) + 0.4*gr(s*160.0); a = (1.0 - smoothstep(0.35, 1.0, abs(q.y) + (n - 0.5)*0.7))*(0.45 + 0.8*n)*k.y; }
          else if(k.x > 0.5){ a = max(0.0, exp(-dot(q, q)*3.0) - 0.05)*k.y; }
          else { float d = length(q), ay = atan(q.y, q.x)*2.0 + k.z*9.0, cek = 0.200*(1.0 + 0.16*sin(ay*1.5) + 0.10*sin(ay*3.5 + 1.0)); a = (1.0 - smoothstep(cek*0.78, cek*1.12, d))*min(1.0, k.y);       // göbeği tebeşir lekesi, çevresi ışık
            ek = 0.16*max(0.0, exp(-d*d*9.0) - 0.004)*k.y; vec2 b = abs(q); ek += 0.30*max(0.0, k.y - 0.75)*(exp(-b.x*24.0)*exp(-b.y*4.2) + exp(-b.y*24.0)*exp(-b.x*4.2))*(1.0 - smoothstep(0.7, 1.0, d)); }
          a = clamp(a, 0.0, 1.0)*uSon; if(a + ek < 0.003) discard; o = vec4(c*(a*max(1.0, k.x < 0.5 ? k.y : 1.0) + ek*uSon), a); }` }));
    this.o.frustumCulled = false; this.o.renderOrder = 28; this.o.matrixAutoUpdate = false; this.o.visible = false; sahne.add(this.o); this.n = 0; this.t = 0; this.say = 0; this.R = 77; this.tohum = 0; this.ters = new THREE.Matrix4(); this.x = new THREE.Vector3(); this.y = new THREE.Vector3(); this.z = new THREE.Vector3(); this.p = new THREE.Vector3(); this.S = 1;
  }
  rs() { this.R = (this.R * 16807) % 2147483647; return this.R / 2147483647; }
  sifirla() { this.n = this.say = 0; this.t = 0; this.ilk = true; this.g.instanceCount = 0; this.u.uSon.value = 1; this.o.visible = false; }
  /** Göğün kamerada görünen üst yerine oturt; f < 1: gecikerek izler */
  koy({ p, h, fov }, oran, boy, f = 1) {
    const tn = Math.tan(fov * PI / 360), dik = oran < 1; this.dik = dik; this.S = 2 * UZ * tn * oran / (dik ? 4.9 : 11); const { x, y, z, S } = this; z.subVectors(h, p).normalize(); x.set(-z.z, 0, z.x).normalize(); y.crossVectors(x, z).normalize();
    const q = this._q ||= new THREE.Vector3(); q.copy(z).multiplyScalar(UZ).addScaledVector(y, UZ * tn * (dik ? 0.62 : 0.60)).add(p); if (f >= 1 || this.ilk) { this.p.copy(q); this.ilk = false; } else this.p.lerp(q, f);
    const m = this.o.matrix, a = this._a ||= new THREE.Vector3(), b = this._b ||= new THREE.Vector3(), c = this._c ||= new THREE.Vector3(); m.makeBasis(a.copy(x).multiplyScalar(S), b.copy(y).multiplyScalar(S), c.copy(z).multiplyScalar(-S)).setPosition(this.p); this.o.matrixWorldNeedsUpdate = true; this.u.uPx.value = 2 * tn * UZ / boy / S;
  }
  /** Dünyadaki noktanın kameradan bakınca levhada düştüğü yer: toz oradan kalkar */
  yerel(kam, w, o = [0, 0]) { const v = this._v ||= new THREE.Vector3(), d = this._d ||= new THREE.Vector3(); d.subVectors(w, kam); const t = v.subVectors(this.p, kam).dot(this.z) / max(1e-3, d.dot(this.z)); v.copy(kam).addScaledVector(d, t).sub(this.p); o[0] = v.dot(this.x) / this.S; o[1] = v.dot(this.y) / this.S; return o; }
  _ekle(x0, y0, x1, y1, sx, sy, t0, boy, tur, par, omur, r) { if (this.n >= KAP) return; const i = this.n++ * 4, [A, B, C] = this.A.map(a => a.array); A[i] = x0; A[i + 1] = y0; A[i + 2] = x1; A[i + 3] = y1; B[i] = sx; B[i + 1] = sy; B[i + 2] = t0; B[i + 3] = boy; C[i] = tur; C[i + 1] = r; C[i + 2] = par; C[i + 3] = omur; }
  _yukle(n0) { for (const a of this.A) { a.addUpdateRange(n0 * 4, (this.n - n0) * 4); a.needsUpdate = true; } this.g.instanceCount = this.n; this.o.visible = this.n > 0; }
  /** sıradaki yer: soldan sağa, hafif inişli çıkışlı */
  _goz(i) { const dik = this.dik; return dik ? [((i % 3) - (i < 3 ? 1 : 0.5)) * 1.45, i < 3 ? 0.30 : -1.05] : [(i - 1.75) * 1.5, 0.12 * sin(i * 2.4 + 0.6)]; }
  /** kafa: [{x,y,p}] vuruşlar; nerden(o): tozun kalktığı yer; gec: gecikme (sn) */
  ekle(kafa, nerden, gec = 0) {
    if (this.say >= 5) return false; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, L = 0; for (const v of kafa) for (let i = 0; i < v.x.length; i++) { x0 = min(x0, v.x[i]); x1 = max(x1, v.x[i]); y0 = min(y0, v.y[i]); y1 = max(y1, v.y[i]); if (i) L += hypot(v.x[i] - v.x[i - 1], v.y[i] - v.y[i - 1]); }
    const en = max(x1 - x0, y1 - y0); if (!(en > 1e-3)) return false; const i0 = this.say++, [gx, gy] = this._goz(i0), s = 1 / en, a = 0.16 * sin(i0 * 3.1 + 1), ca = cos(a) * s, sa = sin(a) * s, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, n0 = this.n, t0 = this.t + gec, son = [0, 0]; L *= s; const ay = max(0.17, L / 42), at = max(0.034, L / 130), ac = max(0.045, L / 120);
    for (const v of kafa) { const n = v.x.length; if (!n) continue; const X = i => gx + (v.x[i] - mx) * ca - (v.y[i] - my) * sa, Y = i => gy + (v.x[i] - mx) * sa + (v.y[i] - my) * ca; let px = X(0), py = Y(0), yol = 0, sy = ay * 0.5, st = 0, cx = px, cy = py, cs = 0, boyu = 0; for (let i = 1; i < n; i++) boyu += hypot(X(i) - X(i - 1), Y(i) - Y(i - 1));
      if (boyu < ay * 1.4) sy = boyu / 2;      // göz gibi küçük vuruş: tek yıldız
      const yildiz = (x, y, buyuk) => { nerden(son); const m = this.rs(); this._ekle(x, y, 0, 0, son[0], son[1], t0 + 0.35 * this.rs(), 0.0135 + 0.017 * m * m + (buyuk ? 0.006 : 0), YILDIZ, 0.62 + 0.75 * m * m + (buyuk ? 0.25 : 0), 1e6, this.rs()); };
      if (n === 1 || boyu < 1e-3) { yildiz(px, py, true); continue; }
      for (let i = 1; i < n; i++) { const qx = X(i), qy = Y(i), d = hypot(qx - px, qy - py); if (d < 1e-5) continue;
        while (sy <= yol + d) { const f = (sy - yol) / d; yildiz(px + (qx - px) * f, py + (qy - py) * f, boyu < ay * 1.4); sy += boyu < ay * 1.4 ? 1e9 : ay * (0.62 + 0.76 * this.rs()); }
        while (st <= yol + d) { const f = (st - yol) / d, w = (this.rs() - 0.5) * 0.045; nerden(son); this._ekle(px + (qx - px) * f - (qy - py) / d * w, py + (qy - py) * f + (qx - px) / d * w, 0, 0, son[0], son[1], t0 + 0.75 * this.rs(), 0.0040 + 0.0045 * this.rs(), TANE, 0.24 + 0.40 * this.rs(), 1e6, this.rs()); st += at * (0.5 + this.rs()); }
        yol += d; px = qx; py = qy; if (yol - cs > ac || i === n - 1) { this._ekle(cx, cy, qx, qy, 0, 0, t0 + 1.25 + 0.75 * cs / max(0.4, boyu), 0.0068, CIZGI, 0.40, 1e6, this.tohum + cs); cx = qx; cy = qy; cs = yol; } }
      this.tohum += 3.7; }
    this._yukle(n0); return true;
  }
  /** Hiç kafa harcanmadıysa: toz bir yıldızda toplanır, parlar, söner */
  parilti(nerden) {
    const n0 = this.n, t = this.t, son = [0, 0], X = this.dik ? 0 : -0.4, Y = 0.1; for (let i = 0; i < 110; i++) { nerden(son); const a = this.rs() * 6.283, d = 0.05 + 0.5 * this.rs() * this.rs(); this._ekle(X + cos(a) * d, Y + sin(a) * d, 0, 0, son[0], son[1], t + 0.5 * this.rs(), 0.004 + 0.005 * this.rs(), TANE, 0.7, 2.3 + 0.6 * this.rs(), this.rs()); }
    nerden(son); this._ekle(X, Y, 0, 0, X, Y, t + 0.7, 0.055, YILDIZ, 1.6, 2.9, 0.31); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.12, u = i % 2 ? 0.17 : 0.36, k = 0.10; this._ekle(X + cos(a) * k, Y + sin(a) * k, X + cos(a) * u, Y + sin(a) * u, 0, 0, t + 1.25 + 0.05 * (i % 4), 0.010, CIZGI, 0.75, 2.0, i * 1.7); }
    this._yukle(n0);
  }
  /** Gece inerken açılan yıldızlar: kafaların çevresinde ve çıkışta yükselinen gökte */
  yildizlar(n = 260) { const n0 = this.n, en = this.dik ? 3.2 : 8.5; for (let i = 0; i < n; i++) { const x = (this.rs() * 2 - 1) * en, y = -0.7 + 11 * Math.pow(this.rs(), 1.5), m = Math.pow(this.rs(), 4); let dolu = false; for (let j = 0; j < this.say && !dolu; j++) { const [gx, gy] = this._goz(j); dolu = hypot(x - gx, y - gy) < 0.72; } if (dolu) continue; this._ekle(x, y, 0, 0, x, y, this.t + 3.2 * this.rs(), 0.0042 + 0.0085 * m, YILDIZ, 0.30 + 0.75 * m, 1e6, this.rs()); } this._yukle(n0); }
  guncelle(dt) { this.t += dt; this.u.uT.value = this.t; }
  sonum(q) { this.u.uSon.value = 1 - yum(0.56, 0.90, q); if (q > 0.91) this.o.visible = false; }
  kapat() { this.o.removeFromParent(); this.g.dispose(); this.o.material.dispose(); }
}
