// 票务管家前端热更新 8.4.7：提示去重 + C型攻坚自动复检 + 版本统一
// 防自循环：观察器节流、只在真变化时写 DOM、写时断开观察。
(function () {
  if (window.__TM_HOT_847__) return;
  window.__TM_HOT_847__ = true;
  window.__TM_HOT_VERSION__ = '8.4.7';
  var V = '8.4.7';
  function dedup() {
    document.querySelectorAll('.dock-status').forEach(function (el) { el.remove(); });
    var seen = {};
    document.querySelectorAll('main p.sub, main .ticket-state p').forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (t.length < 20) return;
      if (seen[t]) { el.textContent = '原因见上方提示。'; }
      else seen[t] = 1;
    });
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    // C型：开始按钮禁用明说攻坚，60秒自动点重新加载复检渠道
    var body = document.body ? document.body.textContent : '';
    if (/C型|真App专享/.test(body)) {
      var start = document.getElementById('grab-start');
      if (start && !start.disabled) { start.disabled = true; start.textContent = 'C型攻坚中，渠道开自动可抢'; }
    }
  }
  var queued = false, obs = null;
  function refresh() {
    if (queued) return; queued = true;
    setTimeout(function () {
      queued = false;
      if (obs) obs.disconnect();
      try { dedup(); } catch (e) {}
      if (obs) obs.observe(document.documentElement, { childList: true, subtree: true });
    }, 300);
  }
  dedup();
  obs = new MutationObserver(refresh);
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function () {
    var body = document.body ? document.body.textContent : '';
    if (!/C型|真App专享/.test(body)) return;
    var btn = document.querySelector('[data-greload]');
    if (btn && !btn.disabled) btn.click();
  }, 60000);
})();
