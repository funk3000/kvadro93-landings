(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
var st=document.querySelector('.sticky'),hero=document.querySelector('.hero');
if(st&&hero){new IntersectionObserver(function(es){st.classList.toggle('on',!es[0].isIntersecting)},{threshold:.15}).observe(hero)}
// UTM: метки из адреса баннера передаются в ссылки на kvadro93.ru (data-utm)
var q=new URLSearchParams(location.search),u=[];
q.forEach(function(v,k){if(/^utm_|^yclid$|^erid$/.test(k))u.push([k,v])});
if(u.length){try{sessionStorage.setItem('k93utm',JSON.stringify(u))}catch(e){}}else{try{u=JSON.parse(sessionStorage.getItem('k93utm')||'[]')}catch(e){}}
if(u.length)document.querySelectorAll('a[data-utm]').forEach(function(a){var x=new URL(a.href);u.forEach(function(p){if(!x.searchParams.has(p[0]))x.searchParams.set(p[0],p[1])});a.href=x.toString()});
})();
