// Shared behaviour: mobile menu and "copy sample message" buttons.
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');

  function setOpen(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Đóng' : 'Menu';
  }

  if (btn && menu) {
    btn.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var source = document.getElementById(b.dataset.copy);
      function selectText() {
        var range = document.createRange();
        range.selectNodeContents(source);
        var selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        b.textContent = 'Đã chọn, nhấn Ctrl+C';
      }
      try {
        navigator.clipboard.writeText(source.textContent.trim())
          .then(function () { b.textContent = 'Đã sao chép'; }, selectText);
      } catch (e) { selectText(); }
      setTimeout(function () { b.textContent = label; }, 2500);
    });
  });
})();
