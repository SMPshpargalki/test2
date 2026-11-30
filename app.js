document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    // =========================================
    const themeToggle = document.getElementById('theme-toggle');
    const searchInput = document.getElementById('search-input');
    const templateSearchInput = document.getElementById('template-search-input');
    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const templatesMenuBtn = document.getElementById('templates-menu-btn');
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
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    function resetPageScroll() {
        window.scrollTo(0, 0);
        const content = document.querySelector('.app-content');
        if (content) content.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }

    function updateMainMenuScroll() {
        if (!pageMain || pageMain.style.display === 'none') {
            document.documentElement.classList.remove('main-menu-no-scroll');
            return;
        }
        const pageHeight = document.documentElement.scrollHeight;
        const screenHeight = window.innerHeight;
        const contentFits = pageHeight <= screenHeight + 3;
        document.documentElement.classList.toggle('main-menu-no-scroll', contentFits);
        if (contentFits) {
            resetPageScroll();
        }
    }

    function checkMainMenuScroll() {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                updateMainMenuScroll();
            });
        });
    }

    window.addEventListener('resize', checkMainMenuScroll);
    window.addEventListener('pageshow', () => {
        resetPageScroll();
        checkMainMenuScroll();
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', checkMainMenuScroll);
    }

    // =========================================
    // 3. БЕЗОПАСНАЯ РАБОТА С LOCALSTORAGE
    // =========================================
    function getSavedTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (error) {
            console.warn('Не удалось прочитать тему:', error);
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch (error) {
            console.warn('Не удалось сохранить тему:', error);
        }
    }

    // =========================================
    // 4. ПЕРЕХОД К ШАБЛОНАМ
    // =========================================
    window.goToTemplates = function () {
        if (!pageMain || !pageTemplates) {
            console.error('Страницы главного меню или шаблонов не найдены.');
            return;
        }
        if (pageTemplates.style.display !== 'none') {
            return;
        }
        document.documentElement.classList.remove('main-menu-no-scroll');
        pageMain.style.display = 'none';
        pageTemplates.style.display = 'block';
        
        if (headerTitle) headerTitle.textContent = 'Шаблоны';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'block';
        if (headerLogo) headerLogo.style.display = 'none';
        if (themeToggle) themeToggle.style.display = 'none';
        
        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }
        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }
        resetPageScroll();

        // Добавляем запись в историю, чтобы перехватить кнопку "Назад"
        history.pushState({ page: 'templates' }, '', '#templates');
    };

    // =========================================
    // 5. ВОЗВРАТ В ГЛАВНОЕ МЕНЮ
    // =========================================
    window.goBack = function () {
        if (!pageMain || !pageTemplates) return;
        pageTemplates.style.display = 'none';
        pageMain.style.display = 'block';
        
        if (headerTitle) headerTitle.textContent = 'СМП Шпаргалки';
        if (headerSubtitle) headerSubtitle.style.display = 'none';
        if (backBtn) backBtn.style.display = 'none';
        if (headerLogo) headerLogo.style.display = '';
        if (themeToggle) themeToggle.style.display = '';
        
        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }
        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }
        resetPageScroll();
        checkMainMenuScroll();
    };

    // =========================================
    // 6. ОБРАБОТЧИКИ ПЕРЕХОДОВ
    // =========================================
    if (templatesMenuBtn) {
        templatesMenuBtn.addEventListener('click', () => {
            window.goToTemplates();
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // При нажатии на красную кнопку "Назад" используем history.back()
            // чтобы отработал системный переход
            history.back();
        });
    }

    if (headerLogo) {
        headerLogo.addEventListener('click', () => {
            if (pageTemplates.style.display !== 'none') {
                history.back();
            }
        });
    }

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
            const menuButtons = document.querySelectorAll('.menu-btn');
            menuButtons.forEach(button => {
                const title = (button.dataset.title || button.textContent).trim().toLowerCase();
                button.style.display = title.includes(searchValue) ? '' : 'none';
            });
            checkMainMenuScroll();
        });
    }

    // =========================================
    // 9. ПОИСК ПО ШАБЛОНАМ
    // =========================================
    function filterTemplates() {
        if (!templateSearchInput) return;
        const searchValue = templateSearchInput.value.trim().toLowerCase();
        const accordionItems = document.querySelectorAll('#page-templates .accordion-item');
        accordionItems.forEach(item => {
            const templateButtons = item.querySelectorAll('.template-btn');
            const content = item.querySelector('.accordion-content');
            let hasMatches = false;
            templateButtons.forEach(button => {
                const text = button.textContent.toLowerCase();
                const isMatch = text.includes(searchValue);
                button.style.display = isMatch ? '' : 'none';
                if (isMatch) hasMatches = true;
            });
            if (searchValue === '') {
                item.classList.remove('search-hidden');
                item.classList.remove('active');
                if (content) content.style.display = '';
            } else {
                if (hasMatches) {
                    item.classList.remove('search-hidden');
                    item.classList.add('active');
                    if (content) content.style.display = 'block';
                } else {
                    item.classList.add('search-hidden');
                }
            }
        });
    }

    window.filterTemplates = filterTemplates;

    if (templateSearchInput) {
        templateSearchInput.addEventListener('input', filterTemplates);
    }

    // =========================================
    // 10. АККОРДЕОН КАТЕГОРИЙ
    // =========================================
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            if (!accordionItem) return;
            const content = accordionItem.querySelector('.accordion-content');
            if (!content) return;
            if (templateSearchInput && templateSearchInput.value.trim() !== '') {
                return;
            }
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
    // 11. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    window.openModal = function (title, content) {
        if (!templateModal || !modalTitle || !modalBody) {
            console.error('Элементы модального окна не найдены.');
            return;
        }
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        templateModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    // =========================================
    // 12. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================
    window.closeModal = function () {
        if (!templateModal) return;
        templateModal.style.display = 'none';
        document.body.style.overflow = '';
    };

    if (templateModal) {
        templateModal.addEventListener('click', event => {
            if (event.target === templateModal) {
                window.closeModal();
            }
        });
    }

    document.querySelectorAll('.modal-close-btn').forEach(button => {
        button.addEventListener('click', () => {
            window.closeModal();
        });
    });

    // =========================================
    // 13. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА ПО ESC
    // =========================================
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && templateModal && templateModal.style.display === 'flex') {
            window.closeModal();
        }
    });

    // =========================================
    // 14. НАЧАЛЬНОЕ СОСТОЯНИЕ
    // =========================================
    if (pageMain) pageMain.style.display = 'block';
    if (pageTemplates) pageTemplates.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';
    if (templateModal) templateModal.style.display = 'none';
    if (headerSubtitle) headerSubtitle.style.display = 'none';
    if (headerLogo) headerLogo.style.display = '';
    if (themeToggle) themeToggle.style.display = '';

    resetPageScroll();
    checkMainMenuScroll();

    // =========================================
    // 15. СИСТЕМНАЯ КНОПКА НАЗАД (ANDROID)
    // =========================================
    window.addEventListener('popstate', (event) => {
        // Если открыто модальное окно, закрываем его
        if (templateModal && templateModal.style.display === 'flex') {
            window.closeModal();
            history.pushState({ page: 'templates' }, '', '#templates'); // Возвращаем запись
            return;
        }

        // Если мы на странице шаблонов, возвращаемся в главное меню
        if (pageTemplates && pageTemplates.style.display === 'block') {
            window.goBack();
        }
    });

    console.log('СМП Шпаргалки: JavaScript успешно загружен.');
});