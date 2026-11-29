document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
    // =========================================

    const themeToggle = document.getElementById('theme-toggle');

    const searchInput = document.getElementById('search-input');
    const templateSearchInput = document.getElementById('template-search-input');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');

    const backBtn = document.getElementById('back-btn');

    const headerLogo = document.getElementById('header-logo');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle');

    const templateModal = document.getElementById('template-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');


    // =========================================
    // 2. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
    // =========================================

    if (themeToggle) {

        const savedTheme = localStorage.getItem('theme');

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

            localStorage.setItem('theme', isDark ? 'dark' : 'light');

            themeToggle.textContent = isDark ? '☀️' : '🌙';

        });

    }


    // =========================================
    // 3. ПОИСК ПО ГЛАВНОМУ МЕНЮ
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
                ).toLowerCase();

                button.style.display = title.includes(searchValue)
                    ? ''
                    : 'none';

            });

        });

    }


    // =========================================
    // 4. ПОИСК ПО ШАБЛОНАМ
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

                const content = item.querySelector('.accordion-content');

                if (content) {
                    content.style.display = '';
                }

                item.classList.remove('active');

            } else {

                if (hasMatches) {

                    item.classList.remove('search-hidden');
                    item.classList.add('active');

                    const content = item.querySelector('.accordion-content');

                    if (content) {
                        content.style.display = 'block';
                    }

                } else {

                    item.classList.add('search-hidden');

                }

            }

        });

    }

    if (templateSearchInput) {
        templateSearchInput.addEventListener('input', filterTemplates);
    }


    // =========================================
    // 5. ПЕРЕХОД К ШАБЛОНАМ
    // =========================================

    window.goToTemplates = function () {

        if (!pageMain || !pageTemplates) return;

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

        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }

        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }

        window.scrollTo(0, 0);

    };


    // =========================================
    // 6. ВОЗВРАТ В ГЛАВНОЕ МЕНЮ
    // =========================================

    window.goBack = function () {

        if (!pageMain || !pageTemplates) return;

        pageTemplates.style.display = 'none';
        pageMain.style.display = 'block';

        if (headerTitle) {
            headerTitle.textContent = 'СМП Шпаргалки';
        }

        if (headerSubtitle) {
            headerSubtitle.style.display = '';
        }

        if (backBtn) {
            backBtn.style.display = 'none';
        }

        if (headerLogo) {
            headerLogo.style.display = '';
        }

        if (templateSearchInput) {
            templateSearchInput.value = '';
            filterTemplates();
        }

        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }

        window.scrollTo(0, 0);

    };


    // =========================================
    // 7. ОБРАБОТЧИКИ КНОПОК ГЛАВНОГО МЕНЮ
    // =========================================

    document.querySelectorAll('.menu-btn').forEach(button => {

        button.addEventListener('click', () => {

            const title = button.dataset.title || button.textContent.trim();

            if (title === 'Шаблоны карт вызовов') {
                window.goToTemplates();
            }

        });

    });


    // =========================================
    // 8. КНОПКА НАЗАД
    // =========================================

    if (backBtn) {
        backBtn.addEventListener('click', window.goBack);
    }


    // =========================================
    // 9. КЛИК ПО ЛОГОТИПУ
    // =========================================

    if (headerLogo) {
        headerLogo.addEventListener('click', () => {
            window.goBack();
        });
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

            const isActive = accordionItem.classList.contains('active');

            accordionItem.classList.toggle('active', !isActive);

            content.style.display = isActive ? 'none' : 'block';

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


    // Закрытие при нажатии на фон модального окна

    if (templateModal) {

        templateModal.addEventListener('click', event => {

            if (event.target === templateModal) {
                window.closeModal();
            }

        });

    }


    // Закрытие кнопкой

    document.querySelectorAll('.modal-close-btn').forEach(button => {

        button.addEventListener('click', window.closeModal);

    });


    // =========================================
    // 13. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА ПО ESC
    // =========================================

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape' && templateModal) {

            if (templateModal.style.display === 'flex') {
                window.closeModal();
            }

        }

    });


    // =========================================
    // 14. НАЧАЛЬНОЕ СОСТОЯНИЕ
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
        headerSubtitle.style.display = '';
    }

    if (headerLogo) {
        headerLogo.style.display = '';
    }

});