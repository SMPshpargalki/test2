document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    const shoxData = [
        {label:"Одышка", options:[{text:"Нет", value:0},{text:"При нагрузке", value:1},{text:"В покое", value:2}]},
        {label:"Изменился ли за неделю вес", options:[{text:"Нет", value:0},{text:"Увеличился", value:1}]},
        {label:"Перебои в работе сердца", options:[{text:"Нет", value:0},{text:"Есть", value:1}]},
        {label:"Положение в постели", options:[{text:"Горизонтальное", value:0},{text:"2+ подушки", value:1},{text:"2+ подушки + удушье", value:2},{text:"Сидя", value:3}]},
        {label:"Набухшие шейные вены", options:[{text:"Нет", value:0},{text:"Лежа", value:1},{text:"Стоя", value:2}]},
        {label:"Хрипы в легких", options:[{text:"Нет", value:0},{text:"До 1/3", value:1},{text:"До 2/3", value:2},{text:"Везде", value:3}]},
        {label:"Ритм галопа", options:[{text:"Нет", value:0},{text:"Есть", value:1}]},
        {label:"Печень", options:[{text:"Не увеличена", value:0},{text:"До 5 см", value:1},{text:"Более 5 см", value:2}]},
        {label:"Отеки", options:[{text:"Нет", value:0},{text:"Пастозность", value:1},{text:"Отеки", value:2},{text:"Анасарка", value:3}]},
        {label:"Уровень САД", options:[{text:">120", value:0},{text:"100–120", value:1},{text:"<100", value:2}]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала ШОКС';
        
        btn.addEventListener('click', () => {
            
            const contentHtml = `
                <style>
                    /* Жесткие стили для вписывания в экран без скролла */
                    .shox-container {
                        display: flex;
                        flex-direction: column;
                        height: calc(100vh - 120px); /* Вычитаем высоту шапки и отступов */
                        padding: 5px 10px !important;
                        box-sizing: border-box;
                        justify-content: space-between;
                        overflow: hidden;
                    }
                    .shox-title {
                        font-size: 15px !important;
                        margin: 0 0 5px 0 !important;
                        text-align: center;
                        font-weight: 700;
                    }
                    .shox-rows {
                        display: flex;
                        flex-direction: column;
                        gap: 4px !important;
                        flex-grow: 1;
                        justify-content: space-evenly;
                    }
                    .shox-row {
                        display: grid !important;
                        grid-template-columns: 1fr 135px 20px !important;
                        align-items: center;
                        padding: 4px 8px !important;
                        gap: 5px !important;
                        background: var(--panel-sub-bg);
                        border: 1px solid var(--panel-border);
                        border-radius: 6px;
                    }
                    .shox-label {
                        font-size: 13px !important;
                        line-height: 1.1 !important;
                        font-weight: 500;
                    }
                    .shox-select {
                        width: 100% !important;
                        padding: 4px 20px 4px 6px !important;
                        font-size: 12px !important;
                        height: 26px !important;
                        border-radius: 4px !important;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        overflow: hidden;
                        border: 1px solid var(--panel-border);
                        background-color: var(--panel-bg);
                        color: var(--text-color);
                        appearance: none;
                        -webkit-appearance: none;
                        background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23222222%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
                        background-repeat: no-repeat;
                        background-position: right 6px center;
                        background-size: 7px;
                    }
                    .shox-score {
                        font-size: 15px !important;
                        font-weight: 800;
                        text-align: right;
                    }
                    .shox-total {
                        display: flex !important;
                        justify-content: space-between;
                        padding: 8px 12px !important;
                        font-size: 15px !important;
                        margin-top: 5px !important;
                        flex-shrink: 0;
                    }
                    .shox-total-val {
                        font-size: 18px !important;
                    }
                    .shox-result {
                        padding: 8px !important;
                        font-size: 16px !important;
                        margin-top: 4px !important;
                        flex-shrink: 0;
                        text-align: center;
                        font-weight: bold;
                        border-radius: 6px;
                        border: 1px solid var(--panel-border);
                        background: var(--panel-sub-bg);
                    }
                </style>

                <div class="shox-container">
                    <div class="shox-title">Шкала оценки клинического состояния (ШОКС)</div>
                    
                    <div class="shox-rows" id="shox-rows-container"></div>
                    
                    <div>
                        <div class="calc-total-box shox-total">
                            Сумма баллов: <span class="calc-total-value shox-total-val" id="shox-total-val">0</span>
                        </div>
                        
                        <div class="shox-result" id="shox-result-box" style="display: none;">
                            <!-- Результат -->
                        </div>
                    </div>
                </div>
            `;

            const initCalculator = () => {
                const container = document.getElementById('shox-rows-container');
                const totalEl = document.getElementById('shox-total-val');
                const resultBox = document.getElementById('shox-result-box');
                
                container.innerHTML = '';

                shoxData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'shox-row';

                    const label = document.createElement('span');
                    label.className = 'shox-label';
                    label.textContent = item.label;

                    const select = document.createElement('select');
                    select.className = 'shox-select';
                    select.id = `shox-select-${index}`;
                    
                    // Вставляем option
                    select.innerHTML = `<option value="0">Выберите...</option>` +
                        item.options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'shox-score';
                    score.id = `shox-score-${index}`;
                    score.textContent = "0";

                    row.appendChild(label);
                    row.appendChild(select);
                    row.appendChild(score);
                    container.appendChild(row);

                    select.addEventListener('change', () => {
                        const currentVal = parseInt(select.value) || 0;
                        score.textContent = currentVal;
                        
                        let total = 0;
                        shoxData.forEach((_, i) => {
                            const s = document.getElementById(`shox-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;

                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";
                        
                        if (total <= 3) { info = "I ФК по NYHA"; color = "#4CAF50"; }
                        else if (total <= 6) { info = "II ФК по NYHA"; color = "#FF9800"; }
                        else if (total <= 9) { info = "III ФК по NYHA"; color = "#F44336"; }
                        else { info = "IV ФК по NYHA"; color = "#B71C1C"; }
                        
                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    });
                });
            };

            window.openCalculatorPage('Шкала ШОКС', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});