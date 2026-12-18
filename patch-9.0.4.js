// 票务管家前端热更新 9.0.4：清旧占位服务器地址，回到真地址并自动绑机
(function(){if(window.__TM_HOT_904__)return;window.__TM_HOT_904__=true;window.__TM_HOT_VERSION__='9.0.4';
var REAL='https://ticket-license-feedback.yundianmiao.workers.dev',changed=false;
try{var o=JSON.parse(localStorage.getItem('tm.licenseServerOverride')||'""');
if(o&&/example\.(com|example)/.test(o)){localStorage.removeItem('tm.licenseServerOverride');changed=true;}
var rc=JSON.parse(localStorage.getItem('tm.remoteConfig')||'{}');
if(rc&&(!rc.serverUrl||/example\.(com|example)/.test(rc.serverUrl))){rc.serverUrl=REAL;rc.licenseEnforce=true;localStorage.setItem('tm.remoteConfig',JSON.stringify(rc));changed=true;}}catch(e){}
function fix(){document.querySelectorAll('.app-ver').forEach(function(el){if(el.textContent!=='v9.0.4')el.textContent='v9.0.4';});}
fix();setInterval(fix,2000);
if(changed&&!sessionStorage.getItem('tm.hot904reloaded')){sessionStorage.setItem('tm.hot904reloaded','1');setTimeout(function(){location.reload();},800);}})();
// 强制授权已开
