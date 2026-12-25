const CV = window.CV || {};
CV.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    CV.router.init();
  },
  applyTheme() {
    let t = CV.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = CV.storage.getSettings(); s.theme = theme; CV.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    CV.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for CoinVault' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    CV.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    CV.utils.toast('Sample data loaded', 'success');
    CV.router.navigate('dashboard');
  }
};
window.CV = CV;
