// ========== 实践反馈 模块 ==========
// 负责人：覃利娟
// 负责区域：index.html 里的 #feedback 和 #feedback-dialog
//
// 你的闭环：点反馈卡片的插画 → 打开反馈弹窗 → 填写并提交 → 卡片描述变成
// "最近反馈：你写的内容"、历史里多一条 → 刷新页面后都还在。
//
// 三条铁律（务必遵守）：
//   1. 只操作 #feedback / #feedback-dialog 里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（界面不会变）
//   3. 共用能力：U.state 数据 / U.save() 保存 / U.render() 刷新 / U.notify() 提示
//
// 说明：弹窗和提交保存功能 app.js 已做好（含 render），这里只补一个入口。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;
  var dialog = document.getElementById('feedback-dialog');

  // 1) 入口：点反馈插画也能打开弹窗
  var illustration = document.querySelector('#feedback .feedback-illustration');
  if (illustration && dialog) {
    illustration.addEventListener('click', function () {
      dialog.showModal();
    });
  }

  // 2) 闭环可见结果：提交后由 app.js 的 render 更新卡片描述和历史
  //    这里给卡片标题加个点击提示，显示当前已提交条数（读共享数据）
  var title = document.querySelector('#feedback .feedback-title');
  if (title) {
    title.addEventListener('click', function () {
      U.notify('你已提交 ' + U.state.feedback.length + ' 条反馈');
    });
  }

  // 3) 刷新后先刷新一次显示（app.js 的 render 负责具体内容）
  U.render();
});
