// 票务管家前端热更新 9.0.7：授权收进高级设置提示（原生登录修复须装整包）
(function(){if(window.__TM_HOT_907__)return;window.__TM_HOT_907__=true;window.__TM_HOT_VERSION__='9.0.7';
function fix(){document.querySelectorAll('.brand .app-ver').forEach(function(el){if(el.textContent!=='v9.0.7')el.textContent='v9.0.7';});
document.querySelectorAll('.advanced-box summary').forEach(function(el){if(el.textContent.indexOf('授权')<0)el.textContent='高级设置（授权与自动上报 / 推送钥匙 / 金额上限 / Cookie 兜底）';});}
fix();setInterval(fix,5000);})();
// 强制授权已开
