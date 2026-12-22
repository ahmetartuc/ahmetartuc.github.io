// Click an image to enlarge it. Esc, the close button or a click outside the image closes it.
(function(){
  var dlg=document.createElement('dialog');
  if(!dlg.showModal) return;
  var css=document.createElement('style');
  css.textContent='.zoomable{cursor:zoom-in}'+
    '.zoomable:focus-visible{outline:2px solid #e5383b;outline-offset:3px}'+
    '.lightbox{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:1rem;border:0;box-sizing:border-box;background:transparent;cursor:zoom-out}'+
    '.lightbox[open]{display:flex;align-items:center;justify-content:center}'+
    '.lightbox::backdrop{background:rgba(0,0,0,.88)}'+
    '.lightbox img{width:auto;height:auto;max-width:min(100%,88vw);max-height:80vh;margin:0;border:0;border-radius:8px;cursor:default}'+
    '.lightbox button{position:absolute;top:1rem;right:1rem;width:2.75rem;height:2.75rem;border:1px solid #2a2a2e;border-radius:999px;background:#141416;color:#f4f2f0;font:700 1.4rem/1 sans-serif;cursor:pointer}'+
    'html.lightbox-open{overflow:hidden}';
  document.head.appendChild(css);

  dlg.className='lightbox';
  var img=document.createElement('img'), btn=document.createElement('button');
  btn.type='button'; btn.textContent='\u00d7'; btn.setAttribute('aria-label','Close image');
  dlg.appendChild(img); dlg.appendChild(btn);
  document.body.appendChild(dlg);

  function show(src,alt){
    img.src=src; img.alt=alt||''; dlg.setAttribute('aria-label',alt||'Image');
    document.documentElement.classList.add('lightbox-open');
    dlg.showModal();
  }
  dlg.addEventListener('click',function(e){ if(e.target!==img) dlg.close(); });
  dlg.addEventListener('close',function(){
    document.documentElement.classList.remove('lightbox-open'); img.removeAttribute('src');
  });

  document.querySelectorAll('.prose img').forEach(function(el){
    el.classList.add('zoomable'); el.tabIndex=0;
    el.setAttribute('role','button'); el.setAttribute('aria-label','Enlarge image: '+el.alt);
    el.addEventListener('click',function(){ show(el.currentSrc||el.src,el.alt); });
    el.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){ e.preventDefault(); show(el.currentSrc||el.src,el.alt); }
    });
  });
  document.querySelectorAll('.comps a[href$=".webp"]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      e.preventDefault(); show(a.href,a.textContent.trim().replace(/\s+/g,' '));
    });
  });
})();
