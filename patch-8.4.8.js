// 票务管家前端热更新 8.4.8：分时入场折叠标清 + C型明说卡点/手动兜底 + 提示去重
// 防自循环：观察器节流、只在真变化时写 DOM、写时断开观察。
(function () {
  if (window.__TM_HOT_848__) return;
  window.__TM_HOT_848__ = true;
  window.__TM_HOT_VERSION__ = '8.4.8';
  var V = '8.4.8';
  function fix() {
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
    // 分时入场：同日 5 个以上时段胶囊，组头标清、胶囊只留时刻
    document.querySelectorAll('.date-group').forEach(function (grp) {
      var pills = grp.querySelectorAll('.screen-grid button');
      if (pills.length < 5) return;
      var head = grp.querySelector('.date-head');
      if (head && !/分时入场/.test(head.textContent)) {
        head.textContent = head.textContent.replace(/（\d+ 场）/, '· 分时入场（' + pills.length + ' 个时段，点开选时段）');
      }
      pills.forEach(function (b) {
        var m = (b.textContent || '').match(/(\d{1,2}:\d{2})/);
        if (m && b.textContent.trim() !== m[1]) b.textContent = m[1];
      });
    });
    var body = document.body ? document.body.textContent : '';
    if (/C型|真App专享/.test(body)) {
      var start = document.getElementById('grab-start');
      if (start && !start.disabled) { start.disabled = true; start.textContent = 'C型攻坚中，渠道开自动可抢'; }
      // C型空场次明说，不只显示暂无场次干等
      // 占位场次卡（热更版展示+引导；完整选人入队流程在 8.4.8 整包）
      var ts = document.querySelector('.ticket-state');
      if (ts && !ts.querySelector('[data-tm848-ph]')) {
        var ph = document.createElement('p');
        ph.setAttribute('data-tm848-ph', '1');
        var isZS = /周深/.test(body) && /南宁/.test(body);
        ph.textContent = '占位场次·待渠道开放' + (isZS ? '：2026-12-31 场，目标 ¥699 看台' : '（日期/价位待确认）')
          + '。这是占位不是真票，真票档出来自动换上；现在先在下面选好观演人等开售，渠道一开立刻进选档。';
        ts.appendChild(ph);
      }
      document.querySelectorAll('.ticket-state p').forEach(function (el) {
        if (/^暂无场次/.test((el.textContent || '').trim()) && !el.dataset.tm848) {
          el.dataset.tm848 = '1';
          el.textContent = '这场大麦只在 App 里放场次票档（C型），网页和小程序都不给，软件内暂时拿不到。软件没停：已搜其它平台同场、每60秒复检渠道、开售前后多点复检，渠道一开立刻进选档。手动兜底：提前打开大麦 App 进这场，先选好观演人，到开售点立即购票选场次票档提交，付款密码自己输，锁到单别重复提交。';
        }
      });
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
  setInterval(function () {
    var body = document.body ? document.body.textContent : '';
    if (!/C型|真App专享/.test(body)) return;
    var btn = document.querySelector('[data-greload]');
    if (btn && !btn.disabled) btn.click();
  }, 60000);
})();
