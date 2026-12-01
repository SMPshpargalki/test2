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
        if (imageLightbox && imageLightbox.style.display === 'flex') {
            closeLightboxUI();
            return;
        }
        if (templateModal && templateModal.style.display === 'flex') {
            closeModalUI();
            return;
        }
        if (pageSingleCalculator && pageSingleCalculator.style.display === 'block') {
            showCalculatorsPage(); 
            return;
        }
        if ((pageTemplates && pageTemplates.style.display === 'block') || 
            (pageShpargalki && pageShpargalki.style.display === 'block') ||
            (pageCalculators && pageCalculators.style.display === 'block')) {
            showMainPage();
            return;
        }
    });

    // =========================================
    // 17. ЛАЙТБОКС С ЖЕСТАМИ (ФИНАЛЬНАЯ ВЕРСИЯ)
    // =========================================
    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let startScale = 1;
    let startDist = 0;
    let startX = 0, startY = 0;
    let isDragging = false;
    let lastTap = 0;

    // Открытие картинки
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                imageLightbox.style.display = 'flex';
                lightboxImg.src = e.target.src;
                
                // Сброс при открытии
                scale = 1;
                translateX = 0;
                translateY = 0;
                updateTransform();

                history.pushState({ lightbox: true }, '', '#lightbox');
            }
        });
    }

    function updateTransform() {
        lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
    }

    function getDistance(t1, t2) {
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    }

    // Обработчики жестов
    if (lightboxImg) {
        // Начало касания
        lightboxImg.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                // Запоминаем стартовое расстояние и масштаб
                startDist = getDistance(e.touches[0], e.touches[1]);
                startScale = scale;
                
                // Запоминаем позицию пальцев
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            } else if (e.touches.length === 1 && scale > 1) {
                // Перетаскивание
                isDragging = true;
                startX = e.touches[0].clientX - translateX;
                startY = e.touches[0].clientY - translateY;
            }
        }, { passive: false });

        // Движение
        lightboxImg.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                
                // Текущее расстояние
                const dist = getDistance(e.touches[0], e.touches[1]);
                
                // Новый масштаб
                let newScale = startScale * (dist / startDist);
                newScale = Math.min(Math.max(newScale, 1), 5); // Ограничение 1..5
                
                // Точка между пальцами (для фокуса)
                const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
                const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
                
                // Корректировка смещения
                if (newScale > 1) {
                    // Вычисляем сдвиг относительно стартовой точки
                    const dx = (midX - startX) * (newScale - 1) / newScale;
                    const dy = (midY - startY) * (newScale - 1) / newScale;
                    
                    translateX += dx;
                    translateY += dy;
                }
                
                scale = newScale;
                
                // Если вернулись к 1, сбрасываем
                if (scale === 1) {
                    translateX = 0;
                    translateY = 0;
                }
                
                updateTransform();
            } else if (e.touches.length === 1 && isDragging) {
                e.preventDefault();
                translateX = e.touches[0].clientX - startX;
                translateY = e.touches[0].clientY - startY;
                updateTransform();
            }
        }, { passive: false });

        // Конец касания
        lightboxImg.addEventListener('touchend', (e) => {
            if (e.touches.length === 0) {
                isDragging = false;
                
                // Если масштаб меньше 1, возвращаем к 1
                if (scale < 1) {
                    scale = 1;
                    translateX = 0;
                    translateY = 0;
                    updateTransform();
                }
            }
        });

        // Двойной тап
        lightboxImg.addEventListener('touchend', (e) => {
            const now = new Date().getTime();
            const tapLen = now - lastTap;
            
            if (tapLen < 300 && tapLen > 0) {
                e.preventDefault();
                
                if (scale > 1) {
                    scale = 1;
                    translateX = 0;
                    translateY = 0;
                } else {
                    scale = 2.5;
                }
                updateTransform();
            }
            lastTap = now;
        });
    }

    // Закрытие лайтбокса
    function closeLightboxUI() {
        if (!imageLightbox) return;
        imageLightbox.style.display = 'none';
        lightboxImg.src = '';
        
        scale = 1;
        translateX = 0;
        translateY = 0;
        updateTransform();
    }

    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener('click', () => {
            if (history.state && history.state.lightbox) {
                history.back();
            } else {
                closeLightboxUI();
            }
        });
    }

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