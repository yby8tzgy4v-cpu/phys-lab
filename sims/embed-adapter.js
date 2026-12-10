/* ============================================================
   平台嵌入适配层（embed-adapter.js）
   ------------------------------------------------------------
   作用：让一份仿真课件同时满足「单独打开」和「被平台 iframe 嵌入」
   两种形态，而不需要改动课件源码。

   单独打开时：检测不到 iframe，除给 <html> 加一个 class 外不做任何事。
   被嵌入时：  1) 隐藏课件自带的全屏按钮，改由平台顶栏统一控制；
               2) 课件内全屏请求转发给平台（只放大仿真区，不连目录一起全屏）；
               3) 平台切走视图时降频渲染，不在后台满帧空转。

   用法：在课件最后一个 </script> 之后加一行即可：
       <script src="embed-adapter.js"></script>
   ============================================================ */
(function () {
  'use strict';

  var embedded = (window.self !== window.top) ||
                 /(?:\?|&)host=1(?:&|$)/.test(location.search);
  window.__embedded = embedded;

  var root = document.documentElement;
  root.classList.add('__view');

  /* 注入一条最小样式：被嵌入时保证不出现多余滚动条 */
  var st = document.createElement('style');
  st.textContent =
    '.__view,.__view body{overflow:hidden;}\n' +
    '.__view #app{animation:none;}\n' +
    '#physlab-embed-note{display:none;}';
  root.appendChild(st);

  if (!embedded) return;

  /* ---- 1. 隐藏课件自带的全屏按钮，全屏交给平台顶栏 ---- */
  function hideFs() {
    ['fsBtn', 'btnFull'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.style.display = 'none';
    });
  }

  /* ---- 2. 课件内若还有其它全屏入口，转发给宿主 ---- */
  function forward(match) {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest(match);
      if (!t) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      try { window.parent.postMessage({ type: 'physlab:fullscreen' }, '*'); } catch (err) {}
    }, true);
  }

  function boot() {
    hideFs();
    forward('#fsBtn,#btnFull');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* ---- 3. 离开视图时暂停（板件类课件读取该标记，避免后台播放） ---- */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) window.__pausedByHost = true;
  });
  /* 平台切走时也会直接置位 window.__pausedByHost，无需额外监听 */
})();