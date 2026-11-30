// ==========================================
// МАССИВ ДАННЫХ ДЛЯ ШПАРГАЛОК
// ==========================================
const ShpargalkiData = [
    {
        text: "Трубка третьего поколения",
        modal: ``
    },
    {
        text: "Диагноза нет в алгоритмах",
        modal: ``
    },
    {
        text: "Не получилось снять ЭКГ",
        modal: ``
    },
    {
        text: "Описание молочных желез",
        modal: ``
    },
    {
        text: "Описание родничка",
        modal: ``
    },
    {
        text: "Описание урапидила",
        modal: ``
    },
    {
        text: "Реанимация если на вызове один",
        modal: ``
    },
    {
        text: "Реанимация если на вызове вдвоем",
        modal: ``
    },
    {
        text: "Внутрикостный доступ",
        modal: ``
    },
    {
        text: "Ларингеальные трубки",
        modal: ``
    },
    {
        text: "Мониторинг дефибриллятором",
        modal: ``
    },
    {
        text: "Параметры ИВЛ",
        modal: ``
    },
    {
        text: "Промывание желудка",
        modal: ``
    },
    {
        text: "Профилактика ВИЧ",
        modal: ``
    },
    {
        text: "Расчет кислорода",
        modal: ``
    }
];

// ==========================================
// АВТОМАТИЧЕСКОЕ СОЗДАНИЕ КНОПОК
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("shpargalki-list");

    if (!container) {
        console.warn("Контейнер #shpargalki-list не найден на странице.");
        return;
    }

    // Генерируем кнопки из массива
    ShpargalkiData.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "list-item-btn"; // Используем стиль из вашего CSS
        btn.textContent = item.text;
        
        // При клике открываем модалку с HTML-контентом
        btn.onclick = () => window.openModal(item.text, item.modal);
        
        container.appendChild(btn);
    });
});