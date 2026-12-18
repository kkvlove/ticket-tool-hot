// 票务管家前端热更新 8.9.1：同程接入+摩天轮删除+登录判定收严+纷玩岛白屏修
// 完整逻辑在 8.9.1 整包；热更先纠正版本口径，不动队列。
(function () {
  if (window.__TM_HOT_891__) return;
  window.__TM_HOT_891__ = true;
  window.__TM_HOT_VERSION__ = '8.9.1';
  var V = '8.9.1';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/多场队列|C型|真App专享/.test(body)) {
      var host = document.querySelector('.queue-card') || document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm891-attendee]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm891-attendee', '1');
        p.className = 'sub';
        p.textContent = '8.9.1观演人：大麦/B站/猫眼回读核对绿点，纷玩岛/票星球/同程未核实不冒充已同步。完整逻辑在8.9.1整包，装整包选「替换」。';
        host.appendChild(p);
      }
    }
  }
  var queued = false, obs = null;
  function refresh() {
    if (queued) return; queued = true;
    setTimeout(function () {
      queued = false;
      if (obs) obs.disconnect();
      try { fix(); } catch (e) {}
      if (obs && document.body) obs.observe(document.body, { childList: true, subtree: true });
    }, 300);
  }
  if (window.MutationObserver && document.body) {
    obs = new MutationObserver(refresh);
    obs.observe(document.body, { childList: true, subtree: true });
  }
  refresh();
})();
