document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    // =========================================
    const themeToggle = document.getElementById('theme-toggle');
    const searchInput = document.getElementById('search-input');
    const clearMainSearchBtn = document.getElementById('clear-main-search');
    const templateSearchInput = document.getElementById('template-search-input');
    const clearTemplateSearchBtn = document.getElementById('clear-template-search');
    const shpargalkiSearchInput = document.getElementById('shpargalki-search-input');
    const appsSearchInput = document.getElementById('apps-search-input');
    const calculatorsSearchInput = document.getElementById('calculators-search-input');
    const clearCalculatorsSearchBtn = document.getElementById('clear-calculators-search');
    const algorithmsSearchInput = document.getElementById('algorithms-search-input');
    const clearAlgorithmsSearchBtn = document.getElementById('clear-algorithms-search');
    const algorithmsChildSearchInput = document.getElementById('algorithms-child-search-input');
    const clearAlgorithmsChildSearchBtn = document.getElementById('clear-algorithms-child-search');

    const icd10SearchInput = document.getElementById('icd10-search-input');
    const clearIcd10SearchBtn = document.getElementById('clear-icd10-search');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');

    const pageTemplatesList = document.getElementById('page-templates-list');
    const templatesListContent = document.getElementById('templates-list-content');
    const templatesStore = document.getElementById('templates-stores');

    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    const pageAlgorithmsChild = document.getElementById('page-algorithms-child');

    const pageApps = document.getElementById('page-apps');
    const appsList = document.getElementById('apps-list');

    const pageAlgorithmsList = document.getElementById('page-algorithms-list');
    const pageAlgorithmsChildList = document.getElementById('page-algorithms-child-list');
    const algorithmsListContent = document.getElementById('algorithms-list-content');
    const algorithmsChildListContent = document.getElementById('algorithms-child-list-content');
    const algorithmsStore = document.getElementById('algorithms-stores');
    const algorithmsChildStore = document.getElementById('algorithms-stores-child');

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
    const appsMenuBtn = document.getElementById('apps-menu-btn');
    const calculatorsMenuBtn = document.getElementById('calculators-menu-btn');
    const algorithmsAdultMenuBtn = document.getElementById('algorithms-adult-menu-btn');
    const algorithmsChildMenuBtn = document.getElementById('algorithms-child-menu-btn');

    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');
    const templateModal = document.getElementById('template-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    const globalSearchResults = document.getElementById('global-search-results');
    const mainMenu = document.getElementById('menu');

    let globalSearchTimer = null;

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
    // 1.2. СООТВЕТСТВИЕ ДЕТСКИХ НОЗОЛОГИЙ И КОНТЕЙНЕРОВ
    // =========================================
    const CHILD_CONTAINER_IDS = {
        'Анестезиология и реаниматология': 'Детская_Анестезиология_и_реаниматология_Алгоритмы',
        'Общая педиатрия': 'Общая_педиатрия_Алгоритмы',
        'Неонатология': 'Неонатология_Алгоритмы',
        'Кардиология': 'Детская_Кардиология_Алгоритмы',
        'Неврология': 'Детская_Неврология_Алгоритмы',
        'Инфекционные заболевания': 'Детские_Инфекционные_заболевания_Алгоритмы',
        'Травматология': 'Детская_Травматология_Алгоритмы',
        'Хирургия': 'Детская_Хирургия_Алгоритмы',
        'Урология': 'Детская_Урология_Алгоритмы',
        'Гинекология': 'Детская_Гинекология_Алгоритмы',
        'Офтальмология': 'Детская_Офтальмология_Алгоритмы',
        'Оториноларингология': 'Детская_Оториноларингология_Алгоритмы',
        'Стоматология': 'Детская_Стоматология_Алгоритмы',
        'Токсикология': 'Детская_Токсикология_Алгоритмы',
        'Психиатрия и наркология': 'Детская_Психиатрия_и_наркология_Алгоритмы'
    };

    // =========================================
    // 1.3. СООТВЕТСТВИЕ НОЗОЛОГИЙ ШАБЛОНОВ И КОНТЕЙНЕРОВ
    // =========================================
    const TPL_CONTAINER_IDS = {
        'Акушерство и гинекология': 'Акушерство',
        'Анестезиология и реанимация': 'Анестезиология',
        'Инфекционные заболевания': 'Инфекция',
        'Кардиология': 'Кардиология',
        'Констатация': 'Констатация',
        'Неврология': 'Неврология',
        'Оториноларингология': 'Оториноларингология',
        'Офтальмология': 'Офтальмология',
        'Педиатрия': 'Педиатрия',
        'Стоматология': 'Стоматология',
        'Терапия': 'Терапия',
        'Токсикология': 'Токсикология',
        'Травматология': 'Травматология',
        'Урология': 'Урология',
        'Хирургия': 'Хирургия',
        'Прочее': 'Прочее'
    };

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
    // 3. LOCALSTORAGE
    // =========================================
    function getSavedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }
    function saveTheme(theme) {
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    // =========================================
    // 3.1. ПОМОЩНИК: ТЕКСТ БЕЗ HTML-ТЕГОВ
    // =========================================
    function stripHtml(html) {
        const div = document.createElement('div');
        div.innerHTML = html;
        return (div.textContent || '').replace(/\s+/g, ' ');
    }

    // =========================================
    // 3.2. ПОМОЩНИК: ПОИСК ПО НЕСКОЛЬКИМ СЛОВАМ
    // =========================================
    function matchesQuery(text, query) {
        const words = query.split(/\s+/).filter(w => w.length > 0);
        return words.every(w => text.includes(w));
    }

    // =========================================
    // 4. КЛЮЧ ПОСЛЕДНЕЙ ОТРИСОВАННОЙ СТРАНИЦЫ
    // =========================================
    let lastRenderedKey = 'main';

    // =========================================
    // 4.1. ХРАНИЛИЩЕ initFunc ДЛЯ КАЛЬКУЛЯТОРОВ
    // =========================================
    let calcSeq = 0;
    const calcInitMap = {};

    // =========================================
    // 5. СКРЫТИЕ ВСЕХ СТРАНИЦ
    // =========================================
    function hideAllPages() {
        if (pageMain) pageMain.style.display = 'none';
        if (pageTemplates) pageTemplates.style.display = 'none';
        if (pageTemplatesList) pageTemplatesList.style.display = 'none';
        if (pageShpargalki) pageShpargalki.style.display = 'none';
        if (pageApps) pageApps.style.display = 'none';
        if (pageCalculators) pageCalculators.style.display = 'none';
        if (pageAlgorithms) pageAlgorithms.style.display = 'none';
        if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'none';
        if (pageAlgorithmsList) pageAlgorithmsList.style.display = 'none';
        if (pageAlgorithmsChildList) pageAlgorithmsChildList.style.display = 'none';
        if (pageIcd10Sections) pageIcd10Sections.style.display = 'none';
        if (pageIcd10List) pageIcd10List.style.display = 'none';
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'none';
        if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'none';

        const pageAppDocEl = document.getElementById('page-app-doc');
        if (pageAppDocEl) pageAppDocEl.style.display = 'none';

        const pageInstallEl = document.getElementById('page-install');
        if (pageInstallEl) pageInstallEl.style.display = 'none';

        document.documentElement.classList.remove('main-menu-no-scroll');
    }

    // =========================================
    // 6. ОБНОВЛЯТОР ШАПКИ
    // =========================================
    function setHeader(titleText, showBack) {
        if (headerTitle) headerTitle.textContent = titleText || '';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = showBack ? 'block' : 'none';
        if (headerLogo) headerLogo.style.display = showBack ? 'none' : '';
        if (themeToggle) themeToggle.style.display = showBack ? 'none' : '';
    }

    // =========================================
    // 7. ПЕРЕХОД С ЗАПИСЬЮ В ИСТОРИЮ
    // =========================================
    function pushAndRender(state) {
        const prevKey = getCurrentPageKey();
        if (prevKey) scrollPositions[prevKey] = getScrollTop();

        // Возвращаем контейнеры нозологий в хранилища перед уходом со страниц списков
        if (prevKey && prevKey.startsWith('templates-list:')) {
            returnTemplateContainers();
        }
        if (prevKey && prevKey.startsWith('algorithms-list:')) {
            returnAlgorithmContainers();
        }

        history.pushState(state, '', location.pathname + location.search + (state.hash || location.hash));
        renderByState(state, { restoreScroll: false });
    }

    function getCurrentPageKey() {
        const st = history.state || {};
        return st.scrollKey || lastRenderedKey || null;
    }

    // =========================================
    // 8. РЕНДЕР ПО СОСТОЯНИЮ ИСТОРИИ
    // =========================================
    function renderByState(state, opts) {
        opts = opts || {};
        const page = state.page || 'root';
        lastRenderedKey = state.scrollKey || null;

        if (page === 'root') {
            returnTemplateContainers();
            returnAlgorithmContainers();
            hideAllPages();
            if (pageMain) pageMain.style.display = 'block';
            setHeader('СМП Шпаргалки', false);

            if (searchInput && searchInput.value.trim() !== '') {
                runGlobalSearch();
            } else {
                if (mainMenu) mainMenu.style.display = '';
                if (globalSearchResults) {
                    globalSearchResults.style.display = 'none';
                    globalSearchResults.innerHTML = '';
                }
            }

            if (opts.restoreScroll) {
                const saved = scrollPositions['main'];
                setScrollTop(typeof saved === 'number' ? saved : 0);
            } else {
                resetPageScroll();
            }
            return;
        }

        if (page === 'templates') {
            // Возвращаем контейнеры в хранилище, чтобы поиск нашёл кнопки
            returnTemplateContainers();
            hideAllPages();
            if (pageTemplates) pageTemplates.style.display = 'block';
            setHeader('Шаблоны', true);
            if (templateSearchInput) filterTemplates();
            applyScroll(opts, 'templates');
            return;
        }

        if (page === 'templates-list') {
            hideAllPages();
            if (pageTemplatesList) pageTemplatesList.style.display = 'block';
            setHeader(state.nosology || 'Шаблоны', true);
            returnTemplateContainers();
            openTemplatesListInternal(state.nosology);
            applyScroll(opts, state.scrollKey || ('templates-list:' + state.nosology));
            return;
        }

        if (page === 'shpargalki') {
            hideAllPages();
            if (pageShpargalki) pageShpargalki.style.display = 'block';
            setHeader('Шпаргалки', true);
            if (shpargalkiSearchInput) filterShpargalki();
            applyScroll(opts, 'shpargalki');
            return;
        }

        if (page === 'apps') {
            hideAllPages();
            if (pageApps) pageApps.style.display = 'block';
            setHeader('Приложения к алгоритмам', true);
            if (appsSearchInput) filterApps();
            applyScroll(opts, 'apps');
            return;
        }

        if (page === 'calculators') {
            hideAllPages();
            if (pageCalculators) pageCalculators.style.display = 'block';
            setHeader('Калькуляторы', true);
            if (calculatorsSearchInput) filterCalculators();
            applyScroll(opts, 'calculators');
            return;
        }

        if (page === 'algorithms') {
            returnAlgorithmContainers();
            hideAllPages();
            if (pageAlgorithms) pageAlgorithms.style.display = 'block';
            setHeader('Взрослые', true);
            if (algorithmsSearchInput) filterAlgorithms();
            applyScroll(opts, 'algorithms');
            return;
        }

        if (page === 'algorithms-child') {
            returnAlgorithmContainers();
            hideAllPages();
            if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'block';
            setHeader('Детские', true);
            if (algorithmsChildSearchInput) filterAlgorithmsChild();
            applyScroll(opts, 'algorithms-child');
            return;
        }

        if (page === 'algorithms-list' || page === 'algorithms-child-list') {
            const isChild = (page === 'algorithms-child-list');
            const listPage = isChild ? pageAlgorithmsChildList : pageAlgorithmsList;
            hideAllPages();
            if (listPage) listPage.style.display = 'block';
            setHeader(state.nosology || 'Алгоритмы', true);
            returnAlgorithmContainers();
            openAlgorithmsListInternal(isChild ? 'child' : 'adult', state.nosology);
            applyScroll(opts, state.scrollKey || ((isChild ? 'algorithms-list:child:' : 'algorithms-list:adult:') + state.nosology));
            return;
        }

        if (page === 'icd10-sections') {
            hideAllPages();
            if (pageIcd10Sections) pageIcd10Sections.style.display = 'block';
            setHeader('МКБ-10', true);
            currentIcd10SubList = null;
            if (icd10SearchInput) filterIcd10Sections();
            applyScroll(opts, 'icd10-sections');
            return;
        }

        if (page === 'icd10-sublist') {
            hideAllPages();
            if (pageIcd10List) pageIcd10List.style.display = 'block';
            setHeader('МКБ-10', true);
            currentIcd10SubList = state.sub;
            renderIcd10SubListItems(state.sub);
            applyScroll(opts, 'icd10-sublist:' + state.sub);
            return;
        }

        if (page === 'icd10-list') {
            hideAllPages();
            if (pageIcd10List) pageIcd10List.style.display = 'block';
            setHeader('МКБ-10', true);
            if (icd10ListContent) icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px;">Загрузка...</div>';
            const scriptSrc = `МКБ/КЛАСС ${state.scriptId}.js`;
            if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
                const script = document.createElement('script');
                script.src = scriptSrc;
                script.onload = () => renderIcd10Codes(state.scriptId);
                script.onerror = () => {
                    if (icd10ListContent) icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px; color:red;">Ошибка загрузки раздела</div>';
                };
                document.body.appendChild(script);
            } else {
                renderIcd10Codes(state.scriptId);
            }
            applyScroll(opts, 'icd10-list:' + state.scriptId);
            return;
        }

        if (page === 'single-calc') {
            hideAllPages();
            if (pageSingleCalculator) pageSingleCalculator.style.display = 'block';
            setHeader(state.title || 'Калькулятор', true);
            if (calcRenderContainer) calcRenderContainer.innerHTML = state.contentHtml || '';
            const initFn = calcInitMap[state.calcId];
            if (typeof initFn === 'function') setTimeout(initFn, 50);
            applyScroll(opts, state.scrollKey || 'single-calc');
            return;
        }

        if (page === 'single-algorithm' || page === 'single-algorithm-child') {
            hideAllPages();
            if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'block';
            setHeader(state.nosology || state.title || 'Алгоритм', true);
            renderAlgorithmTable(state.title, state.rows, state.note);
            applyScroll(opts, 'single-alg');
            return;
        }

        if (page === 'app-doc') {
            const docPage = ensureAppDocPage();
            hideAllPages();
            if (docPage) docPage.style.display = 'block';
            setHeader(state.docHeader || '', true);
            if (docPage) docPage.innerHTML = state.html || '';
            if (docPage) docPage.querySelectorAll('.zoom-table-wrap').forEach(initAppZoom);
            applyScroll(opts, state.scrollKey || 'app-doc');
            return;
        }

        if (page === 'install') {
            hideAllPages();
            const pageInstallEl = document.getElementById('page-install');
            if (pageInstallEl) pageInstallEl.style.display = 'block';
            setHeader('Установка приложения', true);
            applyScroll(opts, 'install');
            return;
        }

        hideAllPages();
        if (pageMain) pageMain.style.display = 'block';
        setHeader('СМП Шпаргалки', false);
        resetPageScroll();
    }

    function applyScroll(opts, key) {
        if (opts && opts.restoreScroll) {
            const saved = scrollPositions[key];
            setScrollTop(typeof saved === 'number' ? saved : 0);
        } else {
            resetPageScroll();
        }
    }

    // =========================================
    // 9. ОТКРЫТИЕ СПИСКОВ (БЕЗ ИСТОРИИ)
    // =========================================
    function returnTemplateContainers() {
        if (!templatesListContent) return;
        Array.from(templatesListContent.children).forEach(node => {
            if (templatesStore) templatesStore.appendChild(node);
        });
        templatesListContent.innerHTML = '';
    }

    function openTemplatesListInternal(nosology) {
        if (!templatesListContent) return;
        const baseId = TPL_CONTAINER_IDS[nosology] || (nosology || '').replace(/\s+/g, '_');
        const source = templatesStore
            ? templatesStore.querySelector('.accordion-content[id="' + baseId + '"]')
            : null;
        templatesListContent.innerHTML = '';
        if (source && source.children.length > 0) {
            templatesListContent.appendChild(source);
            source.style.display = '';
        } else {
            templatesListContent.innerHTML = '<div style="text-align:center; padding:20px;">Шаблоны не найдены</div>';
        }
    }

    function returnAlgorithmContainers() {
        [algorithmsListContent, algorithmsChildListContent].forEach(container => {
            if (!container) return;
            Array.from(container.children).forEach(node => {
                if (node.id && node.id.endsWith('_Алгоритмы')) {
                    (node._homeStore || algorithmsStore).appendChild(node);
                }
            });
            container.innerHTML = '';
        });
    }

    function openAlgorithmsListInternal(type, nosology) {
        const isChild = (type === 'child');
        const listContent = isChild ? algorithmsChildListContent : algorithmsListContent;
        if (!listContent) return;
        const store = isChild ? algorithmsChildStore : algorithmsStore;
        if (!store) return;

        let baseId;
        if (isChild) {
            baseId = CHILD_CONTAINER_IDS[nosology]
                || ('Детская_' + (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы');
        } else {
            baseId = (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы';
        }
        const source = store.querySelector('.accordion-content[id="' + baseId + '"]');
        listContent.innerHTML = '';
        if (source && source.children.length > 0) {
            source._homeStore = store;
            listContent.appendChild(source);
            source.style.display = '';
        } else {
            listContent.innerHTML = '<div style="text-align:center; padding:20px;">Алгоритмы не найдены</div>';
        }
    }

    // =========================================
    // 10. ПУБЛИЧНЫЕ ФУНКЦИИ ПЕРЕХОДОВ
    // =========================================
    window.goToTemplates = function () {
        pushAndRender({ page: 'templates', scrollKey: 'templates', hash: '#templates' });
    };
    window.goToShpargalki = function () {
        pushAndRender({ page: 'shpargalki', scrollKey: 'shpargalki', hash: '#shpargalki' });
    };
    window.goToApps = function () {
        pushAndRender({ page: 'apps', scrollKey: 'apps', hash: '#apps' });
    };
    window.goToCalculators = function () {
        pushAndRender({ page: 'calculators', scrollKey: 'calculators', hash: '#calculators' });
    };
    window.goToAlgorithms = function () {
        pushAndRender({ page: 'algorithms', scrollKey: 'algorithms', hash: '#algorithms' });
    };
    window.goToAlgorithmsChild = function () {
        pushAndRender({ page: 'algorithms-child', scrollKey: 'algorithms-child', hash: '#algorithms-child' });
    };
    window.goToIcd10Sections = function () {
        pushAndRender({ page: 'icd10-sections', scrollKey: 'icd10-sections', hash: '#icd10' });
    };

    window.openTemplatesList = function (nosology) {
        pushAndRender({
            page: 'templates-list',
            nosology: nosology,
            scrollKey: 'templates-list:' + nosology,
            hash: '#templates-list'
        });
    };

    window.openAlgorithmsList = function (type, nosology) {
        const isChild = (type === 'child');
        pushAndRender({
            page: isChild ? 'algorithms-child-list' : 'algorithms-list',
            type: type,
            nosology: nosology,
            scrollKey: (isChild ? 'algorithms-list:child:' : 'algorithms-list:adult:') + nosology,
            hash: '#algorithms-list'
        });
    };

    window.openIcd10SubList = function (title, subId) {
        pushAndRender({
            page: 'icd10-sublist',
            sub: subId,
            title: title,
            scrollKey: 'icd10-sublist:' + subId,
            hash: '#icd10-sub'
        });
    };

    window.openIcd10Category = function (categoryTitle, scriptId) {
        pushAndRender({
            page: 'icd10-list',
            scriptId: scriptId,
            title: categoryTitle,
            scrollKey: 'icd10-list:' + scriptId,
            hash: '#icd10-section'
        });
    };

    window.openCalculatorPage = function (title, contentHtml, initFunc) {
        const calcId = 'calc_' + (++calcSeq);
        if (typeof initFunc === 'function') calcInitMap[calcId] = initFunc;
        pushAndRender({
            page: 'single-calc',
            title: title,
            contentHtml: contentHtml,
            calcId: calcId,
            scrollKey: 'single-calc:' + calcId,
            hash: '#calculator'
        });
    };

    window.openAlgorithmPage = function (title, rows, nosology, pageType, note) {
        pushAndRender({
            page: pageType === 'child' ? 'single-algorithm-child' : 'single-algorithm',
            title: title,
            rows: rows,
            nosology: nosology,
            note: note,
            scrollKey: 'single-alg',
            hash: '#algorithm'
        });
    };

    // =========================================
    // 11. РЕНДЕР ТАБЛИЦЫ АЛГОРИТМА
    // =========================================
    function renderAlgorithmTable(title, rows, note) {
        if (!algorithmRenderContainer) return;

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
        html += `</div>
            <div class="swipe-indicator-container">
                <div class="swipe-dot active"></div>
                <div class="swipe-dot"></div>
            </div>`;

        algorithmRenderContainer.innerHTML = html;

        const headerText = algorithmRenderContainer.querySelector('#active-header-text');
        const dots = algorithmRenderContainer.querySelectorAll('.swipe-dot');
        const slideContents = algorithmRenderContainer.querySelectorAll('.slide-content');
        const scrollWrapper = algorithmRenderContainer.querySelector('.algorithm-scroll-wrapper');
        const noteEl = algorithmRenderContainer.querySelector('#algorithm-note');

        let touchStartX = 0;
        let touchStartY = 0;
        let currentSlide = 0;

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

        function updateSlide(index) {
            currentSlide = index;
            if (headerText) headerText.textContent = (index === 0) ? 'Объем медицинской помощи' : 'Тактика';
            slideContents.forEach(el => {
                if (parseInt(el.getAttribute('data-slide')) === index) el.classList.add('active-slide');
                else el.classList.remove('active-slide');
            });
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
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

    // =========================================
    // 12. МКБ-10 (ЗАГРУЗКА ВСЕХ КЛАССОВ ДЛЯ ПОИСКА)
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
                if (searchInput && searchInput.value.trim() !== '') runGlobalSearch();
            }
        }
        ids.forEach(id => {
            const src = `МКБ/КЛАСС ${id}.js`;
            if (document.querySelector(`script[src="${src}"]`)) { remaining--; checkDone(); return; }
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

        btn.addEventListener('click', () => {
            window.openModal("", item.content);
        });

        return btn;
    }

    function filterIcd10Sections() {
        if (!icd10SearchInput) return;
        const searchValue = icd10SearchInput.value.trim().toLowerCase();
        if (clearIcd10SearchBtn) clearIcd10SearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';

        function getMatchesFor(btn) {
            const id = btn.getAttribute('data-id');
            const subId = btn.getAttribute('data-sub');
            const title = btn.textContent.trim().toLowerCase();

            if (searchValue === '') return { titleMatch: true, matchedCodes: [] };

            const titleMatch = matchesQuery(title, searchValue);

            let dataArr = [];
            const data = id ? window[`icd10Data_${id}`] : null;
            if (data) dataArr = dataArr.concat(data);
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

            return { titleMatch, matchedCodes };
        }

        document.querySelectorAll('#icd10-sections-list .icd10-section-btn').forEach(btn => {
            const next = btn.nextElementSibling;
            if (next && next.classList.contains('icd10-search-matches')) next.remove();

            const { titleMatch, matchedCodes } = getMatchesFor(btn);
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

    function renderIcd10Codes(scriptId) {
        const data = window[`icd10Data_${scriptId}`];
        if (!data || !icd10ListContent) return;
        icd10ListContent.innerHTML = '';
        data.forEach(item => icd10ListContent.appendChild(createIcd10CodeButton(item)));
    }

    // =========================================
    // 13. ЗУМ ДЛЯ ТАБЛИЦ/КАРТИНОК
    // =========================================
    const APP_ZOOM_MAX = 4;

    function initAppZoom(wrap) {
        if (wrap.dataset.zoomInit === '1') return;
        wrap.dataset.zoomInit = '1';

        const inner = wrap.querySelector('.zoom-table-inner') || wrap.querySelector('.zoom-img-inner');
        if (!inner) return;
        const img = inner.querySelector('img');
        const isImage = !!img;

        let scale = 1, fitScale = 1, naturalW = 0, naturalH = 0, offsetX = 0;
        let pinchStartDist = 0, pinchStartScale = 1;
        let panStartX = 0, panStartY = 0, panBaseOffset = 0;
        let touchMode = null;

        function measure() {
            if (isImage) {
                if (img.naturalWidth > 0) {
                    naturalW = img.naturalWidth;
                    naturalH = img.naturalHeight;
                } else {
                    naturalW = wrap.clientWidth || 1;
                    naturalH = 1;
                }
            } else {
                inner.style.width = '900px';
                naturalW = inner.offsetWidth;
                naturalH = inner.offsetHeight;
            }
            fitScale = Math.min(1, (wrap.clientWidth || 1) / naturalW);
            scale = fitScale;
            offsetX = 0;
        }

        function maxOffsetX() {
            return Math.max(0, naturalW * scale - wrap.clientWidth);
        }

        function apply() {
            if (isImage && scale <= fitScale * 1.001) {
                inner.style.width = wrap.clientWidth + 'px';
                img.style.width = '100%';
                img.style.height = 'auto';
                inner.style.transform = 'none';
                inner.style.transformOrigin = 'top left';
                wrap.style.height = '';
                return;
            }
            offsetX = Math.min(Math.max(offsetX, -maxOffsetX()), 0);
            inner.style.transformOrigin = 'top left';
            if (isImage) {
                inner.style.width = naturalW + 'px';
                img.style.width = naturalW + 'px';
                img.style.height = 'auto';
            }
            inner.style.transform = `translateX(${offsetX}px) scale(${scale})`;
            wrap.style.height = (naturalH * scale) + 'px';
        }

        function setScale(newScale, cx) {
            const wr = wrap.getBoundingClientRect();
            const anchorX = (cx !== undefined) ? (cx - wr.left) : wr.width / 2;
            const k = newScale / scale;
            offsetX = anchorX - (anchorX - offsetX) * k;
            scale = Math.min(Math.max(newScale, fitScale), APP_ZOOM_MAX);
            apply();
        }

        function reset() { scale = fitScale; offsetX = 0; apply(); }

        function boot() { measure(); requestAnimationFrame(apply); }

        if (isImage && !img.complete) {
            img.addEventListener('load', boot, { once: true });
            img.addEventListener('error', boot, { once: true });
            measure();
            requestAnimationFrame(apply);
        } else {
            boot();
        }

        window.addEventListener('resize', () => {
            if (!wrap.isConnected) return;
            measure();
            apply();
        });

        wrap.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                touchMode = 'pinch';
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                pinchStartDist = Math.hypot(dx, dy);
                pinchStartScale = scale;
            } else if (e.touches.length === 1) {
                touchMode = 'pending';
                panStartX = e.touches[0].clientX;
                panStartY = e.touches[0].clientY;
                panBaseOffset = offsetX;
            }
        }, { passive: true });

        wrap.addEventListener('touchmove', (e) => {
            if (touchMode === 'pinch' && e.touches.length === 2) {
                e.preventDefault();
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                const dist = Math.hypot(dx, dy);
                if (pinchStartDist > 0) {
                    setScale(pinchStartScale * (dist / pinchStartDist),
                        (e.touches[0].clientX + e.touches[1].clientX) / 2);
                }
            } else if (touchMode === 'pending' && e.touches.length === 1) {
                const dx = e.touches[0].clientX - panStartX;
                const dy = e.touches[0].clientY - panStartY;
                if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8 && maxOffsetX() > 0) {
                    touchMode = 'pan-h';
                } else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
                    touchMode = 'page';
                }
            } else if (touchMode === 'pan-h' && e.touches.length === 1) {
                e.preventDefault();
                offsetX = panBaseOffset + (e.touches[0].clientX - panStartX);
                apply();
            }
        }, { passive: false });

        wrap.addEventListener('touchend', (e) => { if (e.touches.length === 0) touchMode = null; });

        let lastTap = 0;
        wrap.addEventListener('click', () => {
            const now = Date.now();
            if (now - lastTap < 300) reset();
            lastTap = now;
        });
    }

    function ensureAppDocPage() {
        let page = document.getElementById('page-app-doc');
        if (page) return page;
        const content = document.querySelector('.app-content');
        if (!content) return null;
        page = document.createElement('div');
        page.id = 'page-app-doc';
        page.style.display = 'none';
        content.appendChild(page);
        return page;
    }

    function wrapTableBlock(tableHtml) {
        return `
            <div class="zoom-table-wrap">
                <div class="zoom-table-inner doc-style">${tableHtml}</div>
            </div>
        `;
    }

    // =========================================
    // 14. ОТКРЫТИЕ ДОКУМЕНТОВ (С ЗАПИСЬЮ В ИСТОРИЮ)
    // =========================================
    function buildAppDocHtml(item) {
        let html = '<div class="app-doc-container">';
        if (item.docTitle) html += `<div class="doc-title">${item.docTitle}</div>`;
        if (item.noteBefore) html += `<div class="doc-note">${item.noteBefore}</div>`;
        if (item.imageBefore) {
            if (item.imageBeforeTitle) html += `<div class="doc-subtitle">${item.imageBeforeTitle}</div>`;
            html += `
                <div class="zoom-table-wrap">
                    <div class="zoom-img-inner"><img src="${item.imageBefore}" alt=""></div>
                </div>
            `;
        }
        if (item.table) {
            if (item.tableTitle) html += `<div class="doc-subtitle">${item.tableTitle}</div>`;
            html += wrapTableBlock(item.table);
        } else if (item.image) {
            html += `
                <div class="zoom-table-wrap">
                    <div class="zoom-img-inner"><img src="${item.image}" alt="${item.text || ''}"></div>
                </div>
            `;
        }
        if (item.noteAfter) html += `<div class="doc-note">${item.noteAfter}</div>`;
        if (item.imageMid) {
            if (item.imageMidTitle) html += `<div class="doc-subtitle">${item.imageMidTitle}</div>`;
            html += `
                <div class="zoom-table-wrap">
                    <div class="zoom-img-inner"><img src="${item.imageMid}" alt=""></div>
                </div>
            `;
        }
        if (item.table2) {
            if (item.table2Title) html += `<div class="doc-subtitle">${item.table2Title}</div>`;
            html += wrapTableBlock(item.table2);
        }
        if (item.note) html += `<div class="doc-note">${item.note}</div>`;
        html += '</div>';
        return html;
    }

    window.openAppDocPage = function (item) {
        pushAndRender({
            page: 'app-doc',
            docHeader: item.text || '',
            html: buildAppDocHtml(item),
            scrollKey: 'app-doc:' + (item.text || ''),
            hash: '#app-doc'
        });
    };

    window.openShpargalkaDocPage = function (item) {
        const content = (item.modal || '').replace(/\n/g, '<br>');
        let html = '<div class="app-doc-container">';
        if (item.docTitle) html += `<div class="doc-title">${item.docTitle}</div>`;
        html += content;
        html += '</div>';
        pushAndRender({
            page: 'app-doc',
            docHeader: item.text || '',
            html: html,
            scrollKey: 'app-doc:' + (item.text || ''),
            hash: '#shpargalki-doc'
        });
    };

    window.openTemplateDocPage = function (item) {
        const rawContent = item.modal || item.content || '';
        const content = rawContent.replace(/\n/g, '<br>');
        let html = '<div class="app-doc-container">';
        if (item.docTitle) html += `<div class="doc-title">${item.docTitle}</div>`;
        html += content;
        html += '</div>';
        pushAndRender({
            page: 'app-doc',
            docHeader: item.text || '',
            html: html,
            scrollKey: 'app-doc:' + (item.text || ''),
            hash: '#templates-doc'
        });
    };

    // =========================================
    // 15. КНОПКИ МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (appsMenuBtn) appsMenuBtn.addEventListener('click', () => window.goToApps());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());
    if (algorithmsAdultMenuBtn) algorithmsAdultMenuBtn.addEventListener('click', () => window.goToAlgorithms());
    if (algorithmsChildMenuBtn) algorithmsChildMenuBtn.addEventListener('click', () => window.goToAlgorithmsChild());
    if (icd10MenuBtn) icd10MenuBtn.addEventListener('click', () => window.goToIcd10Sections());

    (function setupInstallButton() {
        const btn = document.getElementById('install-menu-btn');
        if (!btn) return;
        const fresh = btn.cloneNode(true);
        btn.parentNode.replaceChild(fresh, btn);
        fresh.addEventListener('click', () => {
            pushAndRender({ page: 'install', scrollKey: 'install', hash: '#install' });
        });
    })();

    // =========================================
    // 16. ПРИЛОЖЕНИЯ: РЕНДЕР СПИСКА
    // =========================================
    function renderAppsList() {
        if (!appsList) return;
        if (typeof AppsData === 'undefined') {
            console.error('[Приложения] AppsData не найден. Подключите Скрипты/Приложения.js ДО app.js.');
            return;
        }
        appsList.innerHTML = '';
        AppsData.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'list-item-btn';
            btn.textContent = item.text;
            btn.type = 'button';
            btn.addEventListener('click', () => {
                if (item.docTitle) {
                    window.openAppDocPage(item);
                    return;
                }
                if (typeof window.openModal !== 'function') return;
                window.openModal(item.text, `<img class="app-view-img" src="${item.image}" alt="${item.text}">`);
            });
            appsList.appendChild(btn);
        });
    }
    renderAppsList();

    // =========================================
    // 17. ОБРАБОТЧИКИ СИНИХ/ЗЕЛЁНЫХ КНОПОК
    // =========================================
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

    document.querySelectorAll('#templates-list [data-tpl-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openTemplatesList(btn.getAttribute('data-tpl-nosology')));
    });

    document.querySelectorAll('#page-algorithms [data-alg-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openAlgorithmsList('adult', btn.getAttribute('data-alg-nosology')));
    });
    document.querySelectorAll('#page-algorithms-child [data-alg-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openAlgorithmsList('child', btn.getAttribute('data-alg-nosology')));
    });

    if (backBtn) backBtn.addEventListener('click', () => history.back());

    // =========================================
    // 18. ТЕМА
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
    // 19. ГЛОБАЛЬНЫЙ ПОИСК
    // =========================================
    let algTabPreference = 'adult';

    function collectGlobalResults(searchValue) {
        const res = {
            templates: [],
            icd10: [],
            algAdult: [],
            algChild: [],
            apps: [],
            shpargalki: [],
            calc: []
        };

        if (templatesStore) {
            templatesStore.querySelectorAll('.accordion-content button').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.templates.push(btn);
            });
        }

        document.querySelectorAll('#icd10-sections-list .icd10-section-btn').forEach(sectionBtn => {
            const id = sectionBtn.getAttribute('data-id');
            const subId = sectionBtn.getAttribute('data-sub');
            let dataArr = [];
            const data = id ? window[`icd10Data_${id}`] : null;
            if (data) dataArr = dataArr.concat(data);
            if (subId && icd10SubSections[subId]) {
                icd10SubSections[subId].forEach(child => {
                    const childData = window[`icd10Data_${child.id}`];
                    if (childData) dataArr = dataArr.concat(childData);
                });
            }
            dataArr.forEach(item => {
                const text = `${item.name || ''} ${stripHtml(item.content || '')}`.toLowerCase();
                if (matchesQuery(text, searchValue) && !res.icd10.includes(item)) {
                    res.icd10.push(item);
                }
            });
        });

        if (algorithmsStore) {
            algorithmsStore.querySelectorAll('.accordion-content button').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.algAdult.push(btn);
            });
        }
        if (algorithmsChildStore) {
            algorithmsChildStore.querySelectorAll('.accordion-content button').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.algChild.push(btn);
            });
        }

        if (appsList) {
            appsList.querySelectorAll('.list-item-btn').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.apps.push(btn);
            });
        }

        document.querySelectorAll('#shpargalki-list .list-item-btn').forEach(btn => {
            if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.shpargalki.push(btn);
        });

        document.querySelectorAll('#calculators-list .calculator-btn').forEach(btn => {
            if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.calc.push(btn);
        });

        return res;
    }

    function buildGlobalMatches(nodes, cls) {
        const wrap = document.createElement('div');
        wrap.className = 'global-matches';
        nodes.forEach(orig => {
            const clone = orig.cloneNode(true);
            clone.type = 'button';
            clone.className = cls;
            clone.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                orig.click();
            });
            wrap.appendChild(clone);
        });
        return wrap;
    }

    function clearAllSectionSearchFields() {
        const fields = [
            templateSearchInput, shpargalkiSearchInput, appsSearchInput,
            calculatorsSearchInput, algorithmsSearchInput,
            algorithmsChildSearchInput, icd10SearchInput
        ];
        fields.forEach(f => { if (f) f.value = ''; });
        const clearBtns = [
            clearTemplateSearchBtn, clearCalculatorsSearchBtn,
            clearAlgorithmsSearchBtn, clearAlgorithmsChildSearchBtn,
            clearIcd10SearchBtn
        ];
        clearBtns.forEach(b => { if (b) b.style.display = 'none'; });
        if (typeof filterTemplates === 'function') filterTemplates();
        if (typeof filterShpargalki === 'function') filterShpargalki();
        if (typeof filterApps === 'function') filterApps();
        if (typeof filterCalculators === 'function') filterCalculators();
        if (typeof filterAlgorithms === 'function') filterAlgorithms();
        if (typeof filterAlgorithmsChild === 'function') filterAlgorithmsChild();
        if (typeof filterIcd10Sections === 'function') filterIcd10Sections();
    }

    function clearMainSearch() {
        if (searchInput) searchInput.value = '';
        if (clearMainSearchBtn) clearMainSearchBtn.style.display = 'none';
        if (mainMenu) mainMenu.style.display = '';
        if (globalSearchResults) {
            globalSearchResults.style.display = 'none';
            globalSearchResults.innerHTML = '';
        }
        resetPageScroll();
    }

    function renderGlobalResults(res) {
        if (!globalSearchResults) return;
        globalSearchResults.innerHTML = '';

        const hasAny = res.templates.length || res.icd10.length ||
            res.algAdult.length || res.algChild.length ||
            res.apps.length || res.shpargalki.length || res.calc.length;

        if (!hasAny) {
            globalSearchResults.innerHTML = '<div class="global-search-empty">Ничего не найдено</div>';
            return;
        }

        function addGroupHeader(text, clickHandler) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'menu-btn search-group-btn';
            btn.textContent = text;
            btn.onclick = clickHandler;
            globalSearchResults.appendChild(btn);
        }

        if (res.templates.length) {
            addGroupHeader('Шаблоны карт вызовов', () => { window.goToTemplates(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.templates, 'template-btn'));
        }

        const algTotal = res.algAdult.length + res.algChild.length;
        if (algTotal) {
            if (res.algAdult.length && res.algChild.length) {
                const groupBtn = document.createElement('button');
                groupBtn.type = 'button';
                groupBtn.className = 'menu-btn search-group-btn alg-toggle-btn';
                groupBtn.innerHTML = `
                    <span class="alg-toggle">
                        <span class="alg-toggle-part ${algTabPreference === 'adult' ? 'active' : ''}" data-side="adult">Взрослые алгоритмы</span>
                        <span class="alg-toggle-part ${algTabPreference === 'child' ? 'active' : ''}" data-side="child">Детские алгоритмы</span>
                    </span>`;
                globalSearchResults.appendChild(groupBtn);

                const adultWrap = buildGlobalMatches(res.algAdult, 'template-btn');
                const childWrap = buildGlobalMatches(res.algChild, 'template-btn');
                adultWrap.style.display = algTabPreference === 'adult' ? 'flex' : 'none';
                childWrap.style.display = algTabPreference === 'child' ? 'flex' : 'none';
                globalSearchResults.appendChild(adultWrap);
                globalSearchResults.appendChild(childWrap);

                groupBtn.querySelectorAll('.alg-toggle-part').forEach(part => {
                    part.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const side = part.getAttribute('data-side');
                        algTabPreference = side;
                        groupBtn.querySelectorAll('.alg-toggle-part').forEach(p => {
                            p.classList.toggle('active', p === part);
                        });
                        adultWrap.style.display = side === 'adult' ? 'flex' : 'none';
                        childWrap.style.display = side === 'child' ? 'flex' : 'none';
                    });
                });
            } else {
                const isAdult = res.algAdult.length > 0;
                addGroupHeader(
                    isAdult ? 'Взрослые алгоритмы' : 'Детские алгоритмы',
                    () => {
                        if (isAdult) window.goToAlgorithms(); else window.goToAlgorithmsChild();
                    }
                );
                globalSearchResults.appendChild(
                    buildGlobalMatches(isAdult ? res.algAdult : res.algChild, 'template-btn')
                );
            }
        }

        if (res.icd10.length) {
            addGroupHeader('МКБ-10', () => { window.goToIcd10Sections(); });
            const wrap = document.createElement('div');
            wrap.className = 'global-matches';
            res.icd10.forEach(item => wrap.appendChild(createIcd10CodeButton(item)));
            globalSearchResults.appendChild(wrap);
        }

        if (res.apps.length) {
            addGroupHeader('Приложения к алгоритмам', () => { window.goToApps(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.apps, 'list-item-btn'));
        }

        if (res.shpargalki.length) {
            addGroupHeader('Шпаргалки', () => { window.goToShpargalki(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.shpargalki, 'list-item-btn'));
        }

        if (res.calc.length) {
            addGroupHeader('Калькуляторы', () => { window.goToCalculators(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.calc, 'calculator-btn'));
        }
    }

    function runGlobalSearch() {
        if (!searchInput || !mainMenu || !globalSearchResults) return;
        const searchValue = searchInput.value.trim().toLowerCase();
        if (clearMainSearchBtn) {
            clearMainSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        if (searchValue === '') {
            mainMenu.style.display = '';
            globalSearchResults.style.display = 'none';
            globalSearchResults.innerHTML = '';
            return;
        }
        const res = collectGlobalResults(searchValue);
        renderGlobalResults(res);
        mainMenu.style.display = 'none';
        globalSearchResults.style.display = 'flex';
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            clearTimeout(globalSearchTimer);
            globalSearchTimer = setTimeout(runGlobalSearch, 150);
            ensureIcd10ScriptsLoaded();
        });
    }

    if (clearMainSearchBtn) {
        clearMainSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            runGlobalSearch();
            searchInput.focus();
        });
    }

    // =========================================
    // 20. ФИЛЬТРЫ РАЗДЕЛОВ
    // =========================================
    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();
        if (clearTemplateSearchBtn) {
            clearTemplateSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }

        function norm(s) {
            return (s || '').toLowerCase().replace(/\s+/g, '_');
        }

        document.querySelectorAll('#templates-list .accordion-header').forEach(button => {
            const nosology = button.getAttribute('data-tpl-nosology');
            const title = button.textContent.trim().toLowerCase();

            const next = button.nextElementSibling;
            if (next && next.classList.contains('template-search-matches')) next.remove();

            if (searchValue === '') { button.style.display = ''; return; }

            const titleMatch = matchesQuery(title, searchValue);

            let container = null;
            if (templatesStore) {
                const targetNorm = norm(nosology);
                container = Array.from(templatesStore.querySelectorAll('.accordion-content'))
                    .find(c => norm(c.id) === targetNorm) || null;

                if (!container && TPL_CONTAINER_IDS[nosology]) {
                    container = templatesStore.querySelector(
                        '.accordion-content[id="' + TPL_CONTAINER_IDS[nosology] + '"]'
                    );
                }
            }

            let matched = [];
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.tagName === 'BUTTON' &&
                        matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matched.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matched.length > 0;
            button.style.display = isMatch ? '' : 'none';
            if (matched.length > 0) {
                const block = document.createElement('div');
                block.className = 'template-search-matches';
                matched.forEach(orig => {
                    const clone = orig.cloneNode(true);
                    clone.type = 'button';
                    clone.addEventListener('click', () => orig.click());
                    block.appendChild(clone);
                });
                button.after(block);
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

    function filterApps() {
        if (!appsSearchInput) return;
        const searchValue = appsSearchInput.value.trim().toLowerCase();
        document.querySelectorAll('#apps-list .list-item-btn').forEach(button => {
            const isMatch = matchesQuery(button.textContent.toLowerCase(), searchValue);
            button.style.display = isMatch ? '' : 'none';
        });
    }
    window.filterApps = filterApps;
    if (appsSearchInput) appsSearchInput.addEventListener('input', filterApps);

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
    window.filterCalculators = filterCalculators;
    if (calculatorsSearchInput) calculatorsSearchInput.addEventListener('input', filterCalculators);
    if (clearCalculatorsSearchBtn) {
        clearCalculatorsSearchBtn.addEventListener('click', () => {
            calculatorsSearchInput.value = '';
            filterCalculators();
            calculatorsSearchInput.focus();
        });
    }

    function filterAlgorithms() {
        if (!algorithmsSearchInput) return;
        const searchValue = algorithmsSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsSearchBtn) {
            clearAlgorithmsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#algorithms-list .accordion-header').forEach(button => {
            const nosology = button.getAttribute('data-alg-nosology');
            const title = button.textContent.trim().toLowerCase();

            const next = button.nextElementSibling;
            if (next && next.classList.contains('algorithm-search-matches')) next.remove();

            if (searchValue === '') { button.style.display = ''; return; }

            const titleMatch = matchesQuery(title, searchValue);
            let matched = [];
            const baseId = (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы';
            const container = algorithmsStore
                ? algorithmsStore.querySelector('.accordion-content[id="' + baseId + '"]')
                : null;
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.tagName === 'BUTTON' &&
                        matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matched.push(btn);
                    }
                });
            }
            const isMatch = titleMatch || matched.length > 0;
            button.style.display = isMatch ? '' : 'none';
            if (matched.length > 0) {
                const block = document.createElement('div');
                block.className = 'algorithm-search-matches';
                matched.forEach(orig => {
                    const clone = orig.cloneNode(true);
                    clone.type = 'button';
                    clone.addEventListener('click', () => orig.click());
                    block.appendChild(clone);
                });
                button.after(block);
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

    function filterAlgorithmsChild() {
        if (!algorithmsChildSearchInput) return;
        const searchValue = algorithmsChildSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsChildSearchBtn) {
            clearAlgorithmsChildSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#algorithms-child-list .accordion-header').forEach(button => {
            const nosology = button.getAttribute('data-alg-nosology');
            const title = button.textContent.trim().toLowerCase();

            const next = button.nextElementSibling;
            if (next && next.classList.contains('algorithm-search-matches')) next.remove();

            if (searchValue === '') { button.style.display = ''; return; }

            const titleMatch = matchesQuery(title, searchValue);
            let matched = [];
            const baseId = CHILD_CONTAINER_IDS[nosology]
                || ('Детская_' + (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы');
            const container = algorithmsChildStore
                ? algorithmsChildStore.querySelector('.accordion-content[id="' + baseId + '"]')
                : null;
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.tagName === 'BUTTON' &&
                        matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matched.push(btn);
                    }
                });
            }
            const isMatch = titleMatch || matched.length > 0;
            button.style.display = isMatch ? '' : 'none';
            if (matched.length > 0) {
                const block = document.createElement('div');
                block.className = 'algorithm-search-matches';
                matched.forEach(orig => {
                    const clone = orig.cloneNode(true);
                    clone.type = 'button';
                    clone.addEventListener('click', () => orig.click());
                    block.appendChild(clone);
                });
                button.after(block);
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

    // =========================================
    // 21. МОДАЛЬНОЕ ОКНО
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
        history.pushState({ modal: true }, '', location.pathname + location.search + '#modal');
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
    // 22. СТАРТ
    // =========================================
    hideAllPages();
    if (pageMain) pageMain.style.display = 'block';
    setHeader('СМП Шпаргалки', false);

    if (!history.state) {
        history.replaceState({ page: 'root', scrollKey: 'main' }, '', location.href);
    } else if (history.state.page === 'root' && !history.state.scrollKey) {
        history.replaceState({ page: 'root', scrollKey: 'main' }, '', location.href);
    }

    // =========================================
    // 23. СИСТЕМНАЯ НАЗАД (POPSTATE)
    // =========================================
    window.addEventListener('popstate', (event) => {
        if (templateModal && templateModal.style.display === 'flex') {
            closeModalUI();
            return;
        }

        const newState = event.state || { page: 'root', scrollKey: 'main' };
        const prevKey = lastRenderedKey;

        if (prevKey) scrollPositions[prevKey] = getScrollTop();
        if (prevKey) delete scrollPositions[prevKey];

        // Возвращаем контейнеры в хранилища перед рендером, если уходим со списков
        if (prevKey && prevKey.startsWith('templates-list:')) {
            returnTemplateContainers();
        }
        if (prevKey && prevKey.startsWith('algorithms-list:')) {
            returnAlgorithmContainers();
        }

        if (newState.page === 'root') {
            clearAllSectionSearchFields();
            Object.keys(scrollPositions).forEach(k => {
                if (k !== 'main') delete scrollPositions[k];
            });
        }

        renderByState(newState, { restoreScroll: true });
    });

    // =========================================
    // 24. ОТКРЫТИЕ КАРТИНОК В НОВОЙ ВКЛАДКЕ
    // =========================================
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                window.open(e.target.src, '_blank');
            }
        });
    }

    // =========================================
    // 25. ВЫХОД ИЗ ПРИЛОЖЕНИЯ
    // =========================================
    window.addEventListener('pagehide', () => {
        try { sessionStorage.removeItem('scrollPositions'); } catch (e) {}
    });

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});