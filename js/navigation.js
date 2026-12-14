// ========== 导航与搜索 模块 ==========
// 负责人：白勒芬
// 负责区域：index.html 里的 #sidebar 和 #topbar
//
// 你的闭环：点左侧导航项 → 记住它被点了几次 → 侧边栏底部显示"最近常去"
// → 数据存进浏览器，刷新页面后还在。
//
// 三条铁律（务必遵守）：
//   1. 只操作自己区域（#sidebar / #topbar），不碰别人的区域
//   2. 只套用已有 class，不写内联 style（界面不会变）
//   3. 共用能力：U.state 数据 / U.save() 保存 / U.render() 刷新 / U.notify() 提示
//
// 说明：app.js 已做好导航切页和搜索过滤，别重复绑定那些功能。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // 1) 准备数据：没有就初始化（挂在共享 state 上，保存后刷新不丢）
  if (!U.state.navStats) { U.state.navStats = {}; U.save(); }

  // 2) 渲染：把访问次数写到侧边栏底部（用已有的 sidebar-footer 样式）
  function renderMine() {
    var old = document.getElementById('nav-stat');
    if (old) old.parentNode.removeChild(old);
    var stats = U.state.navStats;
    var names = Object.keys(stats);
    if (!names.length) return;
    names.sort(function (a, b) { return stats[b] - stats[a]; });
    var top = names[0];
    var box = document.createElement('div');
    box.id = 'nav-stat';
    box.className = 'sidebar-footer';
    box.textContent = '最近常去：' + top + '（' + stats[top] + ' 次）';
    document.getElementById('sidebar').appendChild(box);
  }

  // 3) 入口：点导航项就记一次
  document.querySelectorAll('.nav-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var name = item.textContent.trim();
      U.state.navStats[name] = (U.state.navStats[name] || 0) + 1;
      U.save();          // 存住，刷新才还在
      renderMine();      // 界面立刻看到变化
    });
  });

  renderMine(); // 刷新后先把已有记录显示出来
});
