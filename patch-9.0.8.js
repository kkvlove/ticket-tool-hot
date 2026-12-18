// 票务管家前端热更新 9.0.8：一次修完界面问题（原生登录/票档修复须装整包）
(function(){if(window.__TM_HOT_908__)return;window.__TM_HOT_908__=true;window.__TM_HOT_VERSION__='9.0.8';
function fix(){
  // 顶部只留一个版本号,水印/双版本删
  var vers=document.querySelectorAll('.brand .app-ver');
  vers.forEach(function(el,i){ if(i===0){ if(el.textContent!=='v9.0.8')el.textContent='v9.0.8'; } else el.remove(); });
  // 删抢票日志/最近动态整块,只留底部一行
  document.querySelectorAll('section.card').forEach(function(s){
    var h=s.querySelector('h2'); if(h&&/^(抢票日志|最近动态)$/.test(h.textContent.trim())) s.remove(); });
  var lb=document.getElementById('logbar');
  if(lb){ lb.classList.remove('open'); var chev=lb.querySelector('.logbar-chev'); if(chev)chev.remove();
    var lines=lb.querySelectorAll('.logbar-line'); lines.forEach(function(l,i){ if(i>0)l.remove(); }); }
  // 授权真收进高级设置
  var details=document.querySelector('.advanced-box');
  if(details){ var sum=details.querySelector('summary');
    if(sum&&sum.textContent.indexOf('授权')<0)sum.textContent='高级设置（授权与自动上报 / 推送钥匙 / 金额上限 / Cookie 兜底）';
    document.querySelectorAll('h2').forEach(function(h){
      if(h.textContent.trim()==='授权与自动上报'&&!details.contains(h)){
        var node=h; while(node){ var next=node.nextElementSibling; details.appendChild(node);
          if(next&&next.tagName==='H2')break; node=next; } } }); }
  // 设置说明删
  document.querySelectorAll('p.sub').forEach(function(p){
    if(/点图标登录|登录后可核对官方观演人|一键登录 ·|版本 9\.0\.\d+ · 抢票时关/.test(p.textContent))p.remove(); });
}
fix();setInterval(fix,3000);})();
// 强制授权已开
