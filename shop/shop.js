/* Jean Delig shop: header glass on scroll + product image gallery. */
(function(){
  var doc=document.documentElement;
  doc.classList.add('js');

  /* Header turns to glass after scrolling, like the main site */
  var nav=document.getElementById('nav');
  if(nav){
    var setNav=function(){nav.classList.toggle('scrolled',window.scrollY>24)};
    window.addEventListener('scroll',function(){requestAnimationFrame(setNav)},{passive:true});
    setNav();
  }

  /* Gallery: swipe or use arrows, thumbnails and keyboard. Any number of images. */
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('[data-gallery]'),function(g){
    var track=g.querySelector('.g-track');
    var slides=[].slice.call(g.querySelectorAll('.g-slide'));
    var thumbs=[].slice.call(g.querySelectorAll('.g-thumbs button'));
    var prev=g.querySelector('.g-prev'),next=g.querySelector('.g-next'),count=g.querySelector('.g-count');
    var n=slides.length,cur=0;
    if(!track||!n)return;

    var show=function(i){
      cur=Math.max(0,Math.min(n-1,i));
      thumbs.forEach(function(t,k){t.setAttribute('aria-current',k===cur?'true':'false')});
      slides.forEach(function(s,k){s.setAttribute('aria-hidden',k===cur?'false':'true')});
      if(count)count.textContent=(cur+1)+' / '+n;
      if(prev)prev.disabled=cur===0;
      if(next)next.disabled=cur===n-1;
    };
    var go=function(i){
      i=Math.max(0,Math.min(n-1,i));
      track.scrollTo({left:i*track.clientWidth,behavior:reduce?'auto':'smooth'});
      show(i);
    };

    var t=null;
    track.addEventListener('scroll',function(){
      if(t)cancelAnimationFrame(t);
      t=requestAnimationFrame(function(){show(Math.round(track.scrollLeft/Math.max(1,track.clientWidth)))});
    },{passive:true});
    thumbs.forEach(function(b,k){b.addEventListener('click',function(){go(k)})});
    if(prev)prev.addEventListener('click',function(){go(cur-1)});
    if(next)next.addEventListener('click',function(){go(cur+1)});
    track.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}
      else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}
      else if(e.key==='Home'){e.preventDefault();go(0)}
      else if(e.key==='End'){e.preventDefault();go(n-1)}
    });
    window.addEventListener('resize',function(){track.scrollLeft=cur*track.clientWidth});
    show(0);
  });
})();
