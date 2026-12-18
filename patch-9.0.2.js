// 票务管家前端热更新 9.0.2：授权服务器上线+强制授权
// 完整逻辑在 9.0.2 整包（水印 TM-PKG-900-OWNER 自用包）；热更先纠正版本口径。
// 服务器已部署 ticket-license-feedback.yundianmiao.workers.dev，强制授权开（manifest.license 下发）。
(function () {
  if (window.__TM_HOT_902__) return;
  window.__TM_HOT_902__ = true;
  window.__TM_HOT_VERSION__ = '9.0.2';
  var V = '9.0.2';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/多场队列|C型|真App专享/.test(body)) {
      var host = document.querySelector('.queue-card') || document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm902-license]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm902-license', '1');
        p.className = 'sub';
        p.textContent = '9.0.2整合版：授权服务器已上线、强制授权已开，去设置页输入授权码绑定本机；日志自动上报。整包装时选「替换」。';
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
