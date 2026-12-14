// ========== 欢迎区 模块 ==========
// 负责人：吴佳倩
// 负责区域：index.html 里的 #welcome
//
// 你的闭环：点"去找项目"按钮 → 欢迎区副标题记下"第 N 次启程" → 存进浏览器
// → 刷新页面后次数还在、文字还是改后的样子。
//
// 三条铁律（务必遵守）：
//   1. 只操作 #welcome 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（界面不会变）
//   3. 共用能力：U.state 数据 / U.save() 保存 / U.render() 刷新 / U.notify() 提示

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // 1) 准备数据
  if (typeof U.state.heroStarts !== 'number') { U.state.heroStarts = 0; U.save(); }

  var subtitle = document.querySelector('#welcome .hero-subtitle');

  // 2) 渲染：把次数写回副标题（用已有元素，不改样式）
  function renderMine() {
    if (!subtitle) return;
    subtitle.textContent = U.state.heroStarts > 0
      ? '第 ' + U.state.heroStarts + ' 次启程，在项目实践中遇见更好的自己。'
      : '在项目实践中，发现潜能，遇见更好的自己。';
  }

  // 3) 入口：点"去找项目"记一次
  var heroButton = document.querySelector('#welcome .hero-button');
  if (heroButton) {
    heroButton.addEventListener('click', function () {
      U.state.heroStarts += 1;
      U.save();          // 存住
      renderMine();      // 界面变化
    });
  }

  renderMine(); // 刷新后先显示已有次数
});
