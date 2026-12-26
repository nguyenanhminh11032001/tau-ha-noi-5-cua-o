// Nen song gradient cua man cho, ve trong luong rieng (worker) nen van troi muot luc luong chinh dang ban dung canh 3D
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;uniform vec2 r;uniform float t,k;
vec3 mau(float i){vec3 c=vec3(.004,.050,.105);c=mix(c,vec3(.006,.135,.250),smoothstep(0.,1.,i));c=mix(c,vec3(.000,.270,.450),smoothstep(1.,2.2,i));c=mix(c,vec3(.006,.440,.600),smoothstep(2.2,3.4,i));c=mix(c,vec3(.020,.660,.780),smoothstep(3.4,4.6,i));return mix(c,vec3(.420,.900,.940),smoothstep(4.6,6.,i));}
vec3 sang(float i){vec3 c=vec3(.955,.985,.995);c=mix(c,vec3(.800,.935,.970),smoothstep(0.,1.,i));c=mix(c,vec3(.560,.860,.930),smoothstep(1.,2.2,i));c=mix(c,vec3(.260,.720,.850),smoothstep(2.2,3.4,i));c=mix(c,vec3(.050,.520,.720),smoothstep(3.4,4.6,i));return mix(c,vec3(.010,.330,.560),smoothstep(4.6,6.,i));}
float song(float x,float i){return .20*sin(x*1.05+i*.92+t*.21)+.105*sin(x*2.05-i*1.55-t*.16)+.040*sin(x*3.9+i*2.4+t*.27);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);p=mat2(.94,-.34,.34,.94)*p;float tr=.5+.5*sin(p.x*.8-p.y*1.1+t*.13);
vec3 c=k<.5?mix(mau(.0),mau(1.6),smoothstep(-.7,1.1,p.y+.25*tr)):mix(sang(1.2),sang(0.),smoothstep(-.5,1.,p.y));
for(int n=0;n<7;n++){float i=float(n),y=.62-i*.205+song(p.x,i),d=y-p.y,w=.34+.16*sin(p.x*1.3+i*1.7+t*.19);if(d>-.012){float a=smoothstep(-.004,.004,d),f=exp(-max(d,0.)/w),q=.5+.5*sin(p.x*1.6+i*2.1-t*.23);
vec3 m=k<.5?mau(.5+i*.42+q*1.7):sang(.4+i*.62+q*1.2);c=mix(c,m,a*f*(k<.5?.80:.74));c+=(k<.5?vec3(.30,.80,.92):vec3(.9))*a*exp(-max(d,0.)*70.)*(.05+.20*q*q);}}
float g=length(p*vec2(.86,1.));c=k<.5?mix(c,c*.34+vec3(.002,.030,.062),1.-smoothstep(.16,.72,g)):mix(c,vec3(.985,.996,1.),.88*(1.-smoothstep(.12,.66,g)));
float h=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(h-.5)/200.,1.);}`
let gl, u, W = 0, H = 0, dung = false
onmessage = ({ data: d }) => { if (d.cv) { const cv = d.cv; gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return postMessage('hong'); const s = (l, x) => { const o = gl.createShader(l); gl.shaderSource(o, x); gl.compileShader(o); return o }, P = gl.createProgram(); gl.attachShader(P, s(gl.VERTEX_SHADER, VS)); gl.attachShader(P, s(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return postMessage('hong'); gl.useProgram(P)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'a'), 2, gl.FLOAT, false, 0, 0)
    u = { r: gl.getUniformLocation(P, 'r'), t: gl.getUniformLocation(P, 't'), k: gl.getUniformLocation(P, 'k') }; gl.uniform1f(u.k, d.k || 0); dung = d.dung }
  if (d.w && gl) { W = gl.canvas.width = d.w; H = gl.canvas.height = d.h; gl.viewport(0, 0, W, H); gl.uniform2f(u.r, W, H); if (d.cv) { let bao = false; const t0 = performance.now(), ve = () => { gl.uniform1f(u.t, 6 + (performance.now() - t0) / 1000 * 1.5); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!bao) { bao = true; postMessage('co') } if (!dung) (self.requestAnimationFrame || (f => setTimeout(f, 33)))(ve) }; ve() } } }
