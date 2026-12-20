const ДетОфтальмологияАлгоритмы = [
    {
        id: "ДетОфтальмология01",
        title: "Открытая рана века и окологлазничной области. Травма конъюнктивы и ссадина роговицы",
        rows: [
            {
                diag: "Открытая рана века и окологлазничной области\nТравма конъюнктивы и ссадина роговицы\n2871 (S01.1)\nS05.0",
                help: "- Метамизол натрия 10 мг/кг (0,02 мл/кг) в/венно или в/мышечно или Кеторолак 30 мг (1 мл) в/венно или в/мышечно (с 16 лет) или Трамадол 1 - 2 мг/кг (0,02 - 0,04 мл/кг) в/венно или в/мышечно (с 1 года)\n- Сульфацетамид 20% - 1 - 2 капли в конъюнктивальную полость\n• Асептическая повязка",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в кабинет неотложной офтальмологической помощи *"
            }
        ]
    }
];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Детская_Офтальмология_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    ДетОфтальмологияАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Офтальмология",
            note: alg.note,
            pageType: "child"
        };
    });

    // 2. Кнопки
    ДетОфтальмологияАлгоритмы.forEach(item => {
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
                "Офтальмология",
                "child",
                item.note
            );
        };
        container.appendChild(btn);
    });
});