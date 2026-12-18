// 票务管家前端热更新 8.5.0：C型攻坚提示（自动切同场/回流5秒复检/支付宝第四测）
// 完整逻辑在 8.5.0 整包；热更先把版本与C型口径纠正，不动队列。
(function () {
  if (window.__TM_HOT_850__) return;
  window.__TM_HOT_850__ = true;
  window.__TM_HOT_VERSION__ = '8.5.0';
  var V = '8.5.0';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    var body = document.body ? document.body.textContent : '';
    if (/C型|真App专享/.test(body)) {
      var host = document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm850-c]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm850-c', '1');
        p.className = 'sub';
        p.textContent = 'C型攻坚：分型已加支付宝第四测（alipay@damai_h5），临开售三档复检；'
          + '大麦不开自动切其它平台同场选档，回流开售后前5分钟每5秒复检、渠道一开自动绑定推送。完整逻辑在8.5.0整包。';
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
      if (obs) obs.observe(document.documentElement, { childList: true, subtree: true });
    }, 300);
  }
  fix();
  obs = new MutationObserver(refresh);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
