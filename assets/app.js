(function(){
"use strict";
var tools = window.TOOLS || [], cats = window.CATEGORIES || [];
var catMap = {}; cats.forEach(function(c){ catMap[c.id]=c; });
function store(key, fallback){
  return {
    get:function(){ try{ var v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch(e){ return fallback; } },
    set:function(v){ try{ localStorage.setItem(key, JSON.stringify(v)); }catch(e){} }
  };
}
var pins = store('pk-pins', []), recent = store('pk-recent', []);
var state = { q:'', cat:'all' };
var $ = function(id){ return document.getElementById(id); };
function urlOf(t){ return new URL(t.path, window.location.href).href; }
function toast(msg){
  var el=$('toast'); el.textContent=msg; el.classList.add('show');
  clearTimeout(toast._t); toast._t=setTimeout(function(){ el.classList.remove('show'); },2400);
}
function copyText(text, label){
  function done(){ toast('已複製連結：'+label); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand('copy'); done(); }catch(e){ toast(text); }
    document.body.removeChild(ta);
  }
}
function markRecent(t){
  var list = recent.get().filter(function(id){ return id!==t.id; });
  list.unshift(t.id); recent.set(list.slice(0,6)); renderRecent();
}
function card(t, rank){
  var c = catMap[t.category] || {name:'',color:'#999'};
  var pinned = pins.get().indexOf(t.id) >= 0;
  var el = document.createElement('article');
  el.className='card'; el.style.setProperty('--cat', c.color);
  el.innerHTML =
    '<button class="pin'+(pinned?' on':'')+'" type="button" aria-label="釘選 '+(pinned?'取消':'')+'">'+(pinned?'📌':'📍')+'</button>'+
    (rank?'<span class="rank">#'+rank+'</span>':'')+
    '<div class="icon" aria-hidden="true"></div>'+
    '<h3></h3><div class="cat"></div><p></p>'+
    '<div class="actions"><a class="open" target="_blank" rel="noopener">▶ 開啟</a>'+
    '<button type="button" class="qr">QR Code</button>'+
    '<button type="button" class="copy">複製連結</button></div>';
  el.querySelector('.icon').textContent=t.icon;
  el.querySelector('h3').textContent=t.name;
  el.querySelector('.cat').textContent=c.name;
  el.querySelector('p').textContent=t.desc;
  var open=el.querySelector('.open'); open.href=urlOf(t);
  open.addEventListener('click', function(){ markRecent(t); });
  el.querySelector('.pin').addEventListener('click', function(){
    var list=pins.get(), i=list.indexOf(t.id);
    if(i>=0){ list.splice(i,1); toast('已取消釘選：'+t.name); }
    else { list.unshift(t.id); toast('已釘選置頂：'+t.name); }
    pins.set(list); render();
  });
  el.querySelector('.copy').addEventListener('click', function(){ copyText(urlOf(t), t.name); });
  el.querySelector('.qr').addEventListener('click', function(){ showQr(t); });
  return el;
}
function matches(t){
  if(state.cat!=='all' && t.category!==state.cat) return false;
  if(!state.q) return true;
  var hay=(t.name+' '+t.desc+' '+t.keywords+' '+(catMap[t.category]||{}).name).toLowerCase();
  return state.q.toLowerCase().split(/\s+/).every(function(w){ return hay.indexOf(w)>=0; });
}
function render(){
  var list=tools.filter(matches);
  var grid=$('grid'); grid.innerHTML='';
  list.forEach(function(t,i){ grid.appendChild(card(t, i+1)); });
  $('empty').hidden = list.length>0;
  $('listTitle').textContent = state.cat==='all' ? '全部工具（'+list.length+'）'
    : (catMap[state.cat].name+'（'+list.length+'）');
  var pinnedTools = pins.get().map(function(id){
    return tools.filter(function(t){return t.id===id;})[0];
  }).filter(Boolean);
  $('pinnedWrap').hidden = pinnedTools.length===0;
  var pg=$('pinnedGrid'); pg.innerHTML='';
  pinnedTools.forEach(function(t){ pg.appendChild(card(t,0)); });
  renderRecent();
}
function renderRecent(){
  var list=recent.get().map(function(id){
    return tools.filter(function(t){return t.id===id;})[0];
  }).filter(Boolean);
  $('recentWrap').hidden=list.length===0;
  var box=$('recent'); box.innerHTML='';
  list.forEach(function(t){
    var a=document.createElement('a'); a.href=urlOf(t); a.target='_blank'; a.rel='noopener';
    a.textContent=t.icon+' '+t.name; box.appendChild(a);
  });
}
function showQr(t){
  $('qrTitle').textContent=t.icon+' '+t.name;
  $('qrUrl').textContent=urlOf(t);
  var box=$('qrBox'); box.innerHTML='';
  try{
    var qr=qrcode(0,'M'); qr.addData(urlOf(t)); qr.make();
    box.innerHTML=qr.createSvgTag({cellSize:8, margin:8, scalable:true});
  }catch(e){
    try{
      var qr2=qrcode(10,'M'); qr2.addData(urlOf(t)); qr2.make();
      box.innerHTML=qr2.createSvgTag({cellSize:6, margin:8, scalable:true});
    }catch(e2){ box.textContent='QR 產生失敗，請直接複製下方連結'; }
  }
  $('qrModal').hidden=false;
  $('qrCopy').onclick=function(){ copyText(urlOf(t), t.name); };
  $('qrClose').focus();
}
$('qrClose').addEventListener('click', function(){ $('qrModal').hidden=true; });
$('qrModal').addEventListener('click', function(e){ if(e.target===this) this.hidden=true; });
document.addEventListener('keydown', function(e){
  if(e.key==='Escape'){ $('qrModal').hidden=true; $('search').value=''; state.q=''; render(); }
  if(e.key==='/' && document.activeElement!==$('search')){ e.preventDefault(); $('search').focus(); }
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); $('search').focus(); }
});
$('search').addEventListener('input', function(){ state.q=this.value.trim(); render(); });
var chips=$('chips');
[{id:'all',name:'全部工具'}].concat(cats).forEach(function(c){
  var b=document.createElement('button'); b.type='button'; b.textContent=c.name;
  if(c.id==='all') b.className='active';
  b.addEventListener('click', function(){
    state.cat=c.id;
    chips.querySelectorAll('button').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active'); render();
  });
  chips.appendChild(b);
});
$('stats').innerHTML='<span><b>'+tools.length+'</b> 個競賽工具</span><span><b>'+cats.length+'</b> 個分類</span><span><b>0</b> 後端連線</span><span>成績存本機・可匯出</span>';
function syncThemeBtn(){
  var dark=document.documentElement.dataset.theme==='dark';
  $('themeBtn').textContent=dark?'☀️ 淺色':'🌙 深色';
}
$('themeBtn').addEventListener('click', function(){
  var dark=document.documentElement.dataset.theme==='dark';
  document.documentElement.dataset.theme=dark?'light':'dark';
  try{ localStorage.setItem('pk-theme', dark?'light':'dark'); }catch(e){}
  syncThemeBtn();
});
syncThemeBtn(); render();
})();
