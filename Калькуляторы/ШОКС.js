document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // Данные калькулятора ШОКС
    const shoxData = [
        {label:"Одышка", options:[{text:"нет", value:0},{text:"при нагрузке", value:1},{text:"в покое", value:2}]},
        {label:"Изменился ли за последнюю неделю вес", options:[{text:"нет", value:0},{text:"увеличился", value:1}]},
        {label:"Жалобы на перебои в работе сердца", options:[{text:"нет", value:0},{text:"есть", value:1}]},
        {label:"В каком положении находится в постели", options:[{text:"горизонтальном", value:0},{text:"с приподнятым головным концом (2+ подушки)", value:1},{text:"с приподнятым головным концом (2+ подушки) плюс просыпается от удушья", value:2},{text:"сидя", value:3}]},
        {label:"Набухшие шейные вены", options:[{text:"нет", value:0},{text:"лежа", value:1},{text:"стоя", value:2}]},
        {label:"Хрипы в легких", options:[{text:"Нет", value:0},{text:"нижние отделы (до 1/3)", value:1},{text:"до лопаток (до 2/3)", value:2},{text:"над всей поверхностью легких", value:3}]},
        {label:"Наличие ритма галопа", options:[{text:"нет", value:0},{text:"есть", value:1}]},
        {label:"Печень", options:[{text:"не увеличена", value:0},{text:"увеличена до 5 см", value:1},{text:"увеличена более 5 см", value:2}]},
        {label:"Отеки", options:[{text:"нет", value:0},{text:"пастозность", value:1},{text:"отеки", value:2},{text:"анасарка", value:3}]},
        {label:"Уровень САД", options:[{text:">120", value:0},{text:"100–120", value:1},{text:"<100", value:2}]}
    ];

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Шкала ШОКС';
        
        btn.addEventListener('click', () => {
            
            // 1. Формируем HTML-каркас (используя классы вашего style.css)
            const contentHtml = `
                <div class="calc-container">
                    <div class="calc-title">Шкала оценки клинического состояния (ШОКС)</div>
                    <div class="calc-rows-wrapper" id="shox-rows-container"></div>
                    
                    <div class="calc-total-box">
                        Сумма баллов: <span class="calc-total-value" id="shox-total-val">0</span>
                    </div>
                    
                    <div class="calc-result-box" id="shox-result-box" style="display: none; text-align: center; font-weight: bold; font-size: 19px;">
                        <!-- Результат -->
                    </div>
                </div>
            `;

            // 2. Логика инициализации
            const initCalculator = () => {
                const container = document.getElementById('shox-rows-container');
                const totalEl = document.getElementById('shox-total-val');
                const resultBox = document.getElementById('shox-result-box');
                
                container.innerHTML = '';

                shoxData.forEach((item, index) => {
                    const row = document.createElement('div');
                    row.className = 'calc-row-item';

                    const label = document.createElement('span');
                    label.className = 'calc-label';
                    label.textContent = item.label;

                    const selectWrapper = document.createElement('div');
                    selectWrapper.className = 'calc-select-wrapper';

                    const select = document.createElement('select');
                    select.className = 'calc-select';
                    select.id = `shox-select-${index}`;
                    
                    // Добавляем пустую опцию для удобства
                    select.innerHTML = `<option value="0">Выберите...</option>` +
                        item.options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");

                    const score = document.createElement('span');
                    score.className = 'calc-score';
                    score.id = `shox-score-${index}`;
                    score.textContent = "0";

                    selectWrapper.appendChild(select);

                    // Логика пересчета
                    select.addEventListener('change', () => {
                        const currentVal = parseInt(select.value) || 0;
                        score.textContent = currentVal;
                        
                        // Считаем сумму
                        let total = 0;
                        shoxData.forEach((_, i) => {
                            const s = document.getElementById(`shox-select-${i}`);
                            total += parseInt(s.value) || 0;
                        });
                        
                        totalEl.textContent = total;

                        // Выводим интерпретацию
                        resultBox.style.display = 'block';
                        let info = "";
                        let color = "";
                        
                        if (total <= 3) { info = "I ФК по NYHA"; color = "#4CAF50"; } // Зеленый
                        else if (total <= 6) { info = "II ФК по NYHA"; color = "#FF9800"; } // Оранжевый
                        else if (total <= 9) { info = "III ФК по NYHA"; color = "#F44336"; } // Красный
                        else { info = "IV ФК по NYHA"; color = "#B71C1C"; } // Темно-красный
                        
                        resultBox.textContent = info;
                        resultBox.style.color = color;
                    });

                    row.appendChild(label);
                    row.appendChild(selectWrapper);
                    row.appendChild(score);
                    container.appendChild(row);
                });
            };

            // 3. Открываем страницу калькулятора
            window.openCalculatorPage('Шкала ШОКС', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});