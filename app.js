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
    // 2. БЕЗОПАСНАЯ РАБОТА С LOCALSTORAGE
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
    // 3. ПЕРЕХОД К ШАБЛОНАМ
    // =========================================

    window.goToTemplates = function () {

        if (!pageMain || !pageTemplates) {
            console.error('Страницы главного меню или шаблонов не найдены.');
            return;
        }

        if (pageTemplates.style.display !== 'none') {
            return;
        }

        pageMain.style.display = 'none';
        pageTemplates.style.display = 'block';

        if (headerTitle) {
            headerTitle.textContent = 'Шаблоны';
        }

        if (headerSubtitle) {
            headerSubtitle.style.display = 'none';
        }

        if (backBtn) {
            backBtn.style.display = 'block';
        }

        if (headerLogo) {
            headerLogo.style.display = 'none';
        }

        // Скрываем переключатель темы

        if (themeToggle) {
            themeToggle.style.display = 'none';
        }

        // Очищаем поиск главного меню

        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }

        // Очищаем поиск шаблонов

        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }

        window.scrollTo(0, 0);

    };


    // =========================================
    // 4. ВОЗВРАТ В ГЛАВНОЕ МЕНЮ
    // =========================================

    window.goBack = function () {

        if (!pageMain || !pageTemplates) {
            return;
        }

        pageTemplates.style.display = 'none';
        pageMain.style.display = 'block';

        if (headerTitle) {
            headerTitle.textContent = 'СМП Шпаргалки';
        }

        if (headerSubtitle) {
            headerSubtitle.style.display = 'none';
        }

        if (backBtn) {
            backBtn.style.display = 'none';
        }

        if (headerLogo) {
            headerLogo.style.display = '';
        }

        // Возвращаем переключатель темы

        if (themeToggle) {
            themeToggle.style.display = '';
        }

        // Очищаем поиск шаблонов

        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }

        // Очищаем поиск главного меню

        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }

        window.scrollTo(0, 0);

    };


    // =========================================
    // 5. ОБРАБОТЧИКИ ПЕРЕХОДОВ
    // =========================================

    if (templatesMenuBtn) {

        templatesMenuBtn.addEventListener('click', () => {
            window.goToTemplates();
        });

    } else {

        console.error('Кнопка «Шаблоны карт вызовов» не найдена.');

    }


    if (backBtn) {

        backBtn.addEventListener('click', () => {
            window.goBack();
        });

    }


    if (headerLogo) {

        headerLogo.addEventListener('click', () => {
            window.goBack();
        });

    }


    // =========================================
    // 6. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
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
    // 7. ПОИСК ПО ГЛАВНОМУ МЕНЮ
    // =========================================

    if (searchInput) {

        searchInput.addEventListener('input', () => {

            const searchValue = searchInput.value
                .trim()
                .toLowerCase();

            const menuButtons = document.querySelectorAll('.menu-btn');

            menuButtons.forEach(button => {

                const title = (
                    button.dataset.title ||
                    button.textContent
                ).trim().toLowerCase();

                button.style.display = title.includes(searchValue)
                    ? ''
                    : 'none';

            });

        });

    }


    // =========================================
    // 8. ПОИСК ПО ШАБЛОНАМ
    // =========================================

    function filterTemplates() {

        if (!templateSearchInput) return;

        const searchValue = templateSearchInput.value
            .trim()
            .toLowerCase();

        const accordionItems = document.querySelectorAll(
            '#page-templates .accordion-item'
        );

        accordionItems.forEach(item => {

            const templateButtons = item.querySelectorAll('.template-btn');

            const content = item.querySelector('.accordion-content');

            let hasMatches = false;


            templateButtons.forEach(button => {

                const text = button.textContent.toLowerCase();

                const isMatch = text.includes(searchValue);

                button.style.display = isMatch ? '' : 'none';

                if (isMatch) {
                    hasMatches = true;
                }

            });


            if (searchValue === '') {

                item.classList.remove('search-hidden');
                item.classList.remove('active');

                if (content) {
                    content.style.display = '';
                }

            } else {

                if (hasMatches) {

                    item.classList.remove('search-hidden');
                    item.classList.add('active');

                    if (content) {
                        content.style.display = 'block';
                    }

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
    // 9. АККОРДЕОН КАТЕГОРИЙ
    // =========================================

    document.querySelectorAll('.accordion-header').forEach(header => {

        header.addEventListener('click', () => {

            const accordionItem = header.closest('.accordion-item');

            if (!accordionItem) return;

            const content = accordionItem.querySelector('.accordion-content');

            if (!content) return;

            // Во время поиска категории управляются поиском

            if (
                templateSearchInput &&
                templateSearchInput.value.trim() !== ''
            ) {
                return;
            }

            const isActive = accordionItem.classList.contains('active');


            // Сначала закрываем ВСЕ категории

            document.querySelectorAll(
                '#page-templates .accordion-item'
            ).forEach(item => {

                item.classList.remove('active');

                const itemContent = item.querySelector('.accordion-content');

                if (itemContent) {
                    itemContent.style.display = 'none';
                }

            });


            // Если нажатая категория была закрыта,
            // открываем только её

            if (!isActive) {

                accordionItem.classList.add('active');

                content.style.display = 'block';

            }

        });

    });


    // =========================================
    // 10. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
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
    // 11. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    // =========================================

    window.closeModal = function () {

        if (!templateModal) return;

        templateModal.style.display = 'none';

        document.body.style.overflow = '';

    };


    // Закрытие при нажатии на фон

    if (templateModal) {

        templateModal.addEventListener('click', event => {

            if (event.target === templateModal) {
                window.closeModal();
            }

        });

    }


    // Закрытие кнопкой

    document.querySelectorAll('.modal-close-btn').forEach(button => {

        button.addEventListener('click', () => {
            window.closeModal();
        });

    });


    // =========================================
    // 12. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА ПО ESC
    // =========================================

    document.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            templateModal &&
            templateModal.style.display === 'flex'
        ) {

            window.closeModal();

        }

    });


    // =========================================
    // 13. НАЧАЛЬНОЕ СОСТОЯНИЕ
    // =========================================

    if (pageMain) {
        pageMain.style.display = 'block';
    }

    if (pageTemplates) {
        pageTemplates.style.display = 'none';
    }

    if (backBtn) {
        backBtn.style.display = 'none';
    }

    if (templateModal) {
        templateModal.style.display = 'none';
    }

    if (headerSubtitle) {
        headerSubtitle.style.display = 'none';
    }

    if (headerLogo) {
        headerLogo.style.display = '';
    }

    // Переключатель темы виден только в главном меню

    if (themeToggle) {
        themeToggle.style.display = '';
    }


    console.log('СМП Шпаргалки: JavaScript успешно загружен.');

});