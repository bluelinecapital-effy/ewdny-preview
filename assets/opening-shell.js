(function(){
 'use strict';
 var root=document.querySelector('.open-shell');
 if(!root)return;
 var priority=[],general=[];
 try{priority=JSON.parse(root.dataset.priority||'[]');general=JSON.parse(root.dataset.general||'[]');}catch(_){return;}
 var bubbles=[].slice.call(root.querySelectorAll('.os-bubble'));
 var media=window.matchMedia('(prefers-reduced-motion: reduce)');
 var visible=true, turns=0;
 function pick(el){
   var used=bubbles.filter(function(b){return b!==el;}).map(function(b){return b.textContent.trim();});
   var wantPriority=priority.length>0 && (turns++ % 3 !== 2);
   var pool=wantPriority?priority:(general.length?general:priority);
   var choices=pool.filter(function(w){return used.indexOf(w)<0 && w!==el.textContent.trim();});
   if(!choices.length)choices=pool.filter(function(w){return w!==el.textContent.trim();});
   if(!choices.length)return;
   var word=choices[Math.floor(Math.random()*choices.length)];
   el.firstElementChild.textContent=word;
   el.classList.toggle('is-priority',priority.indexOf(word)>=0);
 }
 bubbles.forEach(function(el){
   // Each cycle begins and ends at opacity 0, hiding the word change.
   el.addEventListener('animationiteration',function(){
     if(!media.matches && visible)pick(el);
   });
 });
 function pause(){root.classList.toggle('is-paused',!visible||document.hidden);}
 if('IntersectionObserver' in window){
   new IntersectionObserver(function(e){visible=e[0].isIntersecting;pause();}).observe(root);
 }
 document.addEventListener('visibilitychange',pause);
})();
