// ========== 推荐项目 模块 ==========
// 负责人：陆琳钰
// 负责区域：index.html 里的 #recommendations
//
// 你的闭环：点一张推荐卡片的"加入项目" → 按钮变"已加入"、项目进"我的项目"、
// 统计数字加一 → 刷新页面后状态还在。
//
// 三条铁律（务必遵守）：
//   1. 只操作 #recommendations 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（界面不会变）
//   3. 共用能力：U.state 数据 / U.save() 保存 / U.render() 刷新 / U.notify() 提示
//
// 说明："加入项目"的完整逻辑 app.js 已做好，这里补一个"探索更多"的可见反馈。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // 1) 入口：点"探索更多"显示已加入的数量（读共享数据）
  var more = document.querySelector('#recommendations .reco-head__more');
  if (more) {
    more.addEventListener('click', function (e) {
      e.preventDefault();
      U.notify('你已加入 ' + U.state.joined.length + ' 个项目，继续探索吧');
    });
  }

  // 2) 闭环可见结果：点任意卡片时提示它的加入状态
  document.querySelectorAll('#recommendations .reco-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var nameEl = card.querySelector('.reco-card__name');
      if (!nameEl) return;
      var name = nameEl.textContent;
      var joined = U.state.joined.indexOf(name) > -1;
      U.notify(joined ? '「' + name + '」已加入你的项目' : '点卡片右下角可加入「' + name + '」');
    });
  });

  // 3) 刷新后刷新一次显示
  U.render();
});
