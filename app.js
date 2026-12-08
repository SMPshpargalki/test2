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
    const algorithmsSearchInput = document.getElementById('algorithms-search-input');
    const clearAlgorithmsSearchBtn = document.getElementById('clear-algorithms-search');
    const algorithmsChildSearchInput = document.getElementById('algorithms-child-search-input');
    const clearAlgorithmsChildSearchBtn = document.getElementById('clear-algorithms-child-search');

    // МКБ-10: поиск на странице разделов
    const icd10SearchInput = document.getElementById('icd10-search-input');
    const clearIcd10SearchBtn = document.getElementById('clear-icd10-search');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    const pageAlgorithmsChild = document.getElementById('page-algorithms-child');

    // СТРАНИЦЫ ДЛЯ СПИСКОВ АЛГОРИТМОВ (ЗЕЛЕНЫЕ КНОПКИ)
    const pageAlgorithmsList = document.getElementById('page-algorithms-list');
    const algorithmsListContent = document.getElementById('algorithms-list-content');
    const pageAlgorithmsChildList = document.getElementById('page-algorithms-child-list');
    const algorithmsChildListContent = document.getElementById('algorithms-child-list-content');

    // Страница списка шаблонов выбранной нозологии
    const pageTemplatesList = document.getElementById('page-templates-list');
    const templatesListContent = document.getElementById('templates-list-content');

    // МКБ-10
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
    // 1.1. ПОДРАЗДЕЛЫ МКБ-10 ВТОРОГО УРОВНЯ
    // =========================================
    const icd10SubSections = {
        "19-1": [
            { id: "19.1",  name: "Поверхностная травма головы" },
            { id: "19.2",  name: "Открытая травма головы" },
            { id: "19.3",  name: "Перелом костей черепа" },
            { id: "19.4",  name: "Вывихи, растяжения суставов и связок головы и травма глаза" },
            { id: "19.5",  name: "Внутричерепная травма" },
            { id: "19.6",  name: "Другая травма головы" },
            { id: "19.7",  name: "Травмы шеи" },
            { id: "19.8",  name: "Поверхностная травма грудной клетки и молочной железы" },
            { id: "19.9",  name: "Открытые раны стенки грудной клетки и молочной железы" },
            { id: "19.10", name: "Переломы костных структур грудной клетки. Вывихи, растяжения." },
            { id: "19.11", name: "Травма спинного мозга в грудном отделе и травма органов грудной полости" },
            { id: "19.12", name: "Другая травма грудной клетки" },
            { id: "19.13", name: "Поверхностная травма живота, нижней части спины и таза" },
            { id: "19.14", name: "Открытые раны живота, нижней части спины и таза" },
            { id: "19.15", name: "Перелом поясничного (пояснично-крестцового) отдела позвоночника, костей таза" },
            { id: "19.16", name: "Вывих поясничного позвонка, разрыв симфиза" },
            { id: "19.17", name: "Травма нервов, сосудов и органов на уровне живота нижней части спины и таза" },
            { id: "19.18", name: "Другая травма живота, нижней части спины и таза" },
            { id: "19.19", name: "Поверхностная травма плечевого пояса и плеча" },
            { id: "19.20", name: "Открытая рана плечевого пояса и плеча" },
            { id: "19.21", name: "Перелом костей плечевого пояса и плеча" },
            { id: "19.22", name: "Другая травма плечевого пояса и плеча" },
            { id: "19.23", name: "Поверхностная травма локтя и предплечья" },
            { id: "19.24", name: "Открытые раны предплечья" },
            { id: "19.25", name: "Перелом костей предплечья" },
            { id: "19.26", name: "Другая травма предплечья" },
            { id: "19.27", name: "Поверхностная травма запястья и кисти" },
            { id: "19.28", name: "Открытые раны запястья и кисти" },
            { id: "19.29", name: "Переломы костей запястья и кисти" },
            { id: "19.30", name: "Другая травма запястья и кисти" },
            { id: "19.31", name: "Поверхностная травма области тазобедренного сустава и бедра" },
            { id: "19.32", name: "Открытая рана области тазобедренного сустава и бедра" },
            { id: "19.33", name: "Переломы бедренной кости" },
            { id: "19.34", name: "Другая травма бедра" },
            { id: "19.35", name: "Поверхностная травма голени и коленного сустава" },
            { id: "19.36", name: "Открытые раны голени и коленного сустава" },
            { id: "19.37", name: "Переломы надколенника и костей голени" },
            { id: "19.38", name: "Другая травма голени и коленного сустава" },
            { id: "19.39", name: "Поверхностная травма голеностопного сустава и стопы" },
            { id: "19.40", name: "Открытые раны голеностопного сустава и стопы" },
            { id: "19.41", name: "Переломы костей стопы" },
            { id: "19.42", name: "Другая травма голеностопного сустава и стопы" },
            { id: "19.43", name: "Травмы, захватывающие несколько областей тела" }
        ]
    };

    let currentIcd10SubList = null;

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

    function stripHtml(html) {
        const div = document.createElement('div');
        div.innerHTML = html;
        return (div.textContent || '').replace(/\s+/g, ' ');
    }

    function matchesQuery(text, query) {
        const words = query.split(/\s+/).filter(w => w.length > 0);
        return words.every(w => text.includes(w));
    }

    // =========================================
    // 3.3. ПЕРЕНОС КНОПОК (ШАБЛОНЫ И АЛГОРИТМЫ)
    // =========================================
    let templatesCurrentSource = null;

    function returnTemplatesChildren() {
        if (templatesCurrentSource && templatesListContent) {
            while (templatesListContent.firstChild) {
                templatesCurrentSource.appendChild(templatesListContent.firstChild);
            }
            templatesCurrentSource = null;
        }
    }

    let algorithmsCurrentSource = null;

    function returnAlgorithmsChildren() {
        if (algorithmsCurrentSource && algorithmsListContent) {
            while (algorithmsListContent.firstChild) {
                algorithmsCurrentSource.appendChild(algorithmsListContent.firstChild);
            }
            algorithmsCurrentSource = null;
        }
    }

    let algorithmsChildCurrentSource = null;

    function returnAlgorithmsChildChildren() {
        if (algorithmsChildCurrentSource && algorithmsChildListContent) {
            while (algorithmsChildListContent.firstChild) {
                algorithmsChildCurrentSource.appendChild(algorithmsChildListContent.firstChild);
            }
            algorithmsChildCurrentSource = null;
        }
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
        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
        resetPageScroll();
    }

    function showTemplatesPage(restoreScroll) {
        hideAllPages();
        if (pageTemplates) pageTemplates.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        returnTemplatesChildren();
        if (restoreScroll && typeof scrollPositions['templates'] === 'number') {
            setScrollTop(scrollPositions['templates']);
        } else {
            resetPageScroll();
        }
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
        if (calculatorsSearchInput) { calculatorsSearchInput.value = ''; filterCalculators(); }
        resetPageScroll();
    }

    function showAlgorithmsPage(restoreScroll) {
        hideAllPages();
        if (pageAlgorithms) pageAlgorithms.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Взрослые';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        returnAlgorithmsChildren();
        
        // Восстанавливаем поиск
        if (algorithmsSearchInput) {
            // Если мы вернулись назад, текст уже сохранен в поле. Просто применяем фильтр.
            filterAlgorithms();
        }
        
        if (restoreScroll && typeof scrollPositions['algorithms'] === 'number') {
            setScrollTop(scrollPositions['algorithms']);
        } else {
            resetPageScroll();
        }
    }

    function showAlgorithmsChildPage(restoreScroll) {
        hideAllPages();
        if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Детские';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        returnAlgorithmsChildChildren();
        
        // Восстанавливаем поиск
        if (algorithmsChildSearchInput) {
            filterAlgorithmsChild();
        }
        
        if (restoreScroll && typeof scrollPositions['algorithms-child'] === 'number') {
            setScrollTop(scrollPositions['algorithms-child']);
        } else {
            resetPageScroll();
        }
    }

    // Показ страницы списка алгоритмов (Взрослые)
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

    // Показ страницы списка алгоритмов (Детские)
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

    function showIcd10SectionsPage(restoreScroll) {
        hideAllPages();
        currentIcd10SubList = null;
        if (pageIcd10Sections) pageIcd10Sections.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'МКБ-10';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (icd10SearchInput) filterIcd10Sections();
        if (restoreScroll && typeof scrollPositions['icd10-sections'] === 'number') {
            setScrollTop(scrollPositions['icd10-sections']);
        } else {
            resetPageScroll();
        }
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
        document.documentElement.classList.remove('main-menu-no-scroll');
    }

    window.goToTemplates = function () {
        showTemplatesPage(false);
        history.pushState({ page: 'templates' }, '', '#templates');
    };

    window.goToShpargalki = function () {
        showShpargalkiPage();
        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        history.pushState({ page: 'shpargalki' }, '', '#shpargalki');
    };

    window.goToCalculators = function () {
        showCalculatorsPage();
        history.pushState({ page: 'calculators' }, '', '#calculators');
    };

    window.goToAlgorithms = function () {
        showAlgorithmsPage(false);
        history.pushState({ page: 'algorithms' }, '', '#algorithms');
    };

    window.goToAlgorithmsChild = function () {
        showAlgorithmsChildPage(false);
        history.pushState({ page: 'algorithms-child' }, '', '#algorithms-child');
    };

    window.goToIcd10Sections = function () {
        showIcd10SectionsPage(false);
        if (icd10SearchInput) { icd10SearchInput.value = ''; filterIcd10Sections(); }
        history.pushState({ page: 'icd10-sections' }, '', '#icd10');
    };

    window.goBack = function () {
        showMainPage();
        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        if (searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); }
    };

    // =========================================
    // 5. МКБ-10
    // =========================================
    let icd10ScriptsLoading = false;
    let icd10ScriptsLoadedOnce = false;

    function ensureIcd10ScriptsLoaded() {
        if (icd10ScriptsLoadedOnce || icd10ScriptsLoading) return;
        const ids = new Set();
        document.querySelectorAll('.icd10-section-btn').forEach(btn => {
            const id = btn.getAttribute('data-id');
            if (id) ids.add(id);
            const subId = btn.getAttribute('data-sub');
            if (subId && icd10SubSections[subId]) {
                icd10SubSections[subId].forEach(item => ids.add(item.id));
            }
        });
        if (ids.size === 0) return;
        icd10ScriptsLoading = true;

        let remaining = ids.size;
        function checkDone() {
            if (remaining <= 0) {
                icd10ScriptsLoading = false;
                icd10ScriptsLoadedOnce = true;
                filterIcd10Sections();
            }
        }

        ids.forEach(id => {
            const src = `МКБ/КЛАСС ${id}.js`;
            if (document.querySelector(`script[src="${src}"]`)) {
                remaining--;
                checkDone();
                return;
            }
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => { remaining--; checkDone(); };
            script.onerror = () => { remaining--; checkDone(); };
            document.body.appendChild(script);
        });
    }

    function createIcd10CodeButton(item) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'icd10-code-btn';

        const leftDiv = document.createElement('div');
        leftDiv.className = 'icd10-code-left';
        leftDiv.innerHTML = `<span>${item.stationCode}</span><span>${item.icdCode}</span>`;

        const rightDiv = document.createElement('div');
        rightDiv.className = 'icd10-code-right';
        rightDiv.textContent = item.name;

        btn.appendChild(leftDiv);
        btn.appendChild(rightDiv);

        btn.onclick = () => {
            window.openModal("", item.content);
        };

        return btn;
    }

    function filterIcd10Sections() {
        if (!icd10SearchInput) return;
        const searchValue = icd10SearchInput.value.trim().toLowerCase();
        if (clearIcd10SearchBtn) {
            clearIcd10SearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('.icd10-section-btn').forEach(btn => {
            const id = btn.getAttribute('data-id');
            const subId = btn.getAttribute('data-sub');
            const title = btn.textContent.trim().toLowerCase();

            const next = btn.nextElementSibling;
            if (next && next.classList.contains('icd10-search-matches')) next.remove();

            if (searchValue === '') {
                btn.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            let dataArr = [];
            const data = window[`icd10Data_${id}`];
            if (data) dataArr = data;
            if (subId && icd10SubSections[subId]) {
                icd10SubSections[subId].forEach(child => {
                    const childData = window[`icd10Data_${child.id}`];
                    if (childData) dataArr = dataArr.concat(childData);
                });
            }

            let matchedCodes = [];
            if (dataArr.length > 0) {
                matchedCodes = dataArr.filter(item => {
                    const text = `${item.name || ''} ${stripHtml(item.content || '')}`.toLowerCase();
                    return matchesQuery(text, searchValue);
                });
            }

            const isMatch = titleMatch || matchedCodes.length > 0;
            btn.style.display = isMatch ? '' : 'none';

            if (matchedCodes.length > 0) {
                const block = document.createElement('div');
                block.className = 'icd10-search-matches';
                matchedCodes.forEach(item => block.appendChild(createIcd10CodeButton(item)));
                btn.after(block);
            }
        });

        const xixItem = document.querySelector('#icd10-sections-list .accordion-item');
        if (xixItem) {
            const subs = Array.from(xixItem.querySelectorAll('.icd10-sub-btn'));
            const hasVisible = subs.some(b => b.style.display !== 'none');
            xixItem.classList.toggle('search-hidden', searchValue !== '' && !hasVisible);
        }
    }

    function renderIcd10SubListItems(subId) {
        if (!icd10ListContent) return;
        const items = icd10SubSections[subId] || [];
        icd10ListContent.innerHTML = '';
        items.forEach(item => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'icd10-section-btn';
            btn.textContent = item.name;
            btn.addEventListener('click', () => {
                window.openIcd10Category(item.name, item.id);
            });
            icd10ListContent.appendChild(btn);
        });
        if (items.length === 0) {
            icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px;">Подразделы не найдены</div>';
        }
    }

    window.openIcd10SubList = function (title, subId) {
        if (pageIcd10Sections && pageIcd10Sections.style.display === 'block') {
            scrollPositions['icd10-sections'] = getScrollTop();
        }

        hideAllPages();
        if (pageIcd10List) pageIcd10List.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'МКБ-10';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        currentIcd10SubList = subId;
        renderIcd10SubListItems(subId);

        resetPageScroll();
        history.pushState({ page: 'icd10-sublist', sub: subId }, '', '#icd10-sub');
    };

    function showIcd10SubListFromHistory(subId) {
        hideAllPages();
        if (pageIcd10List) pageIcd10List.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'МКБ-10';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        currentIcd10SubList = subId;
        renderIcd10SubListItems(subId);
        const saved = scrollPositions['icd10-sublist-' + subId];
        setScrollTop(typeof saved === 'number' ? saved : 0);
    }

    window.openIcd10Category = function (categoryTitle, scriptId) {
        if (pageIcd10Sections && pageIcd10Sections.style.display === 'block') {
            scrollPositions['icd10-sections'] = getScrollTop();
        } else if (currentIcd10SubList) {
            scrollPositions['icd10-sublist-' + currentIcd10SubList] = getScrollTop();
        }

        hideAllPages();
        if (pageIcd10List) pageIcd10List.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'МКБ-10';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        if (icd10ListContent) {
            icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px;">Загрузка...</div>';
        }

        const scriptSrc = `МКБ/КЛАСС ${scriptId}.js`;

        if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
            const script = document.createElement('script');
            script.src = scriptSrc;
            script.onload = () => renderIcd10Codes(scriptId, categoryTitle);
            script.onerror = () => {
                if (icd10ListContent) icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px; color:red;">Ошибка загрузки раздела</div>';
            };
            document.body.appendChild(script);
        } else {
            renderIcd10Codes(scriptId, categoryTitle);
        }

        resetPageScroll();
        history.pushState({ page: 'icd10-list', from: currentIcd10SubList || null }, '', '#icd10-section');
    };

    function renderIcd10Codes(scriptId, categoryTitle) {
        const data = window[`icd10Data_${scriptId}`];
        if (!data || !icd10ListContent) return;

        icd10ListContent.innerHTML = '';

        data.forEach(item => {
            icd10ListContent.appendChild(createIcd10CodeButton(item));
        });
    }

    // =========================================
    // 5.4. ШАБЛОНЫ: ОТКРЫТИЕ СПИСКА НОЗОЛОГИИ
    // =========================================
    window.openTemplatesList = function (title, item) {
        if (pageTemplates && pageTemplates.style.display === 'block') {
            scrollPositions['templates'] = getScrollTop();
        }

        returnTemplatesChildren();

        const sourceContent = item.querySelector('.accordion-content');
        if (templatesListContent) {
            templatesListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    templatesListContent.appendChild(child);
                });
                templatesCurrentSource = sourceContent;
            }
        }

        hideAllPages();
        if (pageTemplatesList) pageTemplatesList.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        resetPageScroll();
        history.pushState({ page: 'templates-list', title: title }, '', '#templates-list');
    };

    // =========================================
    // 5.5. АЛГОРИТМЫ: ОТКРЫТИЕ СПИСКА
    // =========================================
    window.openAlgorithmsList = function (title, item) {
        if (pageAlgorithms && pageAlgorithms.style.display === 'block') {
            scrollPositions['algorithms'] = getScrollTop();
        }

        returnAlgorithmsChildren();

        const sourceContent = item.querySelector('.accordion-content');
        if (algorithmsListContent) {
            algorithmsListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    algorithmsListContent.appendChild(child);
                });
                algorithmsCurrentSource = sourceContent;
            }
        }

        showAlgorithmsListPage(title);
        history.pushState({ page: 'algorithms-list', title: title }, '', '#algorithms-list');
    };

    window.openAlgorithmsChildList = function (title, item) {
        if (pageAlgorithmsChild && pageAlgorithmsChild.style.display === 'block') {
            scrollPositions['algorithms-child'] = getScrollTop();
        }

        returnAlgorithmsChildChildren();

        const sourceContent = item.querySelector('.accordion-content');
        if (algorithmsChildListContent) {
            algorithmsChildListContent.innerHTML = '';
            if (sourceContent) {
                Array.from(sourceContent.children).forEach(child => {
                    algorithmsChildListContent.appendChild(child);
                });
                algorithmsChildCurrentSource = sourceContent;
            }
        }

        showAlgorithmsChildListPage(title);
        history.pushState({ page: 'algorithms-child-list', title: title }, '', '#algorithms-child-list');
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
    // 6.1. ОТКРЫТИЕ АЛГОРИТМА (ТАБЛИЦА)
    // =========================================
    window.openAlgorithmPage = function (title, rows, nosology, pageType) {
        // СОХРАНЯЕМ ПОИСК ПЕРЕД ПЕРЕХОДОМ В ТАБЛИЦУ
        if (pageType === 'child') {
            // Поиск для детских алгоритмов уже сохранен в поле ввода (мы никуда его не очищаем)
            // Ничего дополнительно сохранять не нужно, так как текст остается в DOM-элементе.
        } else {
            // Для взрослых аналогично.
        }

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
                    if (diffX < 0 && currentSlide === 0) {
                        updateSlide(1);
                    } else if (diffX > 0 && currentSlide === 1) {
                        updateSlide(0);
                    }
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
    // 7. КНОПКИ МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());
    if (algorithmsAdultMenuBtn) algorithmsAdultMenuBtn.addEventListener('click', () => window.goToAlgorithms());
    if (algorithmsChildMenuBtn) algorithmsChildMenuBtn.addEventListener('click', () => window.goToAlgorithmsChild());
    if (icd10MenuBtn) icd10MenuBtn.addEventListener('click', () => window.goToIcd10Sections());
    if (appendicesMenuBtn) appendicesMenuBtn.addEventListener('click', () => {
        window.openModal("Приложения к алгоритмам", "Раздел в разработке. Содержимое будет добавлено.");
    });

    document.querySelectorAll('.icd10-section-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subId = btn.getAttribute('data-sub');
            if (subId) {
                window.openIcd10SubList(btn.textContent.trim(), subId);
            } else {
                const id = btn.getAttribute('data-id');
                const title = btn.textContent.trim();
                window.openIcd10Category(title, id);
            }
        });
    });

    if (backBtn) backBtn.addEventListener('click', () => history.back());

    // =========================================
    // 8. ТЕМА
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
    // 9-12. ПОИСКИ
    // =========================================
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const searchValue = searchInput.value.trim().toLowerCase();
            document.querySelectorAll('.menu-btn').forEach(button => {
                const title = (button.dataset.title || button.textContent).trim().toLowerCase();
                button.style.display = matchesQuery(title, searchValue) ? '' : 'none';
            });
        });
    }

    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();
        if (clearTemplateSearchBtn) {
            clearTemplateSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#page-templates .accordion-item').forEach(item => {
            const next = item.nextElementSibling;
            if (next && next.classList.contains('template-search-matches')) next.remove();

            const header = item.querySelector('.accordion-header');
            const title = header ? header.textContent.trim().toLowerCase() : '';

            if (searchValue === '') {
                item.classList.remove('search-hidden');
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            const content = item.querySelector('.accordion-content');
            let matchedButtons = [];
            if (content) {
                content.querySelectorAll('.template-btn').forEach(btn => {
                    if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matchedButtons.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matchedButtons.length > 0;
            item.classList.toggle('search-hidden', !isMatch);

            if (matchedButtons.length > 0) {
                const block = document.createElement('div');
                block.className = 'template-search-matches';
                matchedButtons.forEach(btn => {
                    const copy = btn.cloneNode(true);
                    copy.addEventListener('click', () => btn.click());
                    block.appendChild(copy);
                });
                item.after(block);
            }
        });
    }
    window.filterTemplates = filterTemplates;
    if (templateSearchInput) templateSearchInput.addEventListener('input', filterTemplates);
    if (clearTemplateSearchBtn) {
        clearTemplateSearchBtn.addEventListener('click', () => {
            templateSearchInput.value = '';
            filterTemplates();
            templateSearchInput.focus();
        });
    }

    function filterShpargalki() {
        if (!shpargalkiSearchInput) return;
        const searchValue = shpargalkiSearchInput.value.trim().toLowerCase();
        document.querySelectorAll('#shpargalki-list .list-item-btn').forEach(button => {
            const isMatch = matchesQuery(button.textContent.toLowerCase(), searchValue);
            button.style.display = isMatch ? '' : 'none';
        });
    }
    window.filterShpargalki = filterShpargalki;
    if (shpargalkiSearchInput) shpargalkiSearchInput.addEventListener('input', filterShpargalki);

    function filterCalculators() {
        if (!calculatorsSearchInput) return;
        const searchValue = calculatorsSearchInput.value.trim().toLowerCase();
        if (clearCalculatorsSearchBtn) {
            clearCalculatorsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#calculators-list .calculator-btn').forEach(button => {
            const isMatch = matchesQuery(button.textContent.toLowerCase(), searchValue);
            if (isMatch) button.classList.remove('search-hidden');
            else button.classList.add('search-hidden');
        });
    }
    if (calculatorsSearchInput) calculatorsSearchInput.addEventListener('input', filterCalculators);
    if (clearCalculatorsSearchBtn) {
        clearCalculatorsSearchBtn.addEventListener('click', () => {
            calculatorsSearchInput.value = '';
            filterCalculators();
            calculatorsSearchInput.focus();
        });
    }

    // =========================================
    // ПОИСК ПО ВЗРОСЛЫМ АЛГОРИТМАМ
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
    window.filterAlgorithms = filterAlgorithms;
    if (algorithmsSearchInput) algorithmsSearchInput.addEventListener('input', filterAlgorithms);
    if (clearAlgorithmsSearchBtn) {
        clearAlgorithmsSearchBtn.addEventListener('click', () => {
            algorithmsSearchInput.value = '';
            filterAlgorithms();
            algorithmsSearchInput.focus();
        });
    }

    // =========================================
    // ПОИСК ПО ДЕТСКИМ АЛГОРИТМАМ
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
    window.filterAlgorithmsChild = filterAlgorithmsChild;
    if (algorithmsChildSearchInput) algorithmsChildSearchInput.addEventListener('input', filterAlgorithmsChild);
    if (clearAlgorithmsChildSearchBtn) {
        clearAlgorithmsChildSearchBtn.addEventListener('click', () => {
            algorithmsChildSearchInput.value = '';
            filterAlgorithmsChild();
            algorithmsChildSearchInput.focus();
        });
    }

    if (icd10SearchInput) {
        icd10SearchInput.addEventListener('input', () => {
            filterIcd10Sections();
            ensureIcd10ScriptsLoaded();
        });
    }
    if (clearIcd10SearchBtn) {
        clearIcd10SearchBtn.addEventListener('click', () => {
            icd10SearchInput.value = '';
            filterIcd10Sections();
            icd10SearchInput.focus();
        });
    }

    // Шаблоны: клик по нозологии
    document.querySelectorAll('#page-templates .accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            if (!item) return;
            window.openTemplatesList(header.textContent.trim(), item);
        });
    });

    // Взрослые алгоритмы — клик по синей кнопке ведет на список
    document.querySelectorAll('#algorithms-list > .algo-category-btn').forEach(header => {
        header.addEventListener('click', () => {
            const title = header.getAttribute('data-title') || header.textContent.trim();
            const targetId = title.replace(/\s+/g, '_') + '_Алгоритмы';
            const item = document.getElementById(targetId)?.closest('.accordion-item');
            window.openAlgorithmsList(title, item || { querySelector: () => null });
        });
    });

    // Детские алгоритмы — клик по синей кнопке ведет на список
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
    // 13-14. МОДАЛЬНОЕ ОКНО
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
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') { showCalculatorsPage(); return; }
        
        if (pageSingleAlgorithm && pageSingleAlgorithm.style.display === 'block') {
            if (history.state && history.state.page === 'single-algorithm-child') {
                showAlgorithmsChildListPage(headerTitle.textContent); 
            } else {
                showAlgorithmsListPage(headerTitle.textContent);
            }
            return;
        }

        if (pageAlgorithmsList && pageAlgorithmsList.style.display === 'block') {
            // Возвращаемся на список категорий Взрослых алгоритмов с восстановлением скролла и поиска
            showAlgorithmsPage(true);
            return;
        }
        if (pageAlgorithmsChildList && pageAlgorithmsChildList.style.display === 'block') {
            // Возвращаемся на список категорий Детских алгоритмов с восстановлением скролла и поиска
            showAlgorithmsChildPage(true);
            return;
        }

        if (pageTemplatesList && pageTemplatesList.style.display === 'block') {
            showTemplatesPage(true);
            return;
        }

        if (pageIcd10List && pageIcd10List.style.display === 'block') {
            if (history.state && history.state.page === 'icd10-sublist' && history.state.sub) {
                showIcd10SubListFromHistory(history.state.sub);
            } else {
                showIcd10SectionsPage(true);
            }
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
    // 17. ОТКРЫТИЕ КАРТИНОК В НОВОЙ ВКЛАДКЕ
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