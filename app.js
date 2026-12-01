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

    // Элементы лайтбокса
    const imageLightbox = document.getElementById('image-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');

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
    // 4. ПЕРЕХОД НА СТРАНИЦЫ (ВНУТРЕННЯЯ ОТРИСОВКА)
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
        
        if (calculatorsSearchInput) { 
            calculatorsSearchInput.value = ''; 
            filterCalculators(); 
        }
        
        resetPageScroll();
    }

    // =========================================
    // 5. ПЕРЕХОД НА СТРАНИЦЫ (ГЛОБАЛЬНЫЕ ФУНКЦИИ С ИСТОРИЕЙ)
    // =========================================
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
    // 6. ОТКРЫТИЕ КАЛЬКУЛЯТОРА НА ОТДЕЛЬНОЙ СТРАНИЦЕ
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

        if (typeof initFunc === 'function') {
            setTimeout(initFunc, 50);
        }

        resetPageScroll();
        history.pushState({ page: 'single-calc' }, '', '#calculator');
    };

    // =========================================
    // 7. ОБРАБОТЧИКИ КНОПОК МЕНЮ
    // =========================================
    if (templatesMenuBtn) templatesMenuBtn.addEventListener('click', () => window.goToTemplates());
    if (shpargalkiMenuBtn) shpargalkiMenuBtn.addEventListener('click', () => window.goToShpargalki());
    if (calculatorsMenuBtn) calculatorsMenuBtn.addEventListener('click', () => window.goToCalculators());

    if (backBtn) backBtn.addEventListener('click', () => history.back());

    // =========================================
    // 8. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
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
    // 9. ПОИСК ПО ГЛАВНОМУ МЕНЮ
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
    // 10. ПОИСК ПО ШАБЛОНАМ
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
    // 11. ПОИСК ПО ШПАРГАЛКАМ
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
    // 11.1. ПОИСК ПО КАЛЬКУЛЯТОРАМ
    // =========================================
    function filterCalculators() {
        if (!calculatorsSearchInput) return;
        const searchValue = calculatorsSearchInput.value.trim().toLowerCase();
        
        if (clearCalculatorsSearchBtn) {
            clearCalculatorsSearchBtn.style.display = searchValue.length > 0 ? 'flex' : 'none';
        }

        document.querySelectorAll('#calculators-list .calculator-btn').forEach(button => {
            const isMatch = button.textContent.toLowerCase().includes(searchValue);
            if (isMatch) {
                button.classList.remove('search-hidden');
            } else {
                button.classList.add('search-hidden');
            }
        });
    }
    
    if (calculatorsSearchInput) {
        calculatorsSearchInput.addEventListener('input', filterCalculators);
    }

    if (clearCalculatorsSearchBtn) {
        clearCalculatorsSearchBtn.addEventListener('click', () => {
            calculatorsSearchInput.value = '';
            filterCalculators();
            calculatorsSearchInput.focus();
        });
    }

    // =========================================
    // 12. АККОРДЕОН КАТЕГОРИЙ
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
    // 13. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    window.openModal = function (title, content) {
        if (!templateModal || !modalTitle || !modalBody) return;
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        templateModal.style.display = 'flex';
        document.documentElement.style.overflow = 'hidden'; 
        history.pushState({ modal: true }, '', '#modal');
    };

    // =========================================
    // 14. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    function closeModalUI() {
        if (!templateModal) return;
        templateModal.style.display = 'none';
        document.documentElement.style.overflow = ''; 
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
    // 15. НАЧАЛЬНОЕ СОСТОЯНИЕ
    // =========================================
    hideAllPages();
    showMainPage();
    if (templateModal) templateModal.style.display = 'none';

    // =========================================
    // 16. СИСТЕМНАЯ КНОПКА НАЗАД (С ПОДДЕРЖКОЙ ЛАЙТБОКСА)
    // =========================================
    window.addEventListener('popstate', () => {
        // 1. Если открыт лайтбокс — закрываем его
        if (imageLightbox && imageLightbox.style.display === 'flex') {
            closeLightboxUI();
            return;
        }

        // 2. Если открыто модальное окно — закрываем его
        if (templateModal && templateModal.style.display === 'flex') {
            closeModalUI();
            return;
        }

        // 3. Если мы на отдельном калькуляторе — переходим к списку калькуляторов
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') {
            showCalculatorsPage(); 
            return;
        }

        // 4. Если мы на любой из внутренних страниц — переходим на главную
        if ((pageTemplates && pageTemplates.style.display === 'block') || 
            (pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageCalculators && pageCalculators.style.display === 'block')) {
            showMainPage();
            return;
        }
    });

    // =========================================
    // 17. ЛАЙТБОКС (ПРОСМОТР КАРТИНОК)
    // =========================================
    let isZoomed = false;
    let startX, startY, initialX, initialY, currentX = 0, currentY = 0;
    let isDragging = false;

    // Открытие картинки
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                imageLightbox.style.display = 'flex';
                lightboxImg.src = e.target.src;
                lightboxImg.classList.remove('zoomed');
                isZoomed = false;
                currentX = 0; currentY = 0;
                lightboxImg.style.transform = 'translate(0px, 0px) scale(1)';
                
                // Добавляем запись в историю, чтобы "Назад" закрывал картинку
                history.pushState({ lightbox: true }, '', '#lightbox');
            }
        });
    }

    // Зум по двойному клику/тапу
    if (lightboxImg) {
        lightboxImg.addEventListener('dblclick', () => {
            toggleZoom();
        });
        
        // Для мобильных (двойной тап)
        let lastTap = 0;
        lightboxImg.addEventListener('touchend', (e) => {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            if (tapLength < 300 && tapLength > 0) {
                e.preventDefault();
                toggleZoom();
            }
            lastTap = currentTime;
        });

        // Перетаскивание (свайп), когда картинка увеличена
        lightboxImg.addEventListener('touchstart', (e) => {
            if (!isZoomed) return;
            isDragging = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            initialX = currentX;
            initialY = currentY;
        });

        lightboxImg.addEventListener('touchmove', (e) => {
            if (!isZoomed || !isDragging) return;
            e.preventDefault(); // Останавливаем скролл страницы
            const dx = e.touches[0].clientX - startX;
            const dy = e.touches[0].clientY - startY;
            currentX = initialX + dx;
            currentY = initialY + dy;
            lightboxImg.style.transform = `translate(${currentX}px, ${currentY}px) scale(1.5)`;
        });

        lightboxImg.addEventListener('touchend', () => {
            isDragging = false;
        });
    }

    function toggleZoom() {
        isZoomed = !isZoomed;
        if (isZoomed) {
            lightboxImg.classList.add('zoomed');
            currentX = 0; currentY = 0;
            lightboxImg.style.transform = 'translate(0px, 0px) scale(1.5)';
        } else {
            lightboxImg.classList.remove('zoomed');
            currentX = 0; currentY = 0;
            lightboxImg.style.transform = 'translate(0px, 0px) scale(1)';
        }
    }

    // Закрытие лайтбокса
    function closeLightboxUI() {
        if (!imageLightbox) return;
        imageLightbox.style.display = 'none';
        lightboxImg.src = '';
        lightboxImg.classList.remove('zoomed');
        isZoomed = false;
        currentX = 0; currentY = 0;
        lightboxImg.style.transform = 'translate(0px, 0px) scale(1)';
    }

    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener('click', () => {
            if (history.state && history.state.lightbox) {
                history.back(); // Вызываем назад, чтобы сработал popstate
            } else {
                closeLightboxUI();
            }
        });
    }

    // Закрытие по клику на фон
    if (imageLightbox) {
        imageLightbox.addEventListener('click', (e) => {
            if (e.target === imageLightbox) {
                if (history.state && history.state.lightbox) {
                    history.back();
                } else {
                    closeLightboxUI();
                }
            }
        });
    }

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});