(function(){
 var pend=null;try{pend=sessionStorage.getItem('d1c');sessionStorage.removeItem('d1c')}catch(x){}
 function setup(root){
  var all=root.querySelector('.all');if(!all)return;
  var rows=[].slice.call(all.querySelectorAll('.row')),links=[].slice.call(((root.closest('.v')||document).querySelector('.sec')).querySelectorAll('a')),cat='';
  function f(){all.hidden=!cat;root.classList.toggle('oncat',!!cat);all.querySelector('h2').textContent=cat;rows.forEach(function(r){r.hidden=r.dataset.c!==cat});links.forEach(function(a){a.classList.toggle('on',a.dataset.c===cat)})}
  root.pick=function(c){cat=c;f();scrollTo(0,0)};f();if(pend)root.pick(pend);
 }
 document.addEventListener('click',function(e){var a=e.target.closest('.sec a');if(!a)return;var c=a.dataset.c;
  function here(){return [].filter.call(document.querySelectorAll('main'),function(m){return m.pick&&m.offsetParent!==null})[0]}
  var m=here();if(m){e.preventDefault();m.pick(c);return}
  if(document.querySelector('.v'))setTimeout(function(){m=here();if(m)m.pick(c)},80);else try{sessionStorage.setItem('d1c',c)}catch(x){}});
 function draw(s){var d=JSON.parse(s.dataset.d),W=s.clientWidth,H=280;if(!W)return;var x=function(i){return 40+i*(W-76)/(d.v.length-1)},y=function(v){return 236-(v-d.lo)/(d.hi-d.lo)*216},o='';
  d.t.forEach(function(t){o+='<line x1="0" x2="'+W+'" y1="'+y(t)+'" y2="'+y(t)+'" stroke="#CFD9E0"/><text x="0" y="'+(y(t)-6)+'" font-size="14" fill="#526170">'+t+'</text>'});
  var p=d.v.map(function(v,i){return x(i)+' '+y(v)});o+='<path d="M'+p.join('L')+'L'+x(d.v.length-1)+' 236L'+x(0)+' 236Z" fill="#2EA3F2" fill-opacity=".13"/><path d="M'+p.join('L')+'" fill="none" stroke="#1672B3" stroke-width="3.5" stroke-linejoin="round"/>';
  d.m.forEach(function(i){var low=d.v[i]<=Math.min.apply(null,d.v);o+='<circle cx="'+x(i)+'" cy="'+y(d.v[i])+'" r="6" fill="#153054" stroke="#fff" stroke-width="2"/><text x="'+x(i)+'" y="'+(y(d.v[i])+(low||i===0?27:-15))+'" text-anchor="middle" font-size="17" font-weight="600" fill="#153054">'+d.v[i].toFixed(1)+'</text>'});
  d.x.forEach(function(l,i){if(i%3===0)o+='<text x="'+x(i)+'" y="264" text-anchor="middle" font-size="14" fill="#526170">'+l+'</text>'});
  s.setAttribute('viewBox','0 0 '+W+' '+H);s.innerHTML=o}
 [].forEach.call(document.querySelectorAll('main'),setup);
 var ro=new ResizeObserver(function(e){e.forEach(function(x){draw(x.target)})});document.querySelectorAll('.chart').forEach(function(s){ro.observe(s)});
 document.addEventListener('click',function(e){var b=e.target.closest('.copy');if(!b)return;navigator.clipboard.writeText(b.dataset.u).then(function(){b.textContent=b.dataset.ok},function(){b.textContent=b.dataset.no})});
 addEventListener('scroll',function(){var h=document.documentElement;document.querySelectorAll('.bar').forEach(function(b){var v=b.closest('.v')||document;b.style.width=(v.querySelector('.body')?Math.min(100,h.scrollTop/(h.scrollHeight-h.clientHeight)*100):0)+'%'})},{passive:true});
 // rotating sign: turns every 4 seconds; stops with the button, while the pointer or keyboard is on it, and never moves when the reader asks for less motion
 [].forEach.call(document.querySelectorAll('.sign'),function(s){var l=s.querySelectorAll('li'),b=s.querySelector('button'),i=0,hold=false,off=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // follows the reader under the menu; its box keeps the full height, so the page does not jump when the sign gets thinner
  var box=s.parentNode,sec=(s.closest('.v')||document).querySelector('.sec');
  function stick(){if(!box.offsetParent)return;var t=sec.offsetHeight+(parseFloat(getComputedStyle(sec).top)||0)+6,on;box.style.setProperty('--st',t+'px');on=scrollY>0&&box.getBoundingClientRect().top<=t+.5;if(on===s.classList.contains('thin'))return;box.style.height=on?box.offsetHeight+'px':'';s.classList.toggle('thin',on)}
  addEventListener('scroll',stick,{passive:true});addEventListener('resize',function(){s.classList.remove('thin');box.style.height='';stick()});stick();
  function show(){b.setAttribute('aria-pressed',off)}show();if(l.length<2){b.hidden=true;return}
  b.addEventListener('click',function(){off=!off;show()});
  s.addEventListener('mouseenter',function(){hold=true});s.addEventListener('mouseleave',function(){hold=false});
  s.addEventListener('focusin',function(e){hold=e.target!==b});s.addEventListener('focusout',function(){hold=false});
  setInterval(function(){if(off||hold||document.hidden||!s.offsetParent)return;l.forEach(function(x){x.classList.remove('out')});l[i].className='out';i=(i+1)%l.length;l[i].className='on in'},4000)});
 // sign up
 document.addEventListener('click',function(e){var s=e.target.closest('.shb');if(s){(s.closest('.v')||document).querySelector('.shd').showModal();return}var o=e.target.closest('.su');if(o){(o.closest('.v')||document).querySelector('.sd:not(.shd)').showModal();return}
  var d=e.target.closest('.sd');if(d&&(e.target===d||e.target.closest('.sx')))d.close()});
 var sh=/[?&]share=1/.test(location.search)&&document.querySelector('.shd');if(sh){sh.showModal();sh.addEventListener('close',function(){history.replaceState(null,'',location.pathname)})}
 document.addEventListener('input',function(e){var f=e.target.closest('.sf');if(f){f.querySelector('.se').hidden=true;e.target.removeAttribute('aria-invalid')}});
 document.addEventListener('submit',function(e){var f=e.target.closest('.sf');if(!f)return;e.preventDefault();var i=f.elements.email,v=i.value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)){f.querySelector('.se').hidden=false;i.setAttribute('aria-invalid','true');i.focus();return}
  function mail(){location.href='mailto:info@d1propertygroup.com?subject='+encodeURIComponent(f.dataset.s)+'&body='+encodeURIComponent(v)}
  function ok(){var k=f.nextElementSibling;f.hidden=true;k.hidden=false;if(window.D1P){var s=document.createElement('small');s.textContent=window.D1P;k.appendChild(s)}k.focus();if(window.gtag)gtag('event',f.dataset.w==='unsubscribe'?'unsubscribe':'sign_up',{method:f.dataset.w})}
  if(window.D1P){ok();return}if(!f.dataset.to){mail();return}
  var b=f.querySelector('button');b.disabled=true;fetch(f.dataset.to,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:v,from:f.dataset.w,company:f.elements.company.value})}).then(function(r){if(!r.ok)throw 0;ok()}).catch(function(){b.disabled=false;mail()})});
})();
