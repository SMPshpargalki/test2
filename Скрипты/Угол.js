// =========================================
// УГОЛ (ЛОГОТИП В ШАПКЕ)
// Клик по логотипу открывает модальное окно выбора картинки.
// Выбранная картинка сохраняется в localStorage и применяется
// при следующем открытии приложения. Если картинка не загрузилась —
// показывается стандартный крестик.
// =========================================

(function () {
    'use strict';

    // Стандартный логотип (используется, если пользователь ничего не выбрал)
    const DEFAULT_LOGO = 'media/logo-default.png';

    // Варианты на выбор в модальном окне
    const LOGO_CHOICES = [
        { src: 'media/logo-1.png', label: 'Крест' },
        { src: 'media/logo-2.png', label: 'Скорая' },
        { src: 'media/logo-3.png', label: 'Медицина' },
        { src: 'media/logo-4.png', label: 'Звезда' },
        { src: 'media/logo-5.png', label: 'Щит' },
        { src: 'media/logo-6.png', label: 'Сердце' }
    ];

    function init() {
        const logoEl = document.getElementById('header-logo');
        const logoCrossEl = document.getElementById('logo-cross');
        const logoImgEl = document.getElementById('logo-img');
        const logoModal = document.getElementById('logo-modal');
        const logoChoicesEl = document.getElementById('logo-choices');
        const logoFileInput = document.getElementById('logo-file-input');
        const logoModalClose = document.getElementById('logo-modal-close');

        if (!logoEl || !logoModal) {
            console.warn('[Угол] Элементы логотипа не найдены — скрипт не активен.');
            return;
        }

        // ---------- localStorage ----------
        function getSavedLogo() {
            try { return localStorage.getItem('customLogo'); } catch (e) { return null; }
        }
        function saveLogo(src) {
            try { localStorage.setItem('customLogo', src); } catch (e) {}
        }

        // ---------- Применение логотипа ----------
        function applyLogo(src) {
            if (!logoImgEl || !logoCrossEl) return;

            if (!src) {
                logoImgEl.style.display = 'none';
                logoImgEl.src = '';
                logoCrossEl.style.display = '';
                return;
            }

            logoImgEl.onload = () => {
                logoImgEl.style.display = '';
                logoCrossEl.style.display = 'none';
            };
            logoImgEl.onerror = () => {
                logoImgEl.style.display = 'none';
                logoCrossEl.style.display = '';
            };
            logoImgEl.src = src;
        }

        // Инициализация: применяем сохранённый логотип или стандартный
        applyLogo(getSavedLogo() || DEFAULT_LOGO);

        // ---------- Открытие модального окна ----------
        function openLogoModal() {
            if (!logoChoicesEl) return;

            // Строим сетку вариантов
            logoChoicesEl.innerHTML = '';
            LOGO_CHOICES.forEach(choice => {
                const item = document.createElement('div');
                item.className = 'logo-choice';
                item.title = choice.label;

                const img = document.createElement('img');
                img.src = choice.src;
                img.alt = choice.label;
                img.onerror = () => {
                    // Если картинка не загрузилась — показываем подпись
                    img.style.display = 'none';
                    const fallback = document.createElement('span');
                    fallback.style.fontSize = '12px';
                    fallback.style.color = 'var(--text-color)';
                    fallback.style.textAlign = 'center';
                    fallback.textContent = choice.label;
                    item.appendChild(fallback);
                };
                item.appendChild(img);

                const label = document.createElement('span');
                label.className = 'logo-choice-label';
                label.textContent = choice.label;
                item.appendChild(label);

                item.addEventListener('click', () => {
                    applyLogo(choice.src);
                    saveLogo(choice.src);
                    logoChoicesEl.querySelectorAll('.logo-choice').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                });

                logoChoicesEl.appendChild(item);
            });

            // Помечаем активный вариант
            const current = getSavedLogo() || DEFAULT_LOGO;
            logoChoicesEl.querySelectorAll('.logo-choice').forEach((el, idx) => {
                if (LOGO_CHOICES[idx] && LOGO_CHOICES[idx].src === current) {
                    el.classList.add('active');
                }
            });

            logoModal.style.display = 'flex';
            document.documentElement.style.overflow = 'hidden';
            history.pushState({ modal: 'logo' }, '', '#logo-modal');
        }

        // ---------- Закрытие модального окна ----------
        function closeLogoModalUI() {
            logoModal.style.display = 'none';
            document.documentElement.style.overflow = '';
        }

        window.closeLogoModal = function () {
            if (history.state && history.state.modal === 'logo') history.back();
            else closeLogoModalUI();
        };

        // ---------- Обработчики ----------
        logoEl.addEventListener('click', openLogoModal);

        if (logoModalClose) {
            logoModalClose.addEventListener('click', () => window.closeLogoModal());
        }

        if (logoFileInput) {
            logoFileInput.addEventListener('change', (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                    const dataUrl = reader.result;
                    applyLogo(dataUrl);
                    saveLogo(dataUrl);
                };
                reader.readAsDataURL(file);
            });
        }

        // ---------- Системная «Назад» ----------
        window.addEventListener('popstate', () => {
            if (logoModal && logoModal.style.display === 'flex') {
                closeLogoModalUI();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
