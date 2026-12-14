// 欢迎区这块我负责，点"去找项目"就把下面那句话换掉
// 次数存在浏览器里，刷新页面不会丢

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;
  var sub = document.querySelector('#welcome .hero-subtitle');

  // 第一次打开还没这个数，先给个 0
  if (typeof U.state.heroStarts !== 'number') {
    U.state.heroStarts = 0;
    U.save();
  }

  function showText() {
    if (sub == null) return;
    if (U.state.heroStarts == 0) {
      sub.textContent = '在项目实践中，发现潜能，遇见更好的自己。';
    } else {
      sub.textContent = '已经来过 ' + U.state.heroStarts + ' 次啦，慢慢挑～';
    }
  }

  var btn = document.querySelector('#welcome .hero-button');
  btn.addEventListener('click', function () {
    U.state.heroStarts = U.state.heroStarts + 1;
    U.save();
    showText();
  });

  showText();
});
