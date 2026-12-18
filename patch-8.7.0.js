// 票务管家前端热更新 8.7.0：猫眼竞速腿提示（官方页自动点选提交）
// 完整逻辑在 8.7.0 整包；热更先把版本与预置口径纠正，不动队列。
(function () {
  if (window.__TM_HOT_870__) return;
  window.__TM_HOT_870__ = true;
  window.__TM_HOT_VERSION__ = '8.7.0';
  var V = '8.7.0';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/多场队列|C型|真App专享/.test(body)) {
      var host = document.querySelector('.queue-card') || document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm870-maoyan]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm870-maoyan', '1');
        p.className = 'sub';
        p.textContent = '8.7.0猫眼竞速腿：C型场猫眼同场官方页自动点选场次票档观演人提交到待付款，'
          + '猫眼场次票档匿名直读不用先登录。完整逻辑在8.7.0整包，装整包选「替换」。';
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
