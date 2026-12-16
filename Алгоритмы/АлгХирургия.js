const ХирургияАлгоритмы = [
    {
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
                taktika: ""
            }
        ]
    }
];

// Логика создания зеленых кнопок
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Хирургия_Алгоритмы"); 
    
    if (!container) return;

    ХирургияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;
        
        btn.onclick = () => {
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Хирургия",
                undefined,
                item.note
            );
        };
        
        container.appendChild(btn);
    });
});