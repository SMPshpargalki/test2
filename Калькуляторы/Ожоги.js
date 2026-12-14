document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // ==========================================
    // ДАННЫЕ: возрастные группы, зоны и проценты
    // ==========================================
    const BURN_DATA = [
        {
            id: "0-1", label: "От 0 до 1 года",
            groups: {
                "Голова": [["голова спереди", 9.5, "head_f"], ["голова сзади", 9.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 2.25, "l_th_f"], ["бедро сзади", 2.25, "l_th_b"], ["голень спереди", 3.5, "l_ca_f"], ["голень сзади", 3.5, "l_ca_b"], ["стопа", 2.5, "l_foot"]],
                "Правая нога": [["бедро спереди", 2.25, "r_th_f"], ["бедро сзади", 2.25, "r_th_b"], ["голень спереди", 3.5, "r_ca_f"], ["голень сзади", 3.5, "r_ca_b"], ["стопа", 2.5, "r_foot"]]
            }
        },
        {
            id: "1-4", label: "От 1 года до 4 лет",
            groups: {
                "Голова": [["голова спереди", 8.5, "head_f"], ["голова сзади", 8.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 3.25, "l_th_f"], ["бедро сзади", 3.25, "l_th_b"], ["голень спереди", 3.25, "l_ca_f"], ["голень сзади", 3.25, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 3.25, "r_th_f"], ["бедро сзади", 3.25, "r_th_b"], ["голень спереди", 3.25, "r_ca_f"], ["голень сзади", 3.25, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "5-9", label: "От 5 лет до 9 лет",
            groups: {
                "Голова": [["голова спереди", 6.5, "head_f"], ["голова сзади", 6.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 8, "chest_f"], ["грудная клетка сзади", 8, "chest_b"], ["живот", 7, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1.25, "l_hand_f"], ["кисть тыл", 1.25, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1.25, "r_hand_f"], ["кисть тыл", 1.25, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 3.5, "l_ca_f"], ["голень сзади", 3.5, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 3.5, "r_ca_f"], ["голень сзади", 3.5, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "10-15", label: "От 10 до 15 лет",
            groups: {
                "Голова": [["голова спереди", 4, "head_f"], ["голова сзади", 4, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 9, "chest_f"], ["грудная клетка сзади", 9, "chest_b"], ["живот", 9, "abdomen"], ["поясница", 4, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1, "l_hand_f"], ["кисть тыл", 1, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1, "r_hand_f"], ["кисть тыл", 1, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 4, "l_ca_f"], ["голень сзади", 4, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 4, "r_ca_f"], ["голень сзади", 4, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        },
        {
            id: "adult", label: "От 15 лет и взрослые",
            groups: {
                "Голова": [["голова спереди", 3.5, "head_f"], ["голова сзади", 3.5, "head_b"], ["шея спереди", 1, "neck_f"], ["шея сзади", 1, "neck_b"]],
                "Туловище": [["грудная клетка спереди", 9, "chest_f"], ["грудная клетка сзади", 9, "chest_b"], ["живот", 9, "abdomen"], ["поясница", 5, "lower_back"], ["промежность", 1, "perineum"], ["левая ягодица", 2, "butt_l"], ["правая ягодица", 2, "butt_r"]],
                "Левая рука": [["плечо спереди", 1.5, "l_sh_f"], ["плечо сзади", 1.5, "l_sh_b"], ["предплечье спереди", 2, "l_fa_f"], ["предплечье сзади", 2, "l_fa_b"], ["кисть ладонь", 1, "l_hand_f"], ["кисть тыл", 1, "l_hand_b"]],
                "Правая рука": [["плечо спереди", 1.5, "r_sh_f"], ["плечо сзади", 1.5, "r_sh_b"], ["предплечье спереди", 2, "r_fa_f"], ["предплечье сзади", 2, "r_fa_b"], ["кисть ладонь", 1, "r_hand_f"], ["кисть тыл", 1, "r_hand_b"]],
                "Левая нога": [["бедро спереди", 4, "l_th_f"], ["бедро сзади", 4, "l_th_b"], ["голень спереди", 4, "l_ca_f"], ["голень сзади", 4, "l_ca_b"], ["стопа", 2, "l_foot"]],
                "Правая нога": [["бедро спереди", 4, "r_th_f"], ["бедро сзади", 4, "r_th_b"], ["голень спереди", 4, "r_ca_f"], ["голень сзади", 4, "r_ca_b"], ["стопа", 2, "r_foot"]]
            }
        }
    ];

    const GROUP_ORDER = ["Голова", "Туловище", "Левая рука", "Правая рука", "Левая нога", "Правая нога"];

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
                    .burn-main-area { display: flex; gap: 8px; margin-top: 5px; min-height: 0; flex: 1; }
                    .burn-zones-col { flex: 1; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; }
                    .burn-svg-col { flex: 1; display: flex; flex-direction: column; min-height: 0; }
                    .burn-svg-wrapper { flex: 1; display: flex; justify-content: center; align-items: stretch; background: var(--panel-sub-bg); border-radius: 12px; padding: 5px; border: 1px solid var(--panel-border); min-height: 0; }
                    .burn-svg-wrapper svg { height: 100%; width: 100%; max-width: 220px; }
                    .burn-region { position: relative; background: var(--panel-sub-bg); border: 1px solid var(--panel-border); border-radius: 8px; }
                    .burn-region-head { display: flex; justify-content: space-between; align-items: center; padding: 9px 10px; gap: 6px; }
                    .burn-region-name { font-size: 14px; font-weight: bold; color: var(--text-color); }
                    .burn-region-sum { font-size: 12px; color: var(--text-color); opacity: 0.7; margin-left: 4px; }
                    .burn-select-btn { background: var(--btn-main); color: #fff; border: none; border-radius: 6px; padding: 6px 10px; font-size: 13px; font-weight: bold; white-space: nowrap; cursor: pointer; }
                    .burn-panel { position: absolute; left: 6px; right: 6px; top: 100%; z-index: 20; background: var(--panel-bg); border: 1px solid var(--panel-border); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.25); padding: 6px; max-height: 40vh; overflow-y: auto; }
                    .burn-check { display: block; padding: 7px 4px; border-bottom: 1px solid var(--panel-border); font-size: 13.5px; color: var(--text-color); cursor: pointer; }
                    .burn-ok { display: block; width: 100%; margin-top: 6px; background: var(--btn-main); color: #fff; border: none; border-radius: 6px; padding: 9px; font-size: 14px; font-weight: bold; cursor: pointer; }
                    .burn-total-box { display: flex; justify-content: space-between; align-items: center; padding: 12px 15px; background: var(--panel-sub-bg); border-radius: 8px; border: 1px solid var(--panel-border); font-size: 18px; font-weight: bold; color: var(--text-color); margin-top: 5px; flex-shrink: 0; }
                    .burn-reset-btn { margin-top: 5px; padding: 10px; border: none; border-radius: 8px; font-size: 14px; font-weight: bold; background: var(--panel-sub-bg); color: var(--text-color); cursor: pointer; flex-shrink: 0; }
                    .burn-selected-text { font-size: 13px; color: var(--text-color); line-height: 1.5; margin-top: 5px; white-space: pre-wrap; overflow-y: auto; }
                </style>

                <div class="burn-container">
                    <select class="burn-age-select" id="burn-age">
                        <option value="" disabled selected>Выберите возраст</option>
                        <option value="0-1">От 0 до 1 года</option>
                        <option value="1-4">От 1 года до 4 лет</option>
                        <option value="5-9">От 5 лет до 9 лет</option>
                        <option value="10-15">От 10 до 15 лет</option>
                        <option value="adult">От 15 лет и взрослые</option>
                    </select>

                    <div class="burn-view-toggle" style="display: none;" id="burn-controls">
                        <button type="button" id="btn-front" class="active">Спереди</button>
                        <button type="button" id="btn-back">Сзади</button>
                    </div>

                    <div class="burn-main-area" id="burn-main-area" style="display: none;">
                        <div class="burn-zones-col" id="burn-zones-col"></div>
                        <div class="burn-svg-col">
                            <div class="burn-svg-wrapper" id="burn-svg-container"></div>
                        </div>
                    </div>

                    <div class="burn-total-box" id="burn-total-box" style="display: none;">
                        Общая площадь: <span id="burn-total-val">0</span> %
                    </div>

                    <div class="burn-selected-text" id="burn-selected-list" style="display: none;"></div>

                    <button type="button" class="burn-reset-btn" id="burn-reset-btn" style="display: none;">Сбросить выбор</button>
                </div>
            `;

            const initCalculator = () => {
                const ageSelect = document.getElementById('burn-age');
                const controls = document.getElementById('burn-controls');
                const mainArea = document.getElementById('burn-main-area');
                const zonesCol = document.getElementById('burn-zones-col');
                const container = document.getElementById('burn-svg-container');
                const totalBox = document.getElementById('burn-total-box');
                const totalEl = document.getElementById('burn-total-val');
                const listEl = document.getElementById('burn-selected-list');
                const resetBtn = document.getElementById('burn-reset-btn');
                const btnFront = document.getElementById('btn-front');
                const btnBack = document.getElementById('btn-back');

                let currentView = 'front';
                let selectedZones = new Set();
                const svgNS = "http://www.w3.org/2000/svg";

                function getData() {
                    return BURN_DATA.find(g => g.id === ageSelect.value) || null;
                }

                function fmt(v) {
                    return (Math.round(v * 100) / 100).toString().replace('.', ',');
                }

                function toggleZone(part) {
                    if (selectedZones.has(part)) selectedZones.delete(part);
                    else selectedZones.add(part);
                    renderSVG();
                    renderZones();
                    updateTotal();
                }

                // ---------- Схема тела ----------
                function buildShapes(view) {
                    if (view === 'front') {
                        return [
                            { part: "head_f", type: "ellipse", cx: 100, cy: 40, rx: 22, ry: 28 },
                            { part: "neck_f", type: "rect", x: 90, y: 70, w: 10, h: 20, rx: 2 },
                            { part: "neck_f", type: "rect", x: 100, y: 70, w: 10, h: 20, rx: 2 },
                            { part: "chest_f", type: "rect", x: 68, y: 90, w: 32, h: 50, rx: 4 },
                            { part: "chest_f", type: "rect", x: 100, y: 90, w: 32, h: 50, rx: 4 },
                            { part: "abdomen", type: "rect", x: 72, y: 140, w: 56, h: 60, rx: 4 },
                            { part: "perineum", type: "ellipse", cx: 100, cy: 205, rx: 8, ry: 10 },
                            { part: "l_sh_f", type: "rect", x: 140, y: 90, w: 16, h: 60, rx: 4 },
                            { part: "l_fa_f", type: "rect", x: 140, y: 150, w: 14, h: 80, rx: 4 },
                            { part: "l_hand_f", type: "ellipse", cx: 147, cy: 245, rx: 10, ry: 15 },
                            { part: "r_sh_f", type: "rect", x: 44, y: 90, w: 16, h: 60, rx: 4 },
                            { part: "r_fa_f", type: "rect", x: 46, y: 150, w: 14, h: 80, rx: 4 },
                            { part: "r_hand_f", type: "ellipse", cx: 53, cy: 245, rx: 10, ry: 15 },
                            { part: "l_th_f", type: "rect", x: 104, y: 215, w: 26, h: 90, rx: 5 },
                            { part: "l_ca_f", type: "rect", x: 106, y: 305, w: 22, h: 90, rx: 5 },
                            { part: "l_foot", type: "ellipse", cx: 115, cy: 415, rx: 15, ry: 12 },
                            { part: "r_th_f", type: "rect", x: 70, y: 215, w: 26, h: 90, rx: 5 },
                            { part: "r_ca_f", type: "rect", x: 72, y: 305, w: 22, h: 90, rx: 5 },
                            { part: "r_foot", type: "ellipse", cx: 85, cy: 415, rx: 15, ry: 12 }
                        ];
                    }
                    return [
                        { part: "head_b", type: "ellipse", cx: 100, cy: 40, rx: 22, ry: 28 },
                        { part: "neck_b", type: "rect", x: 90, y: 70, w: 10, h: 20, rx: 2 },
                        { part: "neck_b", type: "rect", x: 100, y: 70, w: 10, h: 20, rx: 2 },
                        { part: "chest_b", type: "rect", x: 68, y: 90, w: 32, h: 50, rx: 4 },
                        { part: "chest_b", type: "rect", x: 100, y: 90, w: 32, h: 50, rx: 4 },
                        { part: "lower_back", type: "rect", x: 72, y: 140, w: 56, h: 60, rx: 4 },
                        { part: "butt_l", type: "ellipse", cx: 115, cy: 205, rx: 15, ry: 18 },
                        { part: "butt_r", type: "ellipse", cx: 85, cy: 205, rx: 15, ry: 18 },
                        { part: "l_sh_b", type: "rect", x: 140, y: 90, w: 16, h: 60, rx: 4 },
                        { part: "l_fa_b", type: "rect", x: 140, y: 150, w: 14, h: 80, rx: 4 },
                        { part: "l_hand_b", type: "ellipse", cx: 147, cy: 245, rx: 10, ry: 15 },
                        { part: "r_sh_b", type: "rect", x: 44, y: 90, w: 16, h: 60, rx: 4 },
                        { part: "r_fa_b", type: "rect", x: 46, y: 150, w: 14, h: 80, rx: 4 },
                        { part: "r_hand_b", type: "ellipse", cx: 53, cy: 245, rx: 10, ry: 15 },
                        { part: "l_th_b", type: "rect", x: 104, y: 215, w: 26, h: 90, rx: 5 },
                        { part: "l_ca_b", type: "rect", x: 106, y: 305, w: 22, h: 90, rx: 5 },
                        { part: "l_foot", type: "ellipse", cx: 115, cy: 415, rx: 15, ry: 12 },
                        { part: "r_th_b", type: "rect", x: 70, y: 215, w: 26, h: 90, rx: 5 },
                        { part: "r_ca_b", type: "rect", x: 72, y: 305, w: 22, h: 90, rx: 5 },
                        { part: "r_foot", type: "ellipse", cx: 85, cy: 415, rx: 15, ry: 12 }
                    ];
                }

                function renderSVG() {
                    container.innerHTML = '';
                    const svg = document.createElementNS(svgNS, "svg");
                    svg.setAttribute("viewBox", "0 0 200 500");

                    const bg = document.createElementNS(svgNS, "ellipse");
                    bg.setAttribute("cx", "100"); bg.setAttribute("cy", "250");
                    bg.setAttribute("rx", "85"); bg.setAttribute("ry", "245");
                    bg.setAttribute("fill", "none"); bg.setAttribute("stroke", "var(--panel-border)");
                    bg.setAttribute("stroke-width", "1"); bg.setAttribute("stroke-dasharray", "4,4");
                    svg.appendChild(bg);

                    buildShapes(currentView).forEach(s => {
                        let el;
                        if (s.type === "rect") {
                            el = document.createElementNS(svgNS, "rect");
                            el.setAttribute("x", s.x); el.setAttribute("y", s.y);
                            el.setAttribute("width", s.w); el.setAttribute("height", s.h);
                            el.setAttribute("rx", s.rx || 0); el.setAttribute("ry", s.ry || 0);
                        } else {
                            el = document.createElementNS(svgNS, "ellipse");
                            el.setAttribute("cx", s.cx); el.setAttribute("cy", s.cy);
                            el.setAttribute("rx", s.rx); el.setAttribute("ry", s.ry);
                        }
                        el.setAttribute("stroke", "var(--text-color)");
                        el.setAttribute("stroke-width", "0.8");
                        el.setAttribute("fill", selectedZones.has(s.part) ? "#e63946" : "#d4d4d4");
                        el.style.cursor = "pointer";
                        el.style.transition = "fill 0.2s";
                        el.addEventListener('click', () => toggleZone(s.part));
                        svg.appendChild(el);
                    });

                    container.appendChild(svg);
                }

                // ---------- Колонка зон с селектами ----------
                function closeAllPanels(except) {
                    zonesCol.querySelectorAll('.burn-panel').forEach(p => {
                        if (p !== except) p.style.display = 'none';
                    });
                }

                function renderZones() {
                    const data = getData();
                    if (!data) return;
                    zonesCol.innerHTML = '';

                    GROUP_ORDER.forEach(gName => {
                        const parts = data.groups[gName];
                        const wrap = document.createElement('div');
                        wrap.className = 'burn-region';

                        const selectedParts = parts.filter(p => selectedZones.has(p[2]));
                        const gsum = selectedParts.reduce((s, p) => s + p[1], 0);

                        wrap.innerHTML =
                            '<div class="burn-region-head">' +
                                '<span class="burn-region-name">' + gName +
                                (gsum > 0 ? ' <span class="burn-region-sum">(' + fmt(gsum) + '%)</span>' : '') + '</span>' +
                                '<button type="button" class="burn-select-btn">Выбрать ▾</button>' +
                            '</div>' +
                            '<div class="burn-panel" style="display:none">' +
                                parts.map(p =>
                                    '<label class="burn-check"><input type="checkbox" data-part="' + p[2] + '" ' +
                                    (selectedZones.has(p[2]) ? 'checked' : '') + '> ' + p[0] + ' — ' + fmt(p[1]) + '%</label>'
                                ).join('') +
                                '<button type="button" class="burn-ok">ОК</button>' +
                            '</div>';

                        const headBtn = wrap.querySelector('.burn-select-btn');
                        const panel = wrap.querySelector('.burn-panel');
                        headBtn.addEventListener('click', () => {
                            const wasOpen = panel.style.display !== 'none';
                            closeAllPanels(panel);
                            panel.style.display = wasOpen ? 'none' : 'block';
                        });

                        wrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                            cb.addEventListener('change', () => {
                                const part = cb.dataset.part;
                                if (cb.checked) selectedZones.add(part);
                                else selectedZones.delete(part);
                                renderSVG();
                                renderZones();
                                updateTotal();
                            });
                        });

                        wrap.querySelector('.burn-ok').addEventListener('click', () => {
                            panel.style.display = 'none';
                        });

                        zonesCol.appendChild(wrap);
                    });
                }

                // ---------- Итоги ----------
                function updateTotal() {
                    const data = getData();
                    if (!data) return;

                    let total = 0;
                    let lines = '';

                    GROUP_ORDER.forEach(gName => {
                        const parts = data.groups[gName];
                        const sel = parts.filter(p => selectedZones.has(p[2]));
                        if (!sel.length) return;
                        const gsum = sel.reduce((s, p) => s + p[1], 0);
                        total += gsum;
                        lines += gName + ' (' + fmt(gsum) + '%):\n';
                        sel.forEach(p => { lines += '  — ' + p[0] + ' — ' + fmt(p[1]) + '%\n'; });
                    });

                    totalEl.textContent = fmt(Math.round(total * 100) / 100);
                    listEl.textContent = lines;
                }

                function showCalc(show) {
                    controls.style.display = show ? 'flex' : 'none';
                    mainArea.style.display = show ? 'flex' : 'none';
                    totalBox.style.display = show ? 'flex' : 'none';
                    listEl.style.display = show ? 'block' : 'none';
                    resetBtn.style.display = show ? 'block' : 'none';
                }

                ageSelect.addEventListener('change', () => {
                    selectedZones.clear();
                    currentView = 'front';
                    btnFront.classList.add('active');
                    btnBack.classList.remove('active');
                    if (ageSelect.value) {
                        showCalc(true);
                        renderZones();
                        renderSVG();
                        updateTotal();
                    } else {
                        showCalc(false);
                        zonesCol.innerHTML = '';
                        container.innerHTML = '';
                        listEl.textContent = '';
                        totalEl.textContent = '0';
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

                resetBtn.addEventListener('click', () => {
                    selectedZones.clear();
                    renderZones();
                    renderSVG();
                    updateTotal();
                });
            };

            window.openCalculatorPage('Площадь ожогов', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
