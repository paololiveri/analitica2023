document.querySelectorAll(".year").forEach(e=>e.textContent=new Date().getFullYear());
(()=>{
  const b=document.querySelector('.banner');
  if(b){
    const imgs=[...b.querySelectorAll('img')];
    const btn=document.querySelector('.banner-controls button');
    let i=0,timer=null;
    const tick=()=>{imgs[i].classList.remove('visible');i=(i+1)%imgs.length;imgs[i].classList.add('visible')};
    const start=()=>{timer=setInterval(tick,5000);btn.textContent=btn.dataset.pause};
    const stop=()=>{clearInterval(timer);timer=null;btn.textContent=btn.dataset.play};
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start();else stop();
    btn.addEventListener('click',()=>timer?stop():start());
  }
  const galleries=[...document.querySelectorAll('.gallery')];
  if(!galleries.length)return;
  const en=document.documentElement.lang.startsWith('en');
  const labels=en?['Photo gallery','Close','Previous photo','Next photo']:['Galleria fotografica','Chiudi','Foto precedente','Foto successiva'];
  const viewer=document.createElement('div');
  viewer.className='lightbox';viewer.hidden=true;
  viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');viewer.setAttribute('aria-label',labels[0]);
  const photo=document.createElement('img');
  const button=(name,label,mark)=>{const el=document.createElement('button');el.type='button';el.className='lightbox-'+name;el.setAttribute('aria-label',label);el.textContent=mark;return el};
  const close=button('close',labels[1],'\u00d7'),prev=button('prev',labels[2],'\u2039'),next=button('next',labels[3],'\u203a');
  viewer.append(photo,close,prev,next);document.body.append(viewer);
  let items=[],index=0,origin=null,touchX=null;
  const show=()=>{const a=items[index];photo.src=a.href;photo.alt=a.querySelector('img')?.alt||labels[0];prev.hidden=next.hidden=items.length<2};
  const move=(d)=>{index=(index+d+items.length)%items.length;show()};
  const hide=()=>{viewer.hidden=true;document.body.classList.remove('lightbox-open');photo.removeAttribute('src');origin?.focus()};
  const open=(group,i,a)=>{items=group;index=i;origin=a;show();viewer.hidden=false;document.body.classList.add('lightbox-open');close.focus()};
  galleries.forEach(g=>{const group=[...g.querySelectorAll('a[href]')].filter(a=>a.querySelector('img'));group.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();open(group,i,a)}))});
  close.addEventListener('click',hide);prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  viewer.addEventListener('click',e=>{if(e.target===viewer)hide()});
  document.addEventListener('keydown',e=>{if(viewer.hidden)return;if(e.key==='Escape'){e.preventDefault();hide()}else if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'){e.preventDefault();move(1)}else if(e.key==='Tab'){const controls=[close,prev,next].filter(b=>!b.hidden);let i=controls.indexOf(document.activeElement);e.preventDefault();controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus()}});
  viewer.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});
  viewer.addEventListener('touchend',e=>{if(touchX===null)return;const d=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(d)>45)move(d<0?1:-1)},{passive:true});
})();
