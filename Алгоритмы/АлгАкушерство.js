const АкушерствоАлгоритмы = [
    {
        id: "АлгАкушерство01",
        title: "Прерывание беременности в сроке до 22 недель",
        rows: [
            {
                diag: "Прерывание беременности в сроке до 22 недель",
                help: "• Не требует лечения на этапе оказания скорой медицинской помощи",
                taktika: "1. Медицинская эвакуация в больницу (13)\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в ЖК (35)"
            },
            {
                diag: "- при кровотечении",
                help: "• Катетеризация вены или внутрикостный доступ\n- Транексамовая кислота 1000 мг (20 мл) в/венно",
                taktika: "1. Медицинская эвакуация в больницу (13)\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в ЖК (35)"
            },
            {
                diag: "- при САД < 90 мм рт. ст., шоке",
                help: "См. алгоритм «Геморрагический шок, травматический шок»",
                taktika: "",
                links: [
                    { text: "См. алгоритм «Геморрагический шок, травматический шок»", id: "АлгАнестезиология05" }
                ]
            }
        ]
    },

{
    id: "АлгАкушерство02",
    title: "Эндометрит после аборта",
    rows: [
        {
            diag: "- при температуре тела > 38°C",
            help: "- Кеторолак 30 мг (1 мл) или Кетопрофен 100 мг (2 мл) в/венно или в/мышечно",
            taktika: "1. Медицинская эвакуация в больницу (13)\n2. При отказе от медицинской эвакуации –рекомендовать обратиться в ЖК (35)"
        }
    ]
}

];

// =========================================================
// Логика: реестр + кнопки (как в Терапии)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Акушерство_и_гинекология_Алгоритмы");
    if (!container) return;

    // 1. Реестр алгоритмов (дописываем в общий window.__algRegistry)
    window.__algRegistry = window.__algRegistry || {};
    АкушерствоАлгоритмы.forEach(alg => {
        if (!alg.id) return;
        window.__algRegistry[alg.id] = {
            title: alg.title,
            rows: alg.rows,
            nosology: "Акушерство и гинекология",
            note: alg.note,
            pageType: "adult"
        };
    });

    // 2. Кнопки
    АкушерствоАлгоритмы.forEach(item => {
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
                "Акушерство и гинекология",
                undefined,
                item.note
            );
        };
        container.appendChild(btn);
    });
});