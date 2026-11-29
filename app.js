document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Переключение темы ---

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            themeToggle.textContent = '☀️';
        } else {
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


    // --- 2. Живой поиск (только на главной) ---

    const searchInput = document.getElementById('search-input');
    const menuButtons = document.querySelectorAll('.menu-btn');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();

            menuButtons.forEach(btn => {
                const title = btn.getAttribute('data-title') || btn.textContent;

                if (title.toLowerCase().includes(query)) {
                    btn.classList.remove('hidden');
                } else {
                    btn.classList.add('hidden');
                }
            });
        });
    }


    // --- 3. Поиск по шаблонам карт вызовов ---

    const templateSearch = document.getElementById('template-search-input');

    function filterTemplates() {

        if (!templateSearch) return;

        const query = templateSearch.value.toLowerCase().trim();

        const accordionItems = document.querySelectorAll(
            '#page-templates .accordion-item'
        );

        accordionItems.forEach(item => {

            const content = item.querySelector('.accordion-content');

            // Получаем только кнопки с названиями шаблонов.
            // Содержимое модальных окон не проверяется.
            const templateButtons = item.querySelectorAll('.template-btn');

            let hasMatches = false;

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

            item.classList.toggle('search-hidden', !categoryVisible);

            if (query !== '' && hasMatches) {

                // Автоматически раскрываем категорию с результатами
                item.classList.add('active');

                // Пересчитываем высоту после изменения видимости кнопок
                requestAnimationFrame(() => {

                    content.style.maxHeight =
                        (content.scrollHeight + 40) + 'px';

                });

            } else if (query === '') {

                // При очистке поиска возвращаем исходный вид
                item.classList.remove('active');

                content.style.maxHeight = null;

            } else {

                // Закрываем категории без совпадений
                item.classList.remove('active');

                content.style.maxHeight = null;

            }

        });

    }

    if (templateSearch) {
        templateSearch.addEventListener('input', filterTemplates);
    }


    // --- 4. Навигация между страницами ---

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const themeBtn = document.getElementById('theme-toggle');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');


    // Переход на страницу шаблонов

    window.goToTemplates = function() {

        pageMain.style.display = 'none';
        pageTemplates.style.display = 'block';

        // Скрываем логотип
        headerLogo.classList.add('hidden-logo');

        // Показываем кнопку Назад
        backBtn.style.display = 'block';

        // Скрываем кнопку переключения темы
        themeBtn.classList.add('hidden-btn');

        // Скрываем дополнительный заголовок
        headerSubtitle.style.display = 'none';

        // Меняем название страницы
        headerTitle.textContent = 'Шаблоны';

        window.scrollTo(0, 0);

    };


    // Возврат на главную страницу

    window.goBack = function() {

        pageTemplates.style.display = 'none';
        pageMain.style.display = 'block';

        // Показываем логотип
        headerLogo.classList.remove('hidden-logo');

        // Скрываем кнопку Назад
        backBtn.style.display = 'none';

        // Возвращаем кнопку переключения темы
        themeBtn.classList.remove('hidden-btn');

        // Скрываем дополнительный заголовок
        headerSubtitle.style.display = 'none';

        // Возвращаем название главной страницы
        headerTitle.textContent = 'СМП Шпаргалки';

        // Очищаем поиск шаблонов
        if (templateSearch) {
            templateSearch.value = '';
            filterTemplates();
        }

        window.scrollTo(0, 0);

    };


    // Обработка кликов по кнопкам главного меню

    menuButtons.forEach(btn => {

        btn.addEventListener('click', () => {

            const title = btn.getAttribute('data-title');

            if (title === 'Шаблоны карт вызовов') {

                window.goToTemplates();

            } else {

                console.log(`Нажата кнопка: ${title}. Тут будет твой скрипт.`);

            }

        });

    });


    // --- 5. Аккордеон ---

    const accordionHeaders = document.querySelectorAll(
        '#page-templates .accordion-header'
    );

    if (accordionHeaders.length > 0) {

        accordionHeaders.forEach(header => {

            header.addEventListener('click', () => {

                const parent = header.parentElement;
                const content = parent.querySelector('.accordion-content');

                // Не открываем скрытые поиском категории
                if (parent.classList.contains('search-hidden')) {
                    return;
                }

                // Закрываем остальные открытые разделы
                document.querySelectorAll(
                    '#page-templates .accordion-item.active'
                ).forEach(item => {

                    if (item !== parent) {

                        item.classList.remove('active');

                        item.querySelector(
                            '.accordion-content'
                        ).style.maxHeight = null;

                    }

                });

                // Переключаем текущий раздел
                parent.classList.toggle('active');

                if (parent.classList.contains('active')) {

                    setTimeout(() => {

                        content.style.maxHeight =
                            (content.scrollHeight + 40) + 'px';

                    }, 10);

                } else {

                    content.style.maxHeight = null;

                }

            });

        });

    }


    // --- 6. Модальное окно ---

    const modal = document.getElementById('template-modal');

    if (modal) {

        window.addEventListener('click', (event) => {

            if (event.target === modal) {

                window.closeModal();

            }

        });

    }

});