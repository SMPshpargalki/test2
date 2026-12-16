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

    // Страница списка шаблонов нозологии (зеленые кнопки, как МКБ-10)
    const pageTemplatesList = document.getElementById('page-templates-list');
    const templatesListContent = document.getElementById('templates-list-content');
    const templatesStore = document.getElementById('templates-stores');

    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    const pageAlgorithmsChild = document.getElementById('page-algorithms-child');

    // Приложения к алгоритмам (кнопки строятся из AppsData,
    // Скрипты/Приложения.js — файл только с данными)
    const pageApps = document.getElementById('page-apps');
    const appsList = document.getElementById('apps-list');

    // Страницы списков алгоритмов нозологии (по образцу МКБ-10)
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

    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');
    const templateModal = document.getElementById('template-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    // Таймер дебаунса главного поиска объявлен заранее: showMainPage
    // вызывает runGlobalSearch, а весь блок DOMContentLoaded к моменту
    // вызовов из обработчиков уже выполнен, так что обращения безопасны
    let globalSearchTimer = null;

    // =========================================
    // 1.1. ПОДРАЗДЕЛЫ МКБ-10 ВТОРОГО УРОВНЯ
    // Кнопка с data-sub открывает страницу со своими синими подразделами,
    // каждый из которых открывает страницу зеленых кодов (файл КЛАСС id.js).
    // Файлы подразделов "Травмы" называются с точкой: КЛАСС 19.1.js и т.д.,
    // поэтому их id — "19.1" ... "19.43". Чтобы добавить вложенность другому
    // разделу, допишите его сюда и поставьте у кнопки data-sub вместо data-id.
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

    // Текущий открытый подраздел второго уровня (для правильного возврата назад)
    let currentIcd10SubList = null;

    // =========================================
    // 1.2. СООТВЕТСТВИЕ ДЕТСКИХ НОЗОЛОГИЙ И КОНТЕЙНЕРОВ
    // Подтверждено по скриптам: Анестезиология, Педиатрия, Неонатология,
    // Инфекция, Психиатрия, Гинекология. Остальные — по правилу:
    // префикс "Детская_" (исключения — разделы без взрослых двойников).
    // Если раздел показывает "Алгоритмы не найдены" —
    // сверьте id здесь с getElementById в его скрипте.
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
    // Названия синих кнопок не совпадают с id контейнеров,
    // которые ищут скрипты Шаблоны/*.js (например,
    // "Акушерство и гинекология" → контейнер "Акушерство",
    // "Инфекционные заболевания" → "Инфекция").
    // Если раздел показывает "Шаблоны не найдены" —
    // сверьте id здесь с getElementById в его скрипте.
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

    // Хранилище позиций скролла для возврата назад
    // Ключи: 'main', 'icd10-sections', 'icd10-sublist-<subId>',
    // 'algorithms-list-<type>-<nosology>', 'algorithms', 'algorithms-child',
    // 'templates', 'templates-list', 'apps', 'shpargalki', 'calculators' и т.п.
    const scrollPositions = {};

    // Текущая позиция скролла: скроллится контейнер .app-content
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
    // (нужен для поиска по содержимому модального окна)
    // =========================================
    function stripHtml(html) {
        const div = document.createElement('div');
        div.innerHTML = html;
        return (div.textContent || '').replace(/\s+/g, ' ');
    }

    // =========================================
    // 3.2. ПОМОЩНИК: ПОИСК ПО НЕСКОЛЬКИМ СЛОВАМ
    // Запрос разбивается на слова; текст считается найденным,
    // если содержит ВСЕ слова запроса в любом порядке.
    // =========================================
    function matchesQuery(text, query) {
        const words = query.split(/\s+/).filter(w => w.length > 0);
        return words.every(w => text.includes(w));
    }

    // =========================================
    // 4. ПЕРЕХОД НА СТРАНИЦЫ
    // =========================================
    // restoreScroll = true — вернуться на сохраненную позицию результатов
    // поиска (системная "назад"), false или без аргумента — показать с начала
    function showMainPage(restoreScroll) {
        hideAllPages();
        if (pageMain) pageMain.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'none';
        if (headerLogo) headerLogo.style.display = '';
        if (themeToggle) themeToggle.style.display = '';

        // Если в поле поиска остался запрос — пересобираем результаты.
        // Таймер дебаунса сбрасываем: рендер нужен синхронно,
        // до восстановления скролла
        const hadQuery = searchInput && searchInput.value.trim() !== '';
        if (hadQuery) {
            if (globalSearchTimer) clearTimeout(globalSearchTimer);
            runGlobalSearch();
        }

        // Восстановление — после пересборки, иначе высота результатов нулевая
        if (restoreScroll && hadQuery && typeof scrollPositions['main'] === 'number') {
            setScrollTop(scrollPositions['main']);
        } else {
            resetPageScroll();
        }
    }

    // restoreScroll = true — вернуться на сохраненную позицию
    // (системная "назад"), false или без аргумента — показать с начала.
    // Память скролла — внутри цепочки шаблонов, как у алгоритмов и МКБ-10.
    function showTemplatesPage(restoreScroll) {
        hideAllPages();
        if (pageTemplates) pageTemplates.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (templateSearchInput) filterTemplates();
        // Фильтр пересчитывает высоту, поэтому восстановление — после него
        if (restoreScroll && typeof scrollPositions['templates'] === 'number') {
            setScrollTop(scrollPositions['templates']);
        } else {
            resetPageScroll();
        }
    }

    // restoreScroll = true — вернуться на сохраненную позицию
    // (системная "назад" из документа шпаргалки), false — показать с начала
    function showShpargalkiPage(restoreScroll) {
        hideAllPages();
        if (pageShpargalki) pageShpargalki.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (shpargalkiSearchInput) filterShpargalki();
        if (restoreScroll && typeof scrollPositions['shpargalki'] === 'number') {
            setScrollTop(scrollPositions['shpargalki']);
        } else {
            resetPageScroll();
        }
    }

    // restoreScroll = true — вернуться на сохраненную позицию
    // (системная "назад" из калькулятора), false — показать с начала.
    // При возврате фильтр не сбрасываем — иначе высота списка изменится
    // и сохраненная позиция собьется.
    function showCalculatorsPage(restoreScroll) {
        hideAllPages();
        if (pageCalculators) pageCalculators.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Калькуляторы';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (!restoreScroll && calculatorsSearchInput) {
            calculatorsSearchInput.value = '';
            filterCalculators();
        }
        if (restoreScroll && typeof scrollPositions['calculators'] === 'number') {
            setScrollTop(scrollPositions['calculators']);
        } else {
            resetPageScroll();
        }
    }

    // restoreScroll = true — вернуться на сохраненную позицию
    // (системная "назад"), false или без аргумента — показать с начала.
    // Память скролла — только внутри цепочки алгоритмов.
    function showAlgorithmsPage(restoreScroll) {
        hideAllPages();
        if (pageAlgorithms) pageAlgorithms.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Взрослые';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (algorithmsSearchInput) filterAlgorithms();
        // Фильтр пересчитывает высоту, поэтому восстановление — после него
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
        if (algorithmsChildSearchInput) filterAlgorithmsChild();
        if (restoreScroll && typeof scrollPositions['algorithms-child'] === 'number') {
            setScrollTop(scrollPositions['algorithms-child']);
        } else {
            resetPageScroll();
        }
    }

    // Показ разделов МКБ-10.
    // restoreScroll = true — вернуться на сохраненную позицию (системная "назад"),
    // false или без аргумента — показать с начала (вход из главного меню).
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
            // Восстанавливаем позицию, где пользователь остановился
            setScrollTop(scrollPositions['icd10-sections']);
        } else {
            resetPageScroll();
        }
    }

    function hideAllPages() {
        // ПАМЯТЬ СКРОЛЛА ГЛАВНОГО МЕНЮ: если открыт глобальный поиск,
        // запоминаем позицию результатов, чтобы вернуться на то же место
        if (pageMain && pageMain.style.display === 'block' &&
            searchInput && searchInput.value.trim() !== '') {
            scrollPositions['main'] = getScrollTop();
        }

        // ПАМЯТЬ СКРОЛЛА: перед скрытием запоминаем позицию страниц
        // алгоритмов, шаблонов, приложений, шпаргалок и калькуляторов,
        // чтобы вернуться на то же место
        const scrollKeys = {
            'algorithms': 'page-algorithms',
            'algorithms-child': 'page-algorithms-child',
            'templates': 'page-templates',
            'templates-list': 'page-templates-list',
            'apps': 'page-apps',
            'shpargalki': 'page-shpargalki',
            'calculators': 'page-calculators'
        };
        Object.keys(scrollKeys).forEach(key => {
            const el = document.getElementById(scrollKeys[key]);
            if (el && el.style.display === 'block') {
                scrollPositions[key] = getScrollTop();
            }
        });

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

        // Страница документа приложения или шпаргалки создается динамически —
        // скрываем при любом переходе, если открыта
        const pageAppDocEl = document.getElementById('page-app-doc');
        if (pageAppDocEl) pageAppDocEl.style.display = 'none';

        document.documentElement.classList.remove('main-menu-no-scroll');
    }

    window.goToTemplates = function () {
        showTemplatesPage();
        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
        history.pushState({ page: 'templates' }, '', '#templates');
    };

    window.goToShpargalki = function () {
        showShpargalkiPage();
        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        history.pushState({ page: 'shpargalki' }, '', '#shpargalki');
    };

    // Приложения к алгоритмам: страница с поиском как у шпаргалок,
    // кнопки строятся из AppsData (Скрипты/Приложения.js).
    // showAppsPage — показ без записи в историю (системная "назад"),
    // goToApps — вход из главного меню или из поиска.
    function showAppsPage(restoreScroll) {
        hideAllPages();
        if (pageApps) pageApps.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Приложения к алгоритмам';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (appsSearchInput) { appsSearchInput.value = ''; filterApps(); }
        if (restoreScroll && typeof scrollPositions['apps'] === 'number') {
            setScrollTop(scrollPositions['apps']);
        } else {
            resetPageScroll();
        }
    }

    window.goToApps = function () {
        showAppsPage(false);
        history.pushState({ page: 'apps' }, '', '#apps');
    };

    window.goToCalculators = function () {
        showCalculatorsPage(false);
        history.pushState({ page: 'calculators' }, '', '#calculators');
    };

    window.goToAlgorithms = function () {
        showAlgorithmsPage();
        if (algorithmsSearchInput) {
            algorithmsSearchInput.value = '';
            filterAlgorithms();
        }
        history.pushState({ page: 'algorithms' }, '', '#algorithms');
    };

    window.goToAlgorithmsChild = function () {
        showAlgorithmsChildPage();
        if (algorithmsChildSearchInput) {
            algorithmsChildSearchInput.value = '';
            filterAlgorithmsChild();
        }
        history.pushState({ page: 'algorithms-child' }, '', '#algorithms-child');
    };

    // Вход в МКБ-10 из главного меню: поиск сбрасывается, скролл с начала
    window.goToIcd10Sections = function () {
        showIcd10SectionsPage(false);
        if (icd10SearchInput) { icd10SearchInput.value = ''; filterIcd10Sections(); }
        history.pushState({ page: 'icd10-sections' }, '', '#icd10');
    };

    window.goBack = function () {
        showMainPage();
        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        if (appsSearchInput) { appsSearchInput.value = ''; filterApps(); }
        if (searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); }
    };

    // =========================================
    // 4.1. СПИСОК АЛГОРИТМОВ НОЗОЛОГИИ (по образцу МКБ-10)
    // Синяя кнопка нозологии открывает отдельную страницу с зелеными
    // кнопками алгоритмов. Контент переносится из хранилища на странице
    // алгоритмов, а при уходе возвращается обратно — так сохраняются
    // обработчики кликов, навешенные скриптами алгоритмов.
    // =========================================

    // Возвращает контейнеры с зелеными кнопками из списочных страниц
    // обратно в хранилище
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

    // fromHistory = true — показ без записи в историю (системная "назад")
    window.openAlgorithmsList = function (type, nosology, fromHistory) {
        const isChild = (type === 'child');
        const listPage = isChild ? pageAlgorithmsChildList : pageAlgorithmsList;
        const listContent = isChild ? algorithmsChildListContent : algorithmsListContent;
        if (!listPage || !listContent) return;

        returnAlgorithmContainers();
        hideAllPages();
        listPage.style.display = 'block';

        if (headerTitle) headerTitle.textContent = nosology;
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        function findContainer() {
            const store = isChild ? algorithmsChildStore : algorithmsStore;
            if (!store) return null;
            let baseId;
            if (isChild) {
                // Детские: точное имя из таблицы соответствия,
                // с запасным вариантом по общему правилу
                baseId = CHILD_CONTAINER_IDS[nosology]
                    || ('Детская_' + (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы');
            } else {
                // Взрослые: имя нозологии с подчёркиваниями вместо пробелов
                baseId = (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы';
            }
            return store.querySelector('.accordion-content[id="' + baseId + '"]');
        }

        const source = findContainer();
        listContent.innerHTML = '';
        if (source && source.children.length > 0) {
            source._homeStore = isChild ? algorithmsChildStore : algorithmsStore;
            listContent.appendChild(source);
            // display не задаем инлайном: CSS управляет раскладкой
            // (flex + gap из секции 27), иначе кнопки слипаются
            source.style.display = '';
        } else {
            listContent.innerHTML = '<div style="text-align:center; padding:20px;">Алгоритмы не найдены</div>';
        }

        if (!fromHistory) {
            resetPageScroll();
            history.pushState(
                { page: isChild ? 'algorithms-child-list' : 'algorithms-list', type: type, nosology: nosology },
                '', '#algorithms-list'
            );
        } else {
            const saved = scrollPositions['algorithms-list-' + type + '-' + nosology];
            setScrollTop(typeof saved === 'number' ? saved : 0);
        }
    };

    // =========================================
    // 4.2. СПИСОК ШАБЛОНОВ НОЗОЛОГИИ (по образцу МКБ-10)
    // Синяя кнопка нозологии открывает отдельную страницу с зелеными
    // кнопками шаблонов. Контент переносится из хранилища и возвращается
    // обратно — обработчики кликов скриптов Шаблоны/*.js сохраняются.
    // =========================================

    function returnTemplateContainers() {
        if (!templatesListContent) return;
        Array.from(templatesListContent.children).forEach(node => {
            if (templatesStore) templatesStore.appendChild(node);
        });
        templatesListContent.innerHTML = '';
    }

    window.openTemplatesList = function (nosology, fromHistory) {
        if (!pageTemplatesList || !templatesListContent) return;

        returnTemplateContainers();
        hideAllPages();
        pageTemplatesList.style.display = 'block';

        if (headerTitle) headerTitle.textContent = nosology;
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        const baseId = TPL_CONTAINER_IDS[nosology] || (nosology || '').replace(/\s+/g, '_');
        const source = templatesStore
            ? templatesStore.querySelector('.accordion-content[id="' + baseId + '"]')
            : null;

        templatesListContent.innerHTML = '';
        if (source && source.children.length > 0) {
            templatesListContent.appendChild(source);
            // display не задаем инлайном: раскладку задает CSS секции 27
            source.style.display = '';
        } else {
            templatesListContent.innerHTML = '<div style="text-align:center; padding:20px;">Шаблоны не найдены</div>';
        }

        if (!fromHistory) {
            resetPageScroll();
            history.pushState({ page: 'templates-list', nosology: nosology }, '', '#templates-list');
        } else {
            const saved = scrollPositions['templates-list'];
            setScrollTop(typeof saved === 'number' ? saved : 0);
        }
    };

    // =========================================
    // 5. МКБ-10 (ЗАГРУЗКА ВСЕХ КЛАССОВ ДЛЯ ПОИСКА ПО СОДЕРЖИМОМУ)
    // =========================================
    // Все классы подгружаются один раз в фоне — это нужно, чтобы поиск
    // находил текст внутри содержимого кодов (модального окна).
    let icd10ScriptsLoading = false;
    let icd10ScriptsLoadedOnce = false;

    function ensureIcd10ScriptsLoaded() {
        if (icd10ScriptsLoadedOnce || icd10ScriptsLoading) return;
        const ids = new Set();
        document.querySelectorAll('.icd10-section-btn').forEach(btn => {
            const id = btn.getAttribute('data-id');
            if (id) ids.add(id);
            // У кнопок-хабов (data-sub) подгружаем данные их подразделов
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
                // Данные дошли — пересчитываем поиск
                filterIcd10Sections();
                // Данные МКБ дошли — пересчитываем и глобальный поиск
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
    // (используется и в списке кодов, и в результатах поиска)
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
    // Совпадение: название раздела, название кода или текст содержимого.
    // Поиск работает по нескольким словам: найденным считается текст,
    // содержащий ВСЕ слова запроса в любом порядке.
    // У кнопок-хабов (data-sub) содержимое собирается из данных
    // их подразделов. При совпадении по содержимому под разделом
    // сразу раскрывается список найденных кодов — клик открывает окно.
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

            // Убираем старый блок совпадений, если он был раскрыт
            const next = btn.nextElementSibling;
            if (next && next.classList.contains('icd10-search-matches')) next.remove();

            if (searchValue === '') {
                btn.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            // Данные: свои у обычных разделов, собранные из подразделов у хабов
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

            // Совпадения по содержимому раскрываем сразу под разделом
            if (matchedCodes.length > 0) {
                const block = document.createElement('div');
                block.className = 'icd10-search-matches';
                matchedCodes.forEach(item => block.appendChild(createIcd10CodeButton(item)));
                btn.after(block);
            }
        });

        // Аккордеон XIX всегда раскрыт: при поиске только фильтруем его подразделы
        const xixItem = document.querySelector('#icd10-sections-list .accordion-item');
        if (xixItem) {
            const subs = Array.from(xixItem.querySelectorAll('.icd10-sub-btn'));
            const hasVisible = subs.some(b => b.style.display !== 'none');
            xixItem.classList.toggle('search-hidden', searchValue !== '' && !hasVisible);
        }
    }

    // =========================================
    // 5.2. ОТКРЫТИЕ СПИСКА ПОДРАЗДЕЛОВ ВТОРОГО УРОВНЯ
    // (например, "Травма" внутри XIX: страница с синими кнопками)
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
        // Уходим со страницы разделов — сохраняем её позицию скролла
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

    // Показ списка подразделов без записи в историю (для системной "назад")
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
        // Восстанавливаем позицию этого списка подразделов (если была сохранена)
        const saved = scrollPositions['icd10-sublist-' + subId];
        setScrollTop(typeof saved === 'number' ? saved : 0);
    }

    // =========================================
    // 5.3. ОТКРЫТИЕ СПИСКА КОДОВ МКБ-10
    // =========================================
    window.openIcd10Category = function (categoryTitle, scriptId) {
        // Уходим с текущей страницы — сохраняем её позицию скролла:
        // со страницы разделов или со списка подразделов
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
    // 6.1. ОТКРЫТИЕ АЛГОРИТМА (ТАБЛИЦА С КАРУСЕЛЬЮ)
    // =========================================
    // nosology — третий необязательный аргумент: нозология (раздел) для шапки,
    // например "Терапия". Если не передана, в шапке показывается title.
    // pageType — необязательный четвертый аргумент: "child" означает,
    // что после закрытия алгоритма нужно вернуться на детские алгоритмы.
    window.openAlgorithmPage = function (title, rows, nosology, pageType) {
        // Если открыт список алгоритмов нозологии — сохраняем его позицию скролла
        if (history.state && (history.state.page === 'algorithms-list' || history.state.page === 'algorithms-child-list')) {
            scrollPositions['algorithms-list-' + history.state.type + '-' + history.state.nosology] = getScrollTop();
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
                                <!-- ВАЖНО: используем active-slide для управления прозрачностью, а не display: none -->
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

                // Переключаем классы активного слайда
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

            // Логика свайпа с определением направления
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
    // 6.2. ПРИЛОЖЕНИЯ К АЛГОРИТМАМ: СТРАНИЦА ДОКУМЕНТА
    // Таблицы и схемы открываются на #page-app-doc. При открытии
    // содержимое вписано в экран по ширине целиком, пинч увеличивает
    // до 4х, двойной тап возвращает к обзору. Вертикально листает
    // система, горизонтально увеличенный лист — палец.
    // Картинка в вписанном состоянии рендерится обычным потоком без
    // transform с инлайновыми размерами — она гарантированно видна
    // целиком сразу после открытия, transform включается только при зуме.
    // Стили — в styles.css (.app-doc-container, .zoom-table-*).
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
        let touchMode = null; // 'pinch' | 'pending' | 'pan-h' | 'page'

        function measure() {
            if (isImage) {
                // Натуральный размер — реальное разрешение файла.
                // Пока картинка не загрузилась — работаем по ширине контейнера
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
                // ВПИСАННОЕ СОСТОЯНИЕ: обычный поток, без transform.
                // Инлайновые стили сильнее любых правил CSS — картинка
                // гарантированно видна целиком на всю ширину экрана
                inner.style.width = wrap.clientWidth + 'px';
                img.style.width = '100%';
                img.style.height = 'auto';
                inner.style.transform = 'none';
                inner.style.transformOrigin = 'top left';
                wrap.style.height = '';
                return;
            }
            // ЗУМ: лист натуральной ширины + transform.
            // Визуальная ширина = naturalW * scale — при scale = fitScale
            // она совпадает с шириной вписанного состояния, без прыжка
            offsetX = Math.min(Math.max(offsetX, -maxOffsetX()), 0);
            inner.style.transformOrigin = 'top left';
            if (isImage) {
                inner.style.width = naturalW + 'px';
                img.style.width = naturalW + 'px';
                img.style.height = 'auto';
            }
            inner.style.transform = `translateX(${offsetX}px) scale(${scale})`;
            // Высота контейнера = видимая высота листа при текущем масштабе.
            // Вертикально страницу листает система, как обычный документ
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

        // Схема могла не догрузиться к моменту инициализации —
        // тогда меряем повторно после загрузки
        if (isImage && !img.complete) {
            img.addEventListener('load', boot, { once: true });
            img.addEventListener('error', boot, { once: true });
            measure();
            requestAnimationFrame(apply);
        } else {
            boot();
        }

        // Смена ориентации: пересчитываем вписанное состояние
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
                // Жест не определен: ждем, куда пойдет палец
                touchMode = 'pending';
                panStartX = e.touches[0].clientX;
                panStartY = e.touches[0].clientY;
                panBaseOffset = offsetX;
            }
        }, { passive: true });

        wrap.addEventListener('touchmove', (e) => {
            if (touchMode === 'pinch' && e.touches.length === 2) {
                e.preventDefault(); // страницу не листаем, пока зумим
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                const dist = Math.hypot(dx, dy);
                if (pinchStartDist > 0) {
                    setScale(
                        pinchStartScale * (dist / pinchStartDist),
                        (e.touches[0].clientX + e.touches[1].clientX) / 2
                    );
                }
            } else if (touchMode === 'pending' && e.touches.length === 1) {
                // Определяем направление первого движения
                const dx = e.touches[0].clientX - panStartX;
                const dy = e.touches[0].clientY - panStartY;
                if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8 && maxOffsetX() > 0) {
                    touchMode = 'pan-h'; // горизонталь: листаем лист
                } else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
                    touchMode = 'page';  // вертикаль: отпускаем в системный скролл
                }
            } else if (touchMode === 'pan-h' && e.touches.length === 1) {
                // Направление уже выбрано — листаем лист вбок
                e.preventDefault();
                offsetX = panBaseOffset + (e.touches[0].clientX - panStartX);
                apply();
            }
            // touchMode === 'page': ничего не делаем и не preventDefault —
            // страницу листает система
        }, { passive: false });

        wrap.addEventListener('touchend', (e) => {
            if (e.touches.length === 0) touchMode = null;
        });

        // Двойной тап — возврат к обзору всего листа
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

    // Оборачивает таблицу в контейнер с зумом
    function wrapTableBlock(tableHtml) {
        return `
            <div class="zoom-table-wrap">
                <div class="zoom-table-inner doc-style">${tableHtml}</div>
            </div>
        `;
    }

    window.openAppDocPage = function (item) {
        const page = ensureAppDocPage();
        if (!page) return;

        // Уходим со списка приложений — сохраняем его позицию скролла
        if (pageApps && pageApps.style.display === 'block') {
            scrollPositions['apps'] = getScrollTop();
        }
        if (pageApps) pageApps.style.display = 'none';

        // Порядок сборки документа:
        // заголовок → noteBefore (текст до таблиц) → imageBefore (картинка
        // до таблиц) → tableTitle + таблица или схема → noteAfter (сноска
        // сразу после таблицы) → imageMid (картинка между таблицами) →
        // table2Title + вторая таблица → note (текст в конце)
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
            // Схема: вписанное состояние — обычный поток на всю ширину,
            // метрики пересчитывает initAppZoom после загрузки
            html += `
                <div class="zoom-table-wrap">
                    <div class="zoom-img-inner"><img src="${item.image}" alt="${item.text}"></div>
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

        page.innerHTML = html;

        if (headerTitle) headerTitle.textContent = item.text;
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        resetPageScroll();

        page.style.display = 'block';

        // Зум: инициализируем каждый лист документа
        // (после показа страницы, иначе ширина контейнера нулевая)
        page.querySelectorAll('.zoom-table-wrap').forEach(initAppZoom);

        history.pushState({ page: 'app-doc' }, '', '#app-doc');
    };

    // =========================================
    // 6.3. ШПАРГАЛКИ: СТРАНИЦА ДОКУМЕНТА
    // Открывается на той же #page-app-doc, что и документы приложений.
    // Контент — свободный HTML из поля modal (текст, картинки, видео).
    // Переносы строк превращаются в <br> — абзацы не сливаются.
    // Картинки оборачиваются в зум-контейнеры, как схемы в приложениях:
    // вписано целиком, пинч до 4х, двойной тап — возврат к обзору.
    // =========================================
    window.openShpargalkaDocPage = function (item) {
        const page = ensureAppDocPage();
        if (!page) return;

        // hideAllPages сам сохранит позицию скролла списка шпаргалок
        hideAllPages();

        // Переносы строк в тексте — в <br>, иначе абзацы сливаются
        const content = (item.modal || '').replace(/\n/g, '<br>');

        let html = '<div class="app-doc-container">';
        if (item.docTitle) html += `<div class="doc-title">${item.docTitle}</div>`;
        html += content;
        html += '</div>';

        page.innerHTML = html;

        // Картинки шпаргалки — в зум-контейнеры, как схемы в приложениях.
        // Видео не трогаем: оно играет в обычном потоке на всю ширину
        page.querySelectorAll('.app-doc-container img').forEach(img => {
            if (img.closest('.zoom-table-wrap')) return;
            const wrap = document.createElement('div');
            wrap.className = 'zoom-table-wrap';
            const inner = document.createElement('div');
            inner.className = 'zoom-img-inner';
            img.replaceWith(wrap);
            wrap.appendChild(inner);
            inner.appendChild(img);
        });

        if (headerTitle) headerTitle.textContent = item.text;
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        resetPageScroll();
        page.style.display = 'block';

        // Зум: инициализируем после показа страницы,
        // иначе ширина контейнера нулевая
        page.querySelectorAll('.zoom-table-wrap').forEach(initAppZoom);

        history.pushState({ page: 'shpargalki-doc' }, '', '#shpargalki-doc');
    };

    // =========================================
    // 7. КНОПКИ МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (appsMenuBtn) appsMenuBtn.addEventListener('click', () => window.goToApps());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());
    if (algorithmsAdultMenuBtn) algorithmsAdultMenuBtn.addEventListener('click', () => window.goToAlgorithms());
    if (algorithmsChildMenuBtn) algorithmsChildMenuBtn.addEventListener('click', () => window.goToAlgorithmsChild());
    if (icd10MenuBtn) icd10MenuBtn.addEventListener('click', () => window.goToIcd10Sections());

    // Кнопки приложений к алгоритмам: строятся из AppsData
    // (Скрипты/Приложения.js подключается ДО app.js)
    if (appsList) {
        if (typeof AppsData === 'undefined') {
            console.error('[Приложения] AppsData не найден. Подключите Скрипты/Приложения.js ДО app.js.');
        } else {
            appsList.innerHTML = '';
            AppsData.forEach(item => {
                const btn = document.createElement('button');
                btn.className = 'list-item-btn';
                btn.textContent = item.text;
                btn.type = 'button';

                btn.onclick = () => {
                    // Любой пункт с docTitle (таблица, схема или текст)
                    // открывается отдельной страницей документа
                    if (item.docTitle) {
                        window.openAppDocPage(item);
                        return;
                    }
                    // Картинка без отдельной страницы — модальное окно
                    if (typeof window.openModal !== 'function') return;
                    window.openModal(item.text, `<img class="app-view-img" src="${item.image}" alt="${item.text}">`);
                };

                appsList.appendChild(btn);
            });
        }
    }

    document.querySelectorAll('.icd10-section-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subId = btn.getAttribute('data-sub');
            if (subId) {
                // Кнопка-хаб: открываем страницу её подразделов
                window.openIcd10SubList(btn.textContent.trim(), subId);
            } else {
                const id = btn.getAttribute('data-id');
                const title = btn.textContent.trim();
                window.openIcd10Category(title, id);
            }
        });
    });

    // Синие кнопки шаблонов — переход на страницу списка нозологии
    document.querySelectorAll('#templates-list [data-tpl-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openTemplatesList(btn.getAttribute('data-tpl-nosology')));
    });

    // Синие кнопки алгоритмов — переход на страницу списка нозологии
    // (как МКБ-10). Аккордеон алгоритмов удален.
    document.querySelectorAll('#page-algorithms [data-alg-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openAlgorithmsList('adult', btn.getAttribute('data-alg-nosology')));
    });
    document.querySelectorAll('#page-algorithms-child [data-alg-nosology]').forEach(btn => {
        btn.addEventListener('click', () => window.openAlgorithmsList('child', btn.getAttribute('data-alg-nosology')));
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
    // 9. ГЛОБАЛЬНЫЙ ПОИСК НА ГЛАВНОЙ СТРАНИЦЕ
    // По введенному тексту собираются совпадения из всех разделов.
    // Результат показывается группами: красная кнопка-заголовок раздела
    // и под ней зеленые кнопки совпадений (на всю ширину).
    // Поиск как в МКБ: одно слово, часть слова или несколько слов —
    // найденным считается элемент, содержащий ВСЕ слова запроса.
    // =========================================
    const globalSearchResults = document.getElementById('global-search-results');
    const mainMenu = document.getElementById('menu');

    // Сбор совпадений из всех разделов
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

        // Шаблоны: зеленые кнопки из хранилища
        if (templatesStore) {
            templatesStore.querySelectorAll('.accordion-content .template-btn').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.templates.push(btn);
            });
        }

        // МКБ-10: название кода и текст содержимого модального окна
        document.querySelectorAll('#icd10-sections-list .icd10-section-btn').forEach(sectionBtn => {
            const id = sectionBtn.getAttribute('data-id');
            const subId = sectionBtn.getAttribute('data-sub');
            let dataArr = [];
            const data = id ? window[`icd10Data_${id}`] : null;
            if (data) dataArr = dataArr.concat(data);
            // У кнопки-хаба "Травма" собираем данные всех её подразделов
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

        // Алгоритмы: взрослые и детские
        if (algorithmsStore) {
            algorithmsStore.querySelectorAll('.accordion-content .template-btn').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.algAdult.push(btn);
            });
        }
        if (algorithmsChildStore) {
            algorithmsChildStore.querySelectorAll('.accordion-content .template-btn').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.algChild.push(btn);
            });
        }

        // Приложения к алгоритмам
        if (appsList) {
            appsList.querySelectorAll('.list-item-btn').forEach(btn => {
                if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.apps.push(btn);
            });
        }

        // Шпаргалки
        document.querySelectorAll('#shpargalki-list .list-item-btn').forEach(btn => {
            if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.shpargalki.push(btn);
        });

        // Калькуляторы (синие кнопки сетки)
        document.querySelectorAll('#calculators-list .calculator-btn').forEach(btn => {
            if (matchesQuery(btn.textContent.toLowerCase(), searchValue)) res.calc.push(btn);
        });

        return res;
    }

    // Сборка блока совпадений: копии кнопок на всю ширину,
    // клик передается оригиналу — обработчики скриптов сохраняются
    function buildGlobalMatches(nodes, cls) {
        const wrap = document.createElement('div');
        wrap.className = 'global-matches';
        nodes.forEach(orig => {
            const clone = orig.cloneNode(true);
            clone.type = 'button';
            clone.className = cls;
            clone.onclick = () => orig.click();
            wrap.appendChild(clone);
        });
        return wrap;
    }

    // Переход из поиска: запрос сбрасывается, меню возвращается
    function clearMainSearch() {
        if (searchInput) searchInput.value = '';
        if (clearMainSearchBtn) clearMainSearchBtn.style.display = 'none';
        if (mainMenu) mainMenu.style.display = '';
        if (globalSearchResults) {
            globalSearchResults.style.display = 'none';
            globalSearchResults.innerHTML = '';
        }
        // Меню показываем с начала, а не на прокрученной позиции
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

        // ШАБЛОНЫ КАРТ ВЫЗОВОВ
        if (res.templates.length) {
            addGroupHeader('Шаблоны карт вызовов', () => { clearMainSearch(); window.goToTemplates(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.templates, 'template-btn'));
        }

        // АЛГОРИТМЫ: если совпадения с обеих сторон — двойная красная
        // кнопка с переключателем и подсветкой активной стороны.
        // Группа идет сразу после шаблонов — как в главном меню
        const algTotal = res.algAdult.length + res.algChild.length;
        if (algTotal) {
            if (res.algAdult.length && res.algChild.length) {
                const groupBtn = document.createElement('button');
                groupBtn.type = 'button';
                groupBtn.className = 'menu-btn search-group-btn alg-toggle-btn';
                groupBtn.innerHTML = `
                    <span class="alg-toggle">
                        <span class="alg-toggle-part active" data-side="adult">Взрослые алгоритмы</span>
                        <span class="alg-toggle-part" data-side="child">Детские алгоритмы</span>
                    </span>`;
                globalSearchResults.appendChild(groupBtn);

                const adultWrap = buildGlobalMatches(res.algAdult, 'template-btn');
                const childWrap = buildGlobalMatches(res.algChild, 'template-btn');
                childWrap.style.display = 'none';
                globalSearchResults.appendChild(adultWrap);
                globalSearchResults.appendChild(childWrap);

                groupBtn.querySelectorAll('.alg-toggle-part').forEach(part => {
                    part.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const side = part.getAttribute('data-side');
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
                        clearMainSearch();
                        if (isAdult) window.goToAlgorithms(); else window.goToAlgorithmsChild();
                    }
                );
                globalSearchResults.appendChild(
                    buildGlobalMatches(isAdult ? res.algAdult : res.algChild, 'template-btn')
                );
            }
        }

        // МКБ-10: зеленые кнопки кодов, клик открывает модальное окно.
        // Группа идет после алгоритмов — как в главном меню
        if (res.icd10.length) {
            addGroupHeader('МКБ-10', () => { clearMainSearch(); window.goToIcd10Sections(); });
            const wrap = document.createElement('div');
            wrap.className = 'global-matches';
            res.icd10.forEach(item => wrap.appendChild(createIcd10CodeButton(item)));
            globalSearchResults.appendChild(wrap);
        }

        // ПРИЛОЖЕНИЯ К АЛГОРИТМАМ
        if (res.apps.length) {
            addGroupHeader('Приложения к алгоритмам', () => { clearMainSearch(); window.goToApps(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.apps, 'list-item-btn'));
        }

        // ШПАРГАЛКИ
        if (res.shpargalki.length) {
            addGroupHeader('Шпаргалки', () => { clearMainSearch(); window.goToShpargalki(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.shpargalki, 'list-item-btn'));
        }

        // КАЛЬКУЛЯТОРЫ
        if (res.calc.length) {
            addGroupHeader('Калькуляторы', () => { clearMainSearch(); window.goToCalculators(); });
            globalSearchResults.appendChild(buildGlobalMatches(res.calc, 'calculator-btn'));
        }
    }

    function runGlobalSearch() {
        if (!searchInput || !mainMenu || !globalSearchResults) return;
        const searchValue = searchInput.value.trim().toLowerCase();
        // Крестик виден, когда в поле есть текст
        if (clearMainSearchBtn) {
            clearMainSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        if (searchValue === '') {
            mainMenu.style.display = '';
            globalSearchResults.style.display = 'none';
            resetPageScroll();
            return;
        }
        const res = collectGlobalResults(searchValue);
        renderGlobalResults(res);
        mainMenu.style.display = 'none';
        globalSearchResults.style.display = 'flex';
        // Результаты всегда показываем с начала: иначе остается позиция
        // прокрутки меню и верх результатов прячется под полем поиска.
        // Конфликта с восстановлением из showMainPage(true) нет:
        // сброс срабатывает первым, затем setScrollTop ставит сохраненную позицию
        resetPageScroll();
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            // Задержка, чтобы не пересобирать все кнопки на каждый символ
            clearTimeout(globalSearchTimer);
            globalSearchTimer = setTimeout(runGlobalSearch, 150);
            // МКБ-10: если классы еще не загружены, подгружаем в фоне —
            // после загрузки результаты пересчитаются автоматически
            ensureIcd10ScriptsLoaded();
        });
    }

    // Крестик сброса главного поиска: очистка, возврат меню, фокус в поле
    if (clearMainSearchBtn) {
        clearMainSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            runGlobalSearch();
            searchInput.focus();
        });
    }

    // Поиск по шаблонам — синие кнопки нозологий + зеленые кнопки
    // шаблонов из хранилища. При совпадении под синей кнопкой
    // раскрывается список найденных зеленых кнопок — клик открывает
    // шаблон (обработчик берется у оригинальной кнопки).
    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();
        if (clearTemplateSearchBtn) {
            clearTemplateSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#templates-list .accordion-header').forEach(button => {
            const nosology = button.getAttribute('data-tpl-nosology');
            const title = button.textContent.trim().toLowerCase();

            // Убираем старый блок совпадений, если он был
            const next = button.nextElementSibling;
            if (next && next.classList.contains('template-search-matches')) next.remove();

            if (searchValue === '') {
                button.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            // Зеленые кнопки этой нозологии в хранилище
            let matched = [];
            const baseId = TPL_CONTAINER_IDS[nosology] || (nosology || '').replace(/\s+/g, '_');
            const container = templatesStore
                ? templatesStore.querySelector('.accordion-content[id="' + baseId + '"]')
                : null;
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.classList.contains('template-btn') &&
                        matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matched.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matched.length > 0;
            button.style.display = isMatch ? '' : 'none';

            // Совпадения раскрываем сразу под синей кнопкой.
            // Копируем кнопку, а клик вешаем на оригинал — так сохраняется
            // обработчик, который навесил скрипт шаблона.
            if (matched.length > 0) {
                const block = document.createElement('div');
                block.className = 'template-search-matches';
                matched.forEach(orig => {
                    const clone = orig.cloneNode(true);
                    clone.type = 'button';
                    clone.onclick = () => orig.click();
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

    // Поиск по приложениям к алгоритмам — как у шпаргалок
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
    if (calculatorsSearchInput) calculatorsSearchInput.addEventListener('input', filterCalculators);
    if (clearCalculatorsSearchBtn) {
        clearCalculatorsSearchBtn.addEventListener('click', () => {
            calculatorsSearchInput.value = '';
            filterCalculators();
            calculatorsSearchInput.focus();
        });
    }

    // Поиск по алгоритмам — синие кнопки нозологий + зеленые
    // кнопки алгоритмов из хранилища. При совпадении под синей кнопкой
    // раскрывается список найденных зеленых кнопок — клик открывает
    // алгоритм (обработчик берется у оригинальной кнопки).
    function filterAlgorithms() {
        if (!algorithmsSearchInput) return;
        const searchValue = algorithmsSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsSearchBtn) {
            clearAlgorithmsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#algorithms-list .accordion-header').forEach(button => {
            const nosology = button.getAttribute('data-alg-nosology');
            const title = button.textContent.trim().toLowerCase();

            // Убираем старый блок совпадений, если он был
            const next = button.nextElementSibling;
            if (next && next.classList.contains('algorithm-search-matches')) next.remove();

            if (searchValue === '') {
                button.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            // Зеленые кнопки этой нозологии в хранилище
            let matched = [];
            const baseId = (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы';
            const container = algorithmsStore
                ? algorithmsStore.querySelector('.accordion-content[id="' + baseId + '"]')
                : null;
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.classList.contains('template-btn') &&
                        matchesQuery(btn.textContent.toLowerCase(), searchValue)) {
                        matched.push(btn);
                    }
                });
            }

            const isMatch = titleMatch || matched.length > 0;
            button.style.display = isMatch ? '' : 'none';

            // Совпадения раскрываем сразу под синей кнопкой.
            // Копируем кнопку, а клик вешаем на оригинал — так сохраняется
            // обработчик, который навесил скрипт алгоритма.
            if (matched.length > 0) {
                const block = document.createElement('div');
                block.className = 'algorithm-search-matches';
                matched.forEach(orig => {
                    const clone = orig.cloneNode(true);
                    clone.type = 'button';
                    clone.onclick = () => orig.click();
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

    // Поиск по детским алгоритмам — та же логика,
    // контейнеры берутся из таблицы CHILD_CONTAINER_IDS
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

            if (searchValue === '') {
                button.style.display = '';
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            let matched = [];
            const baseId = CHILD_CONTAINER_IDS[nosology]
                || ('Детская_' + (nosology || '').replace(/\s+/g, '_') + '_Алгоритмы');
            const container = algorithmsChildStore
                ? algorithmsChildStore.querySelector('.accordion-content[id="' + baseId + '"]')
                : null;
            if (container) {
                Array.from(container.children).forEach(btn => {
                    if (btn.classList.contains('template-btn') &&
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
                    clone.onclick = () => orig.click();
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

    // Поиск по разделам МКБ-10: при вводе подгружаем все классы (если еще не загружены)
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

    // Аккордеон шаблонов удален — синие кнопки открывают
    // страницу списка нозологии (см. раздел 4.2 и обработчики в разделе 7).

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

    // Корневая запись истории: пока приложение открыто, в истории всегда
    // есть запись — системная "назад" не опустошает ее и не закрывает PWA
    // из разделов. Закрытие остается только из главного меню (следующий
    // "назад" после корневой записи) и системными средствами.
    if (!history.state) {
        history.replaceState({ page: 'root' }, '', location.href);
    }

    // =========================================
    // 16. СИСТЕМНАЯ НАЗАД
    // =========================================
    window.addEventListener('popstate', () => {
        if (templateModal && templateModal.style.display === 'flex') { closeModalUI(); return; }
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') { showCalculatorsPage(true); return; }

        // Возврат из алгоритма — в список его нозологии,
        // на страницу синих кнопок или в меню с результатами поиска
        // (если алгоритм был открыт прямо из глобального поиска)
        if (pageSingleAlgorithm && pageSingleAlgorithm.style.display === 'block') {
            const st = history.state || {};
            if (st.page === 'algorithms-list' || st.page === 'algorithms-child-list') {
                window.openAlgorithmsList(st.type || 'adult', st.nosology, true);
            } else if (st.page === 'algorithms-child') {
                showAlgorithmsChildPage(true);
            } else if (st.page === 'algorithms') {
                showAlgorithmsPage(true);
            } else {
                // Алгоритм открыт из глобального поиска — возвращаемся в меню
                // (запрос, результаты и позиция восстановятся в showMainPage)
                showMainPage(true);
            }
            return;
        }

        // Возврат из списка шаблонов нозологии — на страницу синих кнопок
        // с восстановленной позицией скролла
        if (pageTemplatesList && pageTemplatesList.style.display === 'block') {
            returnTemplateContainers();
            showTemplatesPage(true);
            return;
        }

        // Возврат из документа приложения или шпаргалки —
        // к соответствующему списку с восстановленной позицией скролла
        const pageAppDoc = document.getElementById('page-app-doc');
        if (pageAppDoc && pageAppDoc.style.display === 'block') {
            // Останавливаем видео, если оно играло (шпаргалка с видео)
            const v = pageAppDoc.querySelector('video');
            if (v) v.pause();

            const st = history.state || {};
            if (st.page === 'shpargalki') {
                showShpargalkiPage(true);
            } else if (st.page === 'apps') {
                showAppsPage(true);
            } else {
                // Документ открыт из глобального поиска — возвращаемся в меню,
                // запрос, результаты и позиция восстановятся в showMainPage
                showMainPage(true);
            }
            return;
        }

        // Возврат из списка нозологии — на страницу синих кнопок
        // с восстановленной позицией скролла
        if ((pageAlgorithmsList && pageAlgorithmsList.style.display === 'block') ||
            (pageAlgorithmsChildList && pageAlgorithmsChildList.style.display === 'block')) {
            returnAlgorithmContainers();
            const st = history.state || {};
            if (st.page === 'algorithms-child') showAlgorithmsChildPage(true);
            else showAlgorithmsPage(true);
            return;
        }

        if (pageIcd10List && pageIcd10List.style.display === 'block') {
            // Если до этого был открыт подраздел второго уровня — возвращаемся в него,
            // иначе возвращаемся на разделы МКБ-10 с сохраненной позицией скролла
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

        if (pageAlgorithmsChild && pageAlgorithmsChild.style.display === 'block') {
            showMainPage();
            return;
        }

        if ((pageTemplates && pageTemplates.style.display === 'block') ||
            (pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageApps && pageApps.style.display === 'block') ||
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
