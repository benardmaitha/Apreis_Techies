const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.querySelector('span').textContent=open?'−':'＋'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('span').textContent='＋'}));}document.getElementById('year').textContent=new Date().getFullYear();
/* ===== MOTION (v3): header shadow + scroll reveals ===== */
(function(){
  var header=document.querySelector('.header');
  if(header){
    var ticking=false;
    var update=function(){header.classList.toggle('scrolled',window.scrollY>8);ticking=false};
    window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
    update();
  }

  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window))return;

  var items=[];
  function mark(selector,opts){
    opts=opts||{};
    document.querySelectorAll(selector).forEach(function(el,i){
      var n=opts.mod?i%opts.mod:i;
      el.classList.add('rv');
      if(opts.kind)el.setAttribute('data-rv',opts.kind);
      el.style.setProperty('--d',((opts.step||0)*n).toFixed(2)+'s');
      items.push(el);
    });
  }
  mark('.section-top > div, .section-top > p',{step:.12});
  mark('.service-card',{step:.1,mod:3});
  mark('.why-visual',{kind:'wipe'});
  mark('.why-copy > *',{step:.08});
  mark('.work-tile',{kind:'scale',step:.12});
  mark('.portfolio-note');
  mark('.contact-inner > div:first-child');
  mark('.contact-action',{step:.15});

  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
    });
  },{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  items.forEach(function(el){io.observe(el)});
})();
