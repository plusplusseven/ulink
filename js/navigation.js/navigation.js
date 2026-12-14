// ========== 导航与搜索 模块 ==========
// 负责人：只改本文件 js/navigation.js，别碰别的文件
// 负责区域：index.html 里的 #sidebar 和 #topbar
//
// 三条铁律：
//   1. 只操作自己区域里的元素，不碰别人的区域
//   2. 只套用已有 class，不写内联 style（这样 UI 不会变）
//   3. 共用能力通过 window.ULink 调用：
//        U.notify('文字')   弹一个提示
//        U.state            共享数据
//        U.save()           保存数据到浏览器
//        U.render()         刷新页面显示
//
// 注意：app.js 已经做好了导航切换、搜索过滤、通知和头像提示。
//       这个文件只写你"新增"的功能，别和已有功能重复绑定。

document.addEventListener('DOMContentLoaded', function () {
  var U = window.ULink;

  // —— 示例新增功能：点 Logo 回首页 ——
  var logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', function () {
      U.notify('已回到 ULink 首页');
    });
  }

  // —— 在这里继续加你的功能 ——
  // 例：搜索框按回车时给提示
  // var search = document.querySelector('.search-box input');
  // if (search) {
  //   search.addEventListener('keydown', function (e) {
  //     if (e.key === 'Enter') U.notify('搜索：' + search.value);
  //   });
  // }
});
