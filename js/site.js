// トップページ・FAQページ共通の動き

// スマホ用メニュー（☰ボタンで開閉）
(function () {
  var header = document.querySelector('header');
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!header || !btn || !nav) return;

  function setOpen(open) {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('.menu-label').textContent = open ? '閉じる' : 'メニュー';
  }
  btn.addEventListener('click', function () {
    setOpen(!header.classList.contains('menu-open'));
  });
  // 項目を押したら閉じる
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  // メニューの外を押したら閉じる
  document.addEventListener('click', function (e) {
    if (header.classList.contains('menu-open') && !header.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();

// 画面下の予約ボタン：少しスクロールしたら出し、
// 予約ボタン（data-hide-bar）が画面内に見えている間は隠す
(function () {
  var bar = document.querySelector('.sp-bar');
  if (!bar) return;
  var targets = document.querySelectorAll('[data-hide-bar]');
  var visible = 0;

  function update() {
    var show = window.scrollY > 240 && visible === 0;
    bar.classList.toggle('is-shown', show);
  }

  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var was = entry.target._barVisible || false;
        if (entry.isIntersecting !== was) {
          entry.target._barVisible = entry.isIntersecting;
          visible += entry.isIntersecting ? 1 : -1;
        }
      });
      update();
    });
    targets.forEach(function (el) { io.observe(el); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// スクロールに合わせてフェードイン（スマホではCSSで無効）
(function () {
  var els = document.querySelectorAll('.fade');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
