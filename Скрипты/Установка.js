// =========================================
// УСТАНОВКА ПРИЛОЖЕНИЯ НА ТЕЛЕФОН
// Кнопка в главном меню открывает страницу с инструкцией и ссылкой.
// По нажатию на синюю кнопку ссылка копируется в буфер обмена.
// =========================================

(function () {
    'use strict';

    const INSTALL_URL = 'https://smpshpargalki.github.io/';

    function init() {
        const installMenuBtn = document.getElementById('install-menu-btn');
        const pageInstall = document.getElementById('page-install');
        const installCopyBtn = document.getElementById('install-copy-btn');
        const installUrlText = document.getElementById('install-url-text');

        if (!installMenuBtn || !pageInstall) {
            console.warn('[Установка] Элементы страницы установки не найдены — скрипт не активен.');
            return;
        }

        // ---------- Вспомогательные ----------
        function hideAllPages() {
            document.querySelectorAll('.app-content > div[id^="page-"]').forEach(p => {
                p.style.display = 'none';
            });
        }

        function resetScroll() {
            const content = document.querySelector('.app-content');
            if (content) content.scrollTop = 0;
            window.scrollTo(0, 0);
        }

        // ---------- Показ страницы ----------
        function showInstallPage() {
            hideAllPages();
            pageInstall.style.display = 'block';

            const headerTitle = document.getElementById('header-title');
            const headerSubtitle = document.getElementById('header-subtitle');
            const backBtn = document.getElementById('back-btn');
            const headerLogo = document.getElementById('header-logo');
            const themeToggle = document.getElementById('theme-toggle');

            if (headerTitle) headerTitle.textContent = 'Установка';
            if (headerSubtitle) headerSubtitle.style.display = 'none';
            if (backBtn) backBtn.style.display = 'block';
            if (headerLogo) headerLogo.style.display = 'none';
            if (themeToggle) themeToggle.style.display = 'none';

            if (installUrlText) installUrlText.textContent = INSTALL_URL;

            resetScroll();
            history.pushState({ page: 'install' }, '', '#install');
        }

        // ---------- Копирование ссылки ----------
        async function copyUrl() {
            let ok = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(INSTALL_URL);
                    ok = true;
                }
            } catch (e) {
                ok = false;
            }

            if (!ok) {
                const ta = document.createElement('textarea');
                ta.value = INSTALL_URL;
                ta.style.position = 'fixed';
                ta.style.top = '0';
                ta.style.left = '0';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.focus();
                ta.select();
                try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
                document.body.removeChild(ta);
            }

            if (installCopyBtn) {
                const originalText = installCopyBtn.textContent;
                installCopyBtn.textContent = ok ? 'Скопировано!' : 'Не удалось скопировать';
                installCopyBtn.classList.add('copied');
                setTimeout(() => {
                    installCopyBtn.textContent = originalText;
                    installCopyBtn.classList.remove('copied');
                }, 2000);
            }
        }

        // ---------- Обработчики ----------
        installMenuBtn.addEventListener('click', showInstallPage);

        if (installCopyBtn) {
            installCopyBtn.addEventListener('click', copyUrl);
        }

        // ---------- Системная «Назад» ----------
        window.addEventListener('popstate', () => {
            if (pageInstall && pageInstall.style.display === 'block') {
                pageInstall.style.display = 'none';

                const pageMain = document.getElementById('page-main');
                const headerTitle = document.getElementById('header-title');
                const backBtn = document.getElementById('back-btn');
                const headerLogo = document.getElementById('header-logo');
                const themeToggle = document.getElementById('theme-toggle');

                if (pageMain) pageMain.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
                if (backBtn) backBtn.style.display = 'none';
                if (headerLogo) headerLogo.style.display = '';
                if (themeToggle) themeToggle.style.display = '';
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();