
(() => {
  'use strict';
  function initializeWebApp() {
    const titleMenu = document.querySelector('.openingTitleMenu') || document.getElementById('titleSettingsBtn')?.parentElement;
    if (titleMenu && !document.getElementById('appImportLegacy')) {
      const button = document.createElement('button');
      button.id = 'appImportLegacy';
      button.type = 'button';
      button.className = 'appMigrationButton';
      button.textContent = '旧版の記録を引き継ぐ';
      button.addEventListener('click', () => {
        if (typeof openTitlePanel === 'function') openTitlePanel('settings');
        const section = document.getElementById('campSaveDetails');
        if (section) {
          section.open = true;
          requestAnimationFrame(() => {
            section.scrollIntoView({ block: 'start', behavior: 'auto' });
            section.querySelector('[data-extra="import"]')?.focus({ preventScroll: true });
          });
        }
      });
      titleMenu.insertAdjacentElement('afterend', button);
    }
    const saveSection = document.getElementById('campSaveDetails');
    if (saveSection) {
      const note = document.createElement('p');
      note.className = 'appMigrationNote';
      note.textContent = '以前のHTML版から移る場合は、以前のゲームで「記録を書き出す」を選び、ここでそのJSONファイルを読み込んでください。このファイルで遊んだ記録は、ブラウザーで自動保存が利用できる場合に保存されます。別の場所へ移すときは記録を書き出してください。';
      (saveSection.querySelector('.campDetailBody') || saveSection).append(note);
    }

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeWebApp, { once: true });
  else initializeWebApp();
})();

