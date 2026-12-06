document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    const burnData = {
        "0-1": { head_front: 9.5, head_back: 9.5, neck_front: 1, neck_back: 1, chest_front: 8, chest_back: 8, abdomen: 7, back: 4, r_shoulder_front: 1.5, r_shoulder_back: 1.5, l_shoulder_front: 1.5, l_shoulder_back: 1.5, r_forearm_front: 2, r_forearm_back: 2, l_forearm_front: 2, l_forearm_back: 2, r_hand_front: 1.25, r_hand_back: 1.25, l_hand_front: 1.25, l_hand_back: 1.25, r_thigh_front: 2.25, r_thigh_back: 2.25, l_thigh_front: 2.25, l_thigh_back: 2.25, r_calf_front: 3.5, r_calf_back: 3.5, l_calf_front: 3.5, l_calf_back: 3.5, r_foot: 2.5, l_foot: 2.5, right_butt: 2, left_butt: 2, perineum: 1 },
        "1-4": { head_front: 8.5, head_back: 8.5, neck_front: 1, neck_back: 1, chest_front: 8, chest_back: 8, abdomen: 7, back: 4, r_shoulder_front: 1.5, r_shoulder_back: 1.5, l_shoulder_front: 1.5, l_shoulder_back: 1.5, r_forearm_front: 2, r_forearm_back: 2, l_forearm_front: 2, l_forearm_back: 2, r_hand_front: 1.25, r_hand_back: 1.25, l_hand_front: 1.25, l_hand_back: 1.25, r_thigh_front: 3.25, r_thigh_back: 3.25, l_thigh_front: 3.25, l_thigh_back: 3.25, r_calf_front: 3.25, r_calf_back: 3.25, l_calf_front: 3.25, l_calf_back: 3.25, r_foot: 2, l_foot: 2, right_butt: 2, left_butt: 2, perineum: 1 },
        "5-9": { head_front: 6.5, head_back: 6.5, neck_front: 1, neck_back: 1, chest_front: 8, chest_back: 8, abdomen: 7, back: 4, r_shoulder_front: 1.5, r_shoulder_back: 1.5, l_shoulder_front: 1.5, l_shoulder_back: 1.5, r_forearm_front: 2, r_forearm_back: 2, l_forearm_front: 2, l_forearm_back: 2, r_hand_front: 1.25, r_hand_back: 1.25, l_hand_front: 1.25, l_hand_back: 1.25, r_thigh_front: 4, r_thigh_back: 4, l_thigh_front: 4, l_thigh_back: 4, r_calf_front: 3.5, r_calf_back: 3.5, l_calf_front: 3.5, l_calf_back: 3.5, r_foot: 2, l_foot: 2, right_butt: 2, left_butt: 2, perineum: 1 },
        "10-15": { head_front: 4, head_back: 4, neck_front: 1, neck_back: 1, chest_front: 9, chest_back: 9, abdomen: 9, back: 4, r_shoulder_front: 1.5, r_shoulder_back: 1.5, l_shoulder_front: 1.5, l_shoulder_back: 1.5, r_forearm_front: 2, r_forearm_back: 2, l_forearm_front: 2, l_forearm_back: 2, r_hand_front: 1, r_hand_back: 1, l_hand_front: 1, l_hand_back: 1, r_thigh_front: 4, r_thigh_back: 4, l_thigh_front: 4, l_thigh_back: 4, r_calf_front: 3.5, r_calf_back: 3.5, l_calf_front: 3.5, l_calf_back: 3.5, r_foot: 3, l_foot: 3, right_butt: 2, left_butt: 2, perineum: 1 },
        "adult": { head_front: 3.5, head_back: 3.5, neck_front: 1, neck_back: 1, chest_front: 9, chest_back: 9, abdomen: 9, back: 5, r_shoulder_front: 1.5, r_shoulder_back: 1.5, l_shoulder_front: 1.5, l_shoulder_back: 1.5, r_forearm_front: 2, r_forearm_back: 2, l_forearm_front: 2, l_forearm_back: 2, r_hand_front: 1, r_hand_back: 1, l_hand_front: 1, l_hand_back: 1, r_thigh_front: 4, r_thigh_back: 4, l_thigh_front: 4, l_thigh_back: 4, r_calf_front: 3.5, r_calf_back: 3.5, l_calf_front: 3.5, l_calf_back: 3.5, r_foot: 3, l_foot: 3, right_butt: 2, left_butt: 2, perineum: 1 }
    };

    const zoneNames = {
        head_front: "Голова спереди", head_back: "Голова сзади",
        neck_front: "Шея спереди", neck_back: "Шея сзади",
        chest_front: "Грудная клетка спереди", chest_back: "Грудная клетка сзади",
        abdomen: "Живот", back: "Поясница",
        r_shoulder_front: "Правое плечо спереди", r_shoulder_back: "Правое плечо сзади",
        l_shoulder_front: "Левое плечо спереди", l_shoulder_back: "Левое плечо сзади",
        r_forearm_front: "Правое предплечье спереди", r_forearm_back: "Правое предплечье сзади",
        l_forearm_front: "Левое предплечье спереди", l_forearm_back: "Левое предплечье сзади",
        r_hand_front: "Правая кисть", r_hand_back: "Правая кисть",
        l_hand_front: "Левая кисть", l_hand_back: "Левая кисть",
        r_thigh_front: "Правое бедро спереди", r_thigh_back: "Правое бедро сзади",
        l_thigh_front: "Левое бедро спереди", l_thigh_back: "Левое бедро сзади",
        r_calf_front: "Правая голень спереди", r_calf_back: "Правая голень сзади",
        l_calf_front: "Левая голень спереди", l_calf_back: "Левая голень сзади",
        r_foot: "Правая стопа", l_foot: "Левая стопа",
        right_butt: "Правая ягодица", left_butt: "Левая ягодица",
        perineum: "Промежность"
    };

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Площадь ожогов';
        
        btn.addEventListener('click', () => {
            
            const contentHtml = `
                <style>
                    .burn-container { display: flex; flex-direction: column; gap: 10px; }
                    .burn-title { font-size: 18px !important; font-weight: 800 !important; text-align: center; margin-bottom: 5px; color: var(--text-color); }
                    .burn-age-select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid var(--panel-border); background: var(--panel-bg); color: var(--text-color); font-size: 15px; margin-bottom: 10px; }
                    .burn-view-toggle { display: flex; gap: 10px; margin-bottom: 10px; }
                    .burn-view-toggle button { flex: 1; padding: 10px; border: none; border-radius: 8px; font-size: 15px; font-weight: bold; background: var(--panel-sub-bg); color: var(--text-color); cursor: pointer; transition: 0.2s; }
                    .burn-view-toggle button.active { background: var(--btn-main); color: #fff; }
                    .burn-svg-wrapper { display: flex; justify-content: center; background: var(--panel-sub-bg); border-radius: 12px; padding: 10px; margin-bottom: 10px; border: 1px solid var(--panel-border); }
                    .burn-svg-wrapper svg { max-height: 350px; width: 100%; }
                    .burn-total-box { display: flex; justify-content: space-between; padding: 15px; background: var(--panel-sub-bg); border-radius: 8px; border: 1px solid var(--panel-border); font-size: 18px; font-weight: bold; color: var(--text-color); }
                    .burn-selected-text { font-size: 13px; color: #666; margin-top: 5px; line-height: 1.3; white-space: pre-wrap; }
                    body.dark-theme .burn-selected-text { color: #aaa; }
                </style>

                <div class="burn-container">
                    <div class="burn-title">Площадь ожогов (Правило Уоллеса)</div>
                    
                    <select class="burn-age-select" id="burn-age">
                        <option value="adult">Взрослый (старше 15 лет)</option>
                        <option value="10-15">Ребенок 10-15 лет</option>
                        <option value="5-9">Ребенок 5-9 лет</option>
                        <option value="1-4">Ребенок 1-4 года</option>
                        <option value="0-1">Ребенок до 1 года</option>
                    </select>

                    <div class="burn-view-toggle">
                        <button type="button" id="btn-front" class="active">Спереди</button>
                        <button type="button" id="btn-back">Сзади</button>
                    </div>

                    <div class="burn-svg-wrapper" id="burn-svg-container"></div>

                    <div class="burn-total-box">
                        Общая площадь: <span id="burn-total-val">0</span> %
                    </div>
                    
                    <div class="burn-selected-text" id="burn-selected-list"></div>
                </div>
            `;

            const initCalculator = () => {
                const container = document.getElementById('burn-svg-container');
                const ageSelect = document.getElementById('burn-age');
                const btnFront = document.getElementById('btn-front');
                const btnBack = document.getElementById('btn-back');
                const totalEl = document.getElementById('burn-total-val');
                const listEl = document.getElementById('burn-selected-list');

                let currentView = 'front';
                let selectedZones = new Set();

                function renderSVG() {
                    const ageKey = ageSelect.value;
                    const data = burnData[ageKey];
                    if (!data) return;

                    container.innerHTML = '';
                    
                    const svgNS = "http://www.w3.org/2000/svg";
                    const svg = document.createElementNS(svgNS, "svg");
                    svg.setAttribute("viewBox", "0 0 300 450");

                    // Фоновый круг
                    const bg = document.createElementNS(svgNS, "ellipse");
                    bg.setAttribute("cx", "150");
                    bg.setAttribute("cy", "225");
                    bg.setAttribute("rx", "130");
                    bg.setAttribute("ry", "210");
                    bg.setAttribute("fill", "transparent");
                    bg.setAttribute("stroke", "var(--panel-border)");
                    bg.setAttribute("stroke-width", "2");
                    bg.setAttribute("stroke-dasharray", "5,5");
                    svg.appendChild(bg);

                    let shapes = [];
                    
                    // НОВЫЕ, БОЛЕЕ АККУРАТНЫЕ ПРОПОРЦИИ
                    if (currentView === 'front') {
                        shapes = [
                            { id: "head_front", type: "ellipse", cx: 150, cy: 50, rx: 28, ry: 35 }, // Голова
                            { id: "neck_front", type: "rect", x: 138, y: 80, w: 24, h: 15, rx: 5, ry: 5 }, // Шея
                            { id: "chest_front", type: "rect", x: 105, y: 95, w: 90, h: 80, rx: 15, ry: 15 }, // Грудная
                            { id: "abdomen", type: "rect", x: 115, y: 175, w: 70, h: 65, rx: 10, ry: 10 }, // Живот
                            
                            // Руки
                            { id: "l_shoulder_front", type: "ellipse", cx: 90, cy: 105, rx: 18, ry: 20 }, // Плечо лев
                            { id: "l_forearm_front", type: "rect", x: 78, y: 125, w: 24, h: 80, rx: 10, ry: 10 }, // Предплечье лев
                            { id: "l_hand_front", type: "ellipse", cx: 90, cy: 215, rx: 12, ry: 15 }, // Кисть лев
                            
                            { id: "r_shoulder_front", type: "ellipse", cx: 210, cy: 105, rx: 18, ry: 20 }, // Плечо прав
                            { id: "r_forearm_front", type: "rect", x: 198, y: 125, w: 24, h: 80, rx: 10, ry: 10 }, // Предплечье прав
                            { id: "r_hand_front", type: "ellipse", cx: 210, cy: 215, rx: 12, ry: 15 }, // Кисть прав
                            
                            // Ноги
                            { id: "l_thigh_front", type: "rect", x: 115, y: 240, w: 30, h: 80, rx: 10, ry: 10 }, // Бедро лев
                            { id: "l_calf_front", type: "rect", x: 115, y: 320, w: 30, h: 70, rx: 10, ry: 10 }, // Голень лев
                            { id: "l_foot", type: "ellipse", cx: 130, cy: 400, rx: 12, ry: 10 }, // Стопа лев
                            
                            { id: "r_thigh_front", type: "rect", x: 155, y: 240, w: 30, h: 80, rx: 10, ry: 10 }, // Бедро прав
                            { id: "r_calf_front", type: "rect", x: 155, y: 320, w: 30, h: 70, rx: 10, ry: 10 }, // Голень прав
                            { id: "r_foot", type: "ellipse", cx: 170, cy: 400, rx: 12, ry: 10 } // Стопа прав
                        ];
                    } else {
                        shapes = [
                            { id: "head_back", type: "ellipse", cx: 150, cy: 50, rx: 28, ry: 35 }, // Голова
                            { id: "neck_back", type: "rect", x: 138, y: 80, w: 24, h: 15, rx: 5, ry: 5 }, // Шея
                            { id: "chest_back", type: "rect", x: 105, y: 95, w: 90, h: 80, rx: 15, ry: 15 }, // Спина (верх)
                            { id: "back", type: "rect", x: 115, y: 175, w: 70, h: 65, rx: 10, ry: 10 }, // Поясница
                            
                            // Руки
                            { id: "l_shoulder_back", type: "ellipse", cx: 90, cy: 105, rx: 18, ry: 20 }, // Плечо лев
                            { id: "l_forearm_back", type: "rect", x: 78, y: 125, w: 24, h: 80, rx: 10, ry: 10 }, // Предплечье лев
                            { id: "l_hand_back", type: "ellipse", cx: 90, cy: 215, rx: 12, ry: 15 }, // Кисть лев
                            
                            { id: "r_shoulder_back", type: "ellipse", cx: 210, cy: 105, rx: 18, ry: 20 }, // Плечо прав
                            { id: "r_forearm_back", type: "rect", x: 198, y: 125, w: 24, h: 80, rx: 10, ry: 10 }, // Предплечье прав
                            { id: "r_hand_back", type: "ellipse", cx: 210, cy: 215, rx: 12, ry: 15 }, // Кисть прав
                            
                            // Ноги
                            { id: "l_thigh_back", type: "rect", x: 115, y: 240, w: 30, h: 80, rx: 10, ry: 10 }, // Бедро лев
                            { id: "l_calf_back", type: "rect", x: 115, y: 320, w: 30, h: 70, rx: 10, ry: 10 }, // Голень лев
                            { id: "l_foot", type: "ellipse", cx: 130, cy: 400, rx: 12, ry: 10 }, // Стопа лев
                            
                            { id: "r_thigh_back", type: "rect", x: 155, y: 240, w: 30, h: 80, rx: 10, ry: 10 }, // Бедро прав
                            { id: "r_calf_back", type: "rect", x: 155, y: 320, w: 30, h: 70, rx: 10, ry: 10 }, // Голень прав
                            { id: "r_foot", type: "ellipse", cx: 170, cy: 400, rx: 12, ry: 10 }, // Стопа прав
                            
                            // Ягодицы и промежность (сзади)
                            { id: "right_butt", type: "ellipse", cx: 135, cy: 245, rx: 18, ry: 20 },
                            { id: "left_butt", type: "ellipse", cx: 165, cy: 245, rx: 18, ry: 20 },
                            { id: "perineum", type: "ellipse", cx: 150, cy: 265, rx: 8, ry: 10 }
                        ];
                    }

                    shapes.forEach(s => {
                        let el;
                        if (s.type === "rect") {
                            el = document.createElementNS(svgNS, "rect");
                            el.setAttribute("x", s.x);
                            el.setAttribute("y", s.y);
                            el.setAttribute("width", s.w);
                            el.setAttribute("height", s.h);
                            el.setAttribute("rx", s.rx || 0);
                            el.setAttribute("ry", s.ry || 0);
                        } else if (s.type === "ellipse") {
                            el = document.createElementNS(svgNS, "ellipse");
                            el.setAttribute("cx", s.cx);
                            el.setAttribute("cy", s.cy);
                            el.setAttribute("rx", s.rx);
                            el.setAttribute("ry", s.ry);
                        }

                        el.setAttribute("stroke", "#888");
                        el.setAttribute("stroke-width", "1");
                        el.setAttribute("fill", selectedZones.has(s.id) ? "#e63946" : "#d4d4d4");
                        el.style.cursor = "pointer";
                        el.style.transition = "fill 0.2s";

                        el.addEventListener('click', () => {
                            if (selectedZones.has(s.id)) {
                                selectedZones.delete(s.id);
                            } else {
                                selectedZones.add(s.id);
                            }
                            renderSVG();
                            updateTotal();
                        });

                        svg.appendChild(el);
                    });

                    container.appendChild(svg);
                }

                function updateTotal() {
                    const ageKey = ageSelect.value;
                    const data = burnData[ageKey];
                    let total = 0;
                    let selectedNames = [];

                    selectedZones.forEach(id => {
                        if (data[id]) {
                            total += data[id];
                            selectedNames.push(`${zoneNames[id] || id} (${data[id]}%)`);
                        }
                    });

                    totalEl.textContent = total.toFixed(1).replace('.0', '');
                    listEl.textContent = selectedNames.length > 0 ? selectedNames.join("\n") : "Зоны не выбраны";
                }

                ageSelect.addEventListener('change', () => {
                    selectedZones.clear();
                    renderSVG();
                    updateTotal();
                });

                btnFront.addEventListener('click', () => {
                    currentView = 'front';
                    btnFront.classList.add('active');
                    btnBack.classList.remove('active');
                    renderSVG();
                });

                btnBack.addEventListener('click', () => {
                    currentView = 'back';
                    btnBack.classList.add('active');
                    btnFront.classList.remove('active');
                    renderSVG();
                });

                renderSVG();
                updateTotal();
            };

            window.openCalculatorPage('Площадь ожогов', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});