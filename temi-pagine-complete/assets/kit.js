// Prototipi: nessun dato viene inviato.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=Object.assign(document.createElement('div'),{className:'toast'});toast.setAttribute('role','status');
document.body.append(toast,Object.assign(document.createElement('div'),{className:'demo',textContent:'Prototipo · nomi e dati di fantasia'}));
let tt;const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),4000)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();say('Qui si apre la richiesta: '+b.dataset.book+'. Nel prototipo non viene inviato nulla.')}});
$$('.words').forEach(el=>el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span>${w} </span>`).join(''));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
// Gli elementi ritagliati (.cv) si osservano tramite il genitore: il ritaglio non falsa la misura.
$$('.rv').forEach(el=>io.observe(el));
const cvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$(':scope>.cv',e.target).forEach(c=>c.classList.add('in'));cvo.unobserve(e.target)}}),{threshold:.05});
$$('.cv').forEach(el=>cvo.observe(el.parentElement));
const nav=$('.nav'),clamp=v=>Math.max(0,Math.min(1,v));
function onScroll(){const vh=innerHeight;nav?.classList.toggle('solid',scrollY>60);
 $$('.words').forEach(el=>{const r=el.getBoundingClientRect(),p=clamp((vh*.85-r.top)/(r.height+vh*.3)),s=el.children,n=Math.round(p*s.length);for(let i=0;i<s.length;i++)s[i].classList.toggle('on',i<n)});
 if(!still)$$('.par').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.translate=`0 ${(r.top+r.height/2-vh/2)*-(el.dataset.s||.12)}px`});
 // --p: quanto si è scorsa una sezione "alta" (0 all'inizio, 1 alla fine)
 $$('[data-pin]').forEach(el=>{const r=el.getBoundingClientRect();el.style.setProperty('--p',clamp(-r.top/(r.height-vh)).toFixed(4))})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
/* Sfondo WebGL: "aurora" (veli di colore) o "seta" (pieghe di luce). Colori in esadecimale. */
function shader(canvas,colors,mode='aurora',speed=1){
 const gl=canvas.getContext('webgl',{antialias:false});if(!gl){canvas.style.background=colors[0];return}
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const fs=`precision highp float;uniform vec2 r,m;uniform float t;uniform vec3 a,b,c;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(p);p=p*2.03+11.;k*=.5;}return v;}
 void main(){vec2 u=gl_FragCoord.xy/r.y;vec2 q=vec2(fb(u*1.3+t*.06),fb(u*1.3-t*.05+5.));vec2 mm=m/r.y;q+=.25*exp(-4.*length(u-mm));
 ${mode==='seta'?'float f=fb(u*1.1+q*2.2);float s=sin((u.x*2.2+u.y*1.1+f*7.)+t*.15);vec3 col=mix(a,b,smoothstep(.15,.85,f));col+=c*pow(max(s,0.),6.)*.55;col*=.8+.3*smoothstep(-1.,1.,s);':'vec3 col=mix(a,b,smoothstep(.25,.75,fb(u+q*1.8)));col=mix(col,c,smoothstep(.45,.85,fb(u*.8-q*1.4+t*.04)));'}
 col+=(h(gl_FragCoord.xy+t)-.5)*.035;gl_FragColor=vec4(col,1.);}`;
 const p=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}'],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(p));return}gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const U=k=>gl.getUniformLocation(p,k);['a','b','c'].forEach((k,i)=>gl.uniform3fv(U(k),rgb(colors[i])));
 let mx=-999,my=-999,seen=true;addEventListener('pointermove',e=>{const R=canvas.getBoundingClientRect();mx=(e.clientX-R.left)*.6;my=(R.bottom-e.clientY)*.6});
 new IntersectionObserver(es=>seen=es[0].isIntersecting).observe(canvas);
 (function draw(now=0){if(seen){const w=canvas.clientWidth*.6|0,H=canvas.clientHeight*.6|0;if(canvas.width!==w||canvas.height!==H){canvas.width=w;canvas.height=H;gl.viewport(0,0,w,H)}gl.uniform2f(U('r'),w,H);gl.uniform2f(U('m'),mx,my);gl.uniform1f(U('t'),now/1000*speed+9);gl.drawArrays(gl.TRIANGLES,0,3)}if(!still)requestAnimationFrame(draw)})();
}
/* Particelle: petali che cadono o braci che salgono. */
function particles(canvas,{color,up=false,n=60,size=4}){const x=canvas.getContext('2d');let P=[],w,h;
 const size_=()=>{w=canvas.width=canvas.clientWidth;h=canvas.height=canvas.clientHeight};size_();addEventListener('resize',size_);
 for(let i=0;i<n;i++)P.push({x:Math.random(),y:Math.random(),s:.3+Math.random(),a:Math.random()*7});
 (function f(t=0){x.clearRect(0,0,w,h);for(const p of P){p.y+=(up?-1:1)*p.s*.0009;if(p.y<-.05)p.y=1.05;if(p.y>1.05)p.y=-.05;const px=p.x*w+Math.sin(t/1400+p.a)*28,py=p.y*h;x.save();x.translate(px,py);x.rotate(p.a+t/1800*p.s);x.globalAlpha=up?Math.min(1,p.y*1.4)*(.5+.5*Math.sin(t/170+p.a*9)):.8;x.fillStyle=color;if(up){x.shadowBlur=12;x.shadowColor=color}x.beginPath();x.ellipse(0,0,size*p.s*(up?.45:1.5),size*p.s*(up?.45:.8),0,0,7);x.fill();x.restore()}if(!still)requestAnimationFrame(f)})()}
