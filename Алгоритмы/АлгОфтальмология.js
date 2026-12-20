const ОфтальмологияАлгоритмы = [
    {
        id: "АлгОфтальмология01",
        title: "Острый приступ глаукомы",
        rows: [
            {
                diag: "Острый приступ глаукомы\nH40.2",
                help: "- Фуросемид 20 мг (2 мл) в/венно\n- Кеторолак 30 мг (1 мл) в/венно",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в кабинет неотложной офтальмологической помощи*"
            },
            {
                diag: "- при повышении САД более чем на 20 мм рт. ст. от привычного",
                help: "См. алгоритм «Гипертоническая болезнь»",
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в кабинет неотложной офтальмологической помощи*",
                links: [
                    { text: "См. алгоритм «Гипертоническая болезнь»", id: "" }
                ]
            }
        ]
    }
];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Офтальмология_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    ОфтальмологияАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Офтальмология",
            note: alg.note,
            pageType: "adult"
        };
    });

    // 2. Кнопки
    ОфтальмологияАлгоритмы.forEach(item => {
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
                undefined,
                item.note
            );
        };
        container.appendChild(btn);
    });
});