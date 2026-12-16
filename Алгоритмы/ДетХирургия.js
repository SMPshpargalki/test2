const ДетХирургияАлгоритмы = [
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
    const container = document.getElementById("Детская_Хирургия_Алгоритмы"); 
    
    if (!container) return;

    ДетХирургияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;
        
        btn.onclick = () => {
            // Передаем тип 'child', чтобы при возврате назад открывался список детских алгоритмов.
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Хирургия",
                "child",
                item.note
            );
        };
        
        container.appendChild(btn);
    });
});