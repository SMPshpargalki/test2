/* =========================================================
   Скрипты/Настройка.js
   Настройки внешнего вида приложения:
   - тема (светлая/тёмная)
   - три уровня кнопок (красные/синие/зелёные): цвет кнопки,
     цвет текста, жирность/курсив/обычный, размер шрифта
   Всё сохраняется в localStorage.
   ========================================================= */
(function () {
    'use strict';

    const STORAGE_KEY = 'app_appearance_v1';

    // Палитра: 16 цветов. Первые три — красный, синий, зелёный (как в приложении).
    const PALETTE = [
        '#C62828', // красный (как --btn-main)
        '#3A6EA5', // синий (как --btn-sub)
        '#2E7D32', // зелёный (как --btn-child)
        '#000000',
        '#424242',
        '#757575',
        '#9E9E9E',
        '#BDBDBD',
        '#FFFFFF',
        '#E53935',
        '#8E24AA',
        '#3949AB',
        '#1E88E5',
        '#00ACC1',
        '#43A047',
        '#FDD835'
    ];

    // Три группы кнопок
    const GROUPS = [
        {
            id: 'main',
            title: 'Главное меню (красные кнопки)',
            btnVar: '--btn-main',
            textVar: '--btn-main-text',
            sizeVar: '--btn-main-size',
            styleVar: '--btn-main-style',
            defaultBtn: '#C62828',
            defaultText: '#ffffff',
            defaultSize: 'large', // крупный
            defaultStyle: 'bold'
        },
        {
            id: 'sub',
            title: 'Кнопки 2 уровня (синие кнопки)',
            btnVar: '--btn-sub',
            textVar: '--btn-sub-text',
            sizeVar: '--btn-sub-size',
            styleVar: '--btn-sub-style',
            defaultBtn: '#3A6EA5',
            defaultText: '#ffffff',
            defaultSize: 'large',
            defaultStyle: 'bold'
        },
        {
            id: 'child',
            title: 'Кнопки 3 уровня (зелёные кнопки)',
            btnVar: '--btn-child',
            textVar: '--btn-child-text',
            sizeVar: '--btn-child-size',
            styleVar: '--btn-child-style',
            defaultBtn: '#2E7D32',
            defaultText: '#000000',
            defaultSize: 'large',
            defaultStyle: 'bold'
        }
    ];

    // Размеры шрифта по ступеням (px)
    const SIZES = {
        large: 20,
        medium: 18,
        small: 16
    };

    // Стили шрифта: font-weight + font-style
    const STYLES = {
        normal: { weight: 400, style: 'normal' },
        bold:   { weight: 700, style: 'normal' },
        italic: { weight: 400, style: 'italic' }
    };

    // ---------- Состояние ----------
    function defaultState() {
        return {
            theme: 'light',
            groups: {
                main: {
                    btnColor: GROUPS[0].defaultBtn,
                    textColor: GROUPS[0].defaultText,
                    textStyle: GROUPS[0].defaultStyle,
                    fontSize: GROUPS[0].defaultSize
                },
                sub: {
                    btnColor: GROUPS[1].defaultBtn,
                    textColor: GROUPS[1].defaultText,
                    textStyle: GROUPS[1].defaultStyle,
                    fontSize: GROUPS[1].defaultSize
                },
                child: {
                    btnColor: GROUPS[2].defaultBtn,
                    textColor: GROUPS[2].defaultText,
                    textStyle: GROUPS[2].defaultStyle,
                    fontSize: GROUPS[2].defaultSize
                }
            }
        };
    }

    let state = loadState();

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            const parsed = JSON.parse(raw);
            const base = defaultState();
            // Мягкое слияние
            return {
                theme: parsed.theme === 'dark' ? 'dark' : 'light',
                groups: {
                    main: Object.assign({}, base.groups.main, parsed.groups && parsed.groups.main),
                    sub:  Object.assign({}, base.groups.sub,  parsed.groups && parsed.groups.sub),
                    child:Object.assign({}, base.groups.child,parsed.groups && parsed.groups.child)
                }
            };
        } catch (e) {
            return defaultState();
        }
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
    }

    // ---------- Применение ----------
    function applyState() {
        // Тема
        document.body.classList.toggle('dark-theme', state.theme === 'dark');

        // Группы
        GROUPS.forEach(g => {
            const gs = state.groups[g.id];
            const style = STYLES[gs.textStyle] || STYLES.normal;
            const sizePx = SIZES[gs.fontSize] || SIZES.large;

            const root = document.documentElement;
            root.style.setProperty(g.btnVar, gs.btnColor);
            root.style.setProperty(g.textVar, gs.textColor);
            root.style.setProperty(g.sizeVar, sizePx + 'px');
            root.style.setProperty(g.styleVar, style.weight + ' ' + style.style);
        });
    }

    // ---------- UI ----------
    function buildSettingsModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'settings-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-scroll-area">
                    <div class="modal-header">Настройки</div>

                    <div class="settings-section">
                        <div class="settings-section-title">Тема</div>
                        <div class="settings-theme-toggle">
                            <button type="button" class="settings-theme-btn" data-theme="light">Светлая</button>
                            <button type="button" class="settings-theme-btn" data-theme="dark">Тёмная</button>
                        </div>
                    </div>

                    ${GROUPS.map(g => `
                        <div class="settings-section" data-group="${g.id}">
                            <div class="settings-section-title">${g.title}</div>

                            <div class="settings-row">
                                <span class="settings-label">Кнопка</span>
                                <button type="button" class="settings-palette-btn" data-palette-for="${g.id}:btn">
                                    <span class="swatch" data-swatch-for="${g.id}:btn"></span>
                                </button>
                            </div>

                            <div class="settings-row">
                                <span class="settings-label">Текст</span>
                                <button type="button" class="settings-palette-btn" data-palette-for="${g.id}:text">
                                    <span class="swatch" data-swatch-for="${g.id}:text"></span>
                                </button>
                            </div>

                            <div class="settings-palette-popup" data-popup-for="${g.id}">
                                <div class="settings-swatches" data-swatches-for="${g.id}"></div>
                                <div class="settings-text-styles" data-styles-for="${g.id}">
                                    <button type="button" class="settings-text-style-btn" data-style="normal">Обычный</button>
                                    <button type="button" class="settings-text-style-btn bold" data-style="bold">Жирный</button>
                                    <button type="button" class="settings-text-style-btn italic" data-style="italic">Курсив</button>
                                </div>
                                <div class="settings-font-sizes" data-sizes-for="${g.id}">
                                    <button type="button" class="settings-font-size-btn" data-size="large">Крупный</button>
                                    <button type="button" class="settings-font-size-btn" data-size="medium">Средний</button>
                                    <button type="button" class="settings-font-size-btn" data-size="small">Мелкий</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}

                    <button type="button" class="settings-reset-btn" id="settings-reset-btn">Сбросить настройки</button>
                </div>
                <button type="button" class="modal-close-btn" id="settings-close-btn">Закрыть</button>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }

    function fillSwatches() {
        document.querySelectorAll('.settings-swatches').forEach(container => {
            container.innerHTML = '';
            PALETTE.forEach(color => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'settings-swatch';
                b.style.background = color;
                b.dataset.color = color;
                b.title = color;
                container.appendChild(b);
            });
        });
    }

    function syncUI() {
        // Тема
        document.querySelectorAll('.settings-theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === state.theme);
        });

        // Группы
        GROUPS.forEach(g => {
            const gs = state.groups[g.id];

            // Свотчи-индикаторы
            const swBtn = document.querySelector(`[data-swatch-for="${g.id}:btn"]`);
            const swText = document.querySelector(`[data-swatch-for="${g.id}:text"]`);
            if (swBtn) swBtn.style.background = gs.btnColor;
            if (swText) swText.style.background = gs.textColor;

            // Стили
            const stylesWrap = document.querySelector(`[data-styles-for="${g.id}"]`);
            if (stylesWrap) {
                stylesWrap.querySelectorAll('.settings-text-style-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.style === gs.textStyle);
                });
            }

            // Размеры
            const sizesWrap = document.querySelector(`[data-sizes-for="${g.id}"]`);
            if (sizesWrap) {
                sizesWrap.querySelectorAll('.settings-font-size-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.size === gs.fontSize);
                });
            }
        });
    }

    function openModal() {
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        syncUI();
        modal.style.display = 'flex';
    }
    function closeModal() {
        const modal = document.getElementById('settings-modal');
        if (!modal) return;
        modal.style.display = 'none';
        document.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));
    }

    // ---------- Инициализация ----------
    function init() {
        const modal = buildSettingsModal();
        fillSwatches();

        // Кнопка-шестерёнка
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) settingsBtn.addEventListener('click', openModal);

        // Закрытие
        const closeBtn = document.getElementById('settings-close-btn');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Тема
        modal.querySelectorAll('.settings-theme-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                state.theme = btn.dataset.theme;
                saveState();
                applyState();
                syncUI();
            });
        });

        // Палитра: открытие/закрытие
        modal.querySelectorAll('.settings-palette-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const groupId = btn.dataset.paletteFor.split(':')[0];
                const popup = modal.querySelector(`[data-popup-for="${groupId}"]`);
                const isOpen = popup.classList.contains('open');
                // Закрыть все
                modal.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));
                if (!isOpen) popup.classList.add('open');
            });
        });

        // Клик по свотчу
        modal.querySelectorAll('.settings-swatches').forEach(container => {
            container.addEventListener('click', (e) => {
                const sw = e.target.closest('.settings-swatch');
                if (!sw) return;
                const groupId = container.dataset.swatchesFor;
                const popup = container.closest('.settings-palette-popup');
                const paletteBtn = popup.previousElementSibling
                    ? modal.querySelector(`.settings-palette-btn[data-palette-for^="${groupId}:"]`)
                    : null;
                // Определяем, кнопка это или текст: смотрим, какая кнопка палитры сейчас «активна»
                // Проще: у попапа открыта та палитра, по которой кликнули последней.
                // Мы храним это в dataset popup.
                const targetType = popup.dataset.targetType || 'btn';
                const color = sw.dataset.color;
                if (targetType === 'btn') state.groups[groupId].btnColor = color;
                else state.groups[groupId].textColor = color;
                saveState();
                applyState();
                syncUI();
                popup.classList.remove('open');
            });
        });

        // Запоминаем, по какой кнопке палитры кликнули, чтобы знать btn/text
        modal.querySelectorAll('.settings-palette-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const [groupId, type] = btn.dataset.paletteFor.split(':');
                const popup = modal.querySelector(`[data-popup-for="${groupId}"]`);
                if (popup) popup.dataset.targetType = type;
            });
        });

        // Стили текста
        modal.querySelectorAll('.settings-text-styles').forEach(container => {
            container.addEventListener('click', (e) => {
                const btn = e.target.closest('.settings-text-style-btn');
                if (!btn) return;
                const groupId = container.dataset.stylesFor;
                state.groups[groupId].textStyle = btn.dataset.style;
                saveState();
                applyState();
                syncUI();
            });
        });

        // Размеры шрифта
        modal.querySelectorAll('.settings-font-sizes').forEach(container => {
            container.addEventListener('click', (e) => {
                const btn = e.target.closest('.settings-font-size-btn');
                if (!btn) return;
                const groupId = container.dataset.sizesFor;
                state.groups[groupId].fontSize = btn.dataset.size;
                saveState();
                applyState();
                syncUI();
            });
        });

        // Сброс
        const resetBtn = document.getElementById('settings-reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                state = defaultState();
                saveState();
                applyState();
                syncUI();
            });
        }

        // Клик вне попапа — закрыть
        modal.addEventListener('click', (e) => {
            if (!e.target.closest('.settings-palette-popup') &&
                !e.target.closest('.settings-palette-btn')) {
                modal.querySelectorAll('.settings-palette-popup.open').forEach(p => p.classList.remove('open'));
            }
        });

        applyState();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
