(function(){
 var pend=null;try{pend=sessionStorage.getItem('d1c');sessionStorage.removeItem('d1c')}catch(x){}
 function setup(root){
  var q=root.querySelector('.find');if(!q)return;
  var rows=[].slice.call(root.querySelectorAll('.row')),none=root.querySelector('.none'),links=[].slice.call(((root.closest('.v')||document).querySelector('.sec')).querySelectorAll('a')),cat='';
  function f(){var t=q.value.trim().toLowerCase(),n=0;rows.forEach(function(r){var ok=(!cat||r.dataset.c===cat)&&(!t||r.textContent.replace(/\u2060/g,'').toLowerCase().indexOf(t)>=0);r.hidden=!ok;if(ok)n++});none.hidden=n>0;links.forEach(function(a){a.classList.toggle('on',a.dataset.c===cat)})}
  q.addEventListener('input',f);
  root.pick=function(c){cat=c;f();if(c)root.querySelector('.all').scrollIntoView();else scrollTo(0,0)};f();if(pend)root.pick(pend);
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
})();
