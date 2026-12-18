// 票务管家前端热更新 8.4.4（基于 8.3.8 整包，含 8.3.9 全部）
// 1) 删验证码秒推空开关 2) 观演人第二个官方添加兜底
// 3) 版本号统一显示 8.4.4 4) 全链路日志齐全 5) 预备缓存快照
// 4) 打开自动查热更新并自动下载生效，用户不用点
(function () {
  if (window.__TM_HOT_844__) return;
  window.__TM_HOT_844__ = true;
  window.__TM_HOT_VERSION__ = '8.4.4';
  var HOT_VERSION = '8.4.4';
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
  // 3) 版本号统一：顶部 .app-ver 与设置页版本行都显示 8.4.4，不再整包旧版/热更版两处不一致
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
    var key = 'tm.hot844.audOpen.' + platform;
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

  // 4) 全链路日志：点击/状态变化/搜索结果都记进 tm.logs（脱敏、500条），导出一次定位断点
  function redact(t){return String(t||'').replace(/\d{17}[\dXx]/g,'[证件已脱敏]').replace(/(?<!\d)1\d{10}(?!\d)/g,'[手机号已脱敏]').replace(/__TM_PUNISH__=\S+/g,'[验证链接已脱敏]').replace(/\b[a-f0-9]{32,}\b/gi,'[长串已脱敏]');}
  function chainLog(stage,event,detail,ms){
    try{
      var logs=[]; try{logs=JSON.parse(localStorage.getItem('tm.logs')||'[]');}catch(e){}
      var text='['+stage+'] '+event+(detail?'：'+redact(detail).slice(0,300):'')+(ms!=null?'（耗时'+Math.round(ms)+'ms）':'');
      if(logs[0]&&logs[0].text===text)return;
      logs.unshift({t:Date.now(),text:text});
      localStorage.setItem('tm.logs',JSON.stringify(logs.slice(0,500)));
    }catch(e){}
  }
  window.__TM_CHAIN_LOG__=chainLog;
  var clickAt=0;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button'); if(!b)return;
    var label=(b.textContent||'').trim().replace(/\s+/g,' ').slice(0,40); if(!label)return;
    clickAt=Date.now();
    var stage=/搜索/.test(label)?'搜索':/票档|场次/.test(label)?'票档':/观演人|官方添加/.test(label)?'观演人':/队列|预热/.test(label)?'队列':/更新/.test(label)?'热更新':/开始抢|提交|锁单/.test(label)?'提交':/支付宝|付款/.test(label)?'付款跳转':'操作';
    chainLog(stage,'点击',label);
    if(/开始抢|按队列开抢/.test(label)) snapshotPrep('开抢只提交不现场搜索');
  },true);
  var lastStatus='';
  new MutationObserver(function(){
    var els=document.querySelectorAll('.msg,.status,.grab-status,#logbar-body');
    els.forEach(function(el){
      var t=(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,220);
      if(t&&t!==lastStatus&&/搜索|限流|票档|海报|选座|观演人|提交|锁单|付款|支付宝|风控|验证|队列|热更|已更新|失败|冷却/.test(t)){
        lastStatus=t;
        var stage=/搜索|限流/.test(t)?'搜索':/海报/.test(t)?'海报':/选座|座位/.test(t)?'选座':/观演人/.test(t)?'观演人':/支付宝|付款|锁单/.test(t)?'付款跳转':/风控|验证|冷却/.test(t)?'风控':/队列/.test(t)?'队列':/热更|已更新/.test(t)?'热更新':/票档/.test(t)?'票档':'官方页';
        chainLog(stage,'页面状态',t,clickAt?Date.now()-clickAt:null);
      }
    });
  }).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  // 5) 预备缓存：选好的场次票档观演人+队列持久快照，搜索限流不耽误开抢
  function snapshotPrep(why){
    try{
      var queue=[]; try{queue=JSON.parse(localStorage.getItem('tm.grabQueue')||'[]');}catch(e){}
      var sel=[].map.call(document.querySelectorAll('.ticket-card.on,.screen-chip.on,[aria-pressed="true"]'),function(el){return (el.textContent||'').trim().replace(/\s+/g,' ').slice(0,80);});
      var snap={at:Date.now(),why:why||'选好即缓存',selected:sel,queueCount:queue.length,queue:queue};
      localStorage.setItem('tm.prepCacheHot',JSON.stringify(snap));
      chainLog('预备缓存','已缓存','选好场次票档观演人快照+队列'+queue.length+'场，'+snap.why);
    }catch(e){}
  }
  window.__TM_SNAPSHOT_PREP__=snapshotPrep;
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('[data-gticket],[data-gbuyer],[data-gscreen]')) setTimeout(function(){snapshotPrep('选好即缓存');},300);
  },true);

  // 6) 8.4.4 清空历史确认：误点不清空
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-history-clear],.history-clear'); if(!b)return;
    if(!confirm('清空搜索历史记录？')){e.preventDefault();e.stopPropagation();chainLog('搜索','清空历史已取消');}
    else chainLog('搜索','清空历史已确认');
  },true);
  // 7) 8.4.4 平时降频：同词搜索15秒内不重复打，提示用上次结果
  var lastSearch={kw:'',at:0};
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#go'); if(!b)return;
    var kw=((document.querySelector('#kw')||{}).value||'').trim(); var now=Date.now();
    if(kw&&kw===lastSearch.kw&&now-lastSearch.at<15000){e.preventDefault();e.stopPropagation();toast('刚搜过，已降频防限流，看上次结果');chainLog('搜索','降频拦截同词重复搜索',kw);}
    else{lastSearch={kw:kw,at:now};}
  },true);
  // 8) 8.4.4 搜索结果标题记日志 + 官方页后台预开预热（进抢票/预热时取凭证热连接）
  var lastResults='';
  new MutationObserver(function(){
    var cards=document.querySelectorAll('#results .card, .result-card, [data-open-detail]');
    if(cards.length){var titles=[].slice.call(cards,0,5).map(function(c){return (c.textContent||'').trim().replace(/\s+/g,' ').slice(0,60);}).join(' / ');
      if(titles&&titles!==lastResults){lastResults=titles;chainLog('搜索','结果标题',cards.length+'条：'+titles);}}
  }).observe(document.documentElement,{childList:true,subtree:true});
  var prewarmedAt=0;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button'); if(!b)return;
    var label=(b.textContent||'').trim();
    if(!/预热|加入多场队列|抢票/.test(label))return;
    if(Date.now()-prewarmedAt<60000)return; prewarmedAt=Date.now();
    var invoke=window.__TAURI__&&window.__TAURI__.core&&window.__TAURI__.core.invoke;
    chainLog('官方页','后台预开预热','连接+凭证提前备好，开抢一枪只提交');
    if(invoke){invoke('net_warm',{platform:'damai',cookie:''}).then(function(){chainLog('官方页','连接预热完成');}).catch(function(err){chainLog('官方页','连接预热失败',String(err&&err.message||err));});
      invoke('dm_cred',{}).then(function(){chainLog('官方页','后台预开取凭证完成','开抢一枪');}).catch(function(err){chainLog('官方页','后台预开取凭证失败',String(err&&err.message||err));});}
  },true);

  // 9) 8.4.4 日志记全：搜索词/平台/结果条数演出名/失败限流退避、官方页每步、待开抢变化原因
  // 根子：旧观察器只看 .msg/.status，真实提示是 p.sub.warn，搜索失败从没进日志。
  var pendingSearch=null, lastMsg844='', lastPending844=null;
  function platLabel844(){var p=document.querySelector('.plat.on .plat-label');return p?p.textContent.trim():'大麦';}
  function pendingEl844(){var els=document.querySelectorAll('.ref-stats .stat-label,.stats .stat-label');for(var i=0;i<els.length;i++){if(els[i].textContent.trim()==='待开抢'){var box=els[i].closest('div');return box?box.querySelector('b'):null;}}return null;}
  function checkPending844(reason){
    var el=pendingEl844(); if(!el)return;
    var n=Number(el.textContent)||0, cached=0;
    try{cached=Number(localStorage.getItem('tm.pending844')||0);}catch(e){}
    if(n>0){try{localStorage.setItem('tm.pending844',String(n));}catch(e){}
      if(lastPending844!=null&&n!==lastPending844)chainLog('待开抢','数量变化',lastPending844+'→'+n+'，原因：'+reason);
      lastPending844=n;}
    else if(cached>0){ // 刷新清零乱变0：恢复上次真数并记原因，不冒充实时
      el.textContent=String(cached);
      if(lastPending844!==cached)chainLog('待开抢','乱变0已恢复','显示恢复上次'+cached+'，原因：播报刷新清零/未加载，失败不清零');
      lastPending844=cached;}
    else{el.textContent='--';var sm=el.parentElement&&el.parentElement.querySelector('small');if(sm)sm.textContent='暂无法确认';if(lastPending844!==null){lastPending844=null;chainLog('待开抢','未知不覆盖','尚无可信数据显--不显假0，失败不覆盖真数');}}
  }
  document.addEventListener('click',function(e){
    var go=e.target.closest&&e.target.closest('#go'); if(!go)return;
    var kw=((document.querySelector('#kw')||{}).value||'').trim();
    pendingSearch={kw:kw,plat:platLabel844(),at:Date.now(),done:false};
    chainLog('搜索','手动搜索',pendingSearch.plat+'「'+kw+'」');
  },true);
  function scan844(){
    // 提示条 p.sub.warn/ok（搜索失败限流、官方页状态都在这里）
    document.querySelectorAll('p.sub.warn,p.sub.ok,.dock-status,.search-card p.sub').forEach(function(el){
      var t=(el.textContent||'').trim().replace(/\s+/g,' ');
      if(!t||t===lastMsg844)return;
      if(/搜索失败|限流|退避|没搜到|显示缓存|官方页|选票档|选观演人|提交|锁单|付款|支付宝|验证|风控|冷却|海报|选座|队列|预热/.test(t)){
        lastMsg844=t;
        var stage=/搜索失败|限流|退避|没搜到/.test(t)?'搜索':/支付宝|付款|锁单/.test(t)?'付款跳转':/海报/.test(t)?'海报':/选座|座位/.test(t)?'选座':/观演人/.test(t)?'观演人':/风控|验证|冷却/.test(t)?'风控':/队列/.test(t)?'队列':'官方页';
        var detail=pendingSearch&&stage==='搜索'?(pendingSearch.plat+'「'+pendingSearch.kw+'」'+t):t;
        chainLog(stage,/失败|限流/.test(t)?'失败/限流退避':'页面状态',detail,pendingSearch?Date.now()-pendingSearch.at:null);
        if(pendingSearch&&stage==='搜索')pendingSearch.done=true;
      }
    });
    // 搜索结果演出名（真实卡片 article.show h3，旧选择器对不上）
    if(pendingSearch&&!pendingSearch.done){
      var cards=document.querySelectorAll('#results article.show,#results [data-card]');
      var names=[].slice.call(cards,0,5).map(function(c){var h=c.querySelector('h3');return h?h.textContent.trim():(c.textContent||'').trim().slice(0,40);}).filter(Boolean);
      if(cards.length&&names.length&&Date.now()-pendingSearch.at>400){
        chainLog('搜索','手动结果',pendingSearch.plat+'「'+pendingSearch.kw+'」'+cards.length+'条：'+names.join(' / '),Date.now()-pendingSearch.at);
        pendingSearch.done=true;
      } else if(Date.now()-pendingSearch.at>30000){
        chainLog('搜索','结果未确认',pendingSearch.plat+'「'+pendingSearch.kw+'」30秒内没看到结果卡或失败提示',Date.now()-pendingSearch.at);
        pendingSearch.done=true;
      }
    }
    checkPending844('播报数据更新');
  }
  new MutationObserver(scan844).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  setInterval(scan844,800); scan844();

  // 10) 8.4.4 P0：搜索限流缓存优先换其它平台出结果不空白；请求前落开始、结束必落终态；
  //     待开抢三态(上)；统一超时看门狗不卡死；代次防旧搜覆盖新搜。
  var gen844=0, trace844=null;
  try{var oldTr=JSON.parse(localStorage.getItem('tm.searchTrace844')||'null');
    if(oldTr&&!oldTr.terminal){oldTr.terminal='终态中断';localStorage.setItem('tm.searchTrace844',JSON.stringify(oldTr));
      chainLog('搜索','终态中断','「'+oldTr.kw+'」上次搜索没落终态（软件中断），已补记');}}catch(e){}
  function esc844(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function platKey844(){var b=document.querySelector('.plat.on');return (b&&b.dataset&&b.dataset.plat)||'damai';}
  function resultSig844(){var r=document.querySelector('#results');return r?(r.textContent||'').slice(0,200):'';}
  function cache844(){try{return JSON.parse(localStorage.getItem('tm.searchCache844')||'{}');}catch(e){return{};}}
  function saveCache844(kw,items){try{var c=cache844();c[kw]={at:Date.now(),items:items.slice(0,30)};localStorage.setItem('tm.searchCache844',JSON.stringify(c));}catch(e){}}
  function renderFallback844(gen,kw,items,note){
    if(gen!==gen844){chainLog('搜索','旧搜丢弃','「'+kw+'」换路结果过期不覆盖新搜');return false;}
    var box=document.querySelector('#results'); if(!box)return false;
    box.innerHTML=items.map(function(it){
      return '<article data-card="'+esc844(it.platform)+':'+esc844(it.id)+'" data-tm844="1" role="button" tabindex="0" class="show"><div class="poster empty">无海报</div><div class="show-body"><div class="show-top"><span class="tag">'+esc844(it.platformLabel)+'</span><span class="status">换路结果</span></div><h3>'+esc844(it.name)+'</h3><p class="sub">'+esc844(it.venue||'场馆待公布')+(it.date?' · '+esc844(it.date):'')+'</p><p class="sub">点卡切到'+esc844(it.platformLabel)+'继续选场次票档</p><div class="show-foot"><b class="price">'+esc844(it.price||'票价待公布')+'</b></div></div></article>';
    }).join('');
    var old=document.getElementById('tm844-msg'); if(old)old.remove();
    var msg=document.createElement('p'); msg.id='tm844-msg'; msg.className='sub warn'; msg.textContent=note;
    box.parentNode.insertBefore(msg,box);
    // 主搜索迟到失败清屏时守住换路结果10秒，不空白
    var guardUntil=Date.now()+10000;
    var mo=new MutationObserver(function(){
      if(gen!==gen844||Date.now()>guardUntil){mo.disconnect();return;}
      var b=document.querySelector('#results');
      if(b&&!b.querySelector('article.show')){mo.disconnect();renderFallback844(gen,kw,items,note);}
    });
    mo.observe(document.documentElement,{childList:true,subtree:true});
    setTimeout(function(){mo.disconnect();},10500);
    return true;
  }
  function rows844(raw){
    var out=[],seen={};
    (function walk(v,d){
      if(!v||d>5||out.length>=30)return;
      if(Array.isArray(v)){v.forEach(function(x){walk(x,d+1);});return;}
      if(typeof v==='object'){
        var name=v.name||v.showName||v.project_name||v.projectName||v.title||v.performanceName;
        var id=v.id||v.projectId||v.itemId||v.performanceId||v.showId||v.tourId;
        if(name&&id&&!seen[id]){seen[id]=1;out.push({id:String(id),name:String(name),
          venue:String(v.venueName||v.venue||v.cityName||v.city||''),date:String(v.showTime||v.showtime||v.showDate||v.tlabel||''),
          price:v.priceStr||v.formattedPriceStr||(v.lowestPrice!=null?'¥'+v.lowestPrice+' 起':(v.price_low!=null?'¥'+(v.price_low/100)+' 起':'票价待公布'))});}
        Object.keys(v).forEach(function(k){if(k!=='extraInfo')walk(v[k],d+1);});
      }
    })(raw,0);
    return out;
  }
  var ALT844=[['bilibili','B站会员购'],['maoyan','猫眼'],['fenwandao','纷玩岛'],['piaoxingqiu','票星球'],['moretickets','摩天轮'],['damai','大麦']];
  function invoke844(cmd,args,ms){
    var invoke=window.__TAURI__&&window.__TAURI__.core&&window.__TAURI__.core.invoke;
    if(!invoke)return Promise.reject(new Error('不在软件壳里'));
    return Promise.race([invoke(cmd,args),new Promise(function(_,rej){setTimeout(function(){rej(new Error(cmd+'超时'+ms+'ms'));},ms);})]);
  }
  function fallback844(gen,kw,primary,why,t0){
    if(gen!==gen844){chainLog('搜索','旧搜丢弃','「'+kw+'」已过期不换路');return;}
    var cached=cache844()[kw];
    if(cached&&cached.items&&cached.items.length){
      if(renderFallback844(gen,kw,cached.items,'主源'+why+'，先显示上次缓存'+cached.items.length+'条不清零，后台换其它平台…'))
        chainLog('搜索','缓存优先','「'+kw+'」缓存'+cached.items.length+'条立即显示',Date.now()-t0);
    }
    var alts=ALT844.filter(function(a){return a[0]!==primary;});
    (function next(i){
      if(gen!==gen844){chainLog('搜索','旧搜丢弃','「'+kw+'」换路中被新搜覆盖，停换路');return;}
      if(i>=alts.length||Date.now()-t0>9000){
        if(cached&&cached.items&&cached.items.length){finish844(gen,'终态缓存','「'+kw+'」换路全失败，显示缓存'+cached.items.length+'条',t0);}
        else{
          renderFallback844(gen,kw,[{platform:'taopiaopiao',platformLabel:'淘票票',id:'official-entry',name:'淘票票搜「'+kw+'」',venue:'各平台换路也没出结果，先给官方入口不空白',price:'票价待公布'}],
            '搜索失败：各平台换路也没出结果，先给官方入口不空白，稍后重试或换词。');
          finish844(gen,'终态失败','「'+kw+'」'+why+'，换路全失败给官方入口',t0);
        }
        var go=document.querySelector('#go'); if(go){go.disabled=false;go.textContent='搜索';}
        return;
      }
      var alt=alts[i][0],label=alts[i][1];
      chainLog('搜索','换路开始',label+'「'+kw+'」单源超时3000ms');
      var call=alt==='bilibili'?invoke844('bili_search',{keyword:kw,page:1},3000)
        :alt==='damai'?invoke844('dm_search',{keyword:kw,city:'',page:1,cookie:'',background:true},3000)
        :invoke844('platform_search',{platform:alt,keyword:kw},3000);
      call.then(function(raw){
        var items=rows844(raw).map(function(it){it.platform=alt;it.platformLabel=label;return it;});
        if(!items.length){chainLog('搜索','换路无结果',label+'「'+kw+'」0条，继续下一家');next(i+1);return;}
        saveCache844(kw,items);
        if(renderFallback844(gen,kw,items,'主源'+why+'，已换'+label+'出'+items.length+'条，不空白。点演出卡继续选场次票档。'))
          finish844(gen,'终态换路成功','「'+kw+'」→'+label+items.length+'条：'+items.slice(0,5).map(function(x){return x.name;}).join(' / '),t0);
        var go=document.querySelector('#go'); if(go){go.disabled=false;go.textContent='搜索';}
      }).catch(function(e){
        chainLog('搜索','换路失败',label+'「'+kw+'」'+String(e&&e.message||e)+'，继续下一家');
        next(i+1);
      });
    })(0);
  }
  function finish844(gen,terminal,detail,t0){
    try{var tr=JSON.parse(localStorage.getItem('tm.searchTrace844')||'null');
      if(tr&&tr.gen===gen&&!tr.terminal){tr.terminal=terminal;localStorage.setItem('tm.searchTrace844',JSON.stringify(tr));}}catch(e){}
    chainLog('搜索',terminal,detail,Date.now()-t0);
  }
  document.addEventListener('click',function(e){
    var card=e.target.closest&&e.target.closest('[data-tm844]');
    if(card){
      var plat=String(card.dataset.card||'').split(':')[0];
      var btn=document.querySelector('.plat[data-plat="'+plat+'"]');
      chainLog('搜索','换路卡点击','切到'+plat+'继续选场次票档');
      if(btn&&plat!=='taopiaopiao'){btn.click();setTimeout(function(){var go=document.querySelector('#go');if(go)go.click();},350);}
      return;
    }
    var go=e.target.closest&&e.target.closest('#go'); if(!go)return;
    var kw=((document.querySelector('#kw')||{}).value||'').trim(); if(!kw)return;
    var gen=++gen844, primary=platKey844(), t0=Date.now(), sig0=resultSig844(), done=false;
    trace844={gen:gen,kw:kw,platform:primary,at:t0,terminal:''};
    try{localStorage.setItem('tm.searchTrace844',JSON.stringify(trace844));}catch(err){}
    chainLog('搜索','开始',primary+'「'+kw+'」代次'+gen+'，看门狗4000ms/总预算9000ms');
    var cached=cache844()[kw];
    if(cached&&cached.items&&cached.items.length)
      chainLog('搜索','缓存优先','「'+kw+'」有缓存'+cached.items.length+'条，主源失败立即显示');
    var iv=setInterval(function(){
      if(gen!==gen844){clearInterval(iv);chainLog('搜索','旧搜丢弃','「'+kw+'」代次'+gen+'已被新搜覆盖');return;}
      if(done){clearInterval(iv);return;}
      var warn=[].slice.call(document.querySelectorAll('p.sub.warn')).map(function(el){return el.textContent||'';}).join(' ');
      var cards=document.querySelectorAll('#results article.show');
      var searching=/搜索中/.test((document.querySelector('#go')||{}).textContent||'');
      if(/搜索失败|限流|退避/.test(warn)&&Date.now()-t0>600){
        done=true;clearInterval(iv);
        chainLog('搜索','主源失败换路',primary+'「'+kw+'」'+warn.slice(0,120));
        fallback844(gen,kw,primary,'限流/失败',t0);return;
      }
      if(cards.length&&!searching&&resultSig844()!==sig0){
        done=true;clearInterval(iv);
        var items=[].slice.call(cards,0,30).map(function(c){
          var parts=String(c.dataset.card||'').split(':');
          return {platform:parts[0]||primary,platformLabel:primary,id:parts[1]||'',name:(c.querySelector('h3')||{}).textContent||'',venue:'',date:'',price:''};
        }).filter(function(x){return x.name;});
        if(items.length)saveCache844(kw,items);
        finish844(gen,'终态成功',primary+'「'+kw+'」'+cards.length+'条：'+items.slice(0,5).map(function(x){return x.name;}).join(' / '),t0);
        return;
      }
      if(Date.now()-t0>4000){
        done=true;clearInterval(iv);
        chainLog('搜索','看门狗超时',primary+'「'+kw+'」4000ms没落终态，换路不卡死');
        fallback844(gen,kw,primary,'超时',t0);
      }
    },400);
  },true);
  chainLog('热更新','8.4.4已生效','P0搜索限流缓存优先换路+失败必记终态+待开抢三态+超时看门狗+旧搜防覆盖');
  setTimeout(checkHot, 2500);
  setInterval(checkHot, 30 * 60 * 1000);
})();
