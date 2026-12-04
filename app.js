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
    const algorithmsSearchInput = document.getElementById('algorithms-search-input');
    const clearAlgorithmsSearchBtn = document.getElementById('clear-algorithms-search');

    const pageMain = document.getElementById('page-main');
    const pageTemplates = document.getElementById('page-templates');
    const pageShpargalki = document.getElementById('page-shpargalki');
    const pageCalculators = document.getElementById('page-calculators');
    const pageAlgorithms = document.getElementById('page-algorithms');
    
    // МКБ-10
    const pageIcd10Sections = document.getElementById('page-icd10-sections');
    const pageIcd10List = document.getElementById('page-icd10-list');
    const icd10ListContent = document.getElementById('icd10-list-content');
    const icd10MenuBtn = document.getElementById('icd10-menu-btn');

    const pageSingleCalculator = document.getElementById('page-single-calculator');
    const calcRenderContainer = document.getElementById('calc-render-container');
    
    const pageSingleAlgorithm = document.getElementById('page-single-algorithm');
    const algorithmRenderContainer = document.getElementById('algorithm-render-container');

    const templatesMenuBtn = document.getElementById('templates-menu-btn');
    const shpargalkiMenuBtn = document.getElementById('shpargalki-menu-btn');
    const calculatorsMenuBtn = document.getElementById('calculators-menu-btn');
    const algorithmsMenuBtn = document.getElementById('algorithms-menu-btn');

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
        if (pageTemplates)
