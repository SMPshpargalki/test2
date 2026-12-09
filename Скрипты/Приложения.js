/**
 * Скрипт: Приложения к алгоритмам
 * Файл: Скрипты/Приложения.js
 * Зависимости: app.js (функции openModal, hideAllPages, setScrollTop, resetPageScroll, scrollPositions)
 */

// ==========================================
// 1. ДАННЫЕ ПРИЛОЖЕНИЙ (только картинки)
// ==========================================
const AppsData = [
    {
        text: "1. Параметры проведения СЛР",
        modal: `<img src="media/Приложение01.jpg" alt="Схема укладки" style="width:100%; border-radius:10px;">`
    },
    {
        text: "2. Размеры эндотрахеальных, ларингеальных трубок и катетеров для аспирации",
        modal: `<img src="media/Приложение02.jpg" alt="Таблица дозировок" style="width:100%; border-radius:10px;">`
    },
    {
        text: "3. Тактика обеспечения проходимости дыхательных путей у детей",
        modal: `<img src="media/Приложение03.jpg" alt="Алгоритм действий" style="width:100%; border-radius:10px;">`
    },
    {
        text: "4. Тактика обеспечения проходимости дыхательных путей у взрослых",
        modal: `<img src="media/Приложение04.jpg" alt="Форма протокола" style="width:100%; border-radius:10px;">`
    }
    // Добавляйте новые приложения по аналогии
];

// ==========================================
// 2. ФУНКЦИЯ ПЕРЕХОДА НА СТРАНИЦУ ПРИЛОЖЕНИЙ
// ==========================================
function showAppsPage(restoreScroll) {
    // Скрываем все страницы
    if (typeof hideAllPages === 'function') {
        hideAllPages();
    }

    // Показываем страницу приложений (убедитесь, что в index.html у неё id="page-algorithms-apps")
    const pageApps = document.getElementById('page-algorithms-apps');
    if (pageApps) {
        pageApps.style.display = 'block';
    }

    // Обновляем заголовок и элементы интерфейса
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');
    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const themeToggle = document.getElementById('theme-toggle');

    if (headerTitle) headerTitle.textContent = 'Приложения';
    if (headerSubtitle) headerSubtitle.style.display = 'none';
    if (backBtn) backBtn.style.display = 'block';
    if (headerLogo) headerLogo.style.display = 'none';
    if (themeToggle) themeToggle.style.display = 'none';

    // Восстановление позиции скролла (если нужно)
    if (restoreScroll && typeof scrollPositions !== 'undefined' && typeof scrollPositions['apps'] === 'number') {
        if (typeof setScrollTop === 'function') {
            setScrollTop(scrollPositions['apps']);
        }
    } else {
        if (typeof resetPageScroll === 'function') {
            resetPageScroll();
        }
    }
}

// ==========================================
// 3. ГЛОБАЛЬНАЯ ФУНКЦИЯ ДЛЯ КНОПКИ В МЕНЮ
// ==========================================
window.goToApps = function() {
    showAppsPage();
    if (typeof history !== 'undefined') {
        history.pushState({ page: 'apps' }, '', '#apps');
    }
};

// ==========================================
// 4. ИНИЦИАЛИЗАЦИЯ КНОПОК (DOMContentLoaded)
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
        btn.type = 'button'; // Явно указываем тип кнопки

        // При клике открываем модалку
        btn.onclick = () => {
            if (typeof openModal === 'function') {
                openModal(item.text, item.modal);
            } else {
                console.error('[Приложения.js] Функция openModal не найдена. Проверьте подключение app.js.');
            }
        };

        container.appendChild(btn);
    });
});
