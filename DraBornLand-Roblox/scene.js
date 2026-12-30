// Instanced voxel renderer. One static batch for the shared map, another for moving entities.
const corners=[
  [0,0,1,1,0,0,0,1,0],[0,0,-1,-1,0,0,0,1,0],
  [1,0,0,0,0,-1,0,1,0],[-1,0,0,0,0,1,0,1,0],
  [0,1,0,1,0,0,0,0,-1],[0,-1,0,1,0,0,0,0,1]
];
const cube=[];
for(const [x,y,z,ax,ay,az,bx,by,bz] of corners){
  for(const [u,v] of [[-1,-1],[1,-1],[1,1],[1,1],[-1,1],[-1,-1]]){
    cube.push((x+u*ax+v*bx)*.5,(y+u*ay+v*by)*.5,(z+u*az+v*bz)*.5,x,y,z);
  }
}
const lights=`
const vec3 sun=vec3(-.4866643,.8111071,.3244428);
vec3 sunspace(vec3 p){
  vec3 right=normalize(cross(vec3(0,1,0),sun)), up=cross(sun,right);
  return vec3(dot(p,right)/38.,dot(p,up)/38.,-dot(p,sun)/68.);
}`;
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 center;
layout(location=3) in vec3 extent;
layout(location=4) in vec3 shade;
layout(location=5) in vec3 style;
uniform vec3 camera, forward, right, up;
uniform vec2 lens;
uniform int pass;
uniform float time;
out vec3 world, nrm, color, local, span;
flat out float kind;
${lights}
void main(){
  kind=mod(style.x,8.);
  vec3 localPos=position*extent;
  mat3 yaw=mat3(style.y,0.,-style.z,0.,1.,0.,style.z,0.,style.y);
  if(style.x>=8.){
    float co=cos(.83),si=sin(.83);
    yaw=yaw*mat3(1.,0.,0.,0.,co,si,0.,-si,co);
  }
  world=center+yaw*localPos;
  nrm=yaw*normal;
  local=localPos;
  span=extent;
  color=shade;
  if(pass==1){
    gl_Position=vec4(sunspace(world),1.);
  }else{
    vec3 delta=world-camera;
    float depth=dot(delta,forward);
    gl_Position=vec4(dot(delta,right)*lens.x,dot(delta,up)*lens.y,depth*1.00061-.10003,depth);
  }
}`;
const commons=`
float noise3(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.x+p.y)*p.z);
}
vec3 skyColor(vec3 ray,float night,float dusk){
  float v=clamp(ray.y,0.,1.);
  vec3 day=mix(vec3(.94,.965,1.),vec3(.12,.59,.98),sqrt(min(1.,v*1.48+.055)));
  day=mix(day,vec3(.21,.64,.98),clamp(-ray.y*1.35,0.,.77));
  vec3 evening=mix(vec3(1.,.61,.39),vec3(.55,.35,.76),sqrt(v));
  vec3 dark=mix(vec3(.26,.26,.56),vec3(.035,.045,.18),sqrt(v+.02));
  return mix(mix(day,evening,dusk),dark,night);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 world, nrm, color, local, span;
flat in float kind;
uniform sampler2D shadows;
uniform vec3 camera;
uniform float night,dusk,time;
uniform int pass;
out vec4 outPixel;
${lights}
${commons}
float occlusion(vec3 p){
  if(max(abs(p.x),abs(p.y))>.997)return 1.;
  vec3 uv=p*.5+.5;
  float total=0.;
  for(int x=-1;x<=1;x+=2)for(int y=-1;y<=1;y+=2){
    total+=step(uv.z-.0005,texture(shadows,uv.xy+vec2(float(x),float(y))*.00034).r);
  }
  return .25*total;
}
void main(){
  vec3 view=normalize(world-camera);
  float distanceToEye=length(world-camera);
  vec3 c=color;
  vec3 p=world+nrm*.002;
  vec3 dims=span*.5-abs(local);
  vec3 bounds=dims+abs(nrm)*50.;
  float edge=min(bounds.x,min(bounds.y,bounds.z));
  float light=dot(nrm,sun);
  float shadow=light>0.?occlusion(sunspace(world+nrm*.019)):1.;
  float blot=noise3(floor(p*6.));
  float speck=noise3(floor(p*12.));
  if(kind==5.){
    if(edge>.024)discard;
    outPixel=vec4(.71,1.,.91,1.);return;
  }
  if(kind==2.&&abs(nrm.y)<.2){
    float stripe=noise3(floor(vec3(p.x*8.,p.y*.65,p.z*8.)));
    c*=.81+stripe*.34;
  }
  if(kind==3.&&abs(nrm.y)<.2&&local.y<.24-noise3(floor(vec3(p.x*9.,0.,p.z*9.)))*.25)
      c=vec3(.65,.38,.215);
  if(kind==4.){
    float water=noise3(floor(vec3(p.x*7.,(p.y+time*3.)*.8,p.z*6.)));
    c=mix(c,vec3(.72,.99,1.),water>.84?.4:.0);
  }
  if(kind<5.) c*=1.+(blot-.5)*.11+(speck-.5)*.055;
  float bevel=1.-smoothstep(.001,.022,edge);
  vec3 amb=vec3(.72,.785,.92)+nrm.y*.092;
  vec3 direct=vec3(.43,.384,.26)*max(0.,light)*shadow;
  vec3 lit=c*(amb+direct);
  lit=mix(lit,c*vec3(1.05,.72,.72)+direct*.22,dusk*.69);
  lit=mix(lit,c*(vec3(.32,.43,.74)+.12*nrm.y+.22*shadow*max(0.,light)),night);
  if(kind==1.)lit=c*(1.09+.075*sin(time*2.7+world.y));
  if(kind==6.)lit=c;
  lit+=bevel*.058;
  float fog=smoothstep(21.,88.,distanceToEye)*.81;
  outPixel=vec4(mix(lit,skyColor(view,night,dusk),fog),1.);
}`;
const skyVertex=`#version 300 es
out vec2 uv;
void main(){
  vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  uv=v;
  gl_Position=vec4(v,1.,1.);
}`;
const skyFragment=`#version 300 es
precision highp float;
in vec2 uv;
uniform vec3 forward, right, up;
uniform vec2 lens;
uniform float night,dusk,time;
out vec4 outPixel;
${commons}
void main(){
  vec3 ray=normalize(forward+right*uv.x/lens.x+up*uv.y/lens.y);
  vec3 c=skyColor(ray,night,dusk);
  float sun=length(ray-normalize(vec3(.09,.34,-1.)));
  c+=vec3(1.,.79,.39)*(1.-night)*(.29*exp(-sun*4.)+.64*exp(-sun*16.)+step(sun,.049));
  if(ray.y>.01){
    vec3 pix=floor(ray*350.);
    float star=noise3(pix);
    c+=night*step(.998,star)*(.75+.25*sin(time*2.+pix.x));
  }
  outPixel=vec4(c,1.);
}`;
export function unit(v){const d=Math.hypot(...v)||1;return v.map(n=>n/d)}
const typeMap={glint:1,gem:1,eye:1,light:1,lamp:1,wood:2,root:2,moss:3,grass:3,mint:3,fern:3,water:4,sky:4,outline:5,cloud:6};
export function renderer(canvas,land){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
  if(!gl)throw Error('WebGL 2 desteklenmiyor. Donanım hızlandırmasını etkinleştir veya Roblox ile aç.');
  function compile(vs,fs){
    const program=gl.createProgram();
    function attach(type,source){
      const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
    }
    attach(gl.VERTEX_SHADER,vs);attach(gl.FRAGMENT_SHADER,fs);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    const u={};
    for(const name of ['camera','forward','right','up','lens','pass','time','dusk','night','shadows'])u[name]=gl.getUniformLocation(program,name);
    return {program,u};
  }
  const main=compile(vertex,fragment), backdrop=compile(skyVertex,skyFragment);
  const depth=compile(vertex,`#version 300 es
  precision highp float;
  void main(){}`);
  const vertices=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cube),gl.STATIC_DRAW);
  function attrib(i,stride,offset,divisor){
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,stride*4,offset*4);
    gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,divisor);
  }
  function batch(dynamic){
    const vao=gl.createVertexArray(), instances=gl.createBuffer();
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
    attrib(0,6,0,0);attrib(1,6,3,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,instances);
    for(let i=0;i<4;i++)attrib(i+2,12,i*3,1);
    let count=0;
    return {
      update(data){
        count=data.length/12;
        gl.bindBuffer(gl.ARRAY_BUFFER,instances);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
      },
      draw(){
        gl.bindVertexArray(vao);gl.drawArraysInstanced(gl.TRIANGLES,0,36,count);
      }
    };
  }
  const fixed=batch(false),moving=batch(true);
  const shadowSize=1536,shadow=gl.createTexture(),frame=gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D,shadow);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,shadowSize,shadowSize,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for(const key of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.NEAREST);
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadow,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Gölge belleği açılamadı.');
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const colors={outline:[1,1,1]};
  for(const [k,hex] of Object.entries(land.tones)) colors[k]=hex.match(/../g).map(num=>parseInt(num,16)/255);
  function box(arr,x,y,z,w,h,d,k,cos=1,sin=0,tilt=false){
    arr.push(x,y,z,w,h,d,...colors[k],(typeMap[k]||0)+(tilt?8:0),cos,sin);
  }
  function figure(arr,name,pos,angle=0,scale=1){
    const cs=Math.cos(angle),sn=Math.sin(angle);
    const tilt=name==='boss',co=tilt?Math.cos(.83):1,si=tilt?Math.sin(.83):0;
    for(const [x,y,z,w,h,d,k] of land.models[name]){
      const height=y*co-z*si,depth=y*si+z*co;
      box(arr,pos[0]+(x*cs+depth*sn)*scale,pos[1]+height*scale,pos[2]+(depth*cs-x*sn)*scale,w*scale,h*scale,d*scale,k,cs,sn,tilt);
    }
  }
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
  function rebuild(tiles){
    const data=[];
    for(const [x,y,z,k] of tiles.values())box(data,x,y,z,1,1,1,k);
    for(const b of land.decor)box(data,...b);
    figure(data,'guide',land.guide,.26);
    fixed.update(data);
    gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.viewport(0,0,shadowSize,shadowSize);
    gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(depth.program);
    gl.uniform1i(depth.u.pass,1);fixed.draw();gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  }
  function draw(view){
    const {eye,dir,angle,time,night,dusk,focus,foes,boss,meteors,sparks,beam}=view;
    const rect=canvas.getBoundingClientRect();
    const scale=Math.min(devicePixelRatio||1,Math.sqrt(2300000/(rect.width*rect.height)),2);
    const w=Math.round(scale*rect.width),h=Math.round(scale*rect.height);
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const right=unit([-dir[2],0,dir[0]]);
    const up=[-right[2]*dir[1],right[2]*dir[0]-right[0]*dir[2],right[0]*dir[1]];
    const lens=1/Math.tan(angle*Math.PI/360);
    function uniforms(prog){
      const loc=prog.u;
      gl.useProgram(prog.program);
      gl.uniform3fv(loc.camera,eye);
      gl.uniform3fv(loc.forward,dir);
      gl.uniform3fv(loc.right,right);gl.uniform3fv(loc.up,up);
      gl.uniform2f(loc.lens,lens*h/w,lens);
      gl.uniform1f(loc.time,time);gl.uniform1f(loc.night,night);gl.uniform1f(loc.dusk,dusk);
    }
    gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);uniforms(backdrop);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);uniforms(main);gl.uniform1i(main.u.pass,0);gl.uniform1i(main.u.shadows,0);
    gl.bindTexture(gl.TEXTURE_2D,shadow);
    fixed.draw();
    const data=[];
    for(const [x,y,z,size] of land.clouds){
      const drift=4*Math.sin(time*.057+z);
      box(data,x+drift,y,z,size,1,5,'cloud');
      box(data,x+drift,y+.83,z,size*.51,1.2,3.8,'cloud');
    }
    if(focus)box(data,...focus,1.012,1.012,1.012,'outline');
    for(const f of foes)figure(data,'golem',f.pos,Math.atan2(eye[0]-f.pos[0],eye[2]-f.pos[2]));
    if(boss)figure(data,'boss',boss);
    for(const {pos:[x,y,z],remaining} of meteors){
      const h=28*(1-(1-remaining/2.15)**2);
      box(data,x,y+.05,z,4.3,.04,4.3,'eye');
      box(data,x,y+h,z,1.22,1.22,1.22,'lamp',Math.cos(time*3),Math.sin(time*3));
      box(data,x,y+h+1,z,.7,1.9,.7,'eye');
    }
    for(const s of sparks)box(data,...s.p,s.size,s.size,s.size,s.k);
    if(beam&&boss)for(let i=1;i<=88;i++){
      const delta=i/88;
      box(data,...boss.map((x,j)=>x*delta+beam[j]*(1-delta)),.32,.32,.32,'gem');
    }
    for(let i=0;i<26;i++){
      const z=4-Math.cos(i*4.82)*8;
      box(data,Math.sin(i*8)*11,.81+Math.sin(i+time*.73)*.56,z,.045,.045,.045,'light');
    }
    moving.update(data);moving.draw();
  }
  return {draw,rebuild};
}
