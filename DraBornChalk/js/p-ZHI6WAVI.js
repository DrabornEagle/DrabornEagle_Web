import{D as E,Ea as z,G as g,J as P,Ka as c,Na as k,O as S,Oa as s,Q as U,S as F,U as G,W as L,Z as O,a as Y,b as R,ba as K,ca as $,e as H,i as y,la as I,ma as T,n as h,r as M,s as _,va as A,w as B,x as q,za as a}from"./p-HCR33PCG.js";var l0={};Y(l0,{disariGorunur:()=>N,geceT:()=>j,gokGLSL:()=>C,gunesYonu:()=>V,kur:()=>s0});var j=e=>e<a("donus",0)?.8*z(a("dere",2),a("dere",7.8),e)+.2*z(a("dere",7.6),a("dere",11.6),e):0,Z=Math.atan2(s.z,-s.x),J=Math.asin(s.y),V=(e,t=new g)=>{let n=J-e*22.5*Math.PI/180,r=Z-e*10*Math.PI/180;return t.set(-Math.cos(r)*Math.cos(n),Math.sin(n),Math.sin(r)*Math.cos(n))},Q=e=>`vec3(${e.map(t=>Math.cbrt(t).toFixed(4)).join(",")})`,o=e=>`gk_an(${e.map(Q).join(",")})`,X=[[2.6,1.26,.4],[2.3,.84,.19],[1.45,.34,.07],[.3,.088,.03],[.025,.0205,.0125]],e0=[[.8,.58,.58],[.56,.36,.4],[.22,.145,.19],[.045,.038,.043],[.0205,.0178,.0115]],t0=[[1.3,.8,.5],[.98,.5,.32],[.4,.175,.17],[.062,.046,.048],[.0076,.0092,.007]],a0=[[.33,.36,.5],[.27,.27,.38],[.1,.092,.145],[.022,.0245,.0295],[.0068,.0086,.0067]],i0=[[.095,.158,.265],[.072,.11,.185],[.024,.0385,.064],[.0062,.0112,.0135],[.0027,.0046,.0038]],o0=[[2.3,1.42,.72],[2.5,.98,.34],[1.45,.34,.15],[.09,.032,.026],[.003,.0028,.0019]],n0=[[.4,.38,.49],[.23,.18,.27],[.082,.06,.094],[.015,.0142,.0175],[.005,.0058,.0046]],C=`
#ifndef TEB_GOK
#define TEB_GOK
uniform float uGece; uniform vec3 uGunes;
// Be\u015F anahtar aras\u0131nda k\xFCpk\xF6k uzay\u0131nda ge\xE7i\u015F: \xFC\xE7 onluk aral\u0131k g\xF6ze e\u015Fit ad\u0131m gelir.
vec3 gk_an(vec3 a, vec3 b, vec3 c, vec3 d, vec3 e){ float g = uGece; vec3 r = mix(a, b, clamp(g/0.26, 0.0, 1.0)); r = mix(r, c, clamp((g-0.26)/0.24, 0.0, 1.0)); r = mix(r, d, clamp((g-0.50)/0.25, 0.0, 1.0)); r = mix(r, e, clamp((g-0.75)/0.25, 0.0, 1.0)); return r*r*r; }
vec3 gk_ufukG(){ return ${o(X)}; } vec3 gk_ufukK(){ return ${o(e0)}; } vec3 gk_ortaG(){ return ${o(t0)}; } vec3 gk_ortaK(){ return ${o(a0)}; } vec3 gk_tepe(){ return ${o(i0)}; }
/** G\xFCne\u015Fin y\xFCzeye dik \u0131\u015F\u0131n\u0131m\u0131: al\xE7ald\u0131k\xE7a k\u0131zar\u0131r, ufkun alt\u0131nda s\xF6ner. */
vec3 gunesIsigi(){ float e = asin(clamp(uGunes.y, -1.0, 1.0))*57.2958, m = 1.0/(max(uGunes.y, 0.0) + 0.15*pow(max(e, 0.0) + 3.885, -1.253)); return 13.5*exp(-m*vec3(0.055, 0.116, 0.262))*smoothstep(-0.6, 0.9, e); }
/** Bulutsuz g\xF6\u011F\xFCn \u0131\u015F\u0131mas\u0131. d birim y\xF6n; ufkun alt\u0131 ufuk rengidir. */
vec3 gokRengi(vec3 d){
  float h = max(d.y, 0.0); vec2 a = d.xz/max(length(d.xz), 1e-4), s = uGunes.xz/max(length(uGunes.xz), 1e-4); float ca = dot(a, s), w = pow(clamp(0.5 + 0.5*ca, 0.0, 1.0), 3.2);
  vec3 U = mix(gk_ufukK(), gk_ufukG(), w), O = mix(gk_ortaK(), gk_ortaG(), w), T = gk_tepe();
  float gc = smoothstep(0.75, 1.0, uGece); U *= 1.0 + gc*(0.26*a.x*a.y - 0.16*a.y + 0.10*a.x);   // kentin solu\u011Fu her y\xF6nde ayn\u0131 de\u011Fil
  vec3 c = T + (O - T)*exp(-h*2.35) + (U - O)*exp(-h*mix(9.5, 12.5, gc));
  float mu = clamp(dot(d, uGunes), 0.0, 1.0), A = 1.0 - smoothstep(0.30, 0.62, uGece); vec3 G = gk_ufukG();
  c += A*(G*(0.34*pow(mu, 9.0) + 0.75*pow(mu, 70.0)) + (G + 0.35)*(1.7*pow(mu, 700.0) + 3.6*pow(mu, 5200.0)));   // ayla
  return c;
}
/** G\xF6lgedeki y\xFCzeye d\xFC\u015Fen g\xF6k \u0131\u015F\u0131\u011F\u0131 (ortalama \u0131\u015F\u0131ma). n y\xFCzey normali. */
vec3 gokOrtami(vec3 n){
  vec2 s = uGunes.xz/max(length(uGunes.xz), 1e-4); vec3 G = gk_ortaG(), K = gk_ortaK(), T = gk_tepe(); float u = 0.5 + 0.5*n.y, y = dot(n.xz, s);
  return (T*0.62 + (G + K)*0.20)*u + mix(K, G, 0.5 + 0.5*y)*0.34*(1.0 - 0.55*abs(n.y)) + gunesIsigi()*0.010*(1.0 - u);
}
/** Sisin pay\u0131 0..1: denizin \xFCst\xFCnde koyu, y\xFCkseldik\xE7e seyrek (kapal\u0131 form). */
float sisPayi(vec3 kam, vec3 p){
  float L = distance(kam, p), a = max((kam.y + 38.0)/55.0, 0.0), b = max((p.y + 38.0)/55.0, 0.0), f = b - a, k = abs(f) < 0.01 ? exp(-a) : (exp(-a) - exp(-b))/f;
  return 1.0 - exp(-L*(mix(0.000115, 0.000070, uGece) + mix(0.00029, 0.000135, uGece)*k));
}
vec3 sisRengi(vec3 d){ d.y = max(d.y, 0.0) + 0.018; d = normalize(d); vec3 c = gokRengi(d); float w = 1.0 - smoothstep(0.35, 0.75, uGece); return c*mix(vec3(1.0), vec3(0.70, 0.60, 0.80), w); }   // g\xFCnd\xFCz sisi mor: tepeler alt\u0131n g\xF6\u011F\xFCn \xF6n\xFCnde siluet kal\u0131r
vec3 sis(vec3 c, vec3 kam, vec3 p){ return mix(c, sisRengi(normalize(p - kam)), sisPayi(kam, p)); }
#endif
`,r0=`precision highp float; precision highp int; in vec2 vUv; out vec4 o;
uvec3 pcg(uvec3 v){ v = v*1664525u + 1013904223u; v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y; v ^= v >> 16u; v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y; return v; }
vec2 h2(ivec2 p, ivec2 T, int t){ p = ((p % T) + T) % T; return vec2(pcg(uvec3(p, t)).xy)*(1.0/4294967295.0); }
float pg(vec2 p, ivec2 T, int t){ vec2 i = floor(p), f = p - i, u = f*f*f*(f*(f*6.0-15.0)+10.0); ivec2 k = ivec2(i);
  #define G(a,b) dot(normalize(h2(k+ivec2(a,b),T,t)*2.0-1.0001), f - vec2(a,b))
  return 1.4*mix(mix(G(0,0),G(1,0),u.x), mix(G(0,1),G(1,1),u.x), u.y); }
float wo(vec2 p, ivec2 T, int t){ ivec2 k = ivec2(floor(p)); vec2 f = fract(p); float d = 9.0; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = vec2(x,y), q = g + h2(k+ivec2(x,y),T,t) - f; d = min(d, dot(q,q)); } return sqrt(d); }
float fb(vec2 p, ivec2 T, int n, int t){ float a = 0.5, s = 0.0, w = 0.0; for(int i=0;i<n;i++){ s += a*pg(p,T,t+i); w += a; p *= 2.0; T *= 2; a *= 0.52; } return s/w; }
void main(){ vec2 u = vUv; vec2 e = vec2(fb(u*3.0, ivec2(3), 4, 50), fb(u*3.0, ivec2(3), 4, 60));
  float a = 0.5, s = 0.0, w = 0.0; vec2 p = u*5.0 + e*0.55; ivec2 T = ivec2(5); for(int i=0;i<6;i++){ s += a*(1.0 - 1.15*wo(p, T, 10+i)); w += a; p *= 2.0; T *= 2; a *= 0.5; } float kab = clamp(s/w*0.95 + 0.30*fb(u*5.0, ivec2(5), 5, 90) + 0.20, 0.0, 1.0);
  vec2 q = u + e*vec2(0.10, 0.045); float lif = 0.0, z = 0.0, b = 0.5; vec2 f = vec2(2.0, 11.0); for(int i=0;i<6;i++){ lif += b*(1.0 - abs(pg(q*f, ivec2(f), 30+i))*1.9); z += b; f *= 2.0; b *= 0.56; } lif = clamp(lif/z*0.75 + 0.35*fb(u*4.0, ivec2(4), 4, 70), 0.0, 1.0);
  o = vec4(kab, lif, 0.5 + 0.62*fb(u*4.0, ivec2(4), 7, 5), 0.5 + 0.62*fb(u*24.0, ivec2(24), 5, 20)); }`,u0=k.goz.map(([e,t])=>new F(new g(c.x0-c.duvar,k.y0,e),new g(c.x0,k.y1,t))),W=new K,c0=new S;function N(e){return e.matrixWorld.elements[12]<c.x0-.02?!0:(W.setFromProjectionMatrix(c0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),u0.some(t=>W.intersectsBox(t)))}async function s0(e){let t=new U;e.sahne.add(t);let n=1024,r=new P(n,n,{type:B,format:q,depthBuffer:!1,generateMipmaps:!0,minFilter:_,magFilter:M,wrapS:h,wrapT:h,anisotropy:12});new A(r0).ciz(e.r,r),e.r.setRenderTarget(null);let l=e.gok={uGece:{value:0},uGunes:{value:s.clone()},uBulut:{value:r.texture}},D={...l,uTa:e.U.uTa,uPiksel:e.U.uPiksel},x=new O(new I(100,24,16),new T({glslVersion:E,side:R,depthWrite:!1,uniforms:D,vertexShader:"out vec3 d; void main(){ d = position; gl_Position = projectionMatrix*viewMatrix*vec4(position + cameraPosition, 1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`precision highp float; in vec3 d; out vec4 o; uniform highp sampler2D uBulut; uniform float uTa, uPiksel; ${C}
      vec2 kat(vec3 d, float H){ const float R = 520.0; float b = R*d.y; return d.xz*(sqrt(b*b + 2.0*R*H + H*H) - b); }          // H km y\xFCkseklikteki bulut tabakas\u0131na izd\xFC\u015F\xFCm (km); ufukta katmanlar s\u0131kla\u015F\u0131r
      vec3 gun(){ return ${o(o0)}; } vec3 gol(){ return ${o(n0)}; }
      float yogun(vec2 p, float kap){ vec4 a = texture(uBulut, p/19.0 + 0.13), c = texture(uBulut, p.yx/6.1 + 0.4); return smoothstep(0.50, 1.02, a.r*0.66 + c.r*0.24 + (a.a - 0.5)*0.22 + kap); }
      void main(){
        vec3 y = normalize(d); vec3 c = gokRengi(y); float gc = smoothstep(0.55, 0.98, uGece), mu = clamp(dot(y, uGunes), 0.0, 1.0), h = y.y;
        if(h > -0.002){
          vec3 G = gun(), S = gol(), uf = sisRengi(y); vec2 s = normalize(uGunes.xz);
          // y\xFCksek, taranm\u0131\u015F ince bulut
          { vec2 p = kat(y, 8.5); float u = length(p); p += vec2(0.012, 0.004)*uTa + vec2(11.0, 3.6)*uGece; float k = texture(uBulut, p/170.0 + vec2(0.62, 0.17)).b, n = texture(uBulut, vec2(p.x*0.80 + p.y*0.60, -p.x*0.60 + p.y*0.80)/vec2(74.0, 60.0)).g, m = texture(uBulut, p/23.0).a;
            float q = smoothstep(0.42, 0.95, n*0.72 + (m - 0.5)*0.22 + (k - 0.5)*1.25)*exp(-u*0.010); float a = q*0.62; vec3 r = G*(0.42 + 0.75*pow(mu, 5.0) + 2.1*pow(mu, 48.0)) + S*0.35; c = mix(c, mix(uf, r, exp(-u*0.012)), a*mix(1.0, 0.55, gc)); }
          // al\xE7ak, k\xFCmeli bulut: kenar\u0131 g\xFCne\u015Fi ge\xE7irir, g\xF6be\u011Fi g\xF6lgede
          { vec2 p = kat(y, 2.1); float u = length(p); p += vec2(0.0105, 0.0045)*uTa + vec2(6.2, 2.4)*uGece; /* gece inerken bulutlar da h\u0131zlan\u0131r: zaman akar */ float k = texture(uBulut, p/118.0 + vec2(0.10, 0.55)).b; k = (k - 0.5)*1.5 - 0.02 - 0.16*smoothstep(0.25, 0.75, h);
            float q = yogun(p, k); if(q > 0.002){ float g1 = 0.4, g2 = 0.4; if(uGece < 0.92){ g1 = yogun(p + s*0.55, k); g2 = yogun(p + s*1.7, k); } float T = exp(-(q*0.55 + g1*1.25 + g2*0.9)*1.25), a = 1.0 - exp(-q*3.4);
              vec3 r = S*(0.72 + 0.55*(1.0 - q)) + G*T*(0.55 + 0.9*pow(mu, 4.0) + 3.4*pow(mu, 36.0)); c = mix(c, mix(uf, r, exp(-u*0.026)), a*mix(0.94, 0.42, gc)*smoothstep(-0.002, 0.03, h)); } }
        }
        // gece g\xF6\u011F\xFC tahtad\u0131r: silinmi\u015F tebe\u015Firin belli belirsiz s\xFCrme izleri
        if(gc > 0.0){ float az = atan(y.x - y.z, -y.x - y.z), yk = max(h, 0.0); vec2 q = vec2(az*0.30, yk*0.95); float e = texture(uBulut, vec2(q.x*0.90 + q.y*0.55, q.y*1.25 - q.x*0.42 + 0.10*sin(az*2.3))*vec2(0.62, 0.42) + 0.21).g, f = texture(uBulut, q*vec2(0.42, 0.55) + 0.7).b, i = texture(uBulut, q*vec2(2.3, 2.0)).a; c *= 1.0 + gc*((e - 0.5)*0.34 + (f - 0.5)*0.75 + (i - 0.5)*0.14)*smoothstep(0.0, 0.10, yk); }
        // g\xFCne\u015F diski
        float r = acos(clamp(dot(y, uGunes), -1.0, 1.0)); c += gunesIsigi()*9.0*(1.0 - smoothstep(0.0046, 0.0050 + uPiksel, r))*(0.55 + 0.45*sqrt(max(0.0, 1.0 - r*r/2.3e-5)));
        o = vec4(max(c, vec3(0.0)), 1.0);
      }`}));x.frustumCulled=!1,x.renderOrder=90,t.add(x);let u=e.yazi.rastgele(407),w=[],b=[];for(let i=0;i<230;i++){let p=Math.asin(.05+.95*u()),m=u()*6.2832,f=Math.pow(u(),5);w.push(Math.cos(m)*Math.cos(p),Math.sin(p),Math.sin(m)*Math.cos(p)),b.push(.05+f*.95,u(),u())}let d=new L;d.setAttribute("position",new G(w,3)),d.setAttribute("v",new G(b,3));let v=new $(d,new T({glslVersion:E,transparent:!0,depthWrite:!1,blending:H,blendSrc:y,blendDst:y,uniforms:{uGece:l.uGece,uTa:e.U.uTa,uEkran:e.U.uEkran},vertexShader:`in vec3 v; uniform float uGece, uTa; uniform vec2 uEkran; out vec3 k; void main(){ gl_Position = projectionMatrix*viewMatrix*vec4(position*100.0 + cameraPosition, 1.0); gl_Position.z = gl_Position.w; float o = uEkran.y/1080.0, r = (1.15 + 1.1*v.x)*max(o, 0.6);
      float ac = smoothstep(0.80 - 0.10*v.x, 0.98, uGece), kir = 1.0 + 0.30*sin(uTa*(3.0 + 4.0*v.y) + v.z*40.0)*sin(uTa*(1.3 + v.z) + v.y*30.0), sonum = smoothstep(0.05, 0.42, position.y); k = vec3(0.86, 0.85, 0.78)*(0.05 + 0.50*v.x)*ac*kir*sonum; gl_PointSize = r*3.2; }`,fragmentShader:"precision highp float; in vec3 k; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.0 - 1.0; float d = dot(q, q); o = vec4(k*max(0.0, exp(-d*4.2) - 0.015), 0.0); }"}));return v.frustumCulled=!1,v.renderOrder=1,t.add(v),{ad:"gok",kok:t,etkin:i=>i<a("delik",3.7)||i>a("donus",4.8),guncelle(i,p,m){let f=l.uGece.value=j(i);V(f,l.uGunes.value),v.visible=f>.7,t.visible=N(m)}}}export{j as a,C as b,N as c,l0 as d};
