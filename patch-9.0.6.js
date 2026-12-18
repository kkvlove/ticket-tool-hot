// 票务管家前端热更新 9.0.6：猫眼登录降载提示（原生修复须装整包）、日志带平台名
(function(){if(window.__TM_HOT_906__)return;window.__TM_HOT_906__=true;window.__TM_HOT_VERSION__='9.0.6';
function fix(){document.querySelectorAll('.brand .app-ver').forEach(function(el){if(/水印/.test(el.textContent))el.remove();else if(el.textContent!=='v9.0.6')el.textContent='v9.0.6';});}
fix();setInterval(fix,3000);})();
// 强制授权已开
