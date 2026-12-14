// ========== 欢迎区 模块 ==========
// 负责人：只改本文件 js/hero.js，别碰别的文件
// 负责区域：index.html 里的 #welcome
//
// 三条铁律：
//   1. 只操作 #welcome 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（这样 UI 不会变）
//   3. 共用能力通过 window.ULink 调用：
//        U.notify('文字')   弹一个提示
//        U.state            共享数据
//        U.save()           保存数据到浏览器
//        U.render()         刷新页面显示

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // —— 示例新增功能：点"去找项目"按钮给提示 ——
  var heroButton = document.querySelector('#welcome .hero-button');
  if (heroButton) {
    heroButton.addEventListener('click', function () {
      U.notify('正在前往推荐项目，祝你好运！');
    });
  }

  // —— 在这里继续加你的功能 ——
  // 例：点欢迎插画时弹提示
  // var visual = document.querySelector('#welcome .hero-visual');
  // if (visual) {
  //   visual.addEventListener('click', function () {
  //     U.notify('探索 · 实践 · 成长');
  //   });
  // }
});
