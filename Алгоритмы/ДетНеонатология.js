const ДетНеонатологияАлгоритмы = [
    {
        id: "ДетНеонатология01",
        title: "Омфалит",
        rows: [
            {
                diag: "Омфалит\n- при кровотечении из пупочной ранки\n2431 (P38)",
                help: "• Обработка пупочной ранки антисептиком\n• Асептическая повязка",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации – актив в поликлинику"
            }
        ]
    }
];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Неонатология_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    ДетНеонатологияАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Неонатология",
            note: alg.note,
            pageType: "child"
        };
    });

    // 2. Кнопки
    ДетНеонатологияАлгоритмы.forEach(item => {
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
                "Неонатология",
                "child",
                item.note
            );
        };
        container.appendChild(btn);
    });
});