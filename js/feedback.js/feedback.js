// ========== 实践反馈 模块 ==========
// 负责人：只改本文件 js/feedback.js，别碰别的文件
// 负责区域：index.html 里的 #feedback 和 #feedback-dialog
//
// 三条铁律：
//   1. 只操作 #feedback / #feedback-dialog 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（这样 UI 不会变）
//   3. 共用能力通过 window.ULink 调用：
//        U.notify('文字')   弹一个提示
//        U.state            共享数据（U.state.feedback 是反馈列表）
//        U.save()           保存数据到浏览器
//        U.render()         刷新页面显示
//
// 注意：提交反馈弹窗和保存功能 app.js 已经做好了。
//       这个文件只写你"新增"的功能，别重复绑定已有按钮。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;
  var dialog = document.getElementById('feedback-dialog');

  // —— 示例新增功能：点反馈插画也能打开反馈弹窗 ——
  var illustration = document.querySelector('#feedback .feedback-illustration');
  if (illustration && dialog) {
    illustration.addEventListener('click', function () {
      dialog.showModal();
    });
  }

  // —— 在这里继续加你的功能 ——
  // 例：显示已提交的反馈条数
  // var title = document.querySelector('#feedback .feedback-title');
  // if (title) {
  //   title.addEventListener('click', function () {
  //     U.notify('已提交 ' + U.state.feedback.length + ' 条反馈');
  //   });
  // }
});
