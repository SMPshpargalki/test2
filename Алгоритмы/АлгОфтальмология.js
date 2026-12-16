const ОфтальмологияАлгоритмы = [
    {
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
                taktika: "1. Медицинская эвакуация в больницу\n2. При отказе от медицинской эвакуации – рекомендовать обратиться в кабинет неотложной офтальмологической помощи*"
            }
        ]
    }
];

// Логика создания зеленых кнопок
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Офтальмология_Алгоритмы"); 
    
    if (!container) return;

    ОфтальмологияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;
        
        btn.onclick = () => {
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Офтальмология",
                undefined,
                item.note
            );
        };
        
        container.appendChild(btn);
    });
});