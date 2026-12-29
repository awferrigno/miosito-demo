const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const toast=Object.assign(document.createElement('div'),{className:'toast'});toast.setAttribute('role','status');
document.body.append(toast,Object.assign(document.createElement('div'),{className:'proto',textContent:'Demo · nomi, prezzi e recensioni di esempio'}));
let tt;const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3200)};
// comparsa allo scorrimento e contatori
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;x.classList.add('in');io.unobserve(x);
  if(x.dataset.n){const end=+x.dataset.n,dec=(x.dataset.n.split('.')[1]||'').length,t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/1400);x.textContent=(end*(1-(1-k)**3)).toLocaleString('it-IT',{minimumFractionDigits:dec,maximumFractionDigits:dec})+(x.dataset.s||'');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}),{threshold:.15});
$$('.r,[data-n]').forEach(x=>io.observe(x));
// --p: avanzamento 0..1 di una sezione; --y: scorrimento della pagina
function onScroll(){document.documentElement.style.setProperty('--y',scrollY);
  $$('[data-scroll]').forEach(s=>{const r=s.getBoundingClientRect(),pin=s.dataset.scroll==='pin';
    const p=pin?-r.top/(r.height-innerHeight):(innerHeight-r.top)/(innerHeight+r.height);s.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(4))})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
addEventListener('pointermove',e=>$$('[data-mouse]').forEach(x=>{const r=x.getBoundingClientRect();x.style.setProperty('--mx',(e.clientX-r.left)+'px');x.style.setProperty('--my',(e.clientY-r.top)+'px')}),{passive:true});
// prenotazione simulata
function book(pre){const c=window.BOOK;$('dialog')?.remove();const d=document.createElement('dialog');
  const days=[];for(let x=new Date(),i=0;days.length<5&&i<14;i++){x.setDate(x.getDate()+1);if(x.getDay())days.push(x.toLocaleDateString('it-IT',{weekday:'short',day:'numeric',month:'short'}))}
  const g=(l,a,s)=>`<label>${l}</label><div class="ch">${a.map(v=>`<button type="button" aria-pressed="${v===s}">${v}</button>`).join('')}</div>`;
  d.innerHTML=`<button class="x" aria-label="Chiudi">×</button><form><h3>${c.title}</h3>${g(c.what,c.items,pre)}${g('Giorno',days)}${g('Orario',c.times)}<label for="bn">Nome</label><input id="bn" required><label for="bt">Telefono</label><input id="bt" type="tel" required><button class="go">Conferma</button></form>`;
  document.body.append(d);d.showModal();
  d.onclick=e=>{const b=e.target.closest('.ch button');if(b)$$('button',b.parentNode).forEach(y=>y.setAttribute('aria-pressed',y===b));if(e.target.closest('.x'))d.close()};
  $('form',d).onsubmit=e=>{e.preventDefault();const v=$$('.ch',d).map(q=>$('[aria-pressed=true]',q)?.textContent);if(v.some(y=>!y))return say('Scegli tutte e tre le voci');
    $('form',d).innerHTML=`<h3>Richiesta inviata</h3><p>${v[0]} · ${v[1]}, ore ${v[2]}</p><p style="margin-top:12px">È una demo: non è stato inviato nulla.</p>`}}
addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();book(b.dataset.book)}
  const c=e.target.closest('[data-demo]');if(c){e.preventDefault();say('Demo: qui partirebbe '+c.dataset.demo)}});
