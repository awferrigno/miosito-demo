// Prototipi: nessun dato viene inviato. Il pulsante mostra cosa succederebbe.
const toast=Object.assign(document.createElement('div'),{className:'toast'});toast.setAttribute('role','status');
document.body.append(toast,Object.assign(document.createElement('div'),{className:'demo',textContent:'Prototipo · nomi e dati di fantasia'}));
let t;window.say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('on'),4200)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();say('Qui si apre la prenotazione: '+b.dataset.book+'. Nel prototipo non viene inviato nulla.')}});
window.$=(s,r=document)=>r.querySelector(s);window.$$=(s,r=document)=>[...r.querySelectorAll(s)];
