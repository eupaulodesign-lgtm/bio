const find = selector => document.querySelector(selector);
function add(parent,tag,style,text){
  const el=document.createElement(tag);
  el.className=style;
  if(text) el.textContent=text;
  parent.appendChild(el);
  return el;
}
function destination(a,url){
  a.href=url;
  if(!url.startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}
}
document.querySelectorAll('[data-text]').forEach(el=>el.textContent=bio[el.dataset.text]);
find('.kpic img').src=bio.foto;
destination(find('.kall'),bio.portfolio);
destination(find('.kchat a'),bio.contato);
destination(find('.website'),bio.site);
find('.website').textContent=new URL(bio.site).hostname;
find('.credits').textContent='© '+new Date().getFullYear()+' '+bio.nome;
bio.links.forEach((item,index)=>{
  const card=add(find('.klinks'),'a',index?'kcard':'kcard kmain');
  destination(card,item.url);
  const row=add(card,'div','elementor-icon-box-wrapper');
  add(add(row,'div','elementor-icon-box-icon'),'i','elementor-icon '+item.icone).setAttribute('aria-hidden','true');
  const content=add(row,'div','elementor-icon-box-content');
  add(content,'h3','elementor-icon-box-title',item.titulo);
  add(content,'p','elementor-icon-box-description',item.descricao);
});
bio.projetos.forEach(item=>{
  const card=add(find('.krail'),'a','kproject');
  destination(card,item.url);
  const cover=add(card,'figure','elementor-image-box-img');
  const image=add(cover,'img','');
  image.alt=''; image.loading='lazy'; image.src=item.capa;
  add(card,'h4','elementor-image-box-title',item.titulo);
  add(card,'p','elementor-image-box-description',item.descricao);
});
;
(()=>{
const init=()=>document.querySelectorAll('.kbio').forEach(root=>{
 if(root.dataset.started)return;
 const btn=root.querySelector('.ktoggle'),rail=root.querySelector('.krail');
 if(!btn||!rail)return;
 root.dataset.started='1';
 function theme(on){root.classList.toggle('light',on);btn.setAttribute('aria-pressed',String(on))}
 try{theme(localStorage.getItem('kanon-light')==='1')}catch(e){}
 btn.onclick=()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('kanon-light',root.classList.contains('light')?'1':'0')}catch(e){}};
 if(document.body.classList.contains('elementor-editor-active'))return;
 root.addEventListener('click',e=>{
 const card=e.target.closest('.kcard,.kproject');
 if(card&&!e.target.closest('a')&&!window.getSelection().toString())card.querySelector('a[href]')?.click()
 });
 rail.tabIndex=0;rail.setAttribute('aria-label','Projetos, navegue com as setas');rail.setAttribute('role','region');
 let start=null,left,moved=false;
 rail.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button===0){start=e.clientX;left=rail.scrollLeft;moved=false}};
 rail.ondragstart=e=>e.preventDefault();
 rail.onpointermove=e=>{if(start===null)return;let dx=e.clientX-start;if(Math.abs(dx)>5){moved=true;rail.setPointerCapture(e.pointerId);rail.style.scrollSnapType='none';rail.style.userSelect='none';rail.scrollLeft=left-dx}};
 rail.onpointercancel=rail.onpointerup=()=>{start=null;rail.style.scrollSnapType='';rail.style.userSelect='';setTimeout(()=>moved=false,50)};
 rail.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true);
 rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rail.scrollBy({left:(e.key==='ArrowRight'?1:-1)*(rail.querySelector('.kproject').offsetWidth+16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}};
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})();
