// Boğaz'dan göğe çıkış: gök açılır (yıldızlar, samanyolu, renkli toz), adamın arkasında çizgi yıldız tozuna dönüşür.
// İki çizim: bütün göğü boyayan tek kubbe ve tek örnekli ağdaki kıvılcımlar. Uzayın ilk saniyelerinde de durur, uzay katmanı üstüne açılır.
import * as THREE from 'three';
const { min, max, sin, cos, PI } = Math, KAP = 3000;
const yum = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const PERDE = 'uniform float uT; bool kapali(){ return uT < 60.0 || uT > 112.0; }';   // dönüşte dünya yeniden çizilirken görünmesin

export class Goge {
  /** b: film bağlamı; zaman: köprü örgüsünün saati (kıvılcımlar çizgiyle aynı saatte yaşar) */
  constructor(b, zaman) {
    this.b = b; this.zaman = zaman; const u = this.u = { uT: b.U.uT, uTa: b.U.uTa, uPiksel: b.U.uPiksel, uBulut: b.gok?.uBulut || { value: null }, uAc: { value: new THREE.Vector4() }, uC: { value: new THREE.Vector3(0, 0.4, 1) }, uB: { value: new THREE.Vector3(1, 0, 0) }, uN: { value: new THREE.Vector3(0, 1, 0) } };
    // ---- gök. uAc: x zemin rengi, y yıldızlar, z samanyolu, w renkli toz. uC: samanyolunun göbeği, uB: bant yönü, uN: bandın dikmesi
    this.kubbe = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, transparent: true, depthWrite: false, uniforms: u, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `out vec3 d; uniform vec4 uAc; ${PERDE} void main(){ d = position; if(kapali() || uAc.x <= 0.0){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } gl_Position = projectionMatrix*viewMatrix*vec4(position + cameraPosition, 1.0); gl_Position.z = gl_Position.w; }`,
      fragmentShader: /* glsl */`precision highp float; precision highp int; in vec3 d; out vec4 o; uniform highp sampler2D uBulut; uniform vec4 uAc; uniform vec3 uC, uB, uN; uniform float uTa, uPiksel;
        uvec3 pcg(uvec3 v){ v = v*1664525u + 1013904223u; v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y; v ^= v >> 16u; v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y; return v; }
        vec3 h3(ivec3 p){ return vec3(pcg(uvec3(p + 4096)))*(1.0/4294967295.0); }
        /** bir kat yıldız: q küp yüzünde yer (-1..1), N yüzdeki göz sayısı */
        vec3 yil(vec2 q, float yuz, float N, float oran, float par, float px){ vec2 g = q*N*0.5; ivec2 k = ivec2(floor(g)); vec3 r = h3(ivec3(k, int(yuz)*7 + int(N))); if(r.z > oran) return vec3(0.0); vec3 s = h3(ivec3(k + 57, int(yuz)*7 + int(N) + 3)); vec2 c = (fract(g) - 0.25 - 0.5*r.xy)*2.0/N; float m = pow(s.x, 5.0), e = px*(1.05 + 1.5*m), a = dot(c, c)/(e*e);
          float kir = 1.0 + 0.35*sin(uTa*(1.6 + 3.0*s.y) + s.z*50.0); vec3 rk = mix(vec3(0.74, 0.84, 1.25), vec3(1.20, 0.94, 0.74), smoothstep(0.35, 0.95, s.y)); return rk*(par*(0.22 + 2.6*m)*kir)*(exp(-a*1.5) + 0.05*m*exp(-a*0.10)); }
        void main(){ vec3 y = normalize(d); float h = y.y; if(h < -0.12) discard; float su = smoothstep(-0.12, -0.075, h);   // ufkun az altı da boyanır: kamera yüksekken uzak denizin bittiği yerde şerit kalmasın
         
          float v = dot(y, uN), bx = atan(dot(y, uB), dot(y, uC)); vec2 q = vec2(bx, v);
          vec4 n0 = texture(uBulut, q*vec2(0.23, 0.31) + vec2(0.13, 0.42)), n1 = texture(uBulut, q*vec2(0.62, 0.80) + vec2(0.71, 0.08) + (n0.b - 0.5)*0.16), n2 = texture(uBulut, q.yx*vec2(1.9, 1.5) + 0.33 + (n1.b - 0.5)*0.10);
          float bul = n0.b*0.55 + n1.b*0.30 + n2.b*0.15, ip = n1.r*0.6 + n2.r*0.4;
          // zemin: tepede lacivert, aşağıda mor, ufukta kentin sıcağı
          vec3 c = mix(vec3(0.0072, 0.0052, 0.0150), vec3(0.0030, 0.0046, 0.0110), smoothstep(0.05, 0.62, h + (bul - 0.5)*0.3)); c = mix(vec3(0.024, 0.0135, 0.0140), c, smoothstep(-0.02, 0.17, h)); c *= 0.55 + 0.45*smoothstep(-0.07, 0.03, h);
          // samanyolu: ortası parlak bant, içinden kara toz damarı geçer
          float gob = exp(-bx*bx*1.5), en = 0.135 + 0.085*gob, vv = v + (n0.b - 0.5)*0.16, bant = exp(-vv*vv/(en*en)), dam = smoothstep(0.045 + 0.05*gob, 0.0, abs(vv + (n1.b - 0.5)*0.17 - 0.012))*smoothstep(0.30, 0.62, n1.r + 0.25*(n2.r - 0.5)); float ys = bant*(0.34 + 0.66*gob)*(0.35 + 1.5*smoothstep(0.25, 0.85, ip*0.6 + bul*0.4))*(1.0 - 0.86*dam);
          vec3 sr = mix(vec3(0.40, 0.46, 1.0), vec3(1.0, 0.80, 0.70), smoothstep(0.15, 0.95, bant*gob*1.25)); c += sr*ys*0.062*uAc.z;
          // renkli toz: bandın iki yanında pembe ve mavi bulutlar
          float t1 = smoothstep(0.50, 0.86, n0.b*0.62 + n1.r*0.46), t2 = smoothstep(0.50, 0.84, (1.0 - n0.b)*0.60 + n1.a*0.18 + n2.r*0.34), gen = exp(-v*v*3.2); c += (vec3(0.72, 0.26, 0.56)*t1*(0.45 + n2.r) + vec3(0.12, 0.38, 0.88)*t2*(0.45 + n1.r))*0.026*gen*uAc.w;
          // yıldızlar: üç kat, bantta sıklaşır
          { vec3 a = abs(y); vec2 k; float yz; if(a.z >= a.x && a.z >= a.y){ k = y.xy/a.z; yz = y.z > 0.0 ? 0.0 : 1.0; } else if(a.x >= a.y){ k = y.zy/a.x; yz = y.x > 0.0 ? 2.0 : 3.0; } else { k = y.xz/a.y; yz = 4.0; }
            float px = max(uPiksel, 0.00062), ac = uAc.y; vec3 s = yil(k, yz, 26.0, 0.62*smoothstep(0.0, 0.35, ac), 0.95, px*1.30) + yil(k, yz, 64.0, (0.36 + 0.34*bant)*smoothstep(0.15, 0.8, ac), 0.34, px) + yil(k, yz, 150.0, (0.16 + 0.62*bant*uAc.z)*smoothstep(0.35, 1.0, ac), 0.15, px*0.92); c += s*smoothstep(0.015, 0.16, h)*(1.0 - 0.55*dam*uAc.z); }
          float al = uAc.x*su*(0.86 + 0.14*smoothstep(0.0, 0.10, h)); o = vec4(c*al, al); }` }));
    this.kubbe.frustumCulled = false; this.kubbe.renderOrder = 0.5;
    // ---- kıvılcım: a0 yer, doğuş; a1 hız, ömür; a2 boy (m), tohum, parlaklık, renk payı
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); this.A = ['a0', 'a1', 'a2'].map(ad => { const a = new THREE.InstancedBufferAttribute(new Float32Array(KAP * 4), 4); g.setAttribute(ad, a); return a; }); this.n = 0; g.instanceCount = 1; this.A[0].array[3] = 1e9;
    this.kiv = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { uT: b.U.uT, uPiksel: b.U.uPiksel, uTo: zaman }, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: /* glsl */`in vec4 a0, a1, a2; uniform float uTo, uPiksel; ${PERDE} out vec2 q; flat out vec4 k; void main(){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); q = position.xy; k = vec4(0.0); float t = uTo - a0.w; if(t < 0.0 || t > a1.w || kapali()) return; float f = t/a1.w, r = a2.y; vec3 p = a0.xyz + a1.xyz*(1.0 - exp(-1.5*t))/1.5; p += vec3(sin(t*1.9 + r*40.0), cos(t*1.5 + r*70.0), sin(t*1.3 + r*90.0))*5.0*t; vec4 m = viewMatrix*vec4(p, 1.0); float uz = -m.z; if(uz < 40.0) return;
          float px = uz*uPiksel, w = max(a2.x*(1.0 - 0.55*f), px*1.1); m.xy += position.xy*w*3.2; float kir = 0.55 + 0.45*sin(uTo*(7.0 + 9.0*r) + r*60.0); k = vec4(a2.z*smoothstep(0.0, 0.05, f)*(1.0 - f)*(1.0 - 0.5*f)*kir*min(1.0, 0.35 + a2.x/(px*1.4)), a2.w, smoothstep(2.6, 4.2, a2.x/px), smoothstep(40.0, 140.0, uz)); gl_Position = projectionMatrix*m; }`,
      fragmentShader: /* glsl */`precision highp float; in vec2 q; flat in vec4 k; out vec4 o; void main(){ float d = dot(q, q)*10.24; vec2 b = abs(q); float a = exp(-d*1.6), e = 0.16*max(exp(-d*0.30) - 0.046, 0.0) + k.z*0.5*(exp(-b.x*26.0)*exp(-b.y*4.6) + exp(-b.y*26.0)*exp(-b.x*4.6))*max(0.0, 1.0 - max(b.x, b.y)); a *= k.x*k.w; e *= k.x*k.w; if(a + e < 0.002) discard;
          vec3 c = k.y < 0.5 ? mix(vec3(0.95, 0.93, 0.86), vec3(0.62, 0.74, 1.25), k.y*2.0) : mix(vec3(0.95, 0.93, 0.86), vec3(1.25, 0.62, 0.95), k.y*2.0 - 1.0); o = vec4(c*(a + e)*1.15, min(a, 1.0)*0.6); }` }));
    this.kiv.frustumCulled = false; this.kiv.renderOrder = 33; b.sahne.add(this.kubbe, this.kiv);
  }
  /** Gözü ısıt: gölgelendiriciler bölümün ilk karelerinde derlenir, çıkışta takılma olmaz */
  gor(a) { this.kubbe.visible = this.kiv.visible = a; }
  /** Samanyolunu varış kamerasının göğüne yerleştir: göbeği sağda (galaksinin doğacağı yer), bant sola yukarı uzanır. on, sag: kameranın ileri ve sağ yönü */
  kur(on, sag) { const { uC, uB, uN } = this.u, C = uC.value, B = uB.value, N = uN.value, y = new THREE.Vector3(0, 1, 0); C.copy(on).setY(0).normalize().multiplyScalar(cos(0.40)).addScaledVector(sag, sin(0.40)).normalize().multiplyScalar(cos(0.36)).addScaledVector(y, sin(0.36)).normalize(); B.copy(sag).multiplyScalar(-0.80).addScaledVector(y, 0.60); B.addScaledVector(C, -B.dot(C)).normalize(); N.crossVectors(C, B).normalize(); this.n = 0; this.gor(true); }
  ekle(x, y, z, vx, vy, vz, t0, omur, boy, r, par, renk) { if (this.n >= KAP) return; const i = this.n++ * 4, [A, B, C] = this.A.map(a => a.array); A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = t0; B[i] = vx; B[i + 1] = vy; B[i + 2] = vz; B[i + 3] = omur; C[i] = boy; C[i + 1] = r; C[i + 2] = par; C[i + 3] = renk; }
  yukle() { for (const a of this.A) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } this.g.instanceCount = max(1, this.n); }
  /** q: çıkışın payı 0..1. Önce yıldızlar, sonra samanyolu, sonra renkli toz */
  ac(q) { this.u.uAc.value.set(max(1e-4, yum(0, 0.30, q)), yum(0.0, 0.42, q), yum(0.12, 0.60, q), yum(0.28, 0.86, q)); }
  kapat() { for (const o of [this.kubbe, this.kiv]) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); } }
}
