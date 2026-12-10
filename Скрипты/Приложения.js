/**
 * Скрипт: Приложения к алгоритмам
 * Файл: Скрипты/Приложения.js
 * Зависимости: app.js (функция openModal; элементы #modal-body, .modal)
 *
 * Логика и стили таблиц с зумом полностью содержатся в этом файле.
 * Навигацию (goToApps и страницы) ведет app.js — здесь ее не дублируем.
 */

// ==========================================
// 1. ДАННЫЕ ПРИЛОЖЕНИЙ
// image — картинка, table — HTML-таблица (необязательно),
// note — примечание под таблицей (необязательно).
// Если table есть, в модальном окне появляются вкладки
// "Картинка / Таблица". Таблица масштабируется пинчем,
// текст остается резким при любом увеличении.
// ==========================================
const AppsData = [
    {
        text: "1. Параметры проведения СЛР",
        image: "media/Приложение01.jpg",
        table: `
            <table>
                <thead>
                    <tr>
                        <th style="width:18%;">этап</th>
                        <th>У взрослых и детей старше 14 лет</th>
                        <th>У детей</th>
                        <th>У новорожденных при рождении</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><b>До применения ларингеальной трубки или интубации трахеи</b></td>
                        <td>
                            Непрямой массаж сердца (частота компрессий 100 в минуту)<br><br>
                            ИВЛ дыхательным мешком в соотношении 30:2
                        </td>
                        <td>
                            Выполнить ИВЛ 5 вдохов дыхательным мешком, затем ИВЛ дыхательным мешком в соотношении 15:2 вне зависимости от количества реанимирующих<br><br>
                            Непрямой массаж сердца (частота компрессий 100&nbsp;–&nbsp;110 в минуту вне зависимости от возраста)
                        </td>
                        <td>
                            ИВЛ дыхательным мешком в соотношении 3:1<br><br>
                            Непрямой массаж сердца (частота компрессий 120 в минуту)
                        </td>
                    </tr>
                    <tr>
                        <td><b>После применения ларингеальной трубки или интубации трахеи</b></td>
                        <td>
                            Непрямой массаж сердца (частота компрессий 100 в минуту) с перерывами только на дефибрилляцию<br><br>
                            ИВЛ дыхательным мешком или аппаратная ИВЛ независимо от непрямого массажа сердца ДО = 6 мл/кг, ЧД = 10 в минуту, 100% кислород, с перерывами только на дефибрилляцию
                        </td>
                        <td>
                            Непрямой массаж сердца (частота компрессий 100&nbsp;–&nbsp;110 в минуту вне зависимости от возраста) с перерывами только на дефибрилляцию<br><br>
                            ИВЛ дыхательным мешком или аппаратная ИВЛ независимо от непрямого массажа сердца ДО = 6 мл/кг, ЧД:<br>
                            у новорожденных&nbsp;– 30 в минуту,<br>
                            у детей с 1 до 3 мес.&nbsp;– 30&nbsp;-&nbsp;28 в минуту,<br>
                            с 3 до 6 мес.&nbsp;– 28&nbsp;-&nbsp;26 в минуту,<br>
                            с 6 до 9 мес.&nbsp;– 26&nbsp;-&nbsp;23 в минуту,<br>
                            с 9 до 12 мес.&nbsp;– 23&nbsp;-&nbsp;20 в минуту,<br>
                            с 1 года до 3 лет&nbsp;– 20&nbsp;-&nbsp;18 в минуту,<br>
                            с 3 до 5 лет&nbsp;– 18&nbsp;-&nbsp;15 в минуту,<br>
                            с 5 до 8 лет&nbsp;– 15&nbsp;-&nbsp;12 в минуту,<br>
                            от 8 лет и более&nbsp;– 12 в минуту,<br>
                            100% кислород, с перерывами только на дефибрилляцию
                        </td>
                        <td>
                            Непрямой массаж сердца (частота компрессий 120 в минуту) непрерывно<br><br>
                            ИВЛ дыхательным мешком с подключением 30&nbsp;-&nbsp;50% кислорода, ЧД = 30 в минуту, вне зависимости от непрямого массажа сердца
                        </td>
                    </tr>
                </tbody>
            </table>
        `,
        note: `<b>Примечание.</b> Реанимационные мероприятия прекращаются:<br>
            — при неэффективности реанимационных мероприятий, направленных на восстановление жизненно важных функций, в течение 30 минут;<br>
            — при отсутствии у новорожденного при рождении сердцебиения по истечении 10 минут от начала проведения реанимационных мероприятий в полном объеме (искусственной вентиляции легких, массажа сердца, введения лекарственных препаратов).<br>
            Реанимационные мероприятия проводятся в течение 30 минут от последнего зарегистрированного эпизода электрической активности сердца.`
    },
    {
        text: "2. Размеры эндотрахеальных, ларингеальных трубок и катетеров для аспирации",
        image: "media/Приложение02.jpg"
        // table: `...вставьте HTML таблицы по аналогии с приложением 1...`
    },
    {
        text: "3. Тактика обеспечения проходимости дыхательных путей у детей",
        image: "media/Приложение03.jpg"
        // table: `...`
    },
    {
        text: "4. Тактика обеспечения проходимости дыхательных путей у взрослых",
        image: "media/Приложение04.jpg"
        // table: `...`
    }
    // Добавляйте новые приложения по аналогии:
    // { text: "5. Название", image: "media/Приложение05.jpg", table: `<table>...</table>` }
];

