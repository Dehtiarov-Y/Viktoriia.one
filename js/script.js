const translations = {
    en: {
        nav_home: "Home", // Новое
        nav_about: "About",
        nav_works: "Works",
        nav_contact: "Contact",
        btn_back: "Back to Home", // Новое

        // Категории на главной
        portfolio_title: "Portfolio Categories",
        cat_wine_title: "Wine Labels",
        cat_wine_desc: "Design for bottles & branding",
        cat_photo_title: "Photography",
        cat_photo_desc: "Atmospheric shots & editing",
        cat_other_title: "Other Works",
        cat_other_desc: "Web, Print & Montages",

        // Заголовки страниц
        page_wine_title: "Wine Label Design",
        page_wine_subtitle: "Elegant designs for French winemakers",
        page_photo_title: "Photography Portfolio",
        page_photo_subtitle: "Capturing moments in Alsace",
        page_other_title: "Creative Projects",
        page_other_subtitle: "Graphic design, web & art direction",

        // Старые ключи...
        hero_subtitle: "Graphic Designer",
        badge_location: "Alsace, France | From Ukraine",
        badge_wine: "Wine Marketing",
        skill_print: "Print & Web",
        skill_photos: "Photos",
        skill_montage: "Montages",
        contact_title: "Collaboration",
        contact_text: "Let's create something beautiful together.",
        form_name: "Your Name",
        form_email: "Your Email",
        form_message: "Tell me about your project...",
        form_btn: "Send Message"
    },
    fr: {
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_works: "Projets",
        nav_contact: "Contact",
        btn_back: "Retour à l'accueil",

        portfolio_title: "Catégories du Portfolio",
        cat_wine_title: "Étiquettes de Vin",
        cat_wine_desc: "Design bouteille & branding",
        cat_photo_title: "Photographie",
        cat_photo_desc: "Clichés atmosphériques & retouche",
        cat_other_title: "Autres Travaux",
        cat_other_desc: "Web, Print & Montages",

        page_wine_title: "Design d'Étiquettes",
        page_wine_subtitle: "Designs élégants pour vignerons",
        page_photo_title: "Portfolio Photographie",
        page_photo_subtitle: "Capturer des moments en Alsace",
        page_other_title: "Projets Créatifs",
        page_other_subtitle: "Graphisme, web & direction artistique",

        hero_subtitle: "Graphiste",
        badge_location: "Alsace, France | D'Ukraine",
        badge_wine: "Marketing du Vin",
        skill_print: "Print & Web",
        skill_photos: "Photos",
        skill_montage: "Montages",
        contact_title: "Collaboration",
        contact_text: "Créons quelque chose de beau ensemble.",
        form_name: "Votre Nom",
        form_email: "Votre Email",
        form_message: "Parlez-moi de votre projet...",
        form_btn: "Envoyer"
    },
    ua: {
        nav_home: "Головна",
        nav_about: "Про мене",
        nav_works: "Роботи",
        nav_contact: "Зв'язатись",
        btn_back: "На головну",

        portfolio_title: "Категорії Портфоліо",
        cat_wine_title: "Винні Етикетки",
        cat_wine_desc: "Дизайн пляшок та брендинг",
        cat_photo_title: "Фотографія",
        cat_photo_desc: "Атмосферні кадри та обробка",
        cat_other_title: "Інші Роботи",
        cat_other_desc: "Веб, Поліграфія та Монтаж",

        page_wine_title: "Дизайн Етикеток",
        page_wine_subtitle: "Елегантний дизайн для виноробів",
        page_photo_title: "Портфоліо Фотографій",
        page_photo_subtitle: "Моменти з Ельзасу",
        page_other_title: "Творчі Проекти",
        page_other_subtitle: "Графічний дизайн, веб та арт-дирекшн",

        hero_subtitle: "Графічний Дизайнер",
        badge_location: "Ельзас, Франція | З України",
        badge_wine: "Винний Маркетинг",
        skill_print: "Поліграфія & Web",
        skill_photos: "Фото",
        skill_montage: "Монтаж",
        contact_title: "Співпраця",
        contact_text: "Створімо щось прекрасне разом.",
        form_name: "Ваше Ім'я",
        form_email: "Ваш Email",
        form_message: "Розкажіть про ваш проект...",
        form_btn: "Надіслати"
    }
};

// ... далее тот же код setLanguage и логика скролла ...

// Функция смены языка
function setLanguage(lang) {
    // 1. Обновляем тексты
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // 2. Обновляем плейсхолдеры (подсказки в полях ввода)
    const placeholders = document.querySelectorAll('[data-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-placeholder');
        if (translations[lang][key]) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });

    // 3. Обновляем активную кнопку
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    // Находим кнопку, нажатую для этого языка (косвенно через onclick, но лучше так:)
    // Простой способ выделить кнопку:
    const activeBtn = Array.from(document.querySelectorAll('.lang-btn'))
        .find(btn => btn.innerText.toLowerCase() === lang);
    if(activeBtn) activeBtn.classList.add('active');

    // 4. Сохраняем выбор пользователя в браузере (чтобы при обновлении язык остался)
    localStorage.setItem('selectedLang', lang);
}


document.addEventListener('DOMContentLoaded', () => {
    
    // Проверяем сохраненный язык или ставим английский по умолчанию
    const savedLang = localStorage.getItem('selectedLang') || 'en';
    setLanguage(savedLang);

    // --- Остальной код анимаций (скролл и т.д.) ---

    // Плавный скролл
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer (Анимации появления)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});