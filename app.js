(function(){
var KEY=['dy','shelf','v1'].join('_');
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');if(!o.read)o.read=[];return o}catch(e){return {read:[]}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function paint(){
  var o=load(),read=o.read||[];
  document.querySelectorAll('[data-aid]').forEach(function(el){
    if(read.indexOf(el.getAttribute('data-aid'))>=0) el.classList.add('done');
    var b=el.querySelector('.st');
    if(b) b.textContent=read.indexOf(el.getAttribute('data-aid'))>=0?'已读':'';
  });
  document.querySelectorAll('[data-gid]').forEach(function(el){
    var gid=el.getAttribute('data-gid'),total=+el.getAttribute('data-total');
    var n=read.filter(function(id){return id.indexOf(gid+'-')===0}).length;
    var st=el.querySelector('.cnt'),bar=el.querySelector('.bar i');
    if(st) st.textContent='已读 '+n+' / '+total;
    if(bar&&total) bar.style.width=Math.round(n*100/total)+'%';
  });
  var r=document.getElementById('resume');
  if(r&&o.last&&o.last.title){
    r.innerHTML='<div class="k">继续上次阅读</div><div class="t">'+o.last.title+
      '</div><a href="articles/'+o.last.id+'.html">接着看 →</a>';
  }else if(r){ r.style.display='none'; }
  var s=document.getElementById('sum');
  if(s) s.textContent='已读 '+read.length+' / 482';
}
document.addEventListener('DOMContentLoaded',function(){
  paint();
  document.querySelectorAll('[data-aid]').forEach(function(el){
    el.addEventListener('click',function(){ /* 让浏览器跳转 */ });
  });
  var btn=document.getElementById('doneBtn');
  if(btn){ btn.addEventListener('click',function(){
    var id=btn.getAttribute('data-id'),gid=btn.getAttribute('data-gid'),title=btn.getAttribute('data-title');
    var next=btn.getAttribute('data-next');
    var o=load(); if(o.read.indexOf(id)<0)o.read.push(id);
    o.last={id:id,title:title,gid:gid}; save(o);
    location.href=next||'../index.html';
  });}
});
})();
