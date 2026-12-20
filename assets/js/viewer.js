/* photo viewer: any talk, journal, collaborator or About photo opens larger */
(function(){
  var sel='.talk figure img,.li .jf img,.exp figure img,.cl-ph img';
  var imgs=[].slice.call(document.querySelectorAll(sel));
  if(!imgs.length||typeof HTMLDialogElement!=='function')return;
  var ico=function(d){return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';};
  var d=document.createElement('dialog'); d.className='lb'; d.setAttribute('aria-label','Photo viewer');
  d.innerHTML='<figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-n"></span></figcaption></figure>'+
    '<button class="lb-x" type="button" aria-label="Close photo">'+ico('M6 6l12 12M18 6L6 18')+'</button>'+
    '<button class="lb-p" type="button" aria-label="Previous photo">'+ico('M15 5l-7 7 7 7')+'</button>'+
    '<button class="lb-nx" type="button" aria-label="Next photo">'+ico('M9 5l7 7-7 7')+'</button>';
  document.body.appendChild(d);
  var im=d.querySelector('img'),cap=d.querySelector('.lb-cap'),num=d.querySelector('.lb-n'),prev=d.querySelector('.lb-p'),next=d.querySelector('.lb-nx'),group=[],at=0,opener=null,x0=null;
  function groupOf(el){var g=el.closest('.talk,.li,.exp,.cl-row');return g?[].slice.call(g.querySelectorAll(sel)):[el];}
  function capOf(el){var f=el.closest('figure'),c=f&&f.querySelector('figcaption');
    if(!c){var a=el.closest('article');c=a&&a.querySelector('.cap');}
    if(!c){var li=el.closest('.li');c=li&&li.querySelector('h4');}
    return c?c.textContent:el.alt;}
  function show(i){at=(i+group.length)%group.length;var el=group[at];im.src=el.currentSrc||el.src;im.alt=el.alt;cap.textContent=capOf(el);
    num.textContent=group.length>1?(at+1)+' of '+group.length:'';prev.hidden=next.hidden=group.length<2;}
  function open(el){opener=el;group=groupOf(el);show(group.indexOf(el));d.showModal();d.classList.remove('in');void d.offsetWidth;d.classList.add('in');}
  imgs.forEach(function(el){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','View larger: '+el.alt);el.classList.add('lb-t');
    el.addEventListener('click',function(){open(el);});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(el);}});});
  d.querySelector('.lb-x').addEventListener('click',function(){d.close();});
  prev.addEventListener('click',function(){show(at-1);});
  next.addEventListener('click',function(){show(at+1);});
  d.addEventListener('keydown',function(e){if(group.length<2)return;if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1);});
  d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('lb-fig'))d.close();});
  d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  d.addEventListener('touchend',function(e){if(x0===null||group.length<2)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)show(dx<0?at+1:at-1);});
  d.addEventListener('close',function(){d.classList.remove('in');if(opener)opener.focus({preventScroll:true});});
})();
