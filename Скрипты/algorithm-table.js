// =========================================================
// Общая функция: оборачивает фрагменты из row.links в <span class="alg-ref">
// =========================================================
window.__prepareAlgRows = function(rows) {
    return (rows || []).map(row => {
        if (!row.links || !row.links.length) return row;

        const wrap = (text) => {
            if (!text) return text;
            let result = text;
            // Ссылки с пустым id пропускаем — они не должны становиться кликабельными
            const sorted = row.links
                .filter(link => link.id && link.id.trim() !== '')
                .sort((a, b) => b.text.length - a.text.length);
            sorted.forEach(link => {
                const escaped = link.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const re = new RegExp(escaped, 'g');
                result = result.replace(
                    re,
                    `<span class="alg-ref" data-alg-ref="${link.id}">${link.text}</span>`
                );
            });
            return result;
        };

        return {
            ...row,
            help: wrap(row.help),
            taktika: wrap(row.taktika),
            diag: wrap(row.diag)
        };
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const algorithmRenderContainer = document.getElementById('algorithm-render-container');

    function renderAlgorithmTable(title, rows, note) {
        if (!algorithmRenderContainer) return;

        let html = `<h2 class="algorithm-page-title">${title}</h2>`;
        html += `
            <div class="algorithm-zoom-stage" id="algorithm-zoom-stage">
                <div class="algorithm-zoom-inner" id="algorithm-zoom-inner">
                    <div class="algorithm-scroll-wrapper">
                        <table class="algorithm-table">
                            <thead>
                                <tr>
                                    <th class="sticky-col">Диагнозы</th>
                                    <th class="slidable-head">
                                        <div class="slide-header-text" id="active-header-text">Объем медицинской помощи</div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
        `;
        (rows || []).forEach((row) => {
            html += `
                <tr>
                    <td class="sticky-col">${(row.diag || '').replace(/\n/g, '<br>')}</td>
                    <td class="slidable-cell">
                        <div class="swipe-container">
                            <div class="slide-content active-slide" data-slide="0">
                                ${(row.help || '').replace(/\n/g, '<br>')}
                            </div>
                            <div class="slide-content" data-slide="1">
                                ${(row.taktika || '').replace(/\n/g, '<br>')}
                            </div>
                        </div>
                    </td>
                </tr>
            `;
        });
        html += `</tbody></table>`;
        if (note) {
            html += `<div class="algorithm-note" id="algorithm-note" style="display: none;">${note.replace(/\n/g, '<br>')}</div>`;
        }
        html += `
                    </div>
                </div>
            </div>
            <div class="swipe-indicator-container">
                <div class="swipe-dot active"></div>
                <div class="swipe-dot"></div>
            </div>`;

        algorithmRenderContainer.innerHTML = html;

        const stage = algorithmRenderContainer.querySelector('#algorithm-zoom-stage');
        const inner = algorithmRenderContainer.querySelector('#algorithm-zoom-inner');
        const headerText = algorithmRenderContainer.querySelector('#active-header-text');
        const dots = algorithmRenderContainer.querySelectorAll('.swipe-dot');
        const slideContents = algorithmRenderContainer.querySelectorAll('.slide-content');
        const scrollWrapper = algorithmRenderContainer.querySelector('.algorithm-scroll-wrapper');
        const noteEl = algorithmRenderContainer.querySelector('#algorithm-note');

        // ---- Состояние зума ----
        let scale = 1;
        const MIN_SCALE = 1;
        const MAX_SCALE = 3;
        let pinchStartDist = 0;
        let pinchStartScale = 1;
        let pinchStartCenter = { x: 0, y: 0 };
        let pinchStartScroll = { x: 0, y: 0 };
        let isPanning = false;
        let panStartX = 0, panStartY = 0;
        let panStartScrollTop = 0, panStartScrollLeft = 0;

        let touchStartX = 0;
        let touchStartY = 0;

        function applyTransform() {
            inner.style.transform = `scale(${scale})`;
        }

        function resetZoom() {
            scale = 1;
            inner.style.transform = '';
            inner.scrollTop = 0;
            inner.scrollLeft = 0;
        }

        // ---- Note (появление в конце прокрутки) ----
        if (noteEl) {
            let noteShown = false;
            const checkNoteVisibility = () => {
                if (noteShown) return;
                const fitsWithoutScroll = scrollWrapper.scrollHeight <= scrollWrapper.clientHeight + 1;
                const atBottom = scrollWrapper.scrollTop + scrollWrapper.clientHeight >= scrollWrapper.scrollHeight - 10;
                if (atBottom || fitsWithoutScroll) {
                    noteShown = true;
                    noteEl.style.display = 'block';
                    requestAnimationFrame(() => { scrollWrapper.scrollTop = scrollWrapper.scrollHeight; });
                }
            };
            scrollWrapper.addEventListener('scroll', checkNoteVisibility, { passive: true });
            setTimeout(checkNoteVisibility, 50);
        }

        // ---- Слайды (Объем / Тактика) ----
        let currentSlide = 0;
        function updateSlide(index) {
            currentSlide = index;
            if (headerText) headerText.textContent = (index === 0) ? 'Объем медицинской помощи' : 'Тактика';
            slideContents.forEach(el => {
                if (parseInt(el.getAttribute('data-slide')) === index) el.classList.add('active-slide');
                else el.classList.remove('active-slide');
            });
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        }
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => updateSlide(index));
        });

        // ---- Pinch-zoom и панорамирование ----
        function getTouchCenter(touches) {
            const [a, b] = touches;
            return {
                x: (a.clientX + b.clientX) / 2,
                y: (a.clientY + b.clientY) / 2
            };
        }

        function getDistance(touches) {
            const [a, b] = touches;
            return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        }

        stage.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                stage.classList.add('pinching');
                pinchStartDist = getDistance(e.touches);
                pinchStartScale = scale;
                pinchStartCenter = getTouchCenter(e.touches);
                pinchStartScroll = { x: inner.scrollLeft, y: inner.scrollTop };
            } else if (e.touches.length === 1 && scale > 1) {
                // Панорамирование одним пальцем (только когда увеличены)
                isPanning = true;
                panStartX = e.touches[0].clientX;
                panStartY = e.touches[0].clientY;
                panStartScrollTop = inner.scrollTop;
                panStartScrollLeft = inner.scrollLeft;
            } else if (e.touches.length === 1 && scale === 1 && e.target.closest('.slidable-cell')) {
                // Свайп по слайдам (Объем/Тактика) — только при scale === 1
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
            }
        }, { passive: false });

        stage.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                const dist = getDistance(e.touches);
                const center = getTouchCenter(e.touches);
                let newScale = pinchStartScale * (dist / pinchStartDist);
                newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));

                const dx = center.x - pinchStartCenter.x;
                const dy = center.y - pinchStartCenter.y;

                scale = newScale;
                applyTransform();

                // Панорамирование: сдвигаем scroll так, чтобы точка под пальцами
                // оставалась на месте.
                inner.scrollLeft = pinchStartScroll.x - dx / scale;
                inner.scrollTop = pinchStartScroll.y - dy / scale;
            } else if (e.touches.length === 1 && isPanning && scale > 1) {
                e.preventDefault();
                const dx = e.touches[0].clientX - panStartX;
                const dy = e.touches[0].clientY - panStartY;
                inner.scrollLeft = panStartScrollLeft - dx / scale;
                inner.scrollTop = panStartScrollTop - dy / scale;
            }
        }, { passive: false });

        stage.addEventListener('touchend', (e) => {
            if (e.touches.length < 2) {
                stage.classList.remove('pinching');
                pinchStartDist = 0;
            }
            if (e.touches.length === 0) {
                isPanning = false;

                // Свайп по слайдам (Объем/Тактика) — только при scale === 1
                if (scale === 1 && touchStartX !== 0) {
                    const diffX = e.changedTouches[0].screenX - touchStartX;
                    const diffY = e.changedTouches[0].screenY - touchStartY;
                    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                        if (diffX < 0 && currentSlide === 0) updateSlide(1);
                        else if (diffX > 0 && currentSlide === 1) updateSlide(0);
                    }
                }
                touchStartX = 0;
                touchStartY = 0;
            }
        }, { passive: true });

        // ---- Двойной тап — сброс зума ----
        let lastTapTime = 0;
        stage.addEventListener('touchend', (e) => {
            if (e.touches.length === 0 && scale > 1) {
                const now = Date.now();
                if (now - lastTapTime < 300) {
                    resetZoom();
                }
                lastTapTime = now;
            }
        }, { passive: true });
    }

    window.renderAlgorithmTable = renderAlgorithmTable;
});