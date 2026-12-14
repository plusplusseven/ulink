// 我负责的部分：我的项目 + 下一步任务
// 核心就一个交互——点"继续任务"，实践时长 +1，页面上的数字跟着变，刷新之后还在。
// 数据用的是 app.js 里那套 state，直接借来用，不另外存一份。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // 第一次打开如果还没存过时长，先给个默认的 12 小时
  if (typeof U.state.hours !== 'number') {
    U.state.hours = 12;
    U.save();
  }

  var continueBtn = document.querySelector('#my-project .proj-btn');

  if (continueBtn) {
    continueBtn.addEventListener('click', function () {
      U.state.hours += 1;
      U.save();   // 存一下，刷新不会丢
      U.render(); // 重新刷统计数字

      // 每攒够 5 小时换个说法，不然每次都是同一句话有点无聊
      if (U.state.hours % 5 === 0) {
        U.notify('已经攒到 ' + U.state.hours + ' 小时了，继续冲！');
      } else {
        U.notify('实践时长 +1 小时，当前 ' + U.state.hours + ' 小时');
      }
    });
  }

  // 进来先同步一下卡片上的数字
  U.render();
});
