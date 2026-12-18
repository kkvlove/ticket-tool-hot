// 票务管家前端热更新 9.0.0：授权/自动上报/全量日志+防破解加固整合版
// 完整逻辑在 9.0.0 整包（水印 TM-PKG-900-OWNER 自用包）；热更先纠正版本口径。
// 服务器未部署（占位地址、未开启强制授权），授权暂未生效、不锁自用核心功能。
(function () {
  if (window.__TM_HOT_900__) return;
  window.__TM_HOT_900__ = true;
  window.__TM_HOT_VERSION__ = '9.0.0';
  var V = '9.0.0';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/多场队列|C型|真App专享/.test(body)) {
      var host = document.querySelector('.queue-card') || document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm900-license]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm900-license', '1');
        p.className = 'sub';
        p.textContent = '9.0.0整合版：授权/自动上报/全量日志续传/防破解加固在整包，装整包选「替换」。服务器未部署、授权暂未生效，不锁自用。';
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
