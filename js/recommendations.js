// 推荐项目模块 —— 陆琳钰
// 负责区域：index.html 里的 #recommendations
//
// 这里实现的功能：
//   1) 点「探索更多」：按"还没加入的优先"重新排列三张推荐卡片
//   2) 点卡片空白处：显示这条项目的分类、参与人数和加入状态
// 加入项目本身的数据与持久化由 app.js 负责，刷新后依然有效。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;
  var section = document.getElementById('recommendations');
  if (!U || !section) return;

  var grid = section.querySelector('.reco-grid');
  var more = section.querySelector('.reco-head__more');

  // 重新排序：把已加入的项目挪到后面，没加入的排在前面。
  // appendChild 会把已经在页面上的节点"移动"到末尾，所以不用新建元素，
  // 卡片数量、结构和样式都不变，只是展示顺序变了。
  function recommend() {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.reco-card'));
    var notJoined = [];
    var joined = [];

    cards.forEach(function (card) {
      var nameEl = card.querySelector('.reco-card__name');
      var name = nameEl ? nameEl.textContent.trim() : '';
      if (U.state.joined.indexOf(name) > -1) {
        joined.push(card);
      } else {
        notJoined.push(card);
      }
    });

    notJoined.concat(joined).forEach(function (card) {
      grid.appendChild(card);
    });

    return notJoined.length;
  }

  // 入口：探索更多 → 重新推荐，并告诉用户还剩几个没加入
  if (more) {
    more.addEventListener('click', function (e) {
      e.preventDefault();
      var left = recommend();
      U.notify(left
        ? '已把 ' + left + ' 个你还没加入的项目排到前面'
        : '三个项目你都加入啦，去「我的项目」看看吧');
    });
  }

  // 点卡片详情：从卡片自身读取分类、人数和加入状态
  section.querySelectorAll('.reco-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      // 点到「加入项目」按钮时交给 app.js 处理，避免两条提示互相覆盖
      if (e.target.closest('.reco-card__btn')) return;

      var nameEl = card.querySelector('.reco-card__name');
      if (!nameEl) return;
      var name = nameEl.textContent.trim();
      var badgeEl = card.querySelector('.reco-card__badge');
      var membersEl = card.querySelector('.reco-card__members');
      var badge = badgeEl ? badgeEl.textContent.trim() : '项目';
      var members = membersEl ? membersEl.textContent.trim() : '';
      var status = U.state.joined.indexOf(name) > -1 ? '已加入' : '未加入';

      U.notify(name + '（' + badge + '）· ' + members + ' · ' + status);
    });
  });

  U.render();
});
