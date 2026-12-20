const ДетХирургияАлгоритмы = [
    {
        id: "ДетХирургия01",
        title: "Острый аппендицит",
        rows: [
            {
                diag: "Острый аппендицит\n2227 (K35.8)",
                help: "• Не требует лечения на этапе оказания скорой медицинской помощи",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации в больницу - рекомендовать обратиться в поликлинику"
            },
            {
                diag: "- при перитоните",
                help: "См. алгоритм «Перитонит распространённый»",
                taktika: "",
                links: [
                    { text: "См. алгоритм «Перитонит распространённый»", id: "" }
                ]
            }
        ]
    }
];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Детская_Хирургия_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    ДетХирургияАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Хирургия",
            note: alg.note,
            pageType: "child"
        };
    });

    // 2. Кнопки
    ДетХирургияАлгоритмы.forEach(item => {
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
                "Хирургия",
                "child",
                item.note
            );
        };
        container.appendChild(btn);
    });
});