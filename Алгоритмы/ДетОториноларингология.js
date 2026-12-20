const ДетОториноларингологияАлгоритмы = [
    {
        id: "ДетОториноларингология01",
        title: "Носовое кровотечение",
        rows: [
            {
                diag: "Носовое кровотечение\n1703 (R04.0)",
                help: "• Остановка кровотечения – передняя тампонада носовых ходов (марлевая турунда)\n- Этамзилат 12,5 мг/кг (0,1 мл/кг) в/венно или в/мышечно (максимальная доза 500 мг - 4 мл)\n• Холод на область носа (криопакеты)",
                taktika: "1. Медицинская эвакуация в больницу при продолжающемся кровотечении\n2. При отказе от медицинской эвакуации - актив в ОНМПВиДН\n3. Рекомендовать обратиться в поликлинику при остановившемся носовом кровотечении"
            }
        ]
    }
];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Детская_Оториноларингология_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    ДетОториноларингологияАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Оториноларингология",
            note: alg.note,
            pageType: "child"
        };
    });

    // 2. Кнопки
    ДетОториноларингологияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn";
        btn.textContent = item.title;
        btn.onclick = () => {
            const rows = (typeof window.__prepareAlgRows === "function")
                ? window.__prepareAlgRows(item.rows)
                : item.rows;

            window.openAlgorithmPage(
                item.title,
                rows,
                "Оториноларингология",
                "child",
                item.note
            );
        };
        container.appendChild(btn);
    });
});