// ==========================================
// 2. СТИЛИ (инжектятся один раз)
// ==========================================
(function injectAppsStyles() {
    if (document.getElementById('apps-extra-styles')) return;
    const style = document.createElement('style');
    style.id = 'apps-extra-styles';
    style.textContent = `
        /* --- Переключатель вида: Картинка / Таблица --- */
        .app-view-toggle {
            display: flex;
            margin-bottom: 12px;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid var(--panel-border);
        }
        .app-view-toggle button {
            flex: 1;
            padding: 12px 8px;
            border: none;
            background: var(--panel-sub-bg);
            color: var(--text-color);
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s, color 0.2s;
        }
        .app-view-toggle button.active {
            background: var(--btn-sub);
            color: #fff;
        }
        .app-view-img { display: block; width: 100%; border-radius: 10px; }

        /* --- Контейнер таблицы с зумом --- */
        .zoom-table-wrap {
            position: relative;
            overflow: hidden;
            border: 1px solid var(--panel-border);
            border-radius: 10px;
            background: var(--panel-bg);
            max-height: 60vh;
            touch-action: none; /* касания обрабатывает скрипт */
        }
        .zoom-table-inner {
            transform-origin: 0 0;
            will-change: transform;
        }
        .zoom-table-inner table {
            border-collapse: collapse;
            margin: 0;
            width: 100%;
        }
        .zoom-table-inner th,
        .zoom-table-inner td {
            border: 1px solid var(--panel-border);
            padding: 8px 10px;
            font-size: 15px;
            text-align: left;
            vertical-align: top;
            color: var(--text-color);
        }
        .zoom-table-inner th {
            background-color: var(--btn-sub);
            color: #fff;
            font-weight: 700;
        }
        .zoom-table-controls {
            position: absolute;
            top: 8px;
            right: 8px;
            display: flex;
            gap: 6px;
            z-index: 5;
        }
        .zoom-table-controls button {
            width: 38px;
            height: 38px;
            border: none;
            border-radius: 10px;
            background-color: var(--btn-sub);
            color: #fff;
            font-size: 20px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }
        .zoom-table-hint {
            position: absolute;
            bottom: 8px;
            left: 8px;
            font-size: 12px;
            color: var(--text-color);
            opacity: 0.7;
            background: var(--panel-sub-bg);
            border: 1px solid var(--panel-border);
            border-radius: 8px;
            padding: 4px 8px;
            pointer-events: none;
            z-index: 4;
        }
        .zoom-table-reset {
            margin-top: 8px;
            width: 100%;
            padding: 10px;
            border: none;
            border-radius: 10px;
            background: var(--panel-sub-bg);
            color: var(--text-color);
            font-size: 15px;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
})();

// ==========================================
// 3. ЗУМ ТАБЛИЦЫ
// Два пальца — масштаб, один палец при увеличении —
// прокрутка, кнопки +/- и двойной тап — сброс к 1:1.
// Собственный пинч работает независимо от запрета
// масштаба страницы (user-scalable=no).
// ==========================================
const APP_ZOOM_MIN = 1;
const APP_ZOOM_MAX = 4;
const APP_ZOOM_STEP = 0.4;

function initAppTableZoom(wrap) {
    if (wrap.dataset.zoomInit === '1') return;
    wrap.dataset.zoomInit = '1';

    const inner = wrap.querySelector('.zoom-table-inner');
    if (!inner) return;

    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let panStartX = 0;
    let panStartY = 0;
    let touchMode = null; // 'pinch' | 'pan'

    function maxOffsets() {
        const wr = wrap.getBoundingClientRect();
        const ir = inner.getBoundingClientRect();
        return {
            x: Math.max(0, ir.width - wr.width),
            y: Math.max(0, ir.height - wr.height)
        };
    }

    function apply() {
        const m = maxOffsets();
        offsetX = Math.min(Math.max(offsetX, -m.x), 0);
        offsetY = Math.min(Math.max(offsetY, -m.y), 0);
        if (scale <= 1) { offsetX = 0; offsetY = 0; }
        inner.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    }

    function setScale(newScale, cx, cy) {
        // Масштабируем вокруг точки между пальцами (или центра при кнопках)
        const wr = wrap.getBoundingClientRect();
        const anchorX = (cx !== undefined) ? (cx - wr.left) : wr.width / 2;
        const anchorY = (cy !== undefined) ? (cy - wr.top) : wr.height / 2;
        const k = newScale / scale;
        offsetX = anchorX - (anchorX - offsetX) * k;
        offsetY = anchorY - (anchorY - offsetY) * k;
        scale = Math.min(Math.max(newScale, APP_ZOOM_MIN), APP_ZOOM_MAX);
        apply();
    }

    function reset() {
        scale = 1; offsetX = 0; offsetY = 0;
        apply();
    }

    // Кнопки +/−
    const controls = document.createElement('div');
    controls.className = 'zoom-table-controls';
    const btnMinus = document.createElement('button');
    btnMinus.type = 'button';
    btnMinus.textContent = '−';
    const btnPlus = document.createElement('button');
    btnPlus.type = 'button';
    btnPlus.textContent = '+';
    btnPlus.addEventListener('click', () => setScale(scale + APP_ZOOM_STEP));
    btnMinus.addEventListener('click', () => setScale(scale - APP_ZOOM_STEP));
    controls.appendChild(btnMinus);
    controls.appendChild(btnPlus);
    wrap.appendChild(controls);

    // Подсказка — исчезает после первого касания
    const hint = document.createElement('div');
    hint.className = 'zoom-table-hint';
    hint.textContent = 'Два пальца — увеличить';
    wrap.appendChild(hint);

    wrap.addEventListener('touchstart', (e) => {
        if (hint.parentNode) hint.remove();
        if (e.touches.length === 2) {
            touchMode = 'pinch';
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            pinchStartDist = Math.hypot(dx, dy);
            pinchStartScale = scale;
        } else if (e.touches.length === 1 && scale > 1) {
            touchMode = 'pan';
            panStartX = e.touches[0].clientX - offsetX;
            panStartY = e.touches[0].clientY - offsetY;
        }
    }, { passive: true });

    wrap.addEventListener('touchmove', (e) => {
        if (touchMode === 'pinch' && e.touches.length === 2) {
            e.preventDefault();
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            if (pinchStartDist > 0) {
                setScale(
                    pinchStartScale * (dist / pinchStartDist),
                    (e.touches[0].clientX + e.touches[1].clientX) / 2,
                    (e.touches[0].clientY + e.touches[1].clientY) / 2
                );
            }
        } else if (touchMode === 'pan' && e.touches.length === 1) {
            e.preventDefault();
            offsetX = e.touches[0].clientX - panStartX;
            offsetY = e.touches[0].clientY - panStartY;
            apply();
        }
    }, { passive: false });

    wrap.addEventListener('touchend', (e) => {
        if (e.touches.length === 0) touchMode = null;
    });

    // Двойной тап — сброс к 1:1
    let lastTap = 0;
    wrap.addEventListener('click', () => {
        const now = Date.now();
        if (now - lastTap < 300) reset();
        lastTap = now;
    });

    // Кнопка полного сброса под таблицей (дублирует двойной тап)
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'zoom-table-reset';
    resetBtn.textContent = 'Сбросить масштаб';
    resetBtn.addEventListener('click', reset);
    wrap.after(resetBtn);
}

// ==========================================
// 4. СБОРКА КОНТЕНТА И ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
// ==========================================
function buildAppContent(item) {
    let html = '';

    if (item.table) {
        html += `
            <div class="app-view-toggle">
                <button type="button" class="active" data-view="image">Картинка</button>
                <button type="button" data-view="table">Таблица</button>
            </div>
            <div class="app-view-pane" data-pane="image">
                <img class="app-view-img" src="${item.image}" alt="${item.text}">
            </div>
            <div class="app-view-pane" data-pane="table" style="display:none;">
                <div class="zoom-table-wrap">
                    <div class="zoom-table-inner">${item.table}</div>
                </div>
                ${item.note ? `<div style="font-size:14px; line-height:1.45; margin-top:10px; color:var(--text-color);">${item.note}</div>` : ''}
            </div>
        `;
    } else {
        html += `<img class="app-view-img" src="${item.image}" alt="${item.text}">`;
    }

    return html;
}

function activateAppContent(item) {
    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;

    // Переключение вкладок
    const toggle = modalBody.querySelector('.app-view-toggle');
    if (toggle) {
        toggle.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.getAttribute('data-view');
                toggle.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
                modalBody.querySelectorAll('.app-view-pane').forEach(pane => {
                    pane.style.display = pane.getAttribute('data-pane') === view ? 'block' : 'none';
                });
            });
        });
    }

    // Инициализация зума у таблицы
    const wrap = modalBody.querySelector('.zoom-table-wrap');
    if (wrap) initAppTableZoom(wrap);
}

// ==========================================
// 5. ИНИЦИАЛИЗАЦИЯ КНОПОК
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('apps-list');

    if (!container) {
        console.warn('[Приложения.js] Контейнер #apps-list не найден на странице.');
        return;
    }

    // Очищаем контейнер на случай повторного вызова (защита от дублей)
    container.innerHTML = '';

    AppsData.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'list-item-btn';
        btn.textContent = item.text;
        btn.type = 'button';

        btn.onclick = () => {
            if (typeof openModal !== 'function') {
                console.error('[Приложения.js] Функция openModal не найдена. Проверьте подключение app.js.');
                return;
            }
            openModal(item.text, buildAppContent(item));
            // openModal вставила контент в модальное окно —
            // навешиваем вкладки и зум уже по факту
            activateAppContent(item);
        };

        container.appendChild(btn);
    });
});
