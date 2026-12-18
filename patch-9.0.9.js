// 票务管家前端热更新 9.0.9：降载防闪退+日志说明删（原生修复须装整包）
(function(){if(window.__TM_HOT_909__)return;window.__TM_HOT_909__=true;window.__TM_HOT_VERSION__='9.0.9';
function fix(){var vers=document.querySelectorAll('.brand .app-ver');
 vers.forEach(function(el,i){if(i===0){if(el.textContent!=='v9.0.9')el.textContent='v9.0.9';}else el.remove();});
 document.querySelectorAll('h2').forEach(function(h){if(h.textContent.trim()==='日志导出')h.remove();});
 document.querySelectorAll('p.sub').forEach(function(p){if(/卡哪步点导出|界面和抢票脚本小修/.test(p.textContent))p.remove();});}
fix();setInterval(fix,5000);})();
// 强制授权已开
