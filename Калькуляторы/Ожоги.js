document.addEventListener('DOMContentLoaded', () => {
    const calculatorsList = document.getElementById('calculators-list');

    // ==========================================
    // ДАННЫЕ: возрастные группы, зоны и проценты
    // Третий элемент — уникальный ключ части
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
                    .burn-zones-col { flex: 1; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; margin-top: 5px; }
                    .burn-region { position: relative; background: var(--panel-sub-bg); border: 1px solid var(--panel-border); border-radius: 8px; }
                    .burn-region-head { display: flex; justify-content: space-between; align-items: center; padding: 9px 10px; gap: 6px; }
                    .burn-region-name { font-size: 14px; font-weight: bold; color: var(--text-color); }
                    .burn-region-sum { font-size: 12px; color: var(--text-color); opacity: 0.7; margin-left: 4px; }
                    .burn-select-btn { background: var(--btn-main); color: #fff; border: none; border-radius: 6px; padding: 6px 10px; font-size: 13px; font-weight: bold; white-space: nowrap; cursor: pointer; }
                    .burn-panel { position: absolute; left: 6px; right: 6px; top: 100%; z-index: 20; background: var(--panel-bg); border: 1px solid var(--panel-border); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.25); padding: 6px; max-height: 40vh; overflow-y: auto; }
                    .burn-check { display: block; padding: 7px 4px; border-bottom: 1px solid var(--panel-border); font-size: 13.5px; color: var(--text-color); cursor: pointer; }
                    .burn-check:last-of-type { border-bottom: none; }
                    .burn-ok { display: block; width: 100%; margin-top: 6px; background: var(--btn-main); color: #fff; border: none; border-radius: 6px; padding: 9px; font-size: 14px; font-weight: bold; cursor: pointer; }
                    .burn-total-box { display: flex; justify-content: space-between; align-items: center; padding: 12px 15px; background: var(--panel-sub-bg); border-radius: 8px; border: 1px solid var(--panel-border); font-size: 18px; font-weight: bold; color: var(--text-color); margin-top: 5px; flex-shrink: 0; }
                    .burn-reset-btn { margin-top: 5px; padding: 10px; border: none; border-radius: 8px; font-size: 14px; font-weight: bold; background: var(--panel-sub-bg); color: var(--text-color); cursor: pointer; flex-shrink: 0; }
                    .burn-selected-text { font-size: 13px; color: var(--text-color); line-height: 1.5; margin-top: 5px; white-space: pre-wrap; overflow-y: auto; flex-shrink: 0; max-height: 30vh; }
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

                    <div class="burn-zones-col" id="burn-zones-col" style="display: none;"></div>

                    <div class="burn-total-box" id="burn-total-box" style="display: none;">
                        Общая площадь: <span id="burn-total-val">0</span> %
                    </div>

                    <div class="burn-selected-text" id="burn-selected-list" style="display: none;"></div>

                    <button type="button" class="burn-reset-btn" id="burn-reset-btn" style="display: none;">Сбросить выбор</button>
                </div>
            `;

            const initCalculator = () => {
                const ageSelect = document.getElementById('burn-age');
                const zonesCol = document.getElementById('burn-zones-col');
                const totalBox = document.getElementById('burn-total-box');
                const totalEl = document.getElementById('burn-total-val');
                const listEl = document.getElementById('burn-selected-list');
                const resetBtn = document.getElementById('burn-reset-btn');

                let selectedZones = new Set(); // хранит УНИКАЛЬНЫЕ ключи частей

                function getData() {
                    return BURN_DATA.find(g => g.id === ageSelect.value) || null;
                }

                function fmt(v) {
                    return (Math.round(v * 100) / 100).toString().replace('.', ',');
                }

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
                                const part = cb.dataset.part; // уникальный ключ, например l_sh_f
                                if (cb.checked) selectedZones.add(part);
                                else selectedZones.delete(part);
                                updateTotal();
                                // обновить сумму в заголовке зоны
                                const selNow = parts.filter(p => selectedZones.has(p[2]));
                                const sumNow = selNow.reduce((s, p) => s + p[1], 0);
                                const sumSpan = wrap.querySelector('.burn-region-sum');
                                if (sumNow > 0) {
                                    if (sumSpan) sumSpan.textContent = '(' + fmt(sumNow) + '%)';
                                    else wrap.querySelector('.burn-region-name').insertAdjacentHTML('beforeend', ' <span class="burn-region-sum">(' + fmt(sumNow) + '%)</span>');
                                } else if (sumSpan) {
                                    sumSpan.remove();
                                }
                            });
                        });

                        wrap.querySelector('.burn-ok').addEventListener('click', () => {
                            panel.style.display = 'none';
                        });

                        zonesCol.appendChild(wrap);
                    });
                }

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
                    zonesCol.style.display = show ? 'flex' : 'none';
                    totalBox.style.display = show ? 'flex' : 'none';
                    listEl.style.display = show ? 'block' : 'none';
                    resetBtn.style.display = show ? 'block' : 'none';
                }

                ageSelect.addEventListener('change', () => {
                    selectedZones.clear();
                    if (ageSelect.value) {
                        showCalc(true);
                        renderZones();
                        updateTotal();
                    } else {
                        showCalc(false);
                        zonesCol.innerHTML = '';
                        listEl.textContent = '';
                        totalEl.textContent = '0';
                    }
                });

                resetBtn.addEventListener('click', () => {
                    selectedZones.clear();
                    renderZones();
                    updateTotal();
                });
            };

            window.openCalculatorPage('Площадь ожогов', contentHtml, initCalculator);
        });

        calculatorsList.appendChild(btn);
    }
});
