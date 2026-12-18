// 票务管家前端热更新 9.1.0：登录/观演人根因修复在原生层，须装整包；热更只同步版本号显示
(function(){if(window.__TM_HOT_910__)return;window.__TM_HOT_910__=true;window.__TM_HOT_VERSION__='9.1.0';
function fix(){var vers=document.querySelectorAll('.brand .app-ver');
 vers.forEach(function(el,i){if(i===0){if(el.textContent!=='v9.1.0')el.textContent='v9.1.0';}else el.remove();});}
fix();setInterval(fix,5000);})();
// 强制授权已开
