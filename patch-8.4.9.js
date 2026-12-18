// 票务管家前端热更新 8.4.9：占位全日期全票档提示 + 观演人已选计数纠正
// 完整占位点选/残留修剪在 8.4.9 整包；热更先把显示口径纠正，不动队列。
(function () {
  if (window.__TM_HOT_849__) return;
  window.__TM_HOT_849__ = true;
  window.__TM_HOT_VERSION__ = '8.4.9';
  var V = '8.4.9';
  function fix() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + V) el.textContent = 'v' + V;
    });
    // 已选计数=可见已选按钮数（残留旧key把计数顶多，真机已选3/可见2）
    var selected = document.querySelectorAll('[data-gbuyer].solid').length;
    document.querySelectorAll('p.step-sub').forEach(function (el) {
      var t = el.textContent || '';
      if (/张数 = 人数 · 已选 \d+/.test(t)) {
        var fixed = t.replace(/已选 \d+/, '已选 ' + selected);
        if (fixed !== t) el.textContent = fixed;
      }
    });
    var body = document.body ? document.body.textContent : '';
    if (/周深/.test(body) && /南宁/.test(body) && /占位/.test(body)) {
      var host = document.querySelector('#step-screen');
      if (host && !document.querySelector('[data-tm849-ph]')) {
        var p = document.createElement('p');
        p.setAttribute('data-tm849-ph', '1');
        p.className = 'sub';
        p.textContent = '占位已按已知信息全建：2026-12-31 与 2027-01-01 两场，'
          + '看台 ¥399/¥699/¥929、内场 ¥1199/¥1399/¥1699 六档，点选场次和票档即可，不用手动改日期。'
          + '这是占位不是真票，真票档出来按日期+价格自动换上。';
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
