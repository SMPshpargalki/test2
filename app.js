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

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');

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
    // 3. LOCALSTORAGE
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
        if (calculatorsSearchInput) { calculatorsSearchInput.value = ''; filterCalculators(); }
        resetPageScroll();
    }

    function hideAllPages() {
        if (pageMain) pageMain.style.display = 'none';
        if (pageTemplates) pageTemplates.style.display = 'none';
        if (pageShpargalki) pageShpargalki.style.display = 'none';
        if (pageCalculators) pageCalculators.style.display = 'none';
        if (pageSingleCalculator) pageSingleCalculator.style.display = 'none';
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

    window.goToCalculators = function () {
        showCalculatorsPage();
        history.pushState({ page: 'calculators' }, '', '#calculators');
    };

    window.goBack = function () {
        showMainPage();
        if (templateSearchInput) { templateSearchInput.value = ''; filterTemplates(); }
        if (clearTemplateSearchBtn) clearTemplateSearchBtn.style.display = 'none';
        if (shpargalkiSearchInput) { shpargalkiSearchInput.value = ''; filterShpargalki(); }
        if (searchInput) { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); }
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
    // 7. КНОПКИ МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());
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
                button.style.display = title.includes(searchValue) ? '' : 'none';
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
            const isMatch = button.textContent.toLowerCase().includes(searchValue);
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
            const isMatch = button.textContent.toLowerCase().includes(searchValue);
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
    // 13-14. МОДАЛЬНОЕ ОКНО
    // =========================================
    window.openModal = function (title, content) {
        if (!templateModal || !modalTitle || !modalBody) return;
        modalTitle.textContent = title;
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
        if (event.key === 'Escape' && templateModal.style.display === 'flex') window.closeModal();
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
        if ((pageTemplates && pageTemplates.style.display === 'block') || 
            (pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageCalculators && pageCalculators.style.display === 'block')) { showMainPage(); return; }
    });

    // =========================================
    // 17. ПОЛНОЭКРАННЫЙ ПРОСМОТР КАРТИНОК С КНОПКОЙ ЗАКРЫТЬ
    // =========================================
    
    // Создаем контейнер для полноэкранного просмотра
    const fullscreenViewer = document.createElement('div');
    fullscreenViewer.id = 'fullscreen-viewer';
    fullscreenViewer.style.display = 'none'; // Скрыт по умолчанию
    fullscreenViewer.innerHTML = `
        <button id="close-fullscreen-btn" style="
            position: absolute; top: 20px; right: 20px; 
            background: rgba(255,255,255,0.2); color: white; 
            border: none; border-radius: 50%; width: 44px; height: 44px; 
            font-size: 24px; cursor: pointer; z-index: 1000;
            display: flex; justify-content: center; align-items: center;
        ">✕</button>
        <img id="fullscreen-img" style="
            max-width: 100%; max-height: 100%; object-fit: contain;
        ">
    `;
    document.body.appendChild(fullscreenViewer);

    // Функция открытия полноэкранного просмотра
    function openFullscreenImage(src) {
        const img = document.getElementById('fullscreen-img');
        img.src = src;
        fullscreenViewer.style.display = 'flex';
        fullscreenViewer.style.position = 'fixed';
        fullscreenViewer.style.top = '0';
        fullscreenViewer.style.left = '0';
        fullscreenViewer.style.width = '100%';
        fullscreenViewer.style.height = '100%';
        fullscreenViewer.style.backgroundColor = 'rgba(0,0,0,0.95)';
        fullscreenViewer.style.zIndex = '9999';
        fullscreenViewer.style.justifyContent = 'center';
        fullscreenViewer.style.alignItems = 'center';
        
        // Пытаемся включить полноэкранный режим браузера (чтобы скрыть шапку)
        if (fullscreenViewer.requestFullscreen) {
            fullscreenViewer.requestFullscreen();
        } else if (fullscreenViewer.webkitRequestFullscreen) {
            fullscreenViewer.webkitRequestFullscreen();
        } else if (fullscreenViewer.msRequestFullscreen) {
            fullscreenViewer.msRequestFullscreen();
        }

        history.pushState({ fullscreen: true }, '', '#fullscreen');
    }

    // Закрытие полноэкранного просмотра
    function closeFullscreenImage() {
        fullscreenViewer.style.display = 'none';
        document.getElementById('fullscreen-img').src = '';
        
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else if (document.webkitFullscreenElement) {
            document.webkitExitFullscreen();
        } else if (document.msFullscreenElement) {
            document.msExitFullscreen();
        }
    }

    // Обработчик клика по картинке в модалке
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                openFullscreenImage(e.target.src);
            }
        });
    }

    // Кнопка закрыть
    document.getElementById('close-fullscreen-btn').addEventListener('click', () => {
        if (history.state && history.state.fullscreen) history.back();
        else closeFullscreenImage();
    });

    // Закрытие по системной кнопке "Назад"
    window.addEventListener('popstate', (e) => {
        if (fullscreenViewer.style.display === 'flex') {
            closeFullscreenImage();
        }
    });

    // Обработка выхода из полноэкранного режима (например, свайпом)
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && fullscreenViewer.style.display === 'flex') {
            closeFullscreenImage();
        }
    });

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});