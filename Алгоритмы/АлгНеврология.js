const НеврологияАлгоритмы = [
    {
        title: "Острая энцефалопатия Гайе-Вернике",
        rows: [
            {
                diag: "Острая энцефалопатия\nГайе-Вернике\n1137 (E51.2)",
                help: "- Тиамин 250 мг (5 мл) в/венно в разведении Натрия хлорида 0,9% - 10 мл в/венно\n- Пиридоксин 250 мг (5 мл) в/венно",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации в больницу – рекомендовать обратиться в поликлинику"
            },
            {
                diag: "- при отеке головного мозга",
                help: "См. алгоритм «Отек головного мозга»",
                taktika: ""
            }
        ]
    }
];

// Логика создания зеленых кнопок
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Неврология_Алгоритмы"); 

    if (!container) return;

    НеврологияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;

        btn.onclick = () => {
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Неврология",
                undefined,
                item.note
            );
        };

        container.appendChild(btn);
    });
});