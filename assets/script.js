(function(){
  const path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('.navlinks a').forEach(a=>{ if((a.getAttribute('href')||'').toLowerCase()===path) a.classList.add('active'); });
  const burger=document.querySelector('.burger'), nav=document.querySelector('.navlinks');
  if(burger&&nav){
    burger.addEventListener('click', ()=>{ const open=nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open?'true':'false'); });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>nav.classList.remove('open')));
    document.addEventListener('click', (e)=>{ if(nav.classList.contains('open')&&!nav.contains(e.target)&&!burger.contains(e.target)){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }});
  }
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('on'); io.unobserve(en.target); } }); }, {threshold:.14});
    els.forEach(el=>io.observe(el));
  } else { els.forEach(el=>el.classList.add('on')); }
  function openModal(id){ const m=document.getElementById(id); if(!m) return; m.classList.add('open'); m.setAttribute('aria-hidden','false'); }
  function closeModal(m){ m.classList.remove('open'); m.setAttribute('aria-hidden','true'); }
  document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click', (e)=>{ if(e.target.matches('[data-close]')||e.target.classList.contains('modalBackdrop')) closeModal(m); }));
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') document.querySelectorAll('.modal.open').forEach(closeModal); });
  const homeModal=document.getElementById('infoModal');
  if(homeModal){
    document.querySelectorAll('.cardBtn[data-title]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.getElementById('imTitle').textContent=btn.getAttribute('data-title')||'Detalle';
        document.getElementById('imBody').textContent=btn.getAttribute('data-body')||'';
        openModal('infoModal');
      });
    });
  }
  document.querySelectorAll('[data-toggle-ticket]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const el=document.getElementById(btn.getAttribute('data-toggle-ticket'));
      if(el) el.classList.toggle('open');
    });
  });
  const f=document.getElementById('compiteForm');
  if(f){
    f.addEventListener('submit', (e)=>{
      e.preventDefault();
      const d=new FormData(f);
      const subject=encodeURIComponent('Inscripción — TAPA NATION');
      const body=encodeURIComponent(`Nombre: ${d.get('nombre')}\nTeléfono: ${d.get('telefono')}\nRestaurante: ${d.get('restaurante')}\nCiudad/Región: ${d.get('region')}\nEmail: ${d.get('email')}\n\nTapa:\n${d.get('tapa')}`);
      window.location.href=`mailto:tapanation@outlook.com?subject=${subject}&body=${body}`;
    });
  }
  const vf=document.getElementById('votaForm');
  if(vf){
    vf.addEventListener('submit', (e)=>{
      e.preventDefault();
      const code=(document.getElementById('voteCode')||{}).value||'';
      alert(code.trim()?'✅ Voto enviado (demo).':'Introduce un código del ticket.');
    });
  }

  // Draggable stickers
  const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
  document.querySelectorAll('.sticker.drag').forEach((el, idx)=>{
    let startX=0,startY=0,origX=0,origY=0,dragging=false;
    const rect = el.getBoundingClientRect();
    if(!el.style.left) el.style.left = rect.left + 'px';
    if(!el.style.top) el.style.top = rect.top + 'px';
    el.addEventListener('pointerdown',(e)=>{
      dragging=true;
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = 200 + idx;
      startX=e.clientX; startY=e.clientY;
      origX=parseFloat(el.style.left)||0;
      origY=parseFloat(el.style.top)||0;
    });
    el.addEventListener('pointermove',(e)=>{
      if(!dragging) return;
      const dx=e.clientX-startX, dy=e.clientY-startY;
      const maxX=window.innerWidth-el.offsetWidth;
      const maxY=window.innerHeight-el.offsetHeight;
      el.style.left = clamp(origX+dx, 0, maxX) + 'px';
      el.style.top  = clamp(origY+dy, 0, maxY) + 'px';
    });
    const end=()=>dragging=false;
    el.addEventListener('pointerup',end);
    el.addEventListener('pointercancel',end);
  });

  // Cookies banner accept/reject
  const key='tn_cookie_choice';
  const banner=document.getElementById('cookieBanner');
  if(banner){
    const saved=localStorage.getItem(key);
    if(saved) banner.classList.add('hidden');
    banner.querySelectorAll('[data-cookie]').forEach(b=>{
      b.addEventListener('click', ()=>{
        localStorage.setItem(key, b.getAttribute('data-cookie'));
        banner.classList.add('hidden');
      });
    });
  }

  // Looper (texto que cambia) – solo si existe en la página
  const looperText=document.getElementById('looperText');
  if(looperText){
    const msgs=['17 comunidades','Próxima ciudad por desvelar','2026'];
    let i=0;
    const host=looperText.parentElement;
    const tick=()=>{
      i=(i+1)%msgs.length;
      host.classList.remove('flip');
      // fuerza reflow para reiniciar animación
      void host.offsetWidth;
      looperText.textContent=msgs[i];
      host.classList.add('flip');
    };
    setInterval(tick, 2600);
  }

  // Popup "Tapeador" (solo si existe y es primera visita)
  const tapeadorKey='tn_tapeador_choice';
  const tapeadorModal=document.getElementById('tapeadorModal');
  if(tapeadorModal){
    const seen=localStorage.getItem(tapeadorKey);
    if(!seen){
      setTimeout(()=>openModal('tapeadorModal'), 650);
    }
    tapeadorModal.querySelectorAll('[data-tapeador]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        localStorage.setItem(tapeadorKey, btn.getAttribute('data-tapeador'));
        closeModal(tapeadorModal);
      });
    });
    // Si cierran sin elegir, lo marcamos como visto para no molestar
    tapeadorModal.addEventListener('click', (e)=>{
      if((e.target.matches('[data-close]')||e.target.classList.contains('modalBackdrop')) && !localStorage.getItem(tapeadorKey)){
        localStorage.setItem(tapeadorKey,'dismiss');
      }
    });
  }

})();
