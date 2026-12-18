// 票务管家前端热更新 8.6.0：通用预置架构提示（入队即分型+竞速腿）
// 完整逻辑在 8.6.0 整包；热更先把版本与预置口径纠正，不动队列。
(function () {
  if (window.__TM_HOT_860__) return;
  window.__TM_HOT_860__ = true;
  window.__TM_HOT_VERSION__ = '8.6.0';
  var V = '8.6.0';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/多场队列|C型|真App专享/.test(body)) {
      var host = document.querySelector('.queue-card') || document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm860-preset]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm860-preset', '1');
        p.className = 'sub';
        p.textContent = '8.6.0通用预置：目标场加入队列那一刻就自动分型定路线，C型当场搜五平台同场组装竞速腿落盘，'
          + '开抢只剩提交、先到待付款胜；队列卡显示每场预置清单。完整逻辑在8.6.0整包，装整包选「替换」。';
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
