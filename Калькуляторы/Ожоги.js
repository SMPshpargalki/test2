document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    const burnData = {
        "0-1": {
            head_front: 9.5, head_back: 9.5, 
            neck_f_r: 0.5, neck_f_l: 0.5, neck_b_r: 0.5, neck_b_l: 0.5,
            chest_f_r: 4, chest_f_l: 4, chest_b_r: 4, chest_b_l: 4, 
            abdomen_up_r: 1.75, abdomen_up_l: 1.75, abdomen_down_r: 1.75, abdomen_down_l: 1.75, 
            lower_back_up_r: 1, lower_back_up_l: 1, lower_back_down_r: 1, lower_back_down_l: 1, 
            perineum: 1, r_butt: 2, l_butt: 2,
            r_sh_up_f: 0.75, r_sh_down_f: 0.75, l_sh_up_f: 0.75, l_sh_down_f: 0.75,
            r_sh_up_b: 0.75, r_sh_down_b: 0.75, l_sh_up_b: 0.75, l_sh_down_b: 0.75,
            r_fa_up_f: 1, r_fa_down_f: 1, l_fa_up_f: 1, l_fa_down_f: 1, 
            r_fa_up_b: 1, r_fa_down_b: 1, l_fa_up_b: 1, l_fa_down_b: 1,
            r_hand_f: 2.5, l_hand_f: 2.5, r_hand_b: 2.5, l_hand_b: 2.5, 
            r_th_up_f: 1.125, r_th_down_f: 1.125, l_th_up_f: 1.125, l_th_down_f: 1.125, 
            r_th_up_b: 1.125, r_th_down_b: 1.125, l_th_up_b: 1.125, l_th_down_b: 1.125,
            r_ca_up_f: 1.75, r_ca_down_f: 1.75, l_ca_up_f: 1.75, l_ca_down_f: 1.75, 
            r_ca_up_b: 1.75, r_ca_down_b: 1.75, l_ca_up_b: 1.75, l_ca_down_b: 1.75,
            r_foot: 2.5, l_foot: 2.5
        },
        "1-4": {
            head_front: 8.5, head_back: 8.5, 
            neck_f_r: 0.5, neck_f_l: 0.5, neck_b_r: 0.5, neck_b_l: 0.5,
            chest_f_r: 4, chest_f_l: 4, chest_b_r: 4, chest_b_l: 4, 
            abdomen_up_r: 1.75, abdomen_up_l: 1.75, abdomen_down_r: 1.75, abdomen_down_l: 1.75, 
            lower_back_up_r: 1, lower_back_up_l: 1, lower_back_down_r: 1, lower_back_down_l: 1, 
            perineum: 1, r_butt: 2, l_butt: 2,
            r_sh_up_f: 0.75, r_sh_down_f: 0.75, l_sh_up_f: 0.75, l_sh_down_f: 0.75,
            r_sh_up_b: 0.75, r_sh_down_b: 0.75, l_sh_up_b: 0.75, l_sh_down_b: 0.75,
            r_fa_up_f: 1, r_fa_down_f: 1, l_fa_up_f: 1, l_fa_down_f: 1, 
            r_fa_up_b: 1, r_fa_down_b: 1, l_fa_up_b: 1, l_fa_down_b: 1,
            r_hand_f: 2.5, l_hand_f: 2.5, r_hand_b: 2.5, l_hand_b: 2.5, 
            r_th_up_f: 1.625, r_th_down_f: 1.625, l_th_up_f: 1.625, l_th_down_f: 1.625, 
            r_th_up_b: 1.625, r_th_down_b: 1.625, l_th_up_b: 1.625, l_th_down_b: 1.625,
            r_ca_up_f: 1.625, r_ca_down_f: 1.625, l_ca_up_f: 1.625, l_ca_down_f: 1.625, 
            r_ca_up_b: 1.625, r_ca_down_b: 1.625, l_ca_up_b: 1.625, l_ca_down_b: 1.625,
            r_foot: 2, l_foot: 2
        },
        "5-9": {
            head_front: 6.5, head_back: 6.5, 
            neck_f_r: 0.5, neck_f_l: 0.5, neck_b_r: 0.5, neck_b_l: 0.5,
            chest_f_r: 4, chest_f_l: 4, chest_b_r: 4, chest_b_l: 4, 
            abdomen_up_r: 1.75, abdomen_up_l: 1.75, abdomen_down_r: 1.75, abdomen_down_l: 1.75, 
            lower_back_up_r: 1, lower_back_up_l: 1, lower_back_down_r: 1, lower_back_down_l: 1, 
            perineum: 1, r_butt: 2, l_butt: 2,
            r_sh_up_f: 0.75, r_sh_down_f: 0.75, l_sh_up_f: 0.75, l_sh_down_f: 0.75,
            r_sh_up_b: 0.75, r_sh_down_b: 0.75, l_sh_up_b: 0.75, l_sh_down_b: 0.75,
            r_fa_up_f: 1, r_fa_down_f: 1, l_fa_up_f: 1, l_fa_down_f: 1, 
            r_fa_up_b: 1, r_fa_down_b: 1, l_fa_up_b: 1, l_fa_down_b: 1,
            r_hand_f: 2.5, l_hand_f: 2.5, r_hand_b: 2.5, l_hand_b: 2.5, 
            r_th_up_f: 2, r_th_down_f: 2, l_th_up_f: 2, l_th_down_f: 2, 
            r_th_up_b: 2, r_th_down_b: 2, l_th_up_b: 2, l_th_down_b: 2,
            r_ca_up_f: 1.75, r_ca_down_f: 1.75, l_ca_up_f: 1.75, l_ca_down_f: 1.75, 
            r_ca_up_b: 1.75, r_ca_down_b: 1.75, l_ca_up_b: 1.75, l_ca_down_b: 1.75,
            r_foot: 2, l_foot: 2
        },
        "10-15": {
            head_front: 4, head_back: 4, 
            neck_f_r: 0.5, neck_f_l: 0.5, neck_b_r: 0.5, neck_b_l: 0.5,
            chest_f_r: 4.5, chest_f_l: 4.5, chest_b_r: 4.5, chest_b_l: 4.5, 
            abdomen_up_r: 2.25, abdomen_up_l: 2.25, abdomen_down_r: 2.25, abdomen_down_l: 2.25, 
            lower_back_up_r: 1, lower_back_up_l: 1, lower_back_down_r: 1, lower_back_down_l: 1, 
            perineum: 1, r_butt: 2, l_butt: 2,
            r_sh_up_f: 0.75, r_sh_down_f: 0.75, l_sh_up_f: 0.75, l_sh_down_f: 0.75,
            r_sh_up_b: 0.75, r_sh_down_b: 0.75, l_sh_up_b: 0.75, l_sh_down_b: 0.75,
            r_fa_up_f: 1, r_fa_down_f: 1, l_fa_up_f: 1, l_fa_down_f: 1, 
            r_fa_up_b: 1, r_fa_down_b: 1, l_fa_up_b: 1, l_fa_down_b: 1,
            r_hand_f: 2, l_hand_f: 2, r_hand_b: 2, l_hand_b: 2, 
            r_th_up_f: 2, r_th_down_f: 2, l_th_up_f: 2, l_th_down_f: 2, 
            r_th_up_b: 2, r_th_down_b: 2, l_th_up_b: 2, l_th_down_b: 2,
            r_ca_up_f: 1.75, r_ca_down_f: 1.75, l_ca_up_f: 1.75, l_ca_down_f: 1.75, 
            r_ca_up_b: 1.75, r_ca_down_b: 1.75, l_ca_up_b: 1.75, l_ca_down_b: 1.75,
            r_foot: 3, l_foot: 3
        },
        "adult": {
            head_front: 3.5, head_back: 3.5, 
            neck_f_r: 0.5, neck_f_l: 0.5, neck_b_r: 0.5, neck_b_l: 0.5,
            chest_f_r: 4.5, chest_f_l: 4.5, chest_b_r: 4.5, chest_b_l: 4.5, 
            abdomen_up_r: 2.25, abdomen_up_l: 2.25, abdomen_down_r: 2.25, abdomen_down_l: 2.25, 
            lower_back_up_r: 1.25, lower_back_up_l: 1.25, lower_back_down_r: 1.25, lower_back_down_l: 1.25, 
            perineum: 1, r_butt: 2, l_butt: 2,
            r_sh_up_f: 0.75, r_sh_down_f: 0.75, l_sh_up_f: 0.75, l_sh_down_f: 0.75,
            r_sh_up_b: 0.75, r_sh_down_b: 0.75, l_sh_up_b: 0.75, l_sh_down_b: 0.75,
            r_fa_up_f: 1, r_fa_down_f: 1, l_fa_up_f: 1, l_fa_down_f: 1, 
            r_fa_up_b: 1, r_fa_down_b: 1, l_fa_up_b: 1, l_fa_down_b: 1,
            r_hand_f: 2, l_hand_f: 2, r_hand_b: 2, l_hand_b: 2, 
            r_th_up_f: 2, r_th_down_f: 2, l_th_up_f: 2, l_th_down_f: 2, 
            r_th_up_b: 2, r_th_down_b: 2, l_th_up_b: 2, l_th_down_b: 2,
            r_ca_up_f: 1.75, r_ca_down_f: 1.75, l_ca_up_f: 1.75, l_ca_down_f: 1.75, 
            r_ca_up_b: 1.75, r_ca_down_b: 1.75, l_ca_up_b: 1.75, l_ca_down_b: 1.75,
            r_foot: 3, l_foot: 3
        }
    };

    const zoneNames = {
        head_front: "Голова спереди", head_back: "Голова сзади",
        neck_f_r: "Шея спереди справа", neck_f_l: "Шея спереди слева", neck_b_r: "Шея сзади справа", neck_b_l: "Шея сзади слева",
        chest_f_r: "Грудная клетка спереди справа", chest_f_l: "Грудная клетка спереди слева", chest_b_r: "Грудная клетка сзади справа", chest_b_l: "Грудная клетка сзади слева",
        abdomen_up_r: "Живот сверху справа", abdomen_up_l: "Живот сверху слева", abdomen_down_r: "Живот снизу справа", abdomen_down_l: "Живот снизу слева",
        lower_back_up_r: "Поясница сверху справа", lower_back_up_l: "Поясница сверху слева", lower_back_down_r: "Поясница снизу справа", lower_back_down_l: "Поясница снизу слева",
        perineum: "Промежность",
        r_sh_up_f: "Правое плечо спереди (верх)", r_sh_down_f: "Правое плечо спереди (низ)", l_sh_up_f: "Левое плечо спереди (верх)", l_sh_down_f: "Левое плечо спереди (низ)",
        r_fa_up_f: "Правое предплечье спереди (верх)", r_fa_down_f: "Правое предплечье спереди (низ)", l_fa_up_f: "Левое предплечье спереди (верх)", l_fa_down_f: "Левое предплечье спереди (низ)",
        r_hand_f: "Правая кисть (ладонь)", l_hand_f: "Левая кисть (ладонь)",
        r_sh_up_b: "Правое плечо сзади (верх)", r_sh_down_b: "Правое плечо сзади (низ)", l_sh_up_b: "Левое плечо сзади (верх)", l_sh_down_b: "Левое плечо сзади (низ)",
        r_fa_up_b: "Правое предплечье сзади (верх)", r_fa_down_b: "Правое предплечье сзади (низ)", l_fa_up_b: "Левое предплечье сзади (верх)", l_fa_down_b: "Левое предплечье сзади (низ)",
        r_hand_b: "Правая кисть (тыл)", l_hand_b: "Левая кисть (тыл)",
        r_th_up_f: "Правое бедро спереди (верх)", r_th_down_f: "Правое бедро спереди (низ)", l_th_up_f: "Левое бедро спереди (верх)", l_th_down_f: "Левое бедро спереди (низ)",
        r_ca_up_f: "Правая голень спереди (верх)", r_ca_down_f: "Правая голень спереди (низ)", l_ca_up_f: "Левая голень спереди (верх)", l_ca_down_f: "Левая голень спереди (низ)",
        r_th_up_b: "Правое бедро сзади (верх)", r_th_down_b: "Правое бедро сзади (низ)", l_th_up_b: "Левое бедро сзади (верх)", l_th_down_b: "Левое бедро сзади (низ)",
        r_ca_up_b: "Правая голень сзади (верх)", r_ca_down_b: "Правая голень сзади (низ)", l_ca_up_b: "Левая голень сзади (верх)", l_ca_down_b: "Левая голень сзади (низ)",
        r_butt: "Правая ягодица", l_butt: "Левая ягодица",
        r_foot: "Правая стопа", l_foot: "Левая стопа"
    };

    if (calculatorsList) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calculator-btn';
        btn.textContent = 'Площадь ожогов';
        
        btn.addEventListener('click', () => {
            
            const contentHtml = `
                <style>
                    .burn-container { display: flex; flex-direction: column; gap: 5px; height: 100%; }
                    .burn-age-select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid var(--panel-border); background: var(--panel-bg); color: var(--text-color); font-size: 15px; font-weight: 500; outline: none; }
                    .burn-view-toggle { display: flex; gap: 10px; margin-top: 5px; }
                    .burn-view-toggle button { flex: 1; padding: 10px; border: none; border-radius: 8px; font-size: 15px; font-weight: bold; background: var(--panel-sub-bg); color: var(--text-color); cursor: pointer; transition: 0.2s; }
                    .burn-view-toggle button.active { background: var(--btn-main); color: #fff; }
                    .burn-svg-wrapper { flex: 1; display: flex; justify-content: center; align-items: stretch; background: var(--panel-sub-bg); border-radius: 12px; padding: 5px; margin-top: 5px; border: 1px solid var(--panel-border); min-height: 0; }
                    .burn-svg-wrapper svg { height: 100%; width: 100%; max-width: 300px; } 
                    .burn-total-box { display: flex; justify-content: space-between; padding: 12px 15px; background: var(--panel-sub-bg); border-radius: 8px; border: 1px solid var(--panel-border); font-size: 18px; font-weight: bold; color: var(--text-color); margin-top: 5px; flex-shrink: 0; }
                    .burn-selected-text { font-size: 13px; color: var(--text-color); line-height: 1.4; white-space: pre-wrap; margin-top: 5px; }
                </style>

                <div class="burn-container">
                    <select class="burn-age-select" id="burn-age">
                        <option value="" disabled selected>Выберите возраст</option>
                        <option value="0-1">От 0 до 1 года</option>
                        <option value="1-4">От 1 года до 4 лет</option>
                        <option value="5-9">От 5 лет до 9 лет</option>
                        <option value="10-15">От 10 лет до 15 лет</option>
                        <option value="adult">15 лет и взрослые</option>
                    </select>

                    <div class="burn-view-toggle" style="display: none;" id="burn-controls">
                        <button type="button" id="btn-front" class="active">Спереди</button>
                        <button type="button" id="btn-back">Сзади</button>
                    </div>

                    <div class="burn-svg-wrapper" id="burn-svg-container" style="display: none;"></div>

                    <div class="burn-total-box" id="burn-total-box" style="display: none;">
                        Общая площадь: <span id="burn-total-val">0</span> %
                    </div>
                    
                    <div class="burn-selected-text" id="burn-selected-list" style="display: none;"></div>
                </div>
            `;

            const initCalculator = () => {
                const ageSelect = document.getElementById('burn-age');
                const controls = document.getElementById('burn-controls');
                const container = document.getElementById('burn-svg-container');
                const totalBox = document.getElementById('burn-total-box');
                const totalEl = document.getElementById('burn-total-val');
                const listEl = document.getElementById('burn-selected-list');
                const btnFront = document.getElementById('btn-front');
                const btnBack = document.getElementById('btn-back');

                let currentView = 'front';
                let selectedZones = new Set();

                function renderSVG() {
                    const ageKey = ageSelect.value;
                    const data = burnData[ageKey];
                    if (!data) return;

                    container.innerHTML = '';
                    const svgNS = "http://www.w3.org/2000/svg";
                    const svg = document.createElementNS(svgNS, "svg");
                    svg.setAttribute("viewBox", "0 0 200 500");
                    
                    const bg = document.createElementNS(svgNS, "ellipse");
                    bg.setAttribute("cx", "100"); bg.setAttribute("cy", "250");
                    bg.setAttribute("rx", "85"); bg.setAttribute("ry", "245");
                    bg.setAttribute("fill", "none"); bg.setAttribute("stroke", "var(--panel-border)");
                    bg.setAttribute("stroke-width", "1"); bg.setAttribute("stroke-dasharray", "4,4");
                    svg.appendChild(bg);

                    let shapes = [];

                    if (currentView === 'front') {
                        shapes = [
                            // Голова и Шея (более реалистичные скругления)
                            { id: "head_front", type: "ellipse", cx: 100, cy: 40, rx: 20, ry: 26 },
                            { id: "neck_f_r", type: "rect", x: 100, y: 66, w: 10, h: 18, rx: 5 },
                            { id: "neck_f_l", type: "rect", x: 90, y: 66, w: 10, h: 18, rx: 5 },
                            
                            // Туловище (с большими радиусами)
                            { id: "chest_f_r", type: "rect", x: 100, y: 84, w: 34, h: 55, rx: 10 },
                            { id: "chest_f_l", type: "rect", x: 66, y: 84, w: 34, h: 55, rx: 10 },
                            
                            { id: "abdomen_up_r", type: "rect", x: 100, y: 139, w: 30, h: 30, rx: 8 },
                            { id: "abdomen_up_l", type: "rect", x: 70, y: 139, w: 30, h: 30, rx: 8 },
                            
                            { id: "abdomen_down_r", type: "rect", x: 100, y: 169, w: 30, h: 30, rx: 8 },
                            { id: "abdomen_down_l", type: "rect", x: 70, y: 169, w: 30, h: 30, rx: 8 },
                            
                            { id: "perineum", type: "ellipse", cx: 100, cy: 204, rx: 8, ry: 10 },
                            
                            // Руки (сделаны в виде капсул)
                            { id: "l_sh_up_f", type: "rect", x: 142, y: 84, w: 16, h: 35, rx: 8 },
                            { id: "l_sh_down_f", type: "rect", x: 142, y: 119, w: 16, h: 35, rx: 8 },
                            { id: "l_fa_up_f", type: "rect", x: 142, y: 154, w: 14, h: 40, rx: 7 },
                            { id: "l_fa_down_f", type: "rect", x: 142, y: 194, w: 14, h: 40, rx: 7 },
                            { id: "l_hand_f", type: "ellipse", cx: 149, cy: 248, rx: 10, ry: 15 },
                            
                            { id: "r_sh_up_f", type: "rect", x: 42, y: 84, w: 16, h: 35, rx: 8 },
                            { id: "r_sh_down_f", type: "rect", x: 42, y: 119, w: 16, h: 35, rx: 8 },
                            { id: "r_fa_up_f", type: "rect", x: 44, y: 154, w: 14, h: 40, rx: 7 },
                            { id: "r_fa_down_f", type: "rect", x: 44, y: 194, w: 14, h: 40, rx: 7 },
                            { id: "r_hand_f", type: "ellipse", cx: 51, cy: 248, rx: 10, ry: 15 },
                            
                            // Ноги (сужены к низу и скруглены)
                            { id: "l_th_up_f", type: "rect", x: 102, y: 214, w: 28, h: 50, rx: 10 },
                            { id: "l_th_down_f", type: "rect", x: 104, y: 264, w: 24, h: 45, rx: 10 },
                            { id: "l_ca_up_f", type: "rect", x: 106, y: 309, w: 20, h: 45, rx: 10 },
                            { id: "l_ca_down_f", type: "rect", x: 106, y: 354, w: 20, h: 45, rx: 10 },
                            { id: "l_foot", type: "ellipse", cx: 115, cy: 415, rx: 15, ry: 12 }, 
                            
                            { id: "r_th_up_f", type: "rect", x: 70, y: 214, w: 28, h: 50, rx: 10 },
                            { id: "r_th_down_f", type: "rect", x: 72, y: 264, w: 24, h: 45, rx: 10 },
                            { id: "r_ca_up_f", type: "rect", x: 74, y: 309, w: 20, h: 45, rx: 10 },
                            { id: "r_ca_down_f", type: "rect", x: 74, y: 354, w: 20, h: 45, rx: 10 },
                            { id: "r_foot", type: "ellipse", cx: 85, cy: 415, rx: 15, ry: 12 } 
                        ];
                    } else {
                        shapes = [
                            { id: "head_back", type: "ellipse", cx: 100, cy: 40, rx: 20, ry: 26 },
                            { id: "neck_b_r", type: "rect", x: 100, y: 66, w: 10, h: 18, rx: 5 },
                            { id: "neck_b_l", type: "rect", x: 90, y: 66, w: 10, h: 18, rx: 5 },
                            
                            { id: "chest_b_r", type: "rect", x: 100, y: 84, w: 34, h: 55, rx: 10 },
                            { id: "chest_b_l", type: "rect", x: 66, y: 84, w: 34, h: 55, rx: 10 },
                            
                            { id: "lower_back_up_r", type: "rect", x: 100, y: 139, w: 30, h: 30, rx: 8 },
                            { id: "lower_back_up_l", type: "rect", x: 70, y: 139, w: 30, h: 30, rx: 8 },
                            
                            { id: "lower_back_down_r", type: "rect", x: 100, y: 169, w: 30, h: 30, rx: 8 },
                            { id: "lower_back_down_l", type: "rect", x: 70, y: 169, w: 30, h: 30, rx: 8 },
                            
                            { id: "l_butt", type: "ellipse", cx: 115, cy: 205, rx: 14, ry: 18 }, 
                            { id: "r_butt", type: "ellipse", cx: 85, cy: 205, rx: 14, ry: 18 },
                            
                            { id: "l_sh_up_b", type: "rect", x: 142, y: 84, w: 16, h: 35, rx: 8 },
                            { id: "l_sh_down_b", type: "rect", x: 142, y: 119, w: 16, h: 35, rx: 8 },
                            { id: "l_fa_up_b", type: "rect", x: 142, y: 154, w: 14, h: 40, rx: 7 },
                            { id: "l_fa_down_b", type: "rect", x: 142, y: 194, w: 14, h: 40, rx: 7 },
                            { id: "l_hand_b", type: "ellipse", cx: 149, cy: 248, rx: 10, ry: 15 },
                            
                            { id: "r_sh_up_b", type: "rect", x: 42, y: 84, w: 16, h: 35, rx: 8 },
                            { id: "r_sh_down_b", type: "rect", x: 42, y: 119, w: 16, h: 35, rx: 8 },
                            { id: "r_fa_up_b", type: "rect", x: 44, y: 154, w: 14, h: 40, rx: 7 },
                            { id: "r_fa_down_b", type: "rect", x: 44, y: 194, w: 14, h: 40, rx: 7 },
                            { id: "r_hand_b", type: "ellipse", cx: 51, cy: 248, rx: 10, ry: 15 },
                            
                            { id: "l_th_up_b", type: "rect", x: 102, y: 214, w: 28, h: 50, rx: 10 },
                            { id: "l_th_down_b", type: "rect", x: 104, y: 264, w: 24, h: 45, rx: 10 },
                            { id: "l_ca_up_b", type: "rect", x: 106, y: 309, w: 20, h: 45, rx: 10 },
                            { id: "l_ca_down_b", type: "rect", x: 106, y: 354, w: 20, h: 45, rx: 10 },
                            { id: "l_foot", type: "ellipse", cx: 115, cy: 415, rx: 15, ry: 12 },
                            
                            { id: "r_th_up_b", type: "rect", x: 70, y: 214, w: 28, h: 50, rx: 10 },
                            { id: "r_th_down_b", type: "rect", x: 72, y: 264, w: 24, h: 45, rx: 10 },
                            { id: "r_ca_up_b", type: "rect", x: 74, y: 309, w: 20, h: 45, rx: 10 },
                            { id: "r_ca_down_b", type: "rect", x: 74, y: 354, w: 20, h: 45, rx: 10 },
                            { id: "r_foot", type: "ellipse", cx: 85, cy: 415, rx: 15, ry: 12 }
                        ];
                    }

                    shapes.forEach(s => {
                        let el;
                        if (s.type === "rect") {
                            el = document.createElementNS(svgNS, "rect");
                            el.setAttribute("x", s.x); el.setAttribute("y", s.y);
                            el.setAttribute("width", s.w); el.setAttribute("height", s.h);
                            el.setAttribute("rx", s.rx || 0); el.setAttribute("ry", s.ry || 0);
                        } else if (s.type === "ellipse") {
                            el = document.createElementNS(svgNS, "ellipse");
                            el.setAttribute("cx", s.cx); el.setAttribute("cy", s.cy);
                            el.setAttribute("rx", s.rx); el.setAttribute("ry", s.ry);
                        }

                        el.setAttribute("stroke", "var(--text-color)");
                        el.setAttribute("stroke-width", "0.8");
                        el.setAttribute("fill", selectedZones.has(s.id) ? "#e63946" : "#d4d4d4");
                        el.style.cursor = "pointer";
                        el.style.transition = "fill 0.2s";

                        el.addEventListener('click', () => {
                            let syncIds = [s.id];
                            if (s.id === 'r_foot') syncIds = ['r_foot'];
                            if (s.id === 'l_foot') syncIds = ['l_foot'];
                            if (s.id.includes('r_hand')) syncIds = ['r_hand_f', 'r_hand_b'];
                            if (s.id.includes('l_hand')) syncIds = ['l_hand_f', 'l_hand_b'];

                            const isCurrentlySelected = selectedZones.has(s.id);

                            syncIds.forEach(id => {
                                if (isCurrentlySelected) {
                                    selectedZones.delete(id);
                                } else {
                                    selectedZones.add(id);
                                }
                            });

                            renderSVG();
                            updateTotal();
                        });

                        svg.appendChild(el);
                    });

                    container.appendChild(svg);
                }

                function updateTotal() {
                    const ageKey = ageSelect.value;
                    if (!ageKey) return;
                    
                    const data = burnData[ageKey];
                    let total = 0;
                    let selectedArray = [];
                    
                    selectedZones.forEach(id => {
                        if (data[id] !== undefined) {
                            total += data[id];
                            selectedArray.push({ id: id, name: zoneNames[id] || id, val: data[id] });
                        }
                    });

                    const order = [
                        "head_front", "head_back", "neck_f_r", "neck_f_l", "neck_b_r", "neck_b_l",
                        "chest_f_r", "chest_f_l", "chest_b_r", "chest_b_l",
                        "abdomen_up_r", "abdomen_up_l", "abdomen_down_r", "abdomen_down_l",
                        "lower_back_up_r", "lower_back_up_l", "lower_back_down_r", "lower_back_down_l",
                        "r_sh_up_f", "r_sh_down_f", "l_sh_up_f", "l_sh_down_f", "r_sh_up_b", "r_sh_down_b", "l_sh_up_b", "l_sh_down_b",
                        "r_fa_up_f", "r_fa_down_f", "l_fa_up_f", "l_fa_down_f", "r_fa_up_b", "r_fa_down_b", "l_fa_up_b", "l_fa_down_b",
                        "r_hand_f", "l_hand_f", "r_hand_b", "l_hand_b",
                        "perineum", "r_butt", "l_butt",
                        "r_th_up_f", "r_th_down_f", "l_th_up_f", "l_th_down_f", "r_th_up_b", "r_th_down_b", "l_th_up_b", "l_th_down_b",
                        "r_ca_up_f", "r_ca_down_f", "l_ca_up_f", "l_ca_down_f", "r_ca_up_b", "r_ca_down_b", "l_ca_up_b", "l_ca_down_b",
                        "r_foot", "l_foot"
                    ];

                    selectedArray.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

                    totalEl.textContent = total.toFixed(1).replace('.0', '');
                    listEl.textContent = selectedArray.length > 0 
                        ? selectedArray.map(item => `${item.name} — ${item.val}%`).join('\n') 
                        : '';
                }

                ageSelect.addEventListener('change', () => {
                    selectedZones.clear();
                    if (ageSelect.value) {
                        controls.style.display = 'flex';
                        container.style.display = 'flex';
                        totalBox.style.display = 'flex';
                        listEl.style.display = 'block';
                        renderSVG();
                        updateTotal();
                    } else {
                        controls.style.display = 'none';
                        container.style.display = 'none';
                        totalBox.style.display = 'none';
                        listEl.style.display = 'none';
                    }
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
            };

            window.openCalculatorPage('Площадь ожогов', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});