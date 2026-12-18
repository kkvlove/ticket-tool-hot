// 票务管家前端热更新 8.4.0（基于 8.3.8 整包，含 8.3.9 全部）
// 1) 删验证码秒推空开关 2) 观演人第二个官方添加兜底
// 3) 版本号统一：顶部与设置页都显示最新热更版 8.4.0
// 4) 打开自动查热更新并自动下载生效，用户不用点
(function () {
  if (window.__TM_HOT_840__) return;
  window.__TM_HOT_840__ = true;
  window.__TM_HOT_VERSION__ = '8.4.0';
  var HOT_VERSION = '8.4.0';
  var MANIFEST = 'https://kkvlove.github.io/ticket-tool-hot/manifest.json';
  var AUDIENCE_URL = {
    damai: 'https://m.damai.cn/shows/mine/audience.html',
    bilibili: 'https://show.bilibili.com/platform/home.html',
    maoyan: 'https://show.maoyan.com/qqw',
    fenwandao: 'https://m.livelab.com.cn',
    piaoxingqiu: 'https://m.piaoxingqiu.com',
    moretickets: 'https://m.moretickets.com',
    taopiaopiao: 'https://m.taopiaopiao.com'
  };
  function toast(text) {
    var el = document.getElementById('tm-hot-toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'tm-hot-toast';
      el.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 56px);transform:translateX(-50%);z-index:99999;background:rgba(30,28,36,.92);color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;max-width:88vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25)';
      document.body.appendChild(el);
    }
    el.textContent = text; el.style.display = '';
    clearTimeout(el.__tmTimer);
    el.__tmTimer = setTimeout(function () { el.style.display = 'none'; }, 6000);
  }
  // 1) 删验证码秒推开关行（渲染重建后也删）
  function stripCaptchaSwitch() {
    document.querySelectorAll('button[data-sw="captchaPush"]').forEach(function (b) {
      var row = b.closest('.row'); if (row) row.remove(); else b.remove();
    });
  }
  // 3) 版本号统一：顶部 .app-ver 与设置页版本行都显示 8.4.0，不再整包旧版/热更版两处不一致
  function unifyVersion() {
    document.querySelectorAll('.app-ver').forEach(function (el) {
      if (el.textContent !== 'v' + HOT_VERSION) el.textContent = 'v' + HOT_VERSION;
    });
    document.querySelectorAll('p.sub').forEach(function (el) {
      var t = el.textContent || '';
      if (/^版本\s*\d+\.\d+\.\d+/.test(t)) {
        var nt = t.replace(/^版本\s*\d+\.\d+\.\d+(\s*·\s*前端热更\s*\d+\.\d+\.\d+)?/, '版本 ' + HOT_VERSION);
        if (nt !== t) el.textContent = nt;
      }
    });
  }
  function refresh() { stripCaptchaSwitch(); unifyVersion(); }
  refresh();
  new MutationObserver(refresh).observe(document.documentElement, { childList: true, subtree: true });
  // 2) 观演人官方添加：防连点撞窗；同平台第二次点若官方窗没盖住主界面
  //    （8.3.8 固定窗名残留，eval+focus 无可见窗），改系统打开官方添加页，
  //    第二个人也能进去添加，不用退出重进。整包版已改唯一窗名根治。
  var lastSyncClick = 0;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sync]');
    if (!b) return;
    var now = Date.now();
    if (now - lastSyncClick < 900) { e.preventDefault(); e.stopPropagation(); return; }
    lastSyncClick = now;
    var platform = String(b.dataset.sync || '').split(':')[0];
    var key = 'tm.hot840.audOpen.' + platform;
    var count = 0;
    try { count = Number(sessionStorage.getItem(key) || 0); sessionStorage.setItem(key, String(count + 1)); } catch (err) {}
    if (count < 1 || !AUDIENCE_URL[platform]) return;
    setTimeout(function () {
      if (document.hidden) return; // 官方窗已盖住主界面，正常
      var invoke = window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke;
      toast('官方添加窗没打开，改打开官方添加页，添加后回来核对');
      if (invoke) invoke('plugin:opener|open_url', { url: AUDIENCE_URL[platform] }).catch(function () {});
      else window.open(AUDIENCE_URL[platform], '_blank');
    }, 1600);
  }, true);
  // 4) 自动查热更新：有新版自动下载校验生效，用户不用点；失败才红点提醒
  function cmp(a, b) {
    var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (var i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1; }
    return 0;
  }
  function showDot(version) {
    var btn = document.querySelector('#tabs button[data-tab="settings"]');
    if (!btn || btn.querySelector('.nav-dot')) return;
    if (!document.getElementById('tm-hot-dot-style')) {
      var st = document.createElement('style'); st.id = 'tm-hot-dot-style';
      st.textContent = '#tabs button{position:relative}.nav-dot{position:absolute;top:6px;right:calc(50% - 22px);width:9px;height:9px;border-radius:50%;background:#e5484d;border:1.5px solid #fff}';
      document.head.appendChild(st);
    }
    var dot = document.createElement('i'); dot.className = 'nav-dot';
    dot.setAttribute('aria-label', '有前端新版 ' + version);
    btn.appendChild(dot);
  }
  function sha256Hex(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function checkHot() {
    fetch(MANIFEST, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (mf) {
      var hot = (mf && mf.hot) || mf || {};
      var v = hot.version || '';
      if (!v || cmp(v, HOT_VERSION) <= 0 || !hot.url || !hot.sha256) return;
      return fetch(hot.url, { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (code) {
        if (code.length > 2000000) throw new Error('too big');
        return sha256Hex(code).then(function (sha) {
          if (sha !== hot.sha256) throw new Error('sha mismatch');
          new Function(code); // 语法验过才落盘
          try {
            var prev = localStorage.getItem('tm.hotBundle');
            if (prev) localStorage.setItem('tm.hotBundlePrev', prev);
            localStorage.setItem('tm.hotBundle', JSON.stringify({ version: v, code: code }));
          } catch (e) {}
          new Function(code)();
          toast('前端 ' + v + ' 已自动更新生效');
        });
      }).catch(function () { showDot(v); toast('有前端新版 ' + v + '，自动更新没成，去设置点「一键更新前端」'); });
    }).catch(function () {});
  }
  setTimeout(checkHot, 2500);
  setInterval(checkHot, 30 * 60 * 1000);
})();
