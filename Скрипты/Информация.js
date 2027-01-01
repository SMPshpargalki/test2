/* =========================================================
   ПОЛЕЗНАЯ ИНФОРМАЦИЯ
   Сетка синих кнопок (2 в ряд, как калькуляторы).
   Первая кнопка «ЭКВ» открывает внешнюю ссылку.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const infoContent = document.getElementById('info-content');
    if (!infoContent) return;

    const INFO_ITEMS = [
        {
            title: 'ЭКВ',
            // Внешняя ссылка — открывается в новой вкладке/браузере
            url: 'http://212.45.19.34:8081/ekvEmc/Login.aspx?path=L2VrdkVtYy9Sb2xlNC5hc3B4'
        }
        // Сюда можно добавлять следующие кнопки:
        // { title: '...', url: '...' },
    ];

    infoContent.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'calculators-grid';
    grid.id = 'info-list';

    INFO_ITEMS.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = item.title;

        btn.addEventListener('click', () => {
            if (item.url) {
                window.open(item.url, '_blank', 'noopener');
            }
        });

        grid.appendChild(btn);
    });

    infoContent.appendChild(grid);
});