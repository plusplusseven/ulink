// ========== 推荐项目 模块 ==========
// 负责人：只改本文件 js/recommendations.js，别碰别的文件
// 负责区域：index.html 里的 #recommendations
//
// 三条铁律：
//   1. 只操作 #recommendations 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（这样 UI 不会变）
//   3. 共用能力通过 window.ULink 调用：
//        U.notify('文字')   弹一个提示
//        U.state            共享数据（U.state.joined 是已加入的项目名列表）
//        U.save()           保存数据到浏览器
//        U.render()         刷新页面显示
//
// 注意："加入项目"按钮的功能 app.js 已经做好了。
//       这个文件只写你"新增"的功能，别重复绑定已有按钮。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // —— 示例新增功能：点"探索更多"给提示 ——
  var more = document.querySelector('#recommendations .reco-head__more');
  if (more) {
    more.addEventListener('click', function (e) {
      e.preventDefault();
      U.notify('更多项目正在准备中');
    });
  }

  // —— 在这里继续加你的功能 ——
  // 例：点项目卡片显示它是否已被加入
  // var cards = document.querySelectorAll('#recommendations .reco-card');
  // cards.forEach(function (card) {
  //   card.addEventListener('click', function () {
  //     var name = card.querySelector('.reco-card__name').textContent;
  //     U.notify(name + (U.state.joined.includes(name) ? ' 已加入' : ' 未加入'));
  //   });
  // });
});
