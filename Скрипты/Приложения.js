/**
 * Скрипт: Приложения к алгоритмам
 * Файл: Скрипты/Приложения.js
 * Зависимости: app.js (заголовок/кнопка назад/логотип/тема; страница #page-apps)
 *
 * Приложения с table открываются на отдельной странице #page-app-doc.
 * Таблица рендерится с фиксированной шириной документа (900px, переносы
 * слов как в оригинале) и при открытии целиком уменьшается до ширины экрана.
 * Пинч и кнопки "+/-" увеличивают до 4х. Вертикально страница листается
 * системой, горизонтально увеличенный лист листается пальцем.
 * Приложения без table открываются картинкой в модальном окне, как раньше.
 */

// ==========================================
// 1. ДАННЫЕ ПРИЛОЖЕНИЙ
// table — HTML-таблица: приложение открывается как
// документ на отдельной странице.
// docTitle — заголовок над таблицей (необязательно).
// note — примечание под таблицей (необязательно).
// ==========================================
const AppsData = [
    {
        text: "1. Параметры проведения СЛР",
        docTitle: "Параметры проведения сердечно-легочной реанимации*<br>(Приложение 1)",
        table: `
            <table>
                <thead>
                    <tr>
                        <th>этап</th>
                        <th>У взрослых и детей старше 14 лет</th>
                        <th>У детей</th>
                        <th>У новорожденных при рождении</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><b>До применения ларингеальной трубки или интубации трахеи</b></td>
                        <td>Непрямой массаж сердца (частота компрессий 100 в минуту)<br><br>ИВЛ дыхательным мешком в соотношении 30:2</td>
                        <td>Выполнить ИВЛ 5 вдохов дыхательным мешком, затем ИВЛ дыхательным мешком в соотношении 15:2 вне зависимости от количества реанимирующих<br><br>Непрямой массаж сердца (частота компрессий 100 – 110 в минуту вне зависимости от возраста)</td>
                        <td>ИВЛ дыхательным мешком в соотношении 3:1<br><br>Непрямой массаж сердца (частота компрессий 120 в минуту)</td>
                    </tr>
                    <tr>
                        <td><b>После применения ларингеальной трубки или интубации трахеи</b></td>
                        <td>Непрямой массаж сердца (частота компрессий 100 в минуту) с перерывами только на дефибрилляцию<br><br>ИВЛ дыхательным мешком или аппаратная ИВЛ независимо от непрямого массажа сердца ДО = 6 мл/кг, ЧД = 10 в минуту, 100% кислород, с перерывами только на дефибрилляцию</td>
                        <td>Непрямой массаж сердца (частота компрессий 100 – 110 в минуту вне зависимости от возраста) с перерывами только на дефибрилляцию<br><br>ИВЛ дыхательным мешком или аппаратная ИВЛ независимо от непрямого массажа сердца ДО = 6 мл/кг, ЧД:<br>
                        у новорожденных – 30 в минуту,<br>
                        у детей с 1 до 3 мес. – 30 - 28 в минуту,<br>
                        с 3 до 6 мес. – 28 - 26 в минутu,<br>
                        с 6 до 9 мес. – 26 - 23 в минуту,<br>
                        с 9 до 12 мес. – 23 - 20 в минуту,<br>
                        с 1 года до 3 лет – 20 - 18 в минуту,<br>
                        с 3 до 5 лет – 18 - 15 в минуту,<br>
                        с 5 до 8 лет – 15 - 12 в минуту,<br>
                        от 8 лет и более – 12 в минуту,<br>
                        100% кислород, с перерывами только на дефибрилляцию</td>
                        <td>Непрямой массаж сердца (частота компрессий 120 в минуту) непрерывно<br><br>ИВЛ дыхательным мешком с подключением 30 - 50% кислорода, ЧД = 30 в минуту, вне зависимости от непрямого массажа сердца</td>
                    </tr>
                </tbody>
            </table>
        `,
        note: `<b>*Примечание.</b><br>
            1. Реанимационные мероприятия прекращаются:<br>
            - при неэффективности реанимационных мероприятий, направленных на восстановление жизненно важных функций, в течение 30 минут;<br>
            - при отсутствии у новорожденного при рождении сердцебиения по истечении 10 минут от начала проведения реанимационных мероприятий в полном объеме (искусственной вентиляции легких, массажа сердца, введения лекарственных препаратов).<br>
            2. Реанимационные мероприятия проводятся в течение 30 минут от последнего зарегистрированного эпизода электрической активности сердца`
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
    // { text: "5. Название", docTitle: "Заголовок документа", table: `<table>...</table>`, note: "..." }
];

// ==========================================
// 2. СТИЛИ (инжектятся один раз)
// ==========================================
(function injectAppsStyles() {
    if (document.getElementById('apps-extra-styles')) return;
    const style = document.createElement('style');
    style.id = 'apps-extra-styles';
    style.textContent = `
        /* --- Страница документа приложения --- */
        .app-doc-container {
            padding: 10px 20px 40px;
        }
        .doc-title {
            text-align: center;
            font-weight: 700;
            text-decoration: underline;
            font-size: 17px;
            line-height: 1.35;
            color: #000;
            margin-bottom: 14px;
            font-family: Georgia, "Times New Roman", serif;
        }
        .doc-note {
            font-size: 13px;
            line-height: 1.45;
            margin-top: 14px;
            color: #000;
            font-family: Georgia, "Times New Roman", serif;
        }

        /* --- Контейнер таблицы с зумом --- */
        .zoom-table-wrap {
            position: relative;
            overflow: hidden;
            border: 1px solid var(--panel-border);
            border-radius: 10px;
            background: var(--panel-bg);
            /* Высоту задает скрипт (по масштабу листа) */
            touch-action: pan-y; /* вертикальный скролл отдаем системе */
        }
        .zoom-table-inner {
            transform-origin: 0 0;
            will-change: transform;
            padding: 6px;
            /* Фиксированная ширина "листа": внутри нее слова
               переносятся как в оригинальном документе,
               а вся страница масштабируется до ширины экрана */
            width: 900px;
        }
        .zoom-table-inner table {
            border-collapse: collapse;
            margin: 0;
            width: 100%;
            table-layout: fixed; /* равные столбцы, переносы внутри ячеек */
        }
        /* Документ-стиль: черные рамки, белый фон, как в оригинале */
        .zoom-table-inner.doc-style th,
        .zoom-table-inner.doc-style td {
            border: 1px solid #000;
            background: #fff;
            color: #000;
            font-size: 14px;
            padding: 8px;
            text-align: left;
            vertical-align: top;
            font-family: Georgia, "Times New Roman", serif;
            overflow-wrap: break-word;
        }
        .zoom-table-inner.doc-style th {
            background: #fff;
            color: #000;
            font-weight: 700;
            text-align: center;
        }
        .zoom-table-inner.doc-style td:first-child,
        .zoom-table-inner.doc-style th:first-child {
            text-align: center;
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
// При открытии "лист" (900px с переносами слов) целиком
// уменьшается до ширины контейнера. Два пальца — увеличение
// до 4х. Один палец: жест сначала распознает направление —
// горизонтальное движение листает увеличенный лист,
// вертикальное уходит в обычную прокрутку страницы.
// Кнопки +/- и двойной тап — возврат к обзору.
// ==========================================
const APP_ZOOM_MAX = 4;
const APP_ZOOM_STEP = 0.4;

function initAppTableZoom(wrap) {
    if (wrap.dataset.zoomInit === '1') return;
    wrap.dataset.zoomInit = '1';

    const inner = wrap.querySelector('.zoom-table-inner');
    const table = inner ? inner.querySelector('table') : null;
    if (!inner || !table) return;

    let scale = 1;      // текущий масштаб
    let fitScale = 1;   // масштаб "весь лист виден по ширине"
    let naturalW = 0;   // естественная ширина листа (900px)
    let naturalH = 0;   // естественная высота листа (с отступами)
    let offsetX = 0;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let panStartX = 0;
    let panStartY = 0;
    let panBaseOffset = 0;
    let touchMode = null; // 'pinch' | 'pending' | 'pan-h' | 'page'

    function measure() {
        // Снимаем трансформацию и меряем естественные размеры
        inner.style.transform = 'none';
        naturalW = inner.offsetWidth;
        naturalH = inner.offsetHeight;
        fitScale = Math.min(1, wrap.clientWidth / naturalW);
        scale = fitScale;
        offsetX = 0;
    }

    function maxOffsetX() {
        return Math.max(0, naturalW * scale - wrap.clientWidth);
    }

    function apply() {
        offsetX = Math.min(Math.max(offsetX, -maxOffsetX()), 0);
        inner.style.transform = `translateX(${offsetX}px) scale(${scale})`;
        // Высота контейнера = видимая высота листа при текущем масштабе.
        // Вертикально страница листается системой, как обычный документ.
        wrap.style.height = (naturalH * scale) + 'px';
    }

    function setScale(newScale, cx) {
        const wr = wrap.getBoundingClientRect();
        const anchorX = (cx !== undefined) ? (cx - wr.left) : wr.width / 2;
        const k = newScale / scale;
        offsetX = anchorX - (anchorX - offsetX) * k;
        scale = Math.min(Math.max(newScale, fitScale), APP_ZOOM_MAX);
        apply();
    }

    function reset() {
        scale = fitScale;
        offsetX = 0;
        apply();
    }

    // Сначала меряем, потом строим управление
    measure();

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
        } else if (e.touches.length === 1) {
            // Жест не определен: ждем, куда пойдет палец
            touchMode = 'pending';
            panStartX = e.touches[0].clientX;
            panStartY = e.touches[0].clientY;
            panBaseOffset = offsetX;
        }
    }, { passive: true });

    wrap.addEventListener('touchmove', (e) => {
        if (touchMode === 'pinch' && e.touches.length === 2) {
            e.preventDefault(); // страницу не листаем, пока зумим
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            if (pinchStartDist > 0) {
                setScale(
                    pinchStartScale * (dist / pinchStartDist),
                    (e.touches[0].clientX + e.touches[1].clientX) / 2
                );
            }
        } else if (touchMode === 'pending' && e.touches.length === 1) {
            // Определяем направление первого движения
            const dx = e.touches[0].clientX - panStartX;
            const dy = e.touches[0].clientY - panStartY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8 && maxOffsetX() > 0) {
                touchMode = 'pan-h'; // горизонталь: листаем лист
            } else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
                touchMode = 'page';  // вертикаль: отпускаем в системный скролл
            }
        } else if (touchMode === 'pan-h' && e.touches.length === 1) {
            // Только горизонталь, вертикаль не блокируем здесь не нужна:
            // направление уже выбрано
            e.preventDefault();
            offsetX = panBaseOffset + (e.touches[0].clientX - panStartX);
            apply();
        }
        // touchMode === 'page': ничего не делаем и не preventDefault —
        // страницу листает система
    }, { passive: false });

    wrap.addEventListener('touchend', (e) => {
        if (e.touches.length === 0) touchMode = null;
    });

    // Двойной тап — возврат к обзору всего листа
    let lastTap = 0;
    wrap.addEventListener('click', () => {
        const now = Date.now();
        if (now - lastTap < 300) reset();
        lastTap = now;
    });

    // Кнопка сброса под таблицей (дублирует двойной тап)
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'zoom-table-reset';
    resetBtn.textContent = 'Сбросить масштаб';
    resetBtn.addEventListener('click', reset);
    wrap.after(resetBtn);

    // Первый кадр: применяем масштаб "весь лист виден"
    requestAnimationFrame(apply);
}

// ==========================================
// 4. СТРАНИЦА ДОКУМЕНТА (СОЗДАЕТСЯ ДИНАМИЧЕСКИ)
// ==========================================
function ensureAppDocPage() {
    let page = document.getElementById('page-app-doc');
    if (page) return page;
    const content = document.querySelector('.app-content');
    if (!content) return null;
    page = document.createElement('div');
    page.id = 'page-app-doc';
    page.style.display = 'none';
    content.appendChild(page);
    return page;
}

// Показ заголовка и шапки как на страницах app.js
function setDocHeader(title) {
    const headerTitle = document.getElementById('header-title');
    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const themeToggle = document.getElementById('theme-toggle');
    if (headerTitle) headerTitle.textContent = title;
    if (backBtn) backBtn.style.display = 'block';
    if (headerLogo) headerLogo.style.display = 'none';
    if (themeToggle) themeToggle.style.display = 'none';
}

window.openAppDocPage = function (item) {
    const page = ensureAppDocPage();
    if (!page) return;

    // Скрываем страницу приложений, показываем документ
    const pageApps = document.getElementById('page-apps');
    if (pageApps) pageApps.style.display = 'none';

    page.innerHTML = `
        <div class="app-doc-container">
            ${item.docTitle ? `<div class="doc-title">${item.docTitle}</div>` : ''}
            <div class="zoom-table-wrap">
                <div class="zoom-table-inner doc-style">${item.table}</div>
            </div>
            ${item.note ? `<div class="doc-note">${item.note}</div>` : ''}
        </div>
    `;

    setDocHeader(item.text);

    // Сброс прокрутки (скроллится .app-content)
    const content = document.querySelector('.app-content');
    if (content) content.scrollTop = 0;
    window.scrollTo(0, 0);

    page.style.display = 'block';

    // Зум: пересоздаем состояние при каждом открытии
    const wrap = page.querySelector('.zoom-table-wrap');
    if (wrap) initAppTableZoom(wrap);

    if (typeof history !== 'undefined') {
        history.pushState({ page: 'app-doc' }, '', '#app-doc');
    }
};

// Системная "назад" со страницы документа — возврат
// к списку приложений. Своих страниц у app.js в этот момент
// не видно, поэтому его обработчик ничего не делает и не мешает.
window.addEventListener('popstate', () => {
    const page = document.getElementById('page-app-doc');
    if (!page || page.style.display !== 'block') return;

    page.style.display = 'none';
    const pageApps = document.getElementById('page-apps');
    if (pageApps) pageApps.style.display = 'block';

    setDocHeader('Приложения к алгоритмам');

    const content = document.querySelector('.app-content');
    if (content) content.scrollTop = 0;
    window.scrollTo(0, 0);
});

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
            if (item.table) {
                // Таблица — открываем на отдельной странице
                window.openAppDocPage(item);
                return;
            }
            // Картинка — модальное окно, как раньше
            if (typeof openModal !== 'function') {
                console.error('[Приложения.js] Функция openModal не найдена. Проверьте подключение app.js.');
                return;
            }
            openModal(item.text, `<img class="app-view-img" src="${item.image}" alt="${item.text}">`);
        };

        container.appendChild(btn);
    });
});
