const menu = document.querySelector('select');
const path = document.documentElement.dataset.page;
const home = document.documentElement.lang === 'en' ? './' : '../';
function go(lang,replace=false){
  const url = home+(lang==='en'?'':lang+'/')+path+location.hash;
  if(replace) location.replace(url);
  else location.assign(url);
}
menu.onchange = () => {
  try {localStorage.setItem('language',menu.value)} catch {}
  go(menu.value);
};
if(document.documentElement.lang==='en' && location.protocol!=='file:'){
  let lang = navigator.language || 'en';
  try {lang=localStorage.getItem('language')||lang} catch {}
  if (/^zh/i.test(lang)) lang = /Hant|TW|HK|MO/i.test(lang)?'zh-Hant':'zh-Hans';
  else lang=lang.split('-')[0];
  if(['zh-Hans','zh-Hant','ja','es'].includes(lang)) go(lang,true);
}
const board = document.querySelector('.board');
if(board){
  const tiles = Array.from(board.querySelectorAll('button')).sort((a,b)=>a.dataset.index-b.dataset.index);
  const instruction = document.querySelector('.instruction');
  const action = document.querySelector('.action');
  const reset = document.querySelector('.reset');
  const lines = document.querySelectorAll('.line');
  let step=0;
  function show(){
    tiles.forEach((tile,i)=>{
      tile.disabled = i!==step+1 || step>=3;
      tile.classList.toggle('next',!tile.disabled);
      tile.classList.toggle('visited',i<=step);
    });
    lines.forEach((line,i)=>line.classList.toggle('lit',i<step));
    instruction.textContent=instruction.dataset['s'+step];
    action.disabled=step<3;
    action.textContent=step===4?action.dataset.again:action.dataset.pop;
    reset.disabled=step===0;
    board.classList.toggle('popped',step===4);
  }
  tiles.forEach((t,i)=>t.onclick=()=>{
    if(i!==step+1)return;
    step++;show();
    (tiles[step+1]||action).focus({preventScroll:true});
  });
  function restart(){step=0;show();tiles[1].focus({preventScroll:true})}
  reset.onclick=restart;
  action.onclick=()=>{if(step===4)return restart();if(step===3){step++;show()}};
  show();
}
