const ОториноларингологияАлгоритмы = [
    {
        title: "Носовое кровотечение",
        rows: [
            {
                diag: "Носовое кровотечение\n1703 (R04.0)",
                help: "• Остановка кровотечения: передняя тампонада носовых ходов баллоном/тампоном интраназальным или марлевой турундой\n- Этамзилат 250 - 500 мг (2 - 4 мл) в/венно или в/мышечно\n• Холод на область носа (криопакеты)",
                taktika: "1. Медицинская эвакуация в больницу при продолжающемся кровотечении\n2. При отказе от медицинской эвакуации - активный аудиоконтроль\n3. Рекомендовать обратиться в поликлинику при остановившемся носовом кровотечении"
            }
        ]
    }
];

// Логика создания зеленых кнопок
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Оториноларингология_Алгоритмы"); 

    if (!container) return;

    ОториноларингологияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;

        btn.onclick = () => {
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Оториноларингология",
                undefined,
                item.note
            );
        };

        container.appendChild(btn);
    });
});