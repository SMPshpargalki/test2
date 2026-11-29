document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ОТСЛЕЖИВАНИЕ ЭКРАНА И КЛАВИАТУРЫ
    // =========================================

    function updateVisualViewport() {
        const viewport = window.visualViewport;

        const offsetTop = viewport ? viewport.offsetTop : 0;

        document.documentElement.style.setProperty(
            '--viewport-top',
            `${offsetTop}px`
        );
    }

    updateVisualViewport();

    if (window.visualViewport) {
        window.visualViewport.addEventListener(
            'resize',
            updateVisualViewport
        );

        window.visualViewport.addEventListener(
            'scroll',
            updateVisualViewport
        );
    }

    window.addEventListener('resize', updateVisualViewport);


    // =========================================
    // 2. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
    // =========================================

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggle) {

        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            themeToggle.textContent = '☀️';
        } else {
            body.classList.remove('dark-theme');
            themeToggle.textContent = '🌙';
        }

        themeToggle.addEventListener('click', () => {

            body.classList.toggle('dark-theme');

            if (body.classList.contains('dark-theme')) {

                localStorage.setItem('theme', 'dark');
                themeToggle.textContent = '☀️';

            } else {

                localStorage.setItem('theme', 'light');
                themeToggle.textContent = '🌙';

            }

        });

    }


    // =========================================
    // 3. ЖИВОЙ ПОИСК НА ГЛАВНОЙ СТРАНИЦЕ
    // =========================================

    const searchInput = document.getElementById('search-input');

    const menuButtons = document.querySelectorAll('.menu-btn');

    if (searchInput) {

        searchInput.addEventListener('input', (e) => {

            const query = e.target.value.toLowerCase().trim();

            menuButtons.forEach(btn => {

                const title =
                    btn.getAttribute('data-title') || btn.textContent;

                const matches = title.toLowerCase().includes(query);

                btn.classList.toggle('hidden', !matches);

            });

        });

    }


    // =========================================
    // 4. ПОИСК ПО ШАБЛОНАМ КАРТ ВЫЗОВОВ
    // =========================================

    const templateSearch = document.getElementById(
        'template-search-input'
    );

    function filterTemplates() {

        if (!templateSearch) return;

        const query = templateSearch.value.toLowerCase().trim();

        const accordionItems = document.querySelectorAll(
            '#page-templates .accordion-item'
        );

        accordionItems.forEach(item => {

            const content = item.querySelector('.accordion-content');

            const templateButtons = item.querySelectorAll(
                '.template-btn'
            );

            let hasMatches = false;

            // Поиск только по названиям кнопок
            templateButtons.forEach(btn => {

                const title = btn.textContent.toLowerCase().trim();

                const matches = title.includes(query);

                btn.classList.toggle('search-hidden', !matches);

                if (matches) {
                    hasMatches = true;
                }

            });


            // Показываем или скрываем категорию
            const categoryVisible = query === '' || hasMatches;

            item.classList.toggle(
                'search-hidden',
                !categoryVisible
            );


            if (query !== '' && hasMatches) {

                // Автоматически раскрываем найденную категорию
                item.classList.add('active');

                requestAnimationFrame(() => {

                    if (content) {
                        content.style.maxHeight =
                            (content.scrollHeight + 40) + 'px';
                    }

                });

            } else {

                // Закрываем категорию
                item.classList.remove('active');

                if (content) {
                    content.style.maxHeight = null;
                }

            }

        });

    }


    if (templateSearch) {

        templateSearch.addEventListener(
            'input',
            filterTemplates
        );

    }


    // =========================================
    // 5. НАВИГАЦИЯ МЕЖДУ СТРАНИЦАМИ
    // =========================================

    const pageMain = document.getElementById('page-main');

    const pageTemplates = document.getElementById('page-templates');

    const backBtn = document.getElementById('back-btn');

    const headerLogo = document.getElementById('header-logo');

    const themeBtn = document.getElementById('theme-toggle');

    const headerTitle = document.getElementById('header-title');

    const headerSubtitle = document.getElementById('header-subtitle');


    // -----------------------------------------
    // Переход на страницу шаблонов
    // -----------------------------------------

    window.goToTemplates = function() {

        if (!pageMain || !pageTemplates) return;

        pageMain.style.display = 'none';

        pageTemplates.style.display = 'block';


        // Скрываем логотип
        if (headerLogo) {
            headerLogo.classList.add('hidden-logo');
        }


        // Показываем кнопку Назад
        if (backBtn) {
            backBtn.style.display = 'block';
        }


        // Скрываем переключатель темы
        if (themeBtn) {
            themeBtn.classList.add('hidden-btn');
        }


        // Скрываем дополнительный заголовок
        if (headerSubtitle) {
            headerSubtitle.style.display = 'none';
        }


        // Меняем название страницы
        if (headerTitle) {
            headerTitle.textContent = 'Шаблоны';
        }


        window.scrollTo(0, 0);

        updateVisualViewport();

    };


    // -----------------------------------------
    // Возврат на главную страницу
    // -----------------------------------------

    window.goBack = function() {

        if (!pageMain || !pageTemplates) return;

        // Скрываем клавиатуру, если поиск активен
        if (document.activeElement) {
            document.activeElement.blur();
        }

        pageTemplates.style.display = 'none';

        pageMain.style.display = 'block';


        // Показываем логотип
        if (headerLogo) {
            headerLogo.classList.remove('hidden-logo');
        }


        // Скрываем кнопку Назад
        if (backBtn) {
            backBtn.style.display = 'none';
        }


        // Возвращаем переключатель темы
        if (themeBtn) {
            themeBtn.classList.remove('hidden-btn');
        }


        // Скрываем дополнительный заголовок
        if (headerSubtitle) {
            headerSubtitle.style.display = 'none';
        }


        // Возвращаем название главной страницы
        if (headerTitle) {
            headerTitle.textContent = 'СМП Шпаргалки';
        }


        // Очищаем поиск шаблонов
        if (templateSearch) {

            templateSearch.value = '';

            filterTemplates();

        }


        window.scrollTo(0, 0);

        updateVisualViewport();

    };


    // -----------------------------------------
    // Обработка кнопок главного меню
    // -----------------------------------------

    menuButtons.forEach(btn => {

        btn.addEventListener('click', () => {

            const title = btn.getAttribute('data-title');

            if (title === 'Шаблоны карт вызовов') {

                window.goToTemplates();

            } else {

                console.log(
                    `Нажата кнопка: ${title}. Тут будет твой скрипт.`
                );

            }

        });

    });


    // =========================================
    // 6. АККОРДЕОН КАТЕГОРИЙ
    // =========================================

    const accordionHeaders = document.querySelectorAll(
        '#page-templates .accordion-header'
    );

    accordionHeaders.forEach(header => {

        header.addEventListener('click', () => {

            const parent = header.parentElement;

            const content = parent.querySelector(
                '.accordion-content'
            );

            if (!content) return;


            // Не открываем скрытые категории
            if (parent.classList.contains('search-hidden')) {
                return;
            }


            // Проверяем активность поиска
            const searchActive = templateSearch &&
                templateSearch.value.trim() !== '';


            // Во время поиска категории остаются открытыми
            if (searchActive) {

                if (parent.classList.contains('active')) {

                    content.style.maxHeight =
                        (content.scrollHeight + 40) + 'px';

                }

                return;

            }


            // Закрываем остальные категории
            document.querySelectorAll(
                '#page-templates .accordion-item.active'
            ).forEach(item => {

                if (item !== parent) {

                    item.classList.remove('active');

                    const otherContent = item.querySelector(
                        '.accordion-content'
                    );

                    if (otherContent) {
                        otherContent.style.maxHeight = null;
                    }

                }

            });


            // Переключаем текущую категорию
            parent.classList.toggle('active');


            if (parent.classList.contains('active')) {

                requestAnimationFrame(() => {

                    content.style.maxHeight =
                        (content.scrollHeight + 40) + 'px';

                });

            } else {

                content.style.maxHeight = null;

            }

        });

    });


    // =========================================
    // 7. МОДАЛЬНОЕ ОКНО
    // =========================================

    const modal = document.getElementById('template-modal');

    if (modal) {

        window.addEventListener('click', (event) => {

            // Закрытие при нажатии за пределами окна
            if (event.target === modal) {

                window.closeModal();

            }

        });

    }


    // =========================================
    // 8. НАЧАЛЬНАЯ НАСТРОЙКА ПОИСКА
    // =========================================

    if (templateSearch) {

        templateSearch.value = '';

        filterTemplates();

    }

});