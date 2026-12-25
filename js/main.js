document.addEventListener('DOMContentLoaded', () => {
  CV.router.register('dashboard', el => CV.modules.dashboard.render(el));
  CV.router.register('items', el => CV.modules.items.render(el));
  CV.router.register('logs', el => CV.modules.logs.render(el));
  CV.router.register('settings', el => CV.modules.settings.render(el));
  CV.app.init();
});
