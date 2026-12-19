// The hero is an illustration of the seven branches in Wimap's exported viewer.
const branches = [
  ['apps','Apps','#6aa8ff',-142,194,[
    'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1Zm11 0h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z'
  ]],
  ['ai','AI tools','#bd95ff',-87,162,[
    'M11 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9ZM19 2v5m-2.5-2.5h5M20 17v4m-2-2h4'
  ]],
  ['browsers','Browsers','#50dcc9',-36,190,[
    'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM2.5 12h19M12 2.5c-5.6 4.3-5.6 14.7 0 19 5.6-4.3 5.6-14.7 0-19Z'
  ]],
  ['files','Files','#ffd06d',12,205,['M3 7h17q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2h5l3 3']],
  ['dev','Dev kit','#88dc8a',62,178,['m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18']],
  ['drives','Drives','#aabed8',116,182,[
    'M2 14 5 5q.4-1 2-1h10q1.6 0 2 1l3 9M4 12h16q2 0 2 2v4q0 2-2 2H4q-2 0-2-2v-4q0-2 2-2Zm2 4h.2m3.8 0h.2'
  ]],
  ['system','System','#ff8f95',166,189,[
    'M10 2h4l.6 2.6 2.3 1.3 2.5-.8 2 3.5-2 1.9v3l2 1.9-2 3.5-2.5-.8-2.3 1.3L14 22h-4l-.6-2.6-2.3-1.3-2.5.8-2-3.5 2-1.9v-3l-2-1.9 2-3.5 2.5.8 2.3-1.3Zm5.5 10a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0'
  ]]
];
const tree = document.querySelector('.tree');
const graph = document.querySelector('#network');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const rad = deg => deg * Math.PI / 180;
const point = (a,r) => [Math.cos(rad(a))*r,Math.sin(rad(a))*r].map(x => +x.toFixed(2));
let seed = 741;
const rand = () => ((seed = seed * 16807 % 2147483647)-1)/2147483646;
const reach = a => 333 + 72 * Math.cos(rad(a))**2;
const circle = ([x,y],r,attrs='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+attrs+'/>';
const defs = ['<radialGradient id="halo"><stop stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>'];
let markup = '';
for(const r of [104,175,260,323]){
  markup += circle([0,0],r,'fill="none" stroke="white" stroke-opacity=".085" stroke-width=".8" stroke-dasharray="2 6"');
}
for(let i=0;i<340;i++){
  const a=rand()*360, r=80+rand()*330;
  markup+=circle(point(a,r),(.35+rand()*.95).toFixed(2),'fill="white" opacity="'+(.05+rand()*.3).toFixed(2)+'"');
}
branches.forEach(([key,label,tone,angle,radius,icon],index)=>{
  const [x,y] = point(angle,radius);
  const delay = index*.045;
  const button = document.createElement('a');
  button.className='branch';
  button.dataset.demo=key;
  button.href='demo.html#'+key;
  button.setAttribute('aria-label','Explore '+label+' in the live demo');
  button.style.cssText='--tone:'+tone+';--delay:'+(delay+.19)+'s;left:'+(50+x/8)+'%;top:'+(50+y/7.1)+'%';
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>'+label;
  tree.append(button);
  const glow='glow-'+key;
  defs.push('<radialGradient id="'+glow+'"><stop stop-color="'+tone+'"/><stop offset="1" stop-color="'+tone+'" stop-opacity="0"/></radialGradient>');
  let lines='',dots='',pulses='';
  function line(path,width,opacity,start){
    lines+='<path class="wire" d="'+path+'" stroke-width="'+width+'" opacity="'+opacity+'" pathLength="1" style="--start:'+start+'s"/>';
  }
  function dot(at,size,lit){
    if(lit) dots+=circle(at,size*4.4,'fill="url(#'+glow+')" opacity=".42"');
    dots+=circle(at,size,'opacity="'+(lit?1:(.42+.54*rand()).toFixed(2))+'"');
    if(lit) dots+=circle(at,size*.57,'fill="white" opacity=".4"');
  }
  function spark(path,offset){
    const motion='<animateMotion dur="3.8s" begin="-'+offset+'s" repeatCount="indefinite" path="'+path+'"/>';
    pulses+='<g>'+motion+circle([0,0],10,'fill="url(#'+glow+')" opacity=".8"')+circle([0,0],2,'fill="#fff"')+'</g>';
  }
  const bend=index%2?1:-1;
  const trunk='M0 0 C'+point(angle+18*bend,96)+' '+point(angle-7*bend,radius*.6)+' '+[x,y];
  line(trunk,2.25,.95,delay);
  spark(trunk,rand()*3.8);
  // Irregular forks divide each sector, keeping the seven silhouettes distinct.
  for(let j=-2;j<=2;j++){
    const a=angle+j*9.6+rand()*2-1;
    const edge=reach(a);
    const t=radius+(edge-radius)*(.28+rand()*.3);
    const joint=point(a,t);
    const path='M'+[x,y]+' C'+point(angle,radius+50)+' '+point(a,t-27)+' '+joint;
    line(path,1.25,.78,delay+.25);
    dot(joint,2.3+rand()*2,j%2===0);
    const n=2+Math.floor(rand()*4);
    for(let k=0;k<n;k++){
      const endAngle=a-4+8*(k/(n-1));
      const r=t+(edge-t)*(.32+.68*rand());
      const end=point(endAngle,r);
      const fork=' C'+point(a,t+(r-t)*.5)+' '+point(endAngle,r-20)+' '+end;
      line('M'+joint+fork,(.65+rand()*.5).toFixed(2),(.27+rand()*.36).toFixed(2),delay+.43+rand()*.2);
      dot(end,1.4+rand()**2*2.7,k===1&&j%2!==0);
      if(k===1 && j===1) spark(path+fork,rand()*3.8);
    }
  }
  markup+='<g id="part-'+key+'" class="map-part" fill="'+tone+'">'+circle(point(angle,227),168,'fill="url(#'+glow+')" opacity=".088"')+
    '<g fill="none" stroke="'+tone+'">'+lines+'</g><g class="points" style="--start:'+(delay+.42)+'s">'+dots+'</g>'+
    '<g class="lights points" style="--start:1s">'+pulses+'</g></g>';
  for(const event of ['pointerenter','focus','pointerleave','blur']){
    button.addEventListener(event,()=>document.getElementById('part-'+key).classList.toggle('lit',button.matches(':hover,:focus-visible')));
  }
});
graph.innerHTML='<defs>'+defs.join('')+'</defs>'+markup;
let visible=true;
function manageMotion(){
  if(reduced.matches || !visible || document.hidden || document.querySelector('dialog').open)graph.pauseAnimations();
  else graph.unpauseAnimations();
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;manageMotion()}).observe(tree);
document.addEventListener('visibilitychange',manageMotion);
reduced.addEventListener('change',manageMotion);
tree.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return;
  const box=tree.parentElement.getBoundingClientRect();
  tree.style.transform='translate('+((e.clientX-box.left)/box.width-.5)*14+'px,'+((e.clientY-box.top)/box.height-.5)*14+'px)';
});
tree.addEventListener('pointerleave',()=>tree.style.transform='');

const modal=document.querySelector('dialog');
const frame=modal.querySelector('iframe');
for(const anchor of document.querySelectorAll('[data-demo]')){
  anchor.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    modal.showModal();
    frame.src=anchor.href;
    manageMotion();
  });
}
modal.querySelector('button').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const rect=modal.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();
});
modal.addEventListener('close',()=>{if(!modal.open)frame.removeAttribute('src');manageMotion()});
const walkthrough=document.querySelector('.screen iframe');
const expand=document.querySelector('.expand');
document.querySelector('.screen').parentElement.addEventListener('click', e=>{if(!e.target.closest('a'))expand.click()});
const steps=document.querySelectorAll('.steps button');
steps.forEach((btn,i)=>btn.addEventListener('click',()=>{
  steps.forEach(b=>{
    b.setAttribute('aria-pressed',b===btn);
    b.nextElementSibling.hidden=b!==btn;
  });
  const target=['','search','list'][i];
  walkthrough.src='demo.html#preview'+target;
  expand.href='demo.html#'+target;
}));
const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
