const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const toast=Object.assign(document.createElement('div'),{className:'toast'});toast.setAttribute('role','status');
document.body.append(toast,Object.assign(document.createElement('div'),{className:'proto',textContent:'Prototipo · nomi e dati di fantasia'}));
let tt;function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3200)}
// striscia scorrevole
$$('.strip').forEach(s=>{const t=(s.dataset.t+' ✺ ').repeat(3);s.innerHTML=`<div>${t+t}</div>`;s.setAttribute('aria-hidden','true')});
// più pagine in un file solo
const pages=$$('[data-page]');
function route(){if(!pages.length)return;const h=location.hash.slice(1),p=pages.find(x=>x.dataset.page===h)||pages[0];
  pages.forEach(x=>x.classList.toggle('on',x===p));
  $$('.menu a').forEach(a=>a.hash==='#'+p.dataset.page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',route);route();
// prenotazione finta: cosa, quando, chi
let dlg;
function book(cfg,pre){
  dlg?.remove();dlg=document.createElement('dialog');
  const days=[];for(let d=new Date(),i=0;days.length<6&&i<20;i++){d.setDate(d.getDate()+1);if(!(cfg.closed||[0]).includes(d.getDay()))days.push(d.toLocaleDateString('it-IT',{weekday:'short',day:'numeric',month:'short'}))}
  const group=(k,label,list,sel)=>`<label>${label}</label><div class="chips" data-k="${k}">${list.map(v=>`<button type="button" aria-pressed="${v===sel}">${v}</button>`).join('')}</div>`;
  dlg.innerHTML=`<form><h3>${cfg.title}</h3>${group('s',cfg.what,cfg.items,pre)}${group('d','Giorno',days)}${group('t','Orario',cfg.times)}
  <label for="bn">Nome</label><input id="bn" required autocomplete="off"><label for="bt">Telefono</label><input id="bt" type="tel" required autocomplete="off">
  <div class="row" style="margin-top:20px"><button class="btn">Conferma</button><button type="button" class="btn alt" data-x>Chiudi</button></div></form>`;
  document.body.append(dlg);dlg.showModal();
  dlg.onclick=e=>{const b=e.target.closest('.chips button');if(b)$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));if(e.target.matches('[data-x]'))dlg.close()};
  $('form',dlg).onsubmit=e=>{e.preventDefault();const v=$$('.chips',dlg).map(g=>$('[aria-pressed=true]',g)?.textContent);
    if(v.some(x=>!x))return say('Scegli prestazione, giorno e orario');
    $('form',dlg).innerHTML=`<h3>Fatto.</h3><p><b>${v[0]}</b><br>${v[1]}, ore ${v[2]}</p><p style="margin:14px 0 20px">Nel sito vero arriva la conferma via email o SMS. Qui non è stato inviato nulla.</p><button type="button" class="btn" data-x>Ok</button>`};
}
addEventListener('click',e=>{
  const b=e.target.closest('[data-book]');if(b){e.preventDefault();book(window.BOOK,b.dataset.book)}
  const c=e.target.closest('[data-demo]');if(c){e.preventDefault();say('Prototipo: qui partirebbe '+c.dataset.demo)}
});
// cartina disegnata
$$('[data-map]').forEach(m=>{const[a,b]=m.dataset.map.split('|');m.innerHTML=`<svg class="map" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cartina indicativa: ${a}">
<rect width="600" height="400" fill="var(--map,#e9e2d0)"/><path d="M-20 300 620 190M140-20 250 420M-20 90 620 130M430-20 390 420" stroke="#fff" stroke-width="26" fill="none"/><path d="M-20 360C150 330 300 420 620 310" stroke="#7fb4e8" stroke-width="34" fill="none"/>
<circle cx="300" cy="180" r="34" fill="var(--k)"/><circle cx="300" cy="180" r="12" fill="var(--bg)"/><rect x="170" y="228" width="260" height="62" rx="31" fill="var(--k)"/><text x="300" y="255" text-anchor="middle" font-size="21" font-weight="800" fill="var(--bg)">${a}</text><text x="300" y="277" text-anchor="middle" font-size="15" fill="var(--bg)">${b}</text></svg>`});
