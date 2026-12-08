document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    // =========================================
    const themeToggle = document.getElementById('theme-toggle');
    const searchInput = document.getElementById('search-input');
    const templateSearchInput = document.getElementById('template-search-input');
    const clearTemplateSearchBtn = document.getElementById('clear-template-search');
    const shpargalkiSearchInput = document.getElementById('shpargalki-search-input');
    const calculatorsSearchInput = document.getElementById('calculators-search-input');
    const clearCalculatorsSearchBtn = document.getElementById('clear-calculators-search');
    const icd10SearchInput = document.getElementById('icd10-search-input');
    const clearIcd10SearchBtn = document.getElementById('clear-icd10-search');
    const algorithmsSearchInput = document.getElementById('algorithms-search-input');
    const clearAlgorithmsSearchBtn = document.getElementById('clear-algorithms-search');
    const algorithmsChildSearchInput = document.getElementById('algorithms-child-search-input');
    const clearAlgorithmsChildSearchBtn = document.getElementById('clear-algorithms-child-search');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    const pageAlgorithmsChild = document.getElementById('page-algorithms-child');
    const pageAlgorithmsList = document.getElementById('page-algorithms-list');
    const algorithmsListContent = document.getElementById('algorithms-list-content');
    const pageAlgorithmsChildList = document.getElementById('page-algorithms-child-list');
    const algorithmsChildListContent = document.getElementById('algorithms-child-list-content');
    const pageTemplatesList = document.getElementById('page-templates-list');
    const templatesListContent = document.getElementById('templates-list-content');
    const pageIcd10Sections = document.getElementById('page-icd10-sections');
    const pageIcd10List = document.getElementById('page-icd10-list');
    const icd10ListContent = document.getElementById('icd10-list-content');
    const icd10MenuBtn = document.getElementById('icd10-menu-btn');
    const pageSingleCalculator = document.getElementById('page-single-calculator');
    const calcRenderContainer = document.getElementById('calc-render-container');
    const pageSingleAlgorithm = document.getElementById('page-single-algorithm');
    const algorithmRenderContainer = document.getElementById('algorithm-render-container');

    const templatesMenuBtn = document.getElementById('templates-menu-btn');
    const shpargalkiMenuBtn = document.getElementById('shpargalki-menu-btn');
    const calculatorsMenuBtn = document.getElementById('calculators-menu-btn');
    const algorithmsAdultMenuBtn = document.getElementById('algorithms-adult-menu-btn');
    const algorithmsChildMenuBtn = document.getElementById('algorithms-child-menu-btn');
    const appendicesMenuBtn = document.getElementById('appendices-menu-btn');

    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');
    const templateModal = document.getElementById('template-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // =========================================
    // 2. УПРАВЛЕНИЕ ПРОКРУТКОЙ
    // =========================================
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const scrollPositions = {};

    function getScrollTop() {
        const content = document.querySelector('.app-content');
        return content ? content.scrollTop : (window.scrollY || 0);
    }

    function setScrollTop(pos) {
        const content = document.querySelector('.app-content');
        if (content) content.scrollTop = pos;
        window.scrollTo(0, pos);
    }

    function resetPageScroll() {
        setScrollTop(0);
    }

    // =========================================
    // 3. LOCALSTORAGE И ПОМОЩНИКИ
    // =========================================
    function getSavedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }
    function saveTheme(theme) {
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    function matchesQuery(text, query) {
        const words = query.split(/\s+/).filter(w => w.length > 0);
        return words.every(w => text.includes(w));
    }

    // =========================================
    // 4. ПЕРЕХОД НА СТРАНИЦЫ
    // =========================================
    function showMainPage() {
        hideAllPages();
        if (pageMain) pageMain.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'none';
        if (headerLogo) headerLogo.style.display = '';
        if (themeToggle) themeToggle.style.display = '';
        resetPageScroll();
    }

    function showTemplatesPage() {
        hideAllPages();
        if (pageTemplates) pageTemplates.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showShpargalkiPage() {
        hideAllPages();
        if (pageShpargalki) pageShpargalki.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showCalculatorsPage() {
        hideAllPages();
        if (pageCalculators) pageCalculators.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Калькуляторы';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showAlgorithmsPage() {
        hideAllPages();
        if (pageAlgorithms) pageAlgorithms.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Взрослые';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showAlgorithmsChildPage() {
        hideAllPages();
        if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Детские';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showAlgorithmsListPage(title) {
        hideAllPages();
        if (pageAlgorithmsList) pageAlgorithmsList.style.display = 'block';
        if (headerTitle) headerTitle.textContent = title || 'Алгоритмы';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showAlgorithmsChildListPage(title) {
        hideAllPages();
        if (pageAlgorithmsChildList) pageAlgorithmsChildList.style.display = 'block';
        if (headerTitle) headerTitle.textContent = title || 'Алгоритмы';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showTemplatesListPage(title) {
        hideAllPages();
        if (pageTemplatesList) pageTemplatesList.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function showIcd10SectionsPage() {
        hideAllPages();
        if (pageIcd10Sections) pageIcd10Sections.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'МКБ-10';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        resetPageScroll();
    }

    function hideAllPages() {
        if (pageMain) pageMain.style.display = 'none';
        if (pageTemplates) pageTemplates.style.display = 'none';
        if (pageTemplatesList) pageTemplatesList.style.display = 'none';
        if (pageShpargalki) pageShpargalki.style.display = 'none';
        if (pageCalculators) pageCalculators.style.display = 'none';
        if (pageAlgorithms) pageAlgorithms.style.display = 'none';
        if (pageAlgorithmsList) pageAlgorithmsList.style.display = 'none';
        if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'none';
        if (pageAlgorithmsChildList) pageAlgorithmsChildList.style.display = 'none';
        if (pageIcd10Sections) pageIcd10Sections.style.display = 'none';
        if (pageIcd10List) pageIcd10List.style.display = 'none';
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'none';
        if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'none';
    }

    window.goToTemplates = function () {
        showTemplatesPage();
        history.pushState({ page: 'templates' }, '', '#templates');
    };

    window.goToShpargalki = function () {
        showShpargalkiPage();
        history.pushState({ page: 'shpargalki' }, '', '#shpargalki');
    };

    window.goToCalculators = function () {
        showCalculatorsPage();
        history.pushState({ page: 'calculators' }, '', '#calculators');
    };

    window.goToAlgorithms = function () {
        showAlgorithmsPage();
        if (algorithmsSearchInput) { algorithmsSearchInput.value = ''; filterAlgorithms(); }
        history.pushState({ page: 'algorithms' }, '', '#algorithms');
    };

    window.goToAlgorithmsChild = function () {
        showAlgorithmsChildPage();
        if (algorithmsChildSearchInput) { algorithmsChildSearchInput.value = ''; filterAlgorithmsChild(); }
        history.pushState({ page: 'algorithms-child' }, '', '#algorithms-child');
    };

    window.goToIcd10Sections = function () {
        showIcd10SectionsPage();
        history.pushState({ page: 'icd10-sections' }, '', '#icd10');
    };

    // =========================================
    // 5. ОТКРЫТИЕ СПИСКА АЛГОРИТМОВ
    // =========================================
    window.openAlgorithmsList = function (title, item) {
        if (pageAlgorithms && pageAlgorithms.style.display === 'block') {
            scrollPositions['algorithms'] = getScrollTop();
        }
        const sourceContent = item.querySelector('.accordion-content');
        if (algorithmsListContent) {
            algorithmsListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    algorithmsListContent.appendChild(child);
                });
            }
        }
        showAlgorithmsListPage(title);
        history.pushState({ page: 'algorithms-list', title: title }, '', '#algorithms-list');
    };

    window.openAlgorithmsChildList = function (title, item) {
        if (pageAlgorithmsChild && pageAlgorithmsChild.style.display === 'block') {
            scrollPositions['algorithms-child'] = getScrollTop();
        }
        const sourceContent = item.querySelector('.accordion-content');
        if (algorithmsChildListContent) {
            algorithmsChildListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    algorithmsChildListContent.appendChild(child);
                });
            }
        }
        showAlgorithmsChildListPage(title);
        history.pushState({ page: 'algorithms-child-list', title: title }, '', '#algorithms-child-list');
    };

    window.openTemplatesList = function (title, item) {
        if (pageTemplates && pageTemplates.style.display === 'block') {
            scrollPositions['templates'] = getScrollTop();
        }
        const sourceContent = item.querySelector('.accordion-content');
        if (templatesListContent) {
            templatesListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    templatesListContent.appendChild(child);
                });
            }
        }
        showTemplatesListPage(title);
        history.pushState({ page: 'templates-list', title: title }, '', '#templates-list');
    };

    // =========================================
    // 6. ОТКРЫТИЕ КАЛЬКУЛЯТОРА
    // =========================================
    window.openCalculatorPage = function (title, contentHtml, initFunc) {
        hideAllPages();
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'block';
        if (headerTitle) headerTitle.textContent = title || 'Калькулятор';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (calcRenderContainer) calcRenderContainer.innerHTML = contentHtml;
        if (typeof initFunc === 'function') setTimeout(initFunc, 50);
        resetPageScroll();
        history.pushState({ page: 'single-calc' }, '', '#calculator');
    };

    // =========================================
    // 7. ОТКРЫТИЕ АЛГОРИТМА (ТАБЛИЦА)
    // =========================================
    window.openAlgorithmPage = function (title, rows, nosology, pageType) {
        hideAllPages();
        if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'block';

        if (headerTitle) headerTitle.textContent = nosology || title || 'Алгоритм';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        if (algorithmRenderContainer) {
            let html = `<h2 class="algorithm-page-title">${title}</h2>`;
            html += `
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
            rows.forEach((row) => {
                html += `
                    <tr>
                        <td class="sticky-col">${row.diag.replace(/\n/g, '<br>')}</td>
                        <td class="slidable-cell">
                            <div class="swipe-container">
                                <div class="slide-content active-slide" data-slide="0">
                                    ${row.help.replace(/\n/g, '<br>')}
                                </div>
                                <div class="slide-content" data-slide="1">
                                    ${(row.taktika || '').replace(/\n/g, '<br>')}
                                </div>
                            </div>
                        </td>
                    </tr>
                `;
            });
            html += `
                        </tbody>
                    </table>
                </div>
                <div class="swipe-indicator-container">
                    <div class="swipe-dot active"></div>
                    <div class="swipe-dot"></div>
                </div>
            `;
            algorithmRenderContainer.innerHTML = html;

            const headerText = algorithmRenderContainer.querySelector('#active-header-text');
            const dots = algorithmRenderContainer.querySelectorAll('.swipe-dot');
            const slideContents = algorithmRenderContainer.querySelectorAll('.slide-content');
            const scrollWrapper = algorithmRenderContainer.querySelector('.algorithm-scroll-wrapper');

            let touchStartX = 0;
            let touchStartY = 0;
            let currentSlide = 0;

            function updateSlide(index) {
                currentSlide = index;
                headerText.textContent = (index === 0) ? 'Объем медицинской помощи' : 'Тактика';
                slideContents.forEach(el => {
                    if (parseInt(el.getAttribute('data-slide')) === index) {
                        el.classList.add('active-slide');
                    } else {
                        el.classList.remove('active-slide');
                    }
                });
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }

            scrollWrapper.addEventListener('touchstart', (e) => {
                if (e.target.closest('.slidable-cell')) {
                    touchStartX = e.changedTouches[0].screenX;
                    touchStartY = e.changedTouches[0].screenY;
                } else {
                    touchStartX = 0;
                }
            }, { passive: true });

            scrollWrapper.addEventListener('touchend', (e) => {
                if (touchStartX === 0) return;
                const touchEndX = e.changedTouches[0].screenX;
                const touchEndY = e.changedTouches[0].screenY;
                const diffX = touchEndX - touchStartX;
                const diffY = touchEndY - touchStartY;
                if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                    if (diffX < 0 && currentSlide === 0) updateSlide(1);
                    else if (diffX > 0 && currentSlide === 1) updateSlide(0);
                }
                touchStartX = 0;
                touchStartY = 0;
            }, { passive: true });

            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => updateSlide(index));
            });
        }

        resetPageScroll();
        if (pageType === 'child') {
            history.pushState({ page: 'single-algorithm-child' }, '', '#algorithm-child');
        } else {
            history.pushState({ page: 'single-algorithm' }, '', '#algorithm');
        }
    };

    // =========================================
    // 8. КНОПКИ МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToTemplates(); });
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToShpargalki(); });
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToCalculators(); });
    if (algorithmsAdultMenuBtn) algorithmsAdultMenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToAlgorithms(); });
    if (algorithmsChildMenuBtn) algorithmsChildMenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToAlgorithmsChild(); });
    if (icd10MenuBtn) icd10MenuBtn.addEventListener('click', (e) => { e.preventDefault(); window.goToIcd10Sections(); });
    if (appendicesMenuBtn) appendicesMenuBtn.addEventListener('click', () => window.openModal("Приложения к алгоритмам", "Раздел в разработке."));
    if (backBtn) backBtn.addEventListener('click', () => history.back());

    // =========================================
    // 9. ТЕМА
    // =========================================
    if (themeToggle) {
        const savedTheme = getSavedTheme();
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.textContent = '☀️';
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.textContent = '🌙';
        }
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            saveTheme(isDark ? 'dark' : 'light');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }

    // =========================================
    // 10. ПОИСК ПО ГЛАВНОМУ МЕНЮ
    // =========================================
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const searchValue = searchInput.value.trim().toLowerCase();
            document.querySelectorAll('.menu-btn').forEach(button => {
                const title = (button.dataset.title || button.textContent).trim().toLowerCase();
                button.style.display = title.includes(searchValue) ? '' : 'none';
            });
        });
    }

    // =========================================
    // 11. ПОИСК ПО АЛГОРИТМАМ (ВЗРОСЛЫЕ)
    // =========================================
    function filterAlgorithms() {
        if (!algorithmsSearchInput) return;
        const searchValue = algorithmsSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsSearchBtn) {
            clearAlgorithmsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }

        document.querySelectorAll('#algorithms-list > .algo-category-btn').forEach(header => {
            const next = header.nextElementSibling;
            if (next && next.classList.contains('algorithm-search-matches')) next.remove();

            const title = (header.getAttribute('data-title') || header.textContent).trim();
            const titleLower = title.toLowerCase();

            if (searchValue === '') {
                header.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(titleLower, searchValue);
            const targetId = title.replace(/\s+/g, '_') + '_Алгоритмы';
            const hiddenContainer = document.getElementById(targetId);

            let matchedButtons = [];
            if (hiddenContainer) {
                hiddenContainer.querySelectorAll('.template-btn').forEach(btn => {
                    if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matchedButtons.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matchedButtons.length > 0;
            header.style.display = isMatch ? '' : 'none';

            if (matchedButtons.length > 0) {
                const block = document.createElement('div');
                block.className = 'algorithm-search-matches';
                matchedButtons.forEach(btn => {
                    const copy = btn.cloneNode(true);
                    copy.addEventListener('click', () => btn.click());
                    block.appendChild(copy);
                });
                header.after(block);
            }
        });
    }
    if (algorithmsSearchInput) algorithmsSearchInput.addEventListener('input', filterAlgorithms);
    if (clearAlgorithmsSearchBtn) {
        clearAlgorithmsSearchBtn.addEventListener('click', () => {
            algorithmsSearchInput.value = '';
            filterAlgorithms();
            algorithmsSearchInput.focus();
        });
    }

    // =========================================
    // 12. ПОИСК ПО АЛГОРИТМАМ (ДЕТСКИЕ)
    // =========================================
    function filterAlgorithmsChild() {
        if (!algorithmsChildSearchInput) return;
        const searchValue = algorithmsChildSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsChildSearchBtn) {
            clearAlgorithmsChildSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }

        document.querySelectorAll('#algorithms-child-list > .algo-child-category-btn').forEach(header => {
            const next = header.nextElementSibling;
            if (next && next.classList.contains('algorithm-search-matches')) next.remove();

            const title = (header.getAttribute('data-title') || header.textContent).trim();
            const titleLower = title.toLowerCase();

            if (searchValue === '') {
                header.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(titleLower, searchValue);
            let targetId = 'Детская_' + title.replace(/\s+/g, '_') + '_Алгоритмы';
            if (title === "Инфекционные заболевания") targetId = 'Детские_Инфекционные_заболевания_Алгоритмы';
            if (title === "Общая педиатрия") targetId = 'Общая_педиатрия_Алгоритмы';
            if (title === "Неонатология") targetId = 'Неонатология_Алгоритмы';

            const hiddenContainer = document.getElementById(targetId);

            let matchedButtons = [];
            if (hiddenContainer) {
                hiddenContainer.querySelectorAll('.template-btn').forEach(btn => {
                    if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matchedButtons.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matchedButtons.length > 0;
            header.style.display = isMatch ? '' : 'none';

            if (matchedButtons.length > 0) {
                const block = document.createElement('div');
                block.className = 'algorithm-search-matches';
                matchedButtons.forEach(btn => {
                    const copy = btn.cloneNode(true);
                    copy.addEventListener('click', () => btn.click());
                    block.appendChild(copy);
                });
                header.after(block);
            }
        });
    }
    if (algorithmsChildSearchInput) algorithmsChildSearchInput.addEventListener('input', filterAlgorithmsChild);
    if (clearAlgorithmsChildSearchBtn) {
        clearAlgorithmsChildSearchBtn.addEventListener('click', () => {
            algorithmsChildSearchInput.value = '';
            filterAlgorithmsChild();
            algorithmsChildSearchInput.focus();
        });
    }

    // =========================================
    // 13. ОБРАБОТЧИКИ КЛИКОВ (СПИСКИ)
    // =========================================
    document.querySelectorAll('#page-templates .accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            if (!item) return;
            window.openTemplatesList(header.textContent.trim(), item);
        });
    });

    document.querySelectorAll('#algorithms-list > .algo-category-btn').forEach(header => {
        header.addEventListener('click', () => {
            const title = header.getAttribute('data-title') || header.textContent.trim();
            const targetId = title.replace(/\s+/g, '_') + '_Алгоритмы';
            const item = document.getElementById(targetId)?.closest('.accordion-item');
            window.openAlgorithmsList(title, item || { querySelector: () => null });
        });
    });

    document.querySelectorAll('#algorithms-child-list > .algo-child-category-btn').forEach(header => {
        header.addEventListener('click', () => {
            const title = header.getAttribute('data-title') || header.textContent.trim();
            let targetId = 'Детская_' + title.replace(/\s+/g, '_') + '_Алгоритмы';
            if (title === "Инфекционные заболевания") targetId = 'Детские_Инфекционные_заболевания_Алгоритмы';
            if (title === "Общая педиатрия") targetId = 'Общая_педиатрия_Алгоритмы';
            if (title === "Неонатология") targetId = 'Неонатология_Алгоритмы';
            const item = document.getElementById(targetId)?.closest('.accordion-item');
            window.openAlgorithmsChildList(title, item || { querySelector: () => null });
        });
    });

    // =========================================
    // 14. МОДАЛЬНОЕ ОКНО
    // =========================================
    window.openModal = function (title, content) {
        if (!templateModal || !modalTitle || !modalBody) return;
        if (title && title.trim() !== "") {
            modalTitle.textContent = title;
            modalTitle.style.display = 'block';
        } else {
            modalTitle.textContent = "";
            modalTitle.style.display = 'none';
        }
        modalBody.innerHTML = content;
        templateModal.style.display = 'flex';
        document.documentElement.style.overflow = 'hidden';
        history.pushState({ modal: true }, '', '#modal');
    };

    function closeModalUI() {
        if (!templateModal) return;
        templateModal.style.display = 'none';
        document.documentElement.style.overflow = '';
        const video = modalBody.querySelector('video');
        if (video) video.pause();
    }

    window.closeModal = function () {
        if (history.state && history.state.modal) history.back();
        else closeModalUI();
    };

    document.querySelectorAll('.modal-close-btn').forEach(button => {
        button.addEventListener('click', () => window.closeModal());
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && templateModal && templateModal.style.display === 'flex') window.closeModal();
    });

    // =========================================
    // 15. СТАРТ
    // =========================================
    hideAllPages();
    showMainPage();
    if (templateModal) templateModal.style.display = 'none';

    // =========================================
    // 16. СИСТЕМНАЯ НАЗАД
    // =========================================
    window.addEventListener('popstate', () => {
        if (templateModal && templateModal.style.display === 'flex') { closeModalUI(); return; }
        
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') {
            showCalculatorsPage();
            return;
        }

        if (pageSingleAlgorithm && pageSingleAlgorithm.style.display === 'block') {
            if (history.state && history.state.page === 'single-algorithm-child') {
                showAlgorithmsChildListPage(headerTitle.textContent);
            } else {
                showAlgorithmsListPage(headerTitle.textContent);
            }
            return;
        }

        if (pageAlgorithmsList && pageAlgorithmsList.style.display === 'block') {
            showAlgorithmsPage();
            return;
        }
        if (pageAlgorithmsChildList && pageAlgorithmsChildList.style.display === 'block') {
            showAlgorithmsChildPage();
            return;
        }

        if (pageTemplatesList && pageTemplatesList.style.display === 'block') {
            showTemplatesPage();
            return;
        }

        if (pageIcd10List && pageIcd10List.style.display === 'block') {
            showIcd10SectionsPage();
            return;
        }

        if (pageIcd10Sections && pageIcd10Sections.style.display === 'block') {
            showMainPage();
            return;
        }

        if (pageTemplates && pageTemplates.style.display === 'block') {
            showMainPage();
            return;
        }

        if (pageAlgorithmsChild && pageAlgorithmsChild.style.display === 'block') {
            showMainPage();
            return;
        }

        if ((pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageCalculators && pageCalculators.style.display === 'block') ||
            (pageAlgorithms && pageAlgorithms.style.display === 'block')) {
            showMainPage();
            return;
        }
    });

    // =========================================
    // 17. ОТКРЫТИЕ КАРТИНОК
    // =========================================
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                window.open(e.target.src, '_blank');
            }
        });
    }

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});