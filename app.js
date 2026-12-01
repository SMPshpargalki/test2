document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    // =========================================
    const themeToggle = document.getElementById('theme-toggle');
    const searchInput = document.getElementById('search-input');
    const templateSearchInput = document.getElementById('template-search-input');
    const clearTemplateSearchBtn = document.getElementById('clear-template-search');
    const shpargalkiSearchInput = document.getElementById('shpargalki-search-input');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    
    // <-- НОВЫЕ ЭЛЕМЕНТЫ ДЛЯ КАЛЬКУЛЯТОРОВ -->
    const pageSingleCalculator = document.getElementById('page-single-calculator');
    const calcRenderContainer = document.getElementById('calc-render-container');

    const templatesMenuBtn = document.getElementById('templates-menu-btn');
    const shpargalkiMenuBtn = document.getElementById('shpargalki-menu-btn');
    const calculatorsMenuBtn = document.getElementById('calculators-menu-btn');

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

    function resetPageScroll() {
        window.scrollTo(0, 0);
        const content = document.querySelector('.app-content');
        if (content) content.scrollTop = 0;
    }

    // =========================================
    // 3. БЕЗОПАСНАЯ РАБОТА С LOCALSTORAGE
    // =========================================
    function getSavedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }
    function saveTheme(theme) {
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    // =========================================
    // 4. ПЕРЕХОД НА СТРАНИЦЫ
    // =========================================
    function hideAllPages() {
        if (pageMain) pageMain.style.display = 'none';
        if (pageTemplates) pageTemplates.style.display = 'none';
        if (pageShpargalki) pageShpargalki.style.display = 'none';
        if (pageCalculators) pageCalculators.style.display = 'none';
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'none'; // <-- НОВОЕ
        document.documentElement.classList.remove('main-menu-no-scroll');
    }

    window.goToTemplates = function () {
        hideAllPages();
        if (pageTemplates) pageTemplates.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';

        resetPageScroll();
        history.pushState({ page: 'templates' }, '', '#templates');
    };

    window.goToShpargalki = function () {
        hideAllPages();
        if (pageShpargalki) pageShpargalki.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        resetPageScroll();
        history.pushState({ page: 'shpargalki' }, '', '#shpargalki');
    };

    window.goToCalculators = function () {
        hideAllPages();
        if (pageCalculators) pageCalculators.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'Калькуляторы';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        resetPageScroll();
        history.pushState({ page: 'calculators' }, '', '#calculators');
    };

    // <-- НОВАЯ ФУНКЦИЯ ДЛЯ ОТКРЫТИЯ КАЛЬКУЛЯТОРА НА ОТДЕЛЬНОЙ СТРАНИЦЕ -->
    window.openCalculatorPage = function (title, contentHtml, initFunc) {
        hideAllPages();
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'block';

        if (headerTitle) headerTitle.textContent = title || 'Калькулятор';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';

        if (calcRenderContainer) calcRenderContainer.innerHTML = contentHtml;
        
        // Запускаем инициализацию калькулятора, если передана функция
        if (typeof initFunc === 'function') {
            setTimeout(initFunc, 50);
        }

        resetPageScroll();
        history.pushState({ page: 'single-calc' }, '', '#calculator');
    };

    // =========================================
    // 5. ВОЗВРАТ В ГЛАВНОЕ МЕНЮ
    // =========================================
    window.goBack = function () {
        hideAllPages();
        if (pageMain) pageMain.style.display = 'block';

        if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'none';
        if (headerLogo) headerLogo.style.display = '';
        if (themeToggle) themeToggle.style.display = '';

        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';

        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        if (searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); }

        resetPageScroll();
    };

    // =========================================
    // 6. ОБРАБОТЧИКИ ПЕРЕХОДОВ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());

    if (backBtn) backBtn.addEventListener('click', () => history.back());

    // =========================================
    // 7. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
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
    // 8. ПОИСК ПО ГЛАВНОМУ МЕНЮ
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
    // 9. ПОИСК ПО ШАБЛОНАМ
    // =========================================
    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();

        if (clearTemplateSearchBtn) {
            clearTemplateSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }

        document.querySelectorAll('#page-templates .accordion-item').forEach(item => {
            const buttons = item.querySelectorAll('.template-btn');
            const content = item.querySelector('.accordion-content');
            let hasMatches = false;

            buttons.forEach(button => {
                const isMatch = button.textContent.toLowerCase().includes(searchValue);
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
    }
    window.filterTemplates = filterTemplates;

    if (templateSearchInput) {
        templateSearchInput.addEventListener('input', filterTemplates);
    }

    if (clearTemplateSearchBtn) {
        clearTemplateSearchBtn.addEventListener('click', () => {
            templateSearchInput.value = '';
            filterTemplates();
            templateSearchInput.focus();
        });
    }

    // =========================================
    // 10. ПОИСК ПО ШПАРГАЛКАМ
    // =========================================
    function filterShpargalki() {
        if (!shpargalkiSearchInput) return;
        const searchValue = shpargalkiSearchInput.value.trim().toLowerCase();
        document.querySelectorAll('#shpargalki-list .list-item-btn').forEach(button => {
            const isMatch = button.textContent.toLowerCase().includes(searchValue);
            button.style.display = isMatch ? '' : 'none';
        });
    }
    window.filterShpargalki = filterShpargalki;
    if (shpargalkiSearchInput) shpargalkiSearchInput.addEventListener('input', filterShpargalki);

    // =========================================
    // 11. АККОРДЕОН КАТЕГОРИЙ
    // =========================================
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            if (!accordionItem) return;
            const content = accordionItem.querySelector('.accordion-content');
            if (!content) return;
            if (templateSearchInput && templateSearchInput.value.trim() !== '') return;

            const isActive = accordionItem.classList.contains('active');
            document.querySelectorAll('#page-templates .accordion-item').forEach(item => {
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
    // 12. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА (ДЛЯ ШАБЛОНОВ И ШПАРГАЛОК)
    // =========================================
    window.openModal = function (title, content) {
        if (!templateModal || !modalTitle || !modalBody) return;
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        templateModal.style.display = 'flex';
        document.documentElement.style.overflow = 'hidden'; // Изменено для корректной работы на iOS
        history.pushState({ modal: true }, '', '#modal');
    };

    // =========================================
    // 13. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    function closeModalUI() {
        if (!templateModal) return;
        templateModal.style.display = 'none';
        document.documentElement.style.overflow = ''; // Возвращаем скролл
        const video = modalBody.querySelector('video');
        if (video) video.pause();
    }

    window.closeModal = function () {
        if (history.state && history.state.modal) {
            history.back(); 
        } else {
            closeModalUI();
        }
    };

    document.querySelectorAll('.modal-close-btn').forEach(button => {
        button.addEventListener('click', () => window.closeModal());
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && templateModal.style.display === 'flex') window.closeModal();
    });

    // =========================================
    // 14. НАЧАЛЬНОЕ СОСТОЯНИЕ
    // =========================================
    hideAllPages();
    if (pageMain) pageMain.style.display = 'block';
    if (backBtn) backBtn.style.display = 'none';
    if (templateModal) templateModal.style.display = 'none';
    if (headerLogo) headerLogo.style.display = '';
    if (themeToggle) themeToggle.style.display = '';

    // =========================================
    // 15. СИСТЕМНАЯ КНОПКА НАЗАД
    // =========================================
    window.addEventListener('popstate', () => {
        if (templateModal && templateModal.style.display === 'flex') {
            closeModalUI();
            return;
        }
        
        // Если мы на странице отдельного калькулятора, возвращаемся к списку калькуляторов
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') {
            window.goToCalculators(); 
            return;
        }

        if ((pageTemplates && pageTemplates.style.display === 'block') || 
            (pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageCalculators && pageCalculators.style.display === 'block')) {
            window.goBack();
        }
    });

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});