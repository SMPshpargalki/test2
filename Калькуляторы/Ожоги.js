<!-- ====== КАЛЬКУЛЯТОР ОЖОГОВ: вставить целиком перед </body> ====== -->

<style>
    .burn-calc-btn{display:block;width:100%;max-width:480px;margin:8px auto;padding:12px;background:#1565c0;color:#fff;border:none;border-radius:8px;font-size:16px;font-weight:bold;}
    #burnCalcPage{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:#f2f2f2;z-index:9999;overflow-y:auto;}
    .burn-header{position:sticky;top:0;background:#fff;padding:10px;display:flex;align-items:center;gap:12px;box-shadow:0 1px 4px rgba(0,0,0,.25);z-index:30;}
    .burn-back{background:#d32f2f;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-size:16px;font-weight:bold;}
    .burn-title{font-size:18px;font-weight:bold;}
    .burn-body{padding:12px;max-width:480px;margin:0 auto;}
    .burn-age-row{margin-bottom:8px;}
    .burn-age-row select{width:100%;padding:10px;font-size:16px;border-radius:8px;border:1px solid #999;background:#fff;}
    .burn-region{position:relative;margin:10px 0;background:#fff;border:1px solid #ddd;border-radius:8px;}
    .burn-region-head{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;font-weight:bold;font-size:16px;}
    .burn-select-btn{background:#e3f0fd;color:#1565c0;border:1px solid #1565c0;border-radius:6px;padding:6px 12px;font-size:14px;white-space:nowrap;}
    .burn-panel{position:absolute;left:8px;right:8px;top:100%;z-index:20;background:#fff;border:1px solid #999;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.25);padding:8px;max-height:45vh;overflow-y:auto;}
    .burn-check{display:block;padding:7px 4px;border-bottom:1px solid #eee;font-size:15px;}
    .burn-ok{display:block;width:100%;margin-top:8px;background:#2e7d32;color:#fff;border:none;border-radius:6px;padding:10px;font-size:15px;font-weight:bold;}
    .burn-res-group{background:#fff;border:1px solid #ddd;border-radius:8px;padding:10px 12px;margin:10px 0;}
    .burn-res-item{padding:2px 0 2px 10px;font-size:15px;}
    .burn-res-sum{padding-top:4px;font-size:14px;color:#555;}
    .burn-total{margin-top:14px;background:#1565c0;color:#fff;border-radius:8px;padding:14px;text-align:center;font-size:18px;}
    .burn-total b{font-size:24px;}
    .burn-reset{display:block;width:100%;margin-top:10px;background:#757575;color:#fff;border:none;border-radius:8px;padding:10px;font-size:15px;}
</style>

<div id="burnCalcPage">
    <div class="burn-header">
        <button class="burn-back" onclick="closeBurnCalc()">Назад</button>
        <div class="burn-title">Калькулятор ожогов</div>
    </div>
    <div class="burn-body">
        <div class="burn-age-row">
            <select id="burnAgeSelect" onchange="burnOnAge()"><option value="">— выберите возраст —</option></select>
        </div>
        <div id="burnRegions"></div>
        <div id="burnResult"></div>
    </div>
</div>

<script>
(function () {
    "use strict";

    /* Данные: по каждой возрастной группе — зоны и проценты */
    const BURN_DATA = [
        {
            id: "0-1", label: "От 0 до 1 года",
            groups: [
                { name: "Голова", parts: [["голова спереди", 9.5], ["голова сзади", 9.5], ["шея спереди", 1], ["шея сзади", 1]] },
                { name: "Туловище", parts: [["грудная клетка спереди", 8], ["грудная клетка сзади", 8], ["живот", 7], ["поясница", 4], ["промежность", 1], ["левая ягодица", 2], ["правая ягодица", 2]] },
                { name: "Левая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Правая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Левая нога", parts: [["бедро спереди", 2.25], ["бедро сзади", 2.25], ["голень спереди", 3.5], ["голень сзади", 3.5], ["стопа", 2.5]] },
                { name: "Правая нога", parts: [["бедро спереди", 2.25], ["бедро сзади", 2.25], ["голень спереди", 3.5], ["голень сзади", 3.5], ["стопа", 2.5]] }
            ]
        },
        {
            id: "1-4", label: "От 1 года до 4 лет",
            groups: [
                { name: "Голова", parts: [["голова спереди", 8.5], ["голова сзади", 8.5], ["шея спереди", 1], ["шея сзади", 1]] },
                { name: "Туловище", parts: [["грудная клетка спереди", 8], ["грудная клетка сзади", 8], ["живот", 7], ["поясница", 4], ["промежность", 1], ["левая ягодица", 2], ["правая ягодица", 2]] },
                { name: "Левая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Правая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Левая нога", parts: [["бедро спереди", 3.25], ["бедро сзади", 3.25], ["голень спереди", 3.25], ["голень сзади", 3.25], ["стопа", 2]] },
                { name: "Правая нога", parts: [["бедро спереди", 3.25], ["бедро сзади", 3.25], ["голень спереди", 3.25], ["голень сзади", 3.25], ["стопа", 2]] }
            ]
        },
        {
            id: "5-9", label: "От 5 до 9 лет",
            groups: [
                { name: "Голова", parts: [["голова спереди", 6.5], ["голова сзади", 6.5], ["шея спереди", 1], ["шея сзади", 1]] },
                { name: "Туловище", parts: [["грудная клетка спереди", 8], ["грудная клетка сзади", 8], ["живот", 7], ["поясница", 4], ["промежность", 1], ["левая ягодица", 2], ["правая ягодица", 2]] },
                { name: "Левая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Правая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1.25], ["кисть тыл", 1.25]] },
                { name: "Левая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 3.5], ["голень сзади", 3.5], ["стопа", 2]] },
                { name: "Правая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 3.5], ["голень сзади", 3.5], ["стопа", 2]] }
            ]
        },
        {
            id: "10-15", label: "От 10 до 15 лет",
            groups: [
                { name: "Голова", parts: [["голова спереди", 4], ["голова сзади", 4], ["шея спереди", 1], ["шея сзади", 1]] },
                { name: "Туловище", parts: [["грудная клетка спереди", 9], ["грудная клетка сзади", 9], ["живот", 9], ["поясница", 4], ["промежность", 1], ["левая ягодица", 2], ["правая ягодица", 2]] },
                { name: "Левая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1], ["кисть тыл", 1]] },
                { name: "Правая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1], ["кисть тыл", 1]] },
                { name: "Левая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 4], ["голень сзади", 4], ["стопа", 2]] },
                { name: "Правая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 4], ["голень сзади", 4], ["стопа", 2]] }
            ]
        },
        {
            id: "15+", label: "От 15 лет и взрослые",
            groups: [
                { name: "Голова", parts: [["голова спереди", 3.5], ["голова сзади", 3.5], ["шея спереди", 1], ["шея сзади", 1]] },
                { name: "Туловище", parts: [["грудная клетка спереди", 9], ["грудная клетка сзади", 9], ["живот", 9], ["поясница", 5], ["промежность", 1], ["левая ягодица", 2], ["правая ягодица", 2]] },
                { name: "Левая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1], ["кисть тыл", 1]] },
                { name: "Правая рука", parts: [["плечо спереди", 1.5], ["плечо сзади", 1.5], ["предплечье спереди", 2], ["предплечье сзади", 2], ["кисть ладонь", 1], ["кисть тыл", 1]] },
                { name: "Левая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 4], ["голень сзади", 4], ["стопа", 2]] },
                { name: "Правая нога", parts: [["бедро спереди", 4], ["бедро сзади", 4], ["голень спереди", 4], ["голень сзади", 4], ["стопа", 2]] }
            ]
        }
    ];

    let burnAge = null;   // выбранная возрастная группа
    let burnSel = {};     // { индекс группы: [индексы выбранных частей] }

    function fmtBurn(v) {
        return (Math.round(v * 1000) / 1000).toString().replace(".", ",");
    }

    function burnSelHas(gi, pi) {
        return (burnSel[gi] || []).indexOf(pi) !== -1;
    }

    function burnCloseAllPanels() {
        document.querySelectorAll(".burn-panel").forEach(function (p) { p.style.display = "none"; });
    }

    window.openBurnCalc = function () {
        document.getElementById("burnCalcPage").style.display = "block";
        burnResetAll();
    };

    window.closeBurnCalc = function () {
        document.getElementById("burnCalcPage").style.display = "none";
    };

    function burnResetAll() {
        burnAge = null;
        burnSel = {};
        const sel = document.getElementById("burnAgeSelect");
        if (!sel.options.length) {
            BURN_DATA.forEach(function (g) {
                const o = document.createElement("option");
                o.value = g.id;
                o.textContent = g.label;
                sel.appendChild(o);
            });
        }
        sel.value = "";
        document.getElementById("burnRegions").innerHTML = "";
        document.getElementById("burnResult").innerHTML = "";
    }

    window.burnOnAge = function () {
        const sel = document.getElementById("burnAgeSelect");
        burnAge = BURN_DATA.find(function (g) { return g.id === sel.value; }) || null;
        burnSel = {};
        renderBurnRegions();
        renderBurnResult();
    };

    function renderBurnRegions() {
        const c = document.getElementById("burnRegions");
        c.innerHTML = "";
        if (!burnAge) return;
        burnAge.groups.forEach(function (g, gi) {
            const wrap = document.createElement("div");
            wrap.className = "burn-region";
            wrap.innerHTML =
                '<div class="burn-region-head"><span>' + g.name + "</span>" +
                '<button class="burn-select-btn" onclick="burnTogglePanel(' + gi + ')">Выбрать ▾</button></div>' +
                '<div class="burn-panel" id="burnPanel' + gi + '" style="display:none">' +
                g.parts.map(function (p, pi) {
                    return '<label class="burn-check"><input type="checkbox" data-p="' + pi + '" ' +
                        (burnSelHas(gi, pi) ? "checked" : "") + "> " + p[0] + " — " + fmtBurn(p[1]) + "%</label>";
                }).join("") +
                '<button class="burn-ok" onclick="burnApply(' + gi + ')">ОК</button></div>';
            c.appendChild(wrap);
        });
    }

    window.burnTogglePanel = function (gi) {
        const panel = document.getElementById("burnPanel" + gi);
        const wasOpen = panel.style.display !== "none";
        burnCloseAllPanels();
        if (!wasOpen) panel.style.display = "block";
    };

    window.burnApply = function (gi) {
        const panel = document.getElementById("burnPanel" + gi);
        burnSel[gi] = [];
        panel.querySelectorAll('input[type="checkbox"]').forEach(function (b) {
            if (b.checked) burnSel[gi].push(Number(b.dataset.p));
        });
        panel.style.display = "none";
        renderBurnResult();
    };

    function renderBurnResult() {
        const res = document.getElementById("burnResult");
        if (!burnAge) { res.innerHTML = ""; return; }
        let total = 0;
        let hasAny = false;
        let html = "";
        burnAge.groups.forEach(function (g, gi) {
            const selIdx = burnSel[gi] || [];
            if (!selIdx.length) return;
            hasAny = true;
            let gsum = 0;
            let lines = "";
            selIdx.forEach(function (pi) {
                lines += '<div class="burn-res-item">— ' + g.parts[pi][0] + " — " + fmtBurn(g.parts[pi][1]) + "%</div>";
                gsum += g.parts[pi][1];
            });
            total += gsum;
            html += '<div class="burn-res-group"><b>' + g.name + ":</b>" + lines +
                '<div class="burn-res-sum">Итого по зоне: ' + fmtBurn(gsum) + "%</div></div>";
        });
        html += hasAny
            ? '<div class="burn-total">Общая площадь ожога:<br><b>' + fmtBurn(total) + "%</b></div>" +
              '<button class="burn-reset" onclick="burnResetSel()">Сбросить</button>'
            : '<div style="text-align:center;color:#777;padding:14px 0;">Отметьте пораженные участки выше</div>';
        res.innerHTML = html;
    }

    window.burnResetSel = function () {
        burnSel = {};
        renderBurnRegions();
        renderBurnResult();
    };
})();
</script>

<!-- ====== КОНЕЦ КАЛЬКУЛЯТОРА ОЖОГОВ ====== -->
