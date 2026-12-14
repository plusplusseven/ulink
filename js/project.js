// ========== 我的项目与任务 模块 ==========
// 负责人：王晨晨
// 负责区域：index.html 里的 #my-project 和 #next-task
//
// 你的闭环：点"继续任务"按钮 → 给自己加一点实践时长 → 卡片上的时长数字变化
// → 存进浏览器，刷新页面后还在。
//
// 三条铁律（务必遵守）：
//   1. 只操作 #my-project / #next-task 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（界面不会变）
//   3. 共用能力：U.state 数据 / U.save() 保存 / U.render() 刷新 / U.notify() 提示
//
// 说明："标记任务完成"按钮的功能 app.js 已做好，别重复绑定。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // 1) 准备数据（借用已有的 hours 字段，app.js 也在用它）
  if (typeof U.state.hours !== 'number') { U.state.hours = 12; U.save(); }

  // 2) 渲染：把时长写回卡片（调用 app.js 的 render，它会刷新所有统计数字）
  function renderMine() { U.render(); }

  // 3) 入口：点"继续任务"给自己加 1 小时
  var btn = document.querySelector('#my-project .proj-btn');
  if (btn) {
    btn.addEventListener('click', function () {
      U.state.hours += 1;
      U.save();          // 存住
      renderMine();      // 统计数字随之变化
      U.notify('实践时长 +1 小时，当前 ' + U.state.hours + ' 小时');
    });
  }

  renderMine();
});
