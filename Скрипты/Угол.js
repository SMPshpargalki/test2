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
    const DEFAULT_LOGO = 'media/Угол/крест.png';

    // Все варианты из папки media/Угол/:
    // крест.png (по умолчанию) + 01.png ... 63.png
    const LOGO_CHOICES = [
        { src: 'media/Угол/крест.png', label: 'Крест' },
        { src: 'media/Угол/01.png', label: '01' },
        { src: 'media/Угол/02.png', label: '02' },
        { src: 'media/Угол/03.png', label: '03' },
        { src: 'media/Угол/04.png', label: '04' },
        { src: 'media/Угол/05.png', label: '05' },
        { src: 'media/Угол/06.png', label: '06' },
        { src: 'media/Угол/07.png', label: '07' },
        { src: 'media/Угол/08.png', label: '08' },
        { src: 'media/Угол/09.png', label: '09' },
        { src: 'media/Угол/10.png', label: '10' },
        { src: 'media/Угол/11.png', label: '11' },
        { src: 'media/Угол/12.png', label: '12' },
        { src: 'media/Угол/13.png', label: '13' },
        { src: 'media/Угол/14.png', label: '14' },
        { src: 'media/Угол/15.png', label: '15' },
        { src: 'media/Угол/16.png', label: '16' },
        { src: 'media/Угол/17.png', label: '17' },
        { src: 'media/Угол/18.png', label: '18' },
        { src: 'media/Угол/19.png', label: '19' },
        { src: 'media/Угол/20.png', label: '20' },
        { src: 'media/Угол/21.png', label: '21' },
        { src: 'media/Угол/22.png', label: '22' },
        { src: 'media/Угол/23.png', label: '23' },
        { src: 'media/Угол/24.png', label: '24' },
        { src: 'media/Угол/25.png', label: '25' },
        { src: 'media/Угол/26.png', label: '26' },
        { src: 'media/Угол/27.png', label: '27' },
        { src: 'media/Угол/28.png', label: '28' },
        { src: 'media/Угол/29.png', label: '29' },
        { src: 'media/Угол/30.png', label: '30' },
        { src: 'media/Угол/31.png', label: '31' },
        { src: 'media/Угол/32.png', label: '32' },
        { src: 'media/Угол/33.png', label: '33' },
        { src: 'media/Угол/34.png', label: '34' },
        { src: 'media/Угол/35.png', label: '35' },
        { src: 'media/Угол/36.png', label: '36' },
        { src: 'media/Угол/37.png', label: '37' },
        { src: 'media/Угол/38.png', label: '38' },
        { src: 'media/Угол/39.png', label: '39' },
        { src: 'media/Угол/40.png', label: '40' },
        { src: 'media/Угол/41.png', label: '41' },
        { src: 'media/Угол/42.png', label: '42' },
        { src: 'media/Угол/43.png', label: '43' },
        { src: 'media/Угол/44.png', label: '44' },
        { src: 'media/Угол/45.png', label: '45' },
        { src: 'media/Угол/46.png', label: '46' },
        { src: 'media/Угол/47.png', label: '47' },
        { src: 'media/Угол/48.png', label: '48' },
        { src: 'media/Угол/49.png', label: '49' },
        { src: 'media/Угол/50.png', label: '50' },
        { src: 'media/Угол/51.png', label: '51' },
        { src: 'media/Угол/52.png', label: '52' },
        { src: 'media/Угол/53.png', label: '53' },
        { src: 'media/Угол/54.png', label: '54' },
        { src: 'media/Угол/55.png', label: '55' },
        { src: 'media/Угол/56.png', label: '56' },
        { src: 'media/Угол/57.png', label: '57' },
        { src: 'media/Угол/58.png', label: '58' },
        { src: 'media/Угол/59.png', label: '59' },
        { src: 'media/Угол/60.png', label: '60' },
        { src: 'media/Угол/61.png', label: '61' },
        { src: 'media/Угол/62.png', label: '62' },
        { src: 'media/Угол/63.png', label: '63' }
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

        // Инициализация: применяем сохранённый логотип или стандартный (крест.png)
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
                img.loading = 'lazy';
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
