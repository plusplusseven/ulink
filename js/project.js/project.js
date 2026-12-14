// ========== 我的项目与任务 模块 ==========
// 负责人：只改本文件 js/project.js，别碰别的文件
// 负责区域：index.html 里的 #my-project 和 #next-task
//
// 三条铁律：
//   1. 只操作 #my-project / #next-task 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（这样 UI 不会变）
//   3. 共用能力通过 window.ULink 调用：
//        U.notify('文字')   弹一个提示
//        U.state            共享数据（如 U.state.taskDone / U.state.completed / U.state.hours）
//        U.save()           保存数据到浏览器
//        U.render()         刷新页面显示
//
// 注意："标记任务完成"按钮的功能 app.js 已经做好了。
//       这个文件只写你"新增"的功能，别重复绑定已有按钮。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // —— 示例新增功能：点"查看全部"给提示 ——
  var viewAll = document.querySelector('#my-project .proj-card__link');
  if (viewAll) {
    viewAll.addEventListener('click', function () {
      U.notify('我的项目全部在这里啦');
    });
  }

  // —— 在这里继续加你的功能 ——
  // 例：读共享数据并显示当前完成的任务数
  // var seeState = document.querySelector('#next-task .task-card__head');
  // if (seeState) {
  //   seeState.addEventListener('click', function () {
  //     U.notify('已完成任务数：' + U.state.completed);
  //   });
  // }
});
