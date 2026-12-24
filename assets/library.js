const filters = [...document.querySelectorAll('[data-f]')], cards = [...document.querySelectorAll('.item')], search = document.querySelector('input');
const types = {all:'', comparisons:'Comparison',reviews:'Review',guides:'Buying guide'};
let current='all';
function render(){
 const query=search.value.toLowerCase().trim().split(/\s+/);
 let n=0;
 for(const card of cards){
   const content=card.textContent.toLowerCase();
   card.hidden=!!((types[current] && card.dataset.type!==types[current])||!query.every(q=>content.includes(q)));
   if(!card.hidden)n++;
 }
 document.querySelector('output').textContent=n+(n===1?' article':' articles');
 document.querySelector('#empty').hidden=!!n;
 filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===current));
}
function jump(){
 let value=location.hash.slice(1); current=Object.hasOwn(types,value)?value:'all';
 search.value='';render();
 if(value) document.querySelector('#library').scrollIntoView();
}
filters.forEach(b=>b.onclick=()=>{current=b.dataset.f;history.replaceState(null,'','#'+current);render()});
document.querySelectorAll('a[href*="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.hash);jump()});
window.addEventListener('popstate',jump);search.oninput=render;
document.querySelector('#empty button').onclick=()=>{history.replaceState(null,'','#all');jump()};
jump();
