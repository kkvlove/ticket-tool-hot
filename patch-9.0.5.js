// 票务管家前端热更新 9.0.5：水印藏设置底部、开抢时间标签不溢出
(function(){if(window.__TM_HOT_905__)return;window.__TM_HOT_905__=true;window.__TM_HOT_VERSION__='9.0.5';
var st=document.createElement('style');st.textContent='.ticket-tags em{white-space:normal!important;max-width:100%;overflow-wrap:anywhere;box-sizing:border-box}.ticket-tags .sale-tag{flex-basis:100%}';document.head.appendChild(st);
function fix(){document.querySelectorAll('.brand .app-ver').forEach(function(el){if(/水印/.test(el.textContent))el.remove();else if(el.textContent!=='v9.0.5')el.textContent='v9.0.5';});
document.querySelectorAll('.ticket-tags em').forEach(function(el){if(/^开抢/.test(el.textContent))el.classList.add('sale-tag');});}
fix();setInterval(fix,2000);})();
// 强制授权已开
