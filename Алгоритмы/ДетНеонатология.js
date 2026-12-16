const ДетНеонатологияАлгоритмы = [
    {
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

// Логика создания зеленых кнопок
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("Неонатология_Алгоритмы"); 
    
    if (!container) return;

    ДетНеонатологияАлгоритмы.forEach(item => {
        const btn = document.createElement("button");
        btn.className = "template-btn"; // Используем зеленый стиль
        btn.textContent = item.title;
        
        btn.onclick = () => {
            // Передаем тип 'child', чтобы при возврате назад открывался список детских алгоритмов.
            // Пятый аргумент — примечание под таблицей (если задано в item.note)
            window.openAlgorithmPage(
                item.title,
                item.rows,
                "Неонатология",
                "child",
                item.note
            );
        };
        
        container.appendChild(btn);
    });
});