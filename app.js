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

    // МКБ-10: поиск на странице разделов
    const icd10SearchInput = document.getElementById('icd10-search-input');
    const clearIcd10SearchBtn = document.getElementById('clear-icd10-search');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');

    // Страница списка шаблонов нозологии (зеленые кнопки)
    const pageTemplatesList = document.getElementById('page-templates-list');
    const templatesListContent = document.getElementById('templates-list-content');
    const templatesStore = document.getElementById('templates-stores');

    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    const pageAlgorithmsChild = document.getElementById('page-algorithms-child');

    // Приложения к алгоритмам
    const pageApps = document.getElementById('page-apps');
    const appsList = document.getElementById('apps-list');

    // Страницы списков алгоритмов нозологии
    const pageAlgorithmsList = document.getElementById('page-algorithms-list');
    const pageAlgorithmsChildList = document.getElementById('page-algorithms-child-list');
    const algorithmsListContent = document.getElementById('algorithms-list-content');
    const algorithmsChildListContent = document.getElementById('algorithms-child-list-content');
    const algorithmsStore = document.getElementById('algorithms-stores');
    const algorithmsChildStore = document.getElementById('algorithms-stores-child');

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
    const appsMenuBtn = document.getElementById('apps-menu-btn');
    const calculatorsMenuBtn = document.getElementById('calculators-menu-btn');
    const algorithmsAdultMenuBtn = document.getElementById('algorithms-adult-menu-btn');
    const algorithmsChildMenuBtn = document.getElementById('algorithms-child-menu-btn');
    const installMenuBtn = document.getElementById('install-menu-btn');

    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');
    const templateModal = document.getElementById('template-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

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

    function getScrollTop() {
        const content = document.querySelector('.app-content');
        return content ? content.scrollTop : (window.scrollY || 0);
    }

    function setScrollTop(pos) {
        const content = document.querySelector('.app-content');
        if (content) content.scrollTop = pos;
        window.scrollTo(0, pos);
    }

    // =========================================
    // 3. LOCALSTORAGE (ТЕМА)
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
    // 3.3. СТЕК НАВИГАЦИИ (ПУТЬ)
    // =========================================
    // Каждая запись — страница с параметрами. Системная «Назад» и кнопка
    // «Назад» идут по стеку тем же путем, каким пришли (в том числе через
    // поиск). Путь стирается, когда пользователь дошел назад до главного меню.
    let navStack = [{ page: 'main' }];

    // Выбор «Взрослые/Детские» в результатах поиска на главной.
    // Сохраняется на всю сессию, чтобы при возврате выбор не сбрасывался.
    let algSearchSide = 'adult';

    // Хранилище позиций скролла по ключам страниц
    const scrollStore = {};

    function pageKey(entry) {
        switch (entry.page) {
            case 'main':             return 'main';
            case 'templates':        return 'templates';
            case 'templates-list':   return 'templates-list';
            case 'shpargalki':       return 'shpargalki';
            case 'calculators':      return 'calculators';
            case 'algorithms':       return 'algorithms';
            case 'algorithms-child': return 'algorithms-child';
            case 'algorithms-list':  return 'algorithms-list-' + entry.type + '-' + entry.nosology;
            case 'apps':             return 'apps';
            case 'install':          return 'install';
            case 'icd10-sections':   return 'icd10-sections';
            case 'icd10-sublist':    return 'icd10-sublist-' + entry.subId;
            case 'icd10-list':       return 'icd10-list-' + entry.scriptId;
            case 'single-calc':      return 'single-calc';
            case 'single-algorithm': return 'single-algorithm';
            case 'app-doc':          return 'app-doc';
        }
        return entry.page;
    }

    function saveCurrentScroll() {
        const cur = navStack[navStack.length - 1];
        if (cur) scrollStore[pageKey(cur)] = getScrollTop();
    }

    // Уборка за страницей, которую покидаем
    function cleanupCurrent(cur) {
        if (!cur) return;
        if (cur.page === 'templates-list') returnTemplateContainers();
        if (cur.page === 'algorithms-list' || cur.page === 'algorithms-child-list') returnAlgorithmContainers();
        if (cur.page === 'app-doc') {
            const page = document.getElementById('page-app-doc');
            const v = page ? page.querySelector('video') : null;
            if (v) v.pause();
        }
    }

    function entriesEqual(a, b) {
        if (!a || !b) return false;
        return a.page === b.page &&
            a.nosology === b.nosology &&
            a.type === b.type &&
            a.subId === b.subId &&
            a.scriptId === b.scriptId &&
            a.title === b.title;
    }

    // Очистка ВСЕХ поисковых строк (кроме главной — она очищается только
    // крестиком или выходом из приложения)
    function clearSubpageSearches() {
        [
            templateSearchInput, shpargalkiSearchInput, appsSearchInput,
            calculatorsSearchInput, algorithmsSearchInput,
            algorithmsChildSearchInput, icd10SearchInput
        ].forEach(inp => { if (inp) inp.value = ''; });

        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
        if (clearCalculatorsSearchBtn) clearCalculatorsSearchBtn.style.display = 'none';
        if (clearAlgorithmsSearchBtn) clearAlgorithmsSearchBtn.style.display = 'none';
        if (clearAlgorithmsChildSearchBtn) clearAlgorithmsChildSearchBtn.style.display = 'none';
        if (clearIcd10SearchBtn) clearIcd10SearchBtn.style.display = 'none';

        filterTemplates();
        filterShpargalki();
        filterApps();
        filterCalculators();
        filterAlgorithms();
        filterAlgorithmsChild();
        filterIcd10Sections();
    }

    // Полная очистка (крестик на главной / выход из приложения)
    function clearAllSearches() {
        if (searchInput) searchInput.value = '';
        if (clearMainSearchBtn) clearMainSearchBtn.style.display = 'none';
        if (mainMenu) mainMenu.style.display = '';
        if (globalSearchResults) {
            globalSearchResults.style.display = 'none';
            globalSearchResults.innerHTML = '';
        }
        clearSubpageSearches();
    }

    // =========================================
    // 3.4. СКРЫТИЕ ВСЕХ СТРАНИЦ (чистое, без побочных эффектов)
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
    // 3.5. ОТРИСОВКА СТРАНИЦЫ ПО ЗАПИСИ СТЕКА
    // =========================================
    // isBack = true  → возврат назад: скролл сбрасывается в 0
    // isBack = false → переход вперед: скролл восстанавливается сохраненный
    function renderEntry(entry, isBack) {
        hideAllPages();

        switch (entry.page) {

            case 'main': {
                if (pageMain) pageMain.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'none';
                if (headerLogo) headerLogo.style.display = '';
                if (themeToggle) themeToggle.style.display = '';
                // Поиск на главной НЕ трогаем: текст и результаты живут,
                // пока их не очистят крестиком или пока приложение закрыто.
                break;
            }

            case 'templates': {
                if (pageTemplates) pageTemplates.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Шаблоны';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterTemplates();
                break;
            }

            case 'templates-list': {
                if (pageTemplatesList) pageTemplatesList.style.display = 'block';
                if (headerTitle) headerTitle.textContent = entry.nosology;
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';

                returnTemplateContainers();
                const baseId = TPL_CONTAINER_IDS[entry.nosology] || (entry.nosology || '').replace(/\s+/g, '_');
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
                break;
            }

            case 'shpargalki': {
                if (pageShpargalki) pageShpargalki.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Шпаргалки';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterShpargalki();
                break;
            }

            case 'calculators': {
                if (pageCalculators) pageCalculators.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Калькуляторы';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterCalculators();
                break;
            }

            case 'algorithms': {
                if (pageAlgorithms) pageAlgorithms.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Взрослые';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterAlgorithms();
                break;
            }

            case 'algorithms-child': {
                if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Детские';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterAlgorithmsChild();
                break;
            }

            case 'algorithms-list': {
                const isChild = (entry.type === 'child');
                const listPage = isChild ? pageAlgorithmsChildList : pageAlgorithmsList;
                const listContent = isChild ? algorithmsChildListContent : algorithmsListContent;

                if (listPage) listPage.style.display = 'block';
                if (headerTitle) headerTitle.textContent = entry.nosology;
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';

                returnAlgorithmContainers();

                function findContainer() {
                    const store = isChild ? algorithmsChildStore : algorithmsStore;
                    if (!store) return null;
                    let baseId;
                    if (isChild) {
                        baseId = CHILD_CONTAINER_IDS[entry.nosology]
                            || ('Детская_' + (entry.nosology || '').replace(/\s+/g, '_') + '_Алгоритмы');
                    } else {
                        baseId = (entry.nosology || '').replace(/\s+/g, '_') + '_Алгоритмы';
                    }
                    return store.querySelector('.accordion-content[id="' + baseId + '"]');
                }

                const source = findContainer();
                listContent.innerHTML = '';
                if (source && source.children.length > 0) {
                    listContent.appendChild(source);
                    source.style.display = '';
                } else {
                    listContent.innerHTML = '<div style="text-align:center; padding:20px;">Алгоритмы не найдены</div>';
                }
                break;
            }

            case 'apps': {
                if (pageApps) pageApps.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Приложения к алгоритмам';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                filterApps();
                break;
            }

            case 'install': {
                const pageInstall = document.getElementById('page-install');
                if (pageInstall) pageInstall.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'Установка приложения на телефон';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                break;
            }

            case 'icd10-sections': {
                if (pageIcd10Sections) pageIcd10Sections.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'МКБ-10';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                currentIcd10SubList = null;
                filterIcd10Sections();
                break;
            }

            case 'icd10-sublist': {
                if (pageIcd10List) pageIcd10List.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'МКБ-10';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                currentIcd10SubList = entry.subId;
                renderIcd10SubListItems(entry.subId);
                break;
            }

            case 'icd10-list': {
                if (pageIcd10List) pageIcd10List.style.display = 'block';
                if (headerTitle) headerTitle.textContent = 'МКБ-10';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';

                if (icd10ListContent) {
                    icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px;">Загрузка...</div>';
                }
                loadIcd10Script(entry.scriptId, () => renderIcd10Codes(entry.scriptId));
                break;
            }

            case 'single-calc': {
                if (pageSingleCalculator) pageSingleCalculator.style.display = 'block';
                if (headerTitle) headerTitle.textContent = entry.title || 'Калькулятор';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';
                if (calcRenderContainer) calcRenderContainer.innerHTML = entry.html || '';
                if (typeof entry.init === 'function') setTimeout(entry.init, 50);
                break;
            }

            case 'single-algorithm': {
                if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'block';
                buildAlgorithmContent(entry.alg);
                break;
            }

            case 'app-doc': {
                const page = document.getElementById('page-app-doc');
                if (!page) break;
                page.innerHTML = buildDocPageHtml(entry.kind, entry.item);

                if (headerTitle) headerTitle.textContent = (entry.item && entry.item.text) || 'Документ';
                if (headerSubtitle) headerSubtitle.style.display = 'none';
                if (backBtn) backBtn.style.display = 'block';
                if (headerLogo) headerLogo.style.display = 'none';
                if (themeToggle) themeToggle.style.display = 'none';

                page.style.display = 'block';
                page.querySelectorAll('.zoom-table-wrap').forEach(initAppZoom);
                break;
            }
        }

        // --- Позиция скролла ---
        const key = pageKey(entry);
        if (isBack) {
            // Возврат назад — скролл сбрасывается
            scrollStore[key] = 0;
            setScrollTop(0);
        } else {
            // Переход вперед — восстанавливаем сохраненный скролл (или 0)
            setScrollTop(typeof scrollStore[key] === 'number' ? scrollStore[key] : 0);
        }
    }

    // =========================================
    // 3.6. НАВИГАЦИЯ: ПЕРЕХОД ВПЕРЕД
    // =========================================
    function navigate(entry) {
        const cur = navStack[navStack.length - 1];

        // Повторный переход на ту же страницу — без дублирования в пути
        if (entriesEqual(cur, entry)) {
            renderEntry(entry, false);
            return;
        }

        saveCurrentScroll();
        cleanupCurrent(cur);

        navStack.push(entry);
        renderEntry(entry, false);
        history.pushState({ index: navStack.length - 1 }, '', '');
    }

    // =========================================
    // 4. ПУБЛИЧНЫЕ ПЕРЕХОДЫ (кнопки меню и т.п.)
    // =========================================
    window.goToTemplates = function () { navigate({ page: 'templates' }); };
    window.goToShpargalki = function () { navigate({ page: 'shpargalki' }); };
    window.goToApps = function () { navigate({ page: 'apps' }); };
    window.goToCalculators = function () { navigate({ page: 'calculators' }); };
    window.goToAlgorithms = function () { navigate({ page: 'algorithms' }); };
    window.goToAlgorithmsChild = function () { navigate({ page: 'algorithms-child' }); };
    window.goToIcd10Sections = function () { navigate({ page: 'icd10-sections' }); };
    window.goToInstall = function () { navigate({ page: 'install' }); };

    // Совместимость: если какой-то внешний скрипт вызывает goBack
    window.goBack = function () { history.back(); };

    // =========================================
    // 4.1. СПИСОК АЛГОРИТМОВ НОЗОЛОГИИ
    // =========================================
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

    window.openAlgorithmsList = function (type, nosology) {
        navigate({ page: 'algorithms-list', type: type, nosology: nosology });
    };

    // =========================================
    // 4.2. СПИСОК ШАБЛОНОВ НОЗОЛОГИИ
    // =========================================
    function returnTemplateContainers() {
        if (!templatesListContent) return;
        Array.from(templatesListContent.children).forEach(node => {
            if (templatesStore) templatesStore.appendChild(node);
        });
        templatesListContent.innerHTML = '';
    }

    window.openTemplatesList = function (nosology) {
        navigate({ page: 'templates-list', nosology: nosology });
    };

    // =========================================
    // 5. МКБ-10 (ЗАГРУЗКА ВСЕХ КЛАССОВ ДЛЯ ПОИСКА ПО СОДЕРЖИМОМУ)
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

    // =========================================
    // 5.0. СОЗДАНИЕ ЗЕЛЕНОЙ КНОПКИ КОДА МКБ-10
    // =========================================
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

    // =========================================
    // 5.1. ПОИСК НА СТРАНИЦЕ РАЗДЕЛОВ МКБ-10
    // =========================================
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

    // =========================================
    // 5.2. СПИСОК ПОДРАЗДЕЛОВ ВТОРОГО УРОВНЯ
    // =========================================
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
        navigate({ page: 'icd10-sublist', subId: subId });
    };

    // =========================================
    // 5.3. СПИСОК КОДОВ МКБ-10
    // =========================================
    function loadIcd10Script(scriptId, cb) {
        const scriptSrc = `МКБ/КЛАСС ${scriptId}.js`;
        if (document.querySelector(`script[src="${scriptSrc}"]`)) {
            cb();
            return;
        }
        const script = document.createElement('script');
        script.src = scriptSrc;
        script.onload = cb;
        script.onerror = () => {
            if (icd10ListContent) {
                icd10ListContent.innerHTML = '<div style="text-align:center; padding:20px; color:red;">Ошибка загрузки раздела</div>';
            }
        };
        document.body.appendChild(script);
    }

    window.openIcd10Category = function (categoryTitle, scriptId) {
        navigate({ page: 'icd10-list', scriptId: scriptId, title: categoryTitle });
    };

    function renderIcd10Codes(scriptId) {
        const data = window[`icd10Data_${scriptId}`];
        if (!data || !icd10ListContent) return;

        icd10ListContent.innerHTML = '';
        data.forEach(item => {
            icd10ListContent.appendChild(createIcd10CodeButton(item));
        });
    }

    // =========================================
    // 6. КАЛЬКУЛЯТОР (переход через стек пути)
    // =========================================
    window.openCalculatorPage = function (title, contentHtml, initFunc) {
        navigate({
            page: 'single-calc',
            title: title,
            html: contentHtml,
            init: initFunc
        });
    };

    // =========================================
    // 6.1. АЛГОРИТМ (ТАБЛИЦА С КАРУСЕЛЬЮ)
    // =========================================
    window.openAlgorithmPage = function (title, rows, nosology, pageType, note) {
        navigate({
            page: 'single-algorithm',
            alg: { title: title, rows: rows, nosology: nosology, pageType: pageType, note: note }
        });
    };

    function buildAlgorithmContent(alg) {
        if (!alg || !algorithmRenderContainer) return;

        if (headerTitle) headerTitle.textContent = alg.nosology || alg.title || 'Алгоритм';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        let html = `<h2 class="algorithm-page-title">${alg.title}</h2>`;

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

        alg.rows.forEach((row) => {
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
        `;

        if (alg.note) {
            html += `<div class="algorithm-note" id="algorithm-note" style="display: none;">${alg.note.replace(/\n/g, '<br>')}</div>`;
        }

        html += `
            </div>

            <div class="swipe-indicator-container">
                <div class="swipe-dot active"></div>
                <div class="swipe-dot"></div>
            </div>
        `;

        algorithmRenderContainer.innerHTML = html;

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
                    requestAnimationFrame(() => {
                        scrollWrapper.scrollTop = scrollWrapper.scrollHeight;
                    });
                }
            };

            scrollWrapper.addEventListener('scroll', checkNoteVisibility, { passive: true });
            setTimeout(checkNoteVisibility, 50);
        }

        function updateSlide(index) {
            currentSlide = index;
            const headerText = algorithmRenderContainer.querySelector('#active-header-text');
            if (headerText) headerText.textContent = (index === 0) ? 'Объем медицинской помощи' : 'Тактика';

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

    // =========================================
    // 6.2. ЗУМ ДОКУМЕНТОВ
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

        function reset() {
            scale = fitScale;
            offsetX = 0;
            apply();
        }

        function boot() {
            measure();
            requestAnimationFrame(apply);
        }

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
                    setScale(
                        pinchStartScale * (dist /
