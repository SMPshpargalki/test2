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
    // 2. УПРАВЛЕНИЕ ПРОКРУТКОЙ
    // =========================================
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    // Хранилище позиций скролла для возврата назад
    // Ключи: 'icd10-sections', 'icd10-sublist-<subId>', 'templates' и т.п.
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
    // 3.3. ШАБЛОНЫ: ПЕРЕНОС КНОПОК НА СТРАНИЦУ НОЗОЛОГИИ
    // Содержимое нозологии (зеленые кнопки) физически переносится
    // на страницу списка, а при возврате — обратно в скрытый
    // контейнер. Перенос (а не копирование) сохраняет все обработчики.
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

    function showTemplatesPage(restoreScroll) {
        hideAllPages();
        if (pageTemplates) pageTemplates.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        // Возвращаем зеленые кнопки в их скрытые контейнеры (если были открыты)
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

    function showAlgorithmsPage() {
        hideAllPages();
        if (pageAlgorithms) pageAlgorithms.style.display = 'block';
        if (headerTitle) headerTitle.textContent = 'Взрослые';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        if (algorithmsSearchInput) {
            // Запоминаем раскрытые разделы — актуально для пустого поиска
            const openItems = [];
            document.querySelectorAll('#page-algorithms .accordion-item.active').forEach(item => {
                openItems.push(item);
            });
            filterAlgorithms();
            openItems.forEach(item => {
                item.classList.add('active');
                const content = item.querySelector('.accordion-content');
                if (content) content.style.display = 'block';
            });
        }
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
        if (algorithmsChildSearchInput) {
            // Запоминаем раскрытые разделы — актуально для пустого поиска
            const openItems = [];
            document.querySelectorAll('#page-algorithms-child .accordion-item.active').forEach(item => {
                openItems.push(item);
            });
            filterAlgorithmsChild();
            openItems.forEach(item => {
                item.classList.add('active');
                const content = item.querySelector('.accordion-content');
                if (content) content.style.display = 'block';
            });
        }
        resetPageScroll();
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
        if (pageMain) pageMain.style.display = 'none';
        if (pageTemplates) pageTemplates.style.display = 'none';
        if (pageTemplatesList) pageTemplatesList.style.display = 'none';
        if (pageShpargalki) pageShpargalki.style.display = 'none';
        if (pageCalculators) pageCalculators.style.display = 'none';
        if (pageAlgorithms) pageAlgorithms.style.display = 'none';
        if (pageAlgorithmsChild) pageAlgorithmsChild.style.display = 'none';
        if (pageIcd10Sections) pageIcd10Sections.style.display = 'none';
        if (pageIcd10List) pageIcd10List.style.display = 'none';
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'none';
        if (pageSingleAlgorithm) pageSingleAlgorithm.style.display = 'none';
        document.documentElement.classList.remove('main-menu-no-scroll');
    }

    window.goToTemplates = function () {
        showTemplatesPage(false);
        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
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
        if (searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); }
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
    // 5.4. ШАБЛОНЫ: ОТКРЫТИЕ СПИСКА НОЗОЛОГИИ
    // (поиска на этой странице нет — только зеленые кнопки)
    // =========================================
    window.openTemplatesList = function (title, item) {
        // Сохраняем позицию скролла страницы нозологий
        if (pageTemplates && pageTemplates.style.display === 'block') {
            scrollPositions['templates'] = getScrollTop();
        }

        // Возвращаем кнопки предыдущей нозологии в ее контейнер
        returnTemplatesChildren();

        // Переносим зеленые кнопки выбранной нозологии на страницу списка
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
                // Кнопка-хаб: открываем страницу её подразделов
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
    // 9-12. ПОИСКИ И АККОРДЕОН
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

    // Поиск на странице нозологий шаблонов: как в МКБ.
    // Совпадение: название нозологии или заголовки зеленых кнопок
    // (содержимое модальных окон в поиске не участвует).
    // Найденные кнопки раскрываются блоком под нозологией — это копии,
    // клик по копии "нажимает" оригинал, поэтому обработчики сохраняются.
    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();
        if (clearTemplateSearchBtn) {
            clearTemplateSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        document.querySelectorAll('#page-templates .accordion-item').forEach(item => {
            // Убираем старый блок совпадений, если он был раскрыт
            const next = item.nextElementSibling;
            if (next && next.classList.contains('template-search-matches')) next.remove();

            const header = item.querySelector('.accordion-header');
            const title = header ? header.textContent.trim().toLowerCase() : '';

            if (searchValue === '') {
                item.classList.remove('search-hidden');
                return;
            }

            const titleMatch = matchesQuery(title, searchValue);

            // Ищем по заголовкам зеленых кнопок этой нозологии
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

            // Совпадения по кнопкам раскрываем сразу под нозологией
            if (matchedButtons.length > 0) {
                const block = document.createElement('div');
                block.className = 'template-search-matches';
                matchedButtons.forEach(btn => {
                    const copy = btn.cloneNode(true); // копия без обработчиков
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

    function filterAlgorithms() {
        if (!algorithmsSearchInput) return;
        const searchValue = algorithmsSearchInput.value.trim().toLowerCase();
        if (clearAlgorithmsSearchBtn) {
            clearAlgorithmsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }
        // Разделы с контентом: фильтруем зеленые кнопки и раскрываем раздел, если есть совпадения
        document.querySelectorAll('#page-algorithms .accordion-item').forEach(item => {
            const buttons = item.querySelectorAll('.template-btn');
            const content = item.querySelector('.accordion-content');
            let hasMatches = false;
            buttons.forEach(button => {
                const isMatch = matchesQuery(button.textContent.toLowerCase(), searchValue);
                button.style.display = isMatch ? '' : 'none';
                if (isMatch) hasMatches = true;
            });
            if (searchValue === '') {
                item.classList.remove('search-hidden', 'active');
                if (content) content.style.display = 'none';
            } else {
                if (hasMatches) {
                    item.classList.remove('search-hidden');
                    item.classList.add('active');
                    if (content) content.style.display = 'block';
                } else {
                    item.classList.add('search-hidden');
                    item.classList.remove('active');
                    if (content) content.style.display = 'none';
                }
            }
        });
        // Разделы-заглушки без контента: фильтруем по названию
        document.querySelectorAll('#page-algorithms > .accordion-header').forEach(header => {
            if (header.closest('.accordion-item')) return; // заголовки внутри item не трогаем
            const title = header.textContent.trim().toLowerCase();
            header.classList.toggle('search-hidden', searchValue !== '' && !matchesQuery(title, searchValue));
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
        // Разделы с контентом: фильтруем зеленые кнопки и раскрываем раздел, если есть совпадения
        document.querySelectorAll('#page-algorithms-child .accordion-item').forEach(item => {
            const buttons = item.querySelectorAll('.template-btn');
            const content = item.querySelector('.accordion-content');
            let hasMatches = false;
            buttons.forEach(button => {
                const isMatch = matchesQuery(button.textContent.toLowerCase(), searchValue);
                button.style.display = isMatch ? '' : 'none';
                if (isMatch) hasMatches = true;
            });
            if (searchValue === '') {
                item.classList.remove('search-hidden', 'active');
                if (content) content.style.display = 'none';
            } else {
                if (hasMatches) {
                    item.classList.remove('search-hidden');
                    item.classList.add('active');
                    if (content) content.style.display = 'block';
                } else {
                    item.classList.add('search-hidden');
                    item.classList.remove('active');
                    if (content) content.style.display = 'none';
                }
            }
        });
        // Разделы-заглушки без контента: фильтруем по названию
        document.querySelectorAll('#page-algorithms-child > .accordion-header').forEach(header => {
            if (header.closest('.accordion-item')) return; // заголовки внутри item не трогаем
            const title = header.textContent.trim().toLowerCase();
            header.classList.toggle('search-hidden', searchValue !== '' && !matchesQuery(title, searchValue));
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

    // Шаблоны: клик по нозологии — переход на страницу ее зеленых кнопок.
    // Работает и во время поиска: перед переходом поиск сбрасывается,
    // блок совпадений убирается, открывается полная нозология.
    document.querySelectorAll('#page-templates .accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            if (!item) return;

            // Сбрасываем поиск и раскрывшиеся совпадения
            if (templateSearchInput) {
                templateSearchInput.value = '';
                filterTemplates();
            }
            if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';

            window.openTemplatesList(header.textContent.trim(), item);
        });
    });

    // Аккордеон алгоритмов (взрослые) — как раньше: открыт один раздел, клик во время поиска заблокирован
    document.querySelectorAll('#page-algorithms .accordion-item > .accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            if (!accordionItem) return;
            if (algorithmsSearchInput && algorithmsSearchInput.value.trim() !== '') return;
            const content = accordionItem.querySelector('.accordion-content');
            if (!content) return;
            const isActive = accordionItem.classList.contains('active');
            document.querySelectorAll('#page-algorithms .accordion-item').forEach(item => {
                item.classList.remove('active');
                const itemContent = item.querySelector('.accordion-content');
                if (itemContent) itemContent.style.display = 'none';
            });
            if (!isActive) {
                accordionItem.classList.add('active');
                content.style.display = 'block';
            }
        });
    });

    // Аккордеон алгоритмов (детские) — та же механика, что во взрослых
    document.querySelectorAll('#page-algorithms-child .accordion-item > .accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            if (!accordionItem) return;
            if (algorithmsChildSearchInput && algorithmsChildSearchInput.value.trim() !== '') return;
            const content = accordionItem.querySelector('.accordion-content');
            if (!content) return;
            const isActive = accordionItem.classList.contains('active');
            document.querySelectorAll('#page-algorithms-child .accordion-item').forEach(item => {
                item.classList.remove('active');
                const itemContent = item.querySelector('.accordion-content');
                if (itemContent) itemContent.style.display = 'none';
            });
            if (!isActive) {
                accordionItem.classList.add('active');
                content.style.display = 'block';
            }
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
            // Возврат на ту страницу алгоритмов, с которой открыли
            if (history.state && history.state.page === 'single-algorithm-child') showAlgorithmsChildPage();
            else showAlgorithmsPage();
            return;
        }

        if (pageTemplatesList && pageTemplatesList.style.display === 'block') {
            // Со списка шаблонов — возврат на страницу нозологий с сохраненной позицией
            showTemplatesPage(true);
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
