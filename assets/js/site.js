/* shared by every page: the small-screen menu and the light/dark switch */
(function(){
  "use strict";
  var root=document.documentElement, hdr=document.querySelector('header.site');
  function $(id){return document.getElementById(id);}
  var mb=$('menuBtn'), mn=$('mnav');
  if(mb&&mn&&hdr){
    var menu=function(open){
      mn.hidden=!open; mb.setAttribute('aria-expanded',String(open)); mb.setAttribute('aria-label',open?'Close menu':'Open menu');
      if(open){hdr.style.setProperty('--sheet-h',Math.max(240,window.innerHeight-hdr.getBoundingClientRect().bottom)+'px');mn.classList.remove('opening');void mn.offsetWidth;mn.classList.add('opening');}
      root.style.overflow=open?'hidden':'';
    };
    mb.addEventListener('click',function(){menu(mn.hidden);});
    mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu(false);});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mn.hidden){menu(false);mb.focus();}});
    window.addEventListener('resize',function(){if(!mn.hidden&&window.innerWidth>=1080)menu(false);});
  }
  var tb=$('themeBtn');
  if(tb){
    var isDark=function(){var t=root.getAttribute('data-theme');if(t)return t==='dark';return !!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);};
    tb.addEventListener('click',function(){var next=isDark()?'light':'dark';root.setAttribute('data-theme',next);try{localStorage.setItem('mm-theme',next);}catch(e){}});
  }
})();
