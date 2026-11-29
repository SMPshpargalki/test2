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

    // --- 3. Навигация между "страницами" ---
    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const backBtn = document.getElementById('back-btn');
    const headerLogo = document.getElementById('header-logo');
    const themeBtn = document.getElementById('theme-toggle');
    const headerTitle = document.getElementById('header-title');
    const headerSubtitle = document.getElementById('header-subtitle'); // Новый элемент

    // Функция перехода на страницу шаблонов
    window.goToTemplates = function() {
        pageMain.style.display = 'none';
        pageTemplates.style.display = 'block';

        // Скрываем логотип, показываем кнопку "Назад"
        headerLogo.classList.add('hidden-logo');
        backBtn.style.display = 'block'; 

        // Скрываем кнопку темы и показываем "Шаблоны"
        themeBtn.classList.add('hidden-btn');
        headerSubtitle.style.display = 'block';

        // Меняем главный заголовок
        headerTitle.textContent = 'СМП Шпаргалки'; // Или можно оставить пустым, если "Шаблоны" достаточно

        window.scrollTo(0, 0);
    };

    // Функция возврата на главную
    window.goBack = function() {
        pageTemplates.style.display = 'none';
        pageMain.style.display = 'block';

        // Показываем логотип, скрываем кнопку "Назад"
        headerLogo.classList.remove('hidden-logo');
        backBtn.style.display = 'none'; 

        // Возвращаем кнопку темы и скрываем "Шаблоны"
        themeBtn.classList.remove('hidden-btn');
        headerSubtitle.style.display = 'none';

        window.scrollTo(0, 0);
    };

    // Обработка кликов по кнопкам главного меню
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            if (title === "Шаблоны карт вызовов") {
                window.goToTemplates();
            } else {
                console.log(`Нажата кнопка: ${title}. Тут будет твой скрипт.`);
            }
        });
    });

    // --- 4. Аккордеон ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    if (accordionHeaders.length > 0) {
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const parent = header.parentElement;
                const content = parent.querySelector('.accordion-content');

                document.querySelectorAll('.accordion-item.active').forEach(item => {
                    if (item !== parent) {
                        item.classList.remove('active');
                        item.querySelector('.accordion-content').style.maxHeight = null;
                    }
                });

                parent.classList.toggle('active');

                if (parent.classList.contains('active')) {
                    setTimeout(() => {
                        content.style.maxHeight = (content.scrollHeight + 40) + "px";
                    }, 10);
                } else {
                    content.style.maxHeight = null;
                }
            });
        });
    }

    // --- 5. Модальное окно ---
    const modal = document.getElementById('template-modal');
    if (modal) {
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                window.closeModal();
            }
        });
    }

});