// =========================================
// СКАЗАТЬ СПАСИБО
// Кнопка в главном меню открывает страницу с благодарностью.
// По нажатию на синюю кнопку номер карты копируется в буфер обмена.
// =========================================

(function () {
    'use strict';

    const CARD_NUMBER = '4279380676533096';

    function init() {
        const thanksMenuBtn = document.getElementById('thanks-menu-btn');
        const pageThanks = document.getElementById('page-thanks');
        const thanksCopyBtn = document.getElementById('thanks-copy-btn');

        if (!thanksMenuBtn || !pageThanks) {
            console.warn('[Спасибо] Элементы страницы не найдены — скрипт не активен.');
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
        function showThanksPage() {
            hideAllPages();
            pageThanks.style.display = 'block';

            const headerTitle = document.getElementById('header-title');
            const headerSubtitle = document.getElementById('header-subtitle');
            const backBtn = document.getElementById('back-btn');
            const headerLogo = document.getElementById('header-logo');
            const themeToggle = document.getElementById('theme-toggle');

            if (headerTitle) headerTitle.textContent = 'Сказать спасибо';
            if (headerSubtitle) headerSubtitle.style.display = 'none';
            if (backBtn) backBtn.style.display = 'block';
            if (headerLogo) headerLogo.style.display = 'none';
            if (themeToggle) themeToggle.style.display = 'none';

            resetScroll();
            history.pushState({ page: 'thanks' }, '', '#thanks');
        }

        // ---------- Копирование номера карты ----------
        async function copyCard() {
            let ok = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(CARD_NUMBER);
                    ok = true;
                }
            } catch (e) {
                ok = false;
            }

            if (!ok) {
                // Fallback для старых браузеров
                const ta = document.createElement('textarea');
                ta.value = CARD_NUMBER;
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

            if (thanksCopyBtn) {
                const originalText = thanksCopyBtn.textContent;
                thanksCopyBtn.textContent = ok ? 'Скопировано!' : 'Не удалось скопировать';
                thanksCopyBtn.classList.add('copied');
                setTimeout(() => {
                    thanksCopyBtn.textContent = originalText;
                    thanksCopyBtn.classList.remove('copied');
                }, 2000);
            }
        }

        // ---------- Обработчики ----------
        thanksMenuBtn.addEventListener('click', showThanksPage);

        if (thanksCopyBtn) {
            thanksCopyBtn.addEventListener('click', copyCard);
        }

        // ---------- Системная «Назад» ----------
        window.addEventListener('popstate', () => {
            if (pageThanks && pageThanks.style.display === 'block') {
                pageThanks.style.display = 'none';

                const pageMain = document.getElementById('page-main');
                const headerTitle = document.getElementById('header-title');
                const backBtn = document.getElementById('back-btn');
                const headerLogo = document.getElementById('header-logo');
                const themeToggle = document.getElementById('theme-toggle');

                if (pageMain) pageMain.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки2';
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