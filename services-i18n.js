
const servicesTranslations = {

    uk: {

        // ОБЩИЕ ЭЛЕМЕНТЫ

        servicesBackHome: "На головну",
        servicesViewService: "Переглянути послугу",

        // GRAPHIC DESIGN — SEO

        graphicSeoTitle: "Графічний дизайн на замовлення | Bogaturev Design",

        graphicSeoDescription: "Графічний дизайн на замовлення: розробка логотипів, дизайн візиток, листівок, банерів, етикеток, презентацій, каталогів і меню. Bogaturev Design.",

        // GRAPHIC DESIGN — HERO

        graphicHeroTitle: "Графічний дизайн на замовлення",

        graphicHeroDescription: "Розробка логотипів, рекламних матеріалів і поліграфії для бізнесу з професійною підготовкою макетів до друку.",

        // GRAPHIC DESIGN — CARDS

        graphicLogoTitle: "Розробка логотипів",
        graphicLogoDescription: "Створення унікальних логотипів для компаній, брендів та особистих проєктів.",

        graphicBusinessCardTitle: "Дизайн візиток",
        graphicBusinessCardDescription: "Сучасний дизайн візитних карток із підготовкою до друку.",

        graphicLeafletTitle: "Дизайн листівок і флаєрів",
        graphicLeafletDescription: "Розробка рекламних листівок, флаєрів та іншої поліграфічної продукції.",

        graphicAdvertisingTitle: "Дизайн банерів",
        graphicAdvertisingDescription: "Створення банерів для зовнішньої реклами, друку та інтернету.",

        graphicPresentationTitle: "Дизайн презентацій",
        graphicPresentationDescription: "Створення сучасних презентацій для бізнесу, інвесторів, комерційних пропозицій та виступів.",

        graphicLabelTitle: "Дизайн етикеток",
        graphicLabelDescription: "Створення етикеток для косметики, напоїв, харчової продукції та інших товарів.",

        graphicEditorialTitle: "Дизайн брошур і каталогів",
        graphicEditorialDescription: "Розробка багатосторінкових каталогів, буклетів, брошур і презентаційних матеріалів для друку та цифрового використання.",

        graphicMenuTitle: "Дизайн меню",
        graphicMenuDescription: "Створення стильних меню для ресторанів, кафе, барів та інших закладів."

    },

    en: {

        // COMMON ELEMENTS

        servicesBackHome: "Back to homepage",
        servicesViewService: "View service",

        // GRAPHIC DESIGN — SEO

        graphicSeoTitle: "Professional Graphic Design Services | Bogaturev Design",

        graphicSeoDescription: "Professional graphic design services: logos, business cards, flyers, banners, labels, presentations, catalogs and menus. Bogaturev Design.",

        // GRAPHIC DESIGN — HERO

        graphicHeroTitle: "Professional Graphic Design Services",

        graphicHeroDescription: "Logo design, advertising materials and print design for businesses, with professional preparation of print-ready files.",

        // GRAPHIC DESIGN — CARDS

        graphicLogoTitle: "Logo Design",
        graphicLogoDescription: "Creation of unique logos for companies, brands and personal projects.",

        graphicBusinessCardTitle: "Business Card Design",
        graphicBusinessCardDescription: "Modern business card design with professional print preparation.",

        graphicLeafletTitle: "Leaflet and Flyer Design",
        graphicLeafletDescription: "Design of promotional leaflets, flyers and other printed materials.",

        graphicAdvertisingTitle: "Banner Design",
        graphicAdvertisingDescription: "Creation of banners for outdoor advertising, print and online use.",

        graphicPresentationTitle: "Presentation Design",
        graphicPresentationDescription: "Creation of modern presentations for businesses, investors, commercial proposals and public speaking.",

        graphicLabelTitle: "Label Design",
        graphicLabelDescription: "Creation of labels for cosmetics, beverages, food products and other goods.",

        graphicEditorialTitle: "Brochure and Catalog Design",
        graphicEditorialDescription: "Design of multi-page catalogs, booklets, brochures and presentation materials for print and digital use.",

        graphicMenuTitle: "Menu Design",
        graphicMenuDescription: "Creation of stylish menus for restaurants, cafes, bars and other establishments."

    },

    ru: {

        // ОБЩИЕ ЭЛЕМЕНТЫ

        servicesBackHome: "На главную",
        servicesViewService: "Посмотреть услугу",

        // GRAPHIC DESIGN — SEO

        graphicSeoTitle: "Графический дизайн на заказ | Bogaturev Design",

        graphicSeoDescription: "Графический дизайн на заказ: разработка логотипов, дизайн визиток, листовок, баннеров, этикеток, презентаций, каталогов и меню. Bogaturev Design.",

        // GRAPHIC DESIGN — HERO

        graphicHeroTitle: "Графический дизайн на заказ",

        graphicHeroDescription: "Разработка логотипов, рекламных материалов и полиграфии для бизнеса с профессиональной подготовкой макетов к печати.",

        // GRAPHIC DESIGN — CARDS

        graphicLogoTitle: "Разработка логотипов",
        graphicLogoDescription: "Создание уникальных логотипов для компаний, брендов и личных проектов.",

        graphicBusinessCardTitle: "Дизайн визиток",
        graphicBusinessCardDescription: "Современный дизайн визитных карточек с подготовкой к печати.",

        graphicLeafletTitle: "Дизайн листовок и флаеров",
        graphicLeafletDescription: "Разработка рекламных листовок, флаеров и другой полиграфической продукции.",

        graphicAdvertisingTitle: "Дизайн баннеров",
        graphicAdvertisingDescription: "Создание баннеров для наружной рекламы, печати и интернета.",

        graphicPresentationTitle: "Дизайн презентаций",
        graphicPresentationDescription: "Создание современных презентаций для бизнеса, инвесторов, коммерческих предложений и выступлений.",

        graphicLabelTitle: "Дизайн этикеток",
        graphicLabelDescription: "Создание этикеток для косметики, напитков, пищевой продукции и других товаров.",

        graphicEditorialTitle: "Дизайн брошюр и каталогов",
        graphicEditorialDescription: "Разработка многостраничных каталогов, буклетов, брошюр и презентационных материалов для печати и цифрового использования.",

        graphicMenuTitle: "Дизайн меню",
        graphicMenuDescription: "Создание стильных меню для ресторанов, кафе, баров и других заведений."

    }

};


// =====================================================
// ПРИМЕНЕНИЕ ЯЗЫКА
// =====================================================

function setServicesLanguage(lang) {

    if (!Object.hasOwn(servicesTranslations, lang)) {
        lang = "uk";
    }

    const dictionary = servicesTranslations[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;
        const translation = dictionary[key];

        if (typeof translation !== "string") return;

        if (element.tagName === "META") {

            element.setAttribute("content", translation);

        } else {

            element.textContent = translation;

        }

    });


    // ПЕРЕВОД ARIA-LABEL

    document.querySelectorAll("[data-i18n-aria]").forEach(element => {

        const key = element.dataset.i18nAria;
        const translation = dictionary[key];

        if (typeof translation === "string") {

            element.setAttribute("aria-label", translation);

        }

    });

    localStorage.setItem("lang", lang);

}


// =====================================================
// ЗАГРУЗКА СОХРАНЁННОГО ЯЗЫКА
// =====================================================

const savedServicesLang = localStorage.getItem("lang") || "uk";

setServicesLanguage(savedServicesLang);
