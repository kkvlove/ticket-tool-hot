// 票务管家前端热更新 9.0.3：6平台登录通用防闪退（整包原生修复配套）
// 原生层：唯一登录窗/关旧窗回收/拦App自定义协议/探针降载，须装9.0.3整包生效。
(function(){if(window.__TM_HOT_903__)return;window.__TM_HOT_903__=true;window.__TM_HOT_VERSION__='9.0.3';
function fix(){document.querySelectorAll('.app-ver').forEach(function(el){if(el.textContent!=='v9.0.3')el.textContent='v9.0.3';});}
fix();setInterval(fix,2000);})();
// 强制授权已开（9.0.2起）
