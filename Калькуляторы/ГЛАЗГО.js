document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные шкалы Глазго
    const gcsData = [
        {label: "Открывание глаз", options: [{ text: "Произвольное", score: 4 }, { text: "На речевую команду", score: 3 }, { text: "На болевое раздражение", score: 2 }, { text: "Отсутствует", score: 1 }]},
        {label: "Наилучший речевой ответ", options: [{ text: "Ориентирован и контактен", score: 5 }, { text: "Бессвязная речь, спутанность", score: 4 }, { text: "Отдельные слова", score: 3 }, { text: "Нечленораздельные звуки", score: 2 }, { text: "Отсутствует", score: 1 }]},
        {label: "Наилучший двигательный ответ", options: [{ text: "Выполнение команды", score: 6 }, { text: "Локализация боли", score: 5 }, { text: "Отдёргивание конечности на боль", score: 4 }, { text: "Патологическое сгибание", score: 3 }, { text: "Патологическое разгибание", score: 2 }, { text: "Нет ответа", score: 1 }]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала комы Глазго (GCS)';
        
        btn.addEventListener('click', () => {
            
            // HTML-каркас с компактными стилями
            const contentHtml = `
                <style>
                    .gcs-container {
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        gap: 8px !important;
                    }
                    .gcs-title {
                        font-size: 16px !important;
                        font-weight: 800 !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        line-height: 1.2;
                        color: var(--text-color);
                    }
                    .gcs-list {
                        display: flex;
                        flex-direction: column;
                        gap: 8px !important;
                    }
                    .gcs-row {
                        display: grid !important;
                        grid-template-columns: 1fr auto auto !important;
                        align-items: center;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                        padding: 8px 10px !important;
                        gap: 10px !important;
                    }
                    .gcs-label {
                        font-size: 13px !important;
                        line-height: 1.2 !important;
                        font-weight: 500 !important;
                        color: var(--text-color);
                    }
                    .gcs-select-wrap {
                        width: 160px !important; /* Чуть шире, так как текст длинный */
                        flex-shrink: 0;
                    }
                    .gcs-select {
                        width: 100% !important;
                        padding: 4px 20px 4px 6px !important;
                        font-size: 12px !important;
                        height: 30px !important;
                        border-radius: 4px;
                        border: 1px solid var(--panel-border);
                        background-color: var(--panel-bg);
                        color: var(--text-color);
                        appearance: none;
                        -webkit-appearance: none;
                        background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23222222%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
                        background-repeat: no-repeat;
                        background-position: right 6px center;
                        background-size: 7px;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        overflow: hidden;
                    }
                    .gcs-score {
                        font-size: 18px !important;
                        font-weight: 800;
                        width: 20px;
                        text-align: right;
                        color: var(--text-color);
                    }
                    .gcs-total {
                        padding: 12px 15px !important;
                        font-size: 17px !important;
                        margin-top: 4px !important;
                        font-weight: bold;
                    }
                    .gcs-result {
                        padding: 12px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                        text-align: center;
                        font-weight: bold;
                        border-radius: 6px;
                        border: 1px solid var(--panel-border);
                        background: var(--panel-sub-bg);
                        color: var(--text-color);
                    }
                </style>

                <div class="gcs-container">
                    <div class="gcs-title">Шкала комы Глазго (GCS)</div>
                    
                    <div class="gcs-list" id="gcs-rows-container"></div>
                    
                    <div class="calc-total-box gcs-total">
                        Сумма баллов: <span id="gcs-total-val">0</span>
                    </div>
                    
                    <div class="gcs-result" id="gcs-result-box" style="display: none;">
                        <!-- Результат -->
                    </div>
                </div>
            `;

            // Логика инициализации
            const initCalculator = () => {
                const container = document.getElementById('gcs-rows-container');
                const totalEl = document.getElementById('gcs-total-val');
                const resultBox = document.getElementById('gcs-result-box');
                
                container.innerHTML = '';

                gcsData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'gcs-row';

                    const label = document.createElement('span');
                    label.className = 'gcs-label';
                    label.textContent = item.label;

                    const selectWrap = document.createElement('div');
                    selectWrap.className = 'gcs-select-wrap';

                    const select = document.createElement('select');
                    select.className = 'gcs-select';
                    select.id = `gcs-select-${index}`;
                    
                    // Добавляем пустой пункт
                    select.innerHTML = `<option value="0">—</option>` +
                        item.options.map(o => `<option value="${o.score}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'gcs-score';
                    score.id = `gcs-score-${index}`;
                    score.textContent = "0";

                    selectWrap.appendChild(select);
                    row.appendChild(label);
                    row.appendChild(selectWrap);
                    row.appendChild(score);
                    container.appendChild(row);

                    // Обработчик изменения
                    select.addEventListener('change', () => {
                        const currentVal = parseInt(select.value) || 0;
                        score.textContent = currentVal;
                        
                        // Считаем сумму
                        let total = 0;
                        gcsData.forEach((_, i) => {
                            const s = document.getElementById(`gcs-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;

                        // Интерпретация
                        if (total > 0) { // Показываем результат только если хотя бы что-то выбрано
                            resultBox.style.display = 'block';
                            let info = "";
                            let color = "";
                            
                            if (total === 15) { info = "Сознание ясное"; color = "#4CAF50"; }
                            else if (total >= 13) { info = "Оглушение"; color = "#8BC34A"; }
                            else if (total >= 9) { info = "Сопор"; color = "#FF9800"; }
                            else if (total >= 3) { info = "Кома"; color = "#F44336"; }
                            
                            resultBox.textContent = info;
                            resultBox.style.color = color;
                        } else {
                            resultBox.style.display = 'none';
                        }
                    });
                });
            };

            // Открываем страницу калькулятора
            window.openCalculatorPage('Шкала комы Глазго', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});