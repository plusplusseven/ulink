(() => {
  const KEY = 'ulink-demo-state-v1';
  const starter = { joined: [], feedback: [], completed: 8, hours: 12, taskDone: false };
  let state;
  try { state = { ...starter, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { state = { ...starter }; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const toast = document.getElementById('app-toast');
  let toastTimer;
  const notify = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };
  const feedbackDialog = document.getElementById('feedback-dialog');
  const formatDate = (iso) => new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric' }).format(new Date(iso));

  function render() {
    document.getElementById('stat-projects').textContent = String(2 + state.joined.length);
    document.getElementById('stat-hours').innerHTML = `${state.hours}<span> 小时</span>`;
    document.getElementById('stat-tasks').textContent = String(state.completed);
    document.getElementById('growth-projects').textContent = String(2 + state.joined.length);
    document.getElementById('growth-hours').textContent = String(state.hours);
    document.getElementById('growth-tasks').textContent = String(state.completed);
    document.getElementById('joined-projects').replaceChildren(...state.joined.map((project) => {
      const item = document.createElement('div');
      item.className = 'joined-project';
      item.innerHTML = `<span class="joined-project__dot">✓</span><span></span><small>已加入</small>`;
      item.children[1].textContent = project;
      return item;
    }));
    document.querySelectorAll('.reco-card').forEach((card) => {
      const name = card.querySelector('.reco-card__name').textContent;
      const button = card.querySelector('.reco-card__btn');
      const joined = state.joined.includes(name);
      button.textContent = joined ? '已加入' : '加入项目 →';
      button.setAttribute('aria-disabled', String(joined));
    });
    if (state.taskDone) {
      document.getElementById('task-name').textContent = '数据库设计已完成';
      document.getElementById('task-desc').textContent = '做得好！可以提交实践反馈记录本次成长。';
      document.getElementById('task-deadline').textContent = '✓ 已完成';
      document.getElementById('complete-task').textContent = '任务已完成 ✓';
      document.getElementById('complete-task').disabled = true;
      document.querySelector('.proj-item__percent').textContent = '80%';
      document.querySelector('.proj-item__progress-fill').style.width = '80%';
      document.querySelector('.proj-item__progress').setAttribute('aria-valuenow', '80');
    }
    const history = document.getElementById('feedback-history-list');
    history.replaceChildren(...state.feedback.map((entry) => {
      const row = document.createElement('article');
      row.className = 'feedback-entry';
      const date = document.createElement('time');
      date.textContent = formatDate(entry.createdAt);
      const content = document.createElement('p');
      content.textContent = entry.content;
      const rating = document.createElement('span');
      rating.textContent = entry.rating;
      row.append(date, content, rating);
      return row;
    }));
    if (!state.feedback.length) history.innerHTML = '<p class="empty-history">还没有反馈记录，完成任务后写下你的收获吧。</p>';
    const latest = state.feedback[0];
    if (latest) document.querySelector('.feedback-desc').textContent = `最近反馈：${latest.content}`;
  }

  const search = document.querySelector('.search-box input');
  const cards = [...document.querySelectorAll('[data-project]')];
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    cards.forEach((card) => { card.hidden = !card.textContent.toLocaleLowerCase().includes(query); });
    if (query && cards.every((card) => card.hidden)) notify('没有找到匹配的项目');
  });

  const homeSections = [...document.querySelectorAll('#welcome, .demo-stats, .dashboard-grid, .recommendations-slot')];
  const featurePages = [...document.querySelectorAll('.feature-page')];
  document.querySelectorAll('.nav-item').forEach((link) => link.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    const target = link.getAttribute('href').slice(1);
    const isHome = target === 'home';
    homeSections.forEach((section) => section.classList.toggle('is-home-hidden', !isHome));
    featurePages.forEach((page) => page.classList.toggle('is-active', page.id === target));
    document.querySelector('.page-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelector('.notification').addEventListener('click', () => notify(state.feedback.length ? `你有 ${state.feedback.length} 条实践反馈记录` : '你暂时没有新的消息'));
  document.querySelector('.profile-button').addEventListener('click', () => notify('欢迎回来，ULink 同学'));
  document.getElementById('read-notifications').addEventListener('click', () => {
    document.querySelectorAll('.notice-item').forEach((item) => item.classList.remove('is-unread'));
    notify('所有消息都已标为已读');
  });

  document.querySelectorAll('.reco-card__btn').forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    const name = button.closest('.reco-card').querySelector('.reco-card__name').textContent;
    if (state.joined.includes(name)) return notify('你已经加入这个项目啦');
    state.joined.push(name);
    save(); render();
    notify(`已加入「${name}」，它已添加到我的项目`);
  }));

  document.querySelector('.btn-feedback').addEventListener('click', () => feedbackDialog.showModal());
  document.querySelector('.feedback-link').addEventListener('click', (event) => { event.preventDefault(); feedbackDialog.showModal(); });
  feedbackDialog.querySelector('.dialog-close').addEventListener('click', () => feedbackDialog.close());
  feedbackDialog.addEventListener('click', (event) => { if (event.target === feedbackDialog) feedbackDialog.close(); });
  document.getElementById('feedback-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const entry = Object.fromEntries(new FormData(event.currentTarget));
    state.feedback.unshift({ ...entry, createdAt: new Date().toISOString() });
    save(); render(); event.currentTarget.reset(); feedbackDialog.close();
    notify('反馈已保存，成长记录已更新');
  });

  document.getElementById('complete-task').addEventListener('click', () => {
    if (state.taskDone) return;
    state.taskDone = true; state.completed += 1; state.hours += 2;
    save(); render(); notify('任务已完成，项目进度更新至 80%');
  });
  document.querySelector('.proj-btn').addEventListener('click', (event) => {
    event.preventDefault();
    document.getElementById('next-task').scrollIntoView({ behavior: 'smooth', block: 'center' });
    notify(state.taskDone ? '数据库设计任务已完成' : '继续完成数据库设计任务吧');
  });

  window.ULink = { state, save, render, notify };
  render();
})();
