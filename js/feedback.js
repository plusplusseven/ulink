//反馈卡片负责人：覃利娟
//功能：点插画会弹窗，点标题显示当前反馈条数
document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;
  var dialog = document.getElementById('feedback-dialog');

  // 点反馈插画打开弹窗
  var illustration = document.querySelector('#feedback .feedback-illustration');
  if (illustration && dialog) {
    illustration.addEventListener('click', function () {
      dialog.showModal();
    });
  }

  // 显示当前已提交条数（读共享数据）
  var title = document.querySelector('#feedback .feedback-title');
  if (title) {
    title.addEventListener('click', function () {
      U.notify('感谢您的建议，目前已累计有' + U.state.feedback.length + ' 条反馈啦！');
    });
  }

  // 刷新后先刷新一次显示
  U.render();
});
