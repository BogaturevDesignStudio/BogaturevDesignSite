
/* ===== BOGATUREV DESIGN — GOOGLE ANALYTICS ===== */

(function () {
    "use strict";

    const measurementId = "G-FLGDGNL9V3";
    const consentKey = "bd_analytics_consent";

    let analyticsLoaded = false;

    /* ===== ОПРЕДЕЛЕНИЕ ЯЗЫКА ===== */

    const path = window.location.pathname;

    const lang = path.startsWith("/en/") ? "en" :
                 path.startsWith("/ru/") ? "ru" : "uk";

    /* ===== ПЕРЕВОДЫ ===== */

    const translations = {
        uk: {
            title: "Конфіденційність",
            text: "Ми використовуємо аналітичні файли cookie, щоб покращувати сайт та розуміти, як ним користуються.",
            accept: "Прийняти",
            decline: "Відхилити",
            settings: "Налаштування cookie"
        },
        en: {
            title: "Privacy",
            text: "We use analytics cookies to improve our website and understand how visitors use it.",
            accept: "Accept",
            decline: "Decline",
            settings: "Cookie settings"
        },
        ru: {
            title: "Конфиденциальность",
            text: "Мы используем аналитические файлы cookie, чтобы улучшать сайт и понимать, как посетители им пользуются.",
            accept: "Принять",
            decline: "Отклонить",
            settings: "Настройки cookie"
        }
    };

    const t = translations[lang];

    /* ===== СОХРАНЕНИЕ СОГЛАСИЯ ===== */

    function getConsent() {
        try {
            return localStorage.getItem(consentKey);
        } catch {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(consentKey, value);
        } catch {
            // Хранилище недоступно
        }
    }

    /* ===== GOOGLE ANALYTICS ===== */

    function loadAnalytics() {

        if (analyticsLoaded) return;

        analyticsLoaded = true;

        window["ga-disable-" + measurementId] = false;

        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        window.gtag("js", new Date());

        window.gtag("config", measurementId, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });

        const script = document.createElement("script");

        script.async = true;
        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" +
            measurementId;

        document.head.appendChild(script);
    }

    /* ===== ОТКЛЮЧЕНИЕ АНАЛИТИКИ ===== */

    function disableAnalytics() {

        window["ga-disable-" + measurementId] = true;

        document.cookie.split(";").forEach(function (cookie) {

            const name = cookie.split("=")[0].trim();

            if (name === "_ga" || name.startsWith("_ga_")) {

                const expired =
                    name + "=; Max-Age=0; path=/;";

                document.cookie = expired;

                document.cookie =
                    expired + " domain=" + location.hostname;

                document.cookie =
                    expired + " domain=." + location.hostname;
            }
        });
    }

    /* ===== СТИЛИ ===== */

    function addStyles() {

        const style = document.createElement("style");

        style.textContent = `
            #bd-cookie-banner {
                position: fixed;
                bottom: 20px;
                left: 20px;
                width: 380px;
                max-width: calc(100vw - 40px);
                box-sizing: border-box;
                padding: 22px;
                background: #151515;
                color: #ffffff;
                border: 1px solid #444;
                border-radius: 12px;
                z-index: 100000;
                font-family: Arial, sans-serif;
                box-shadow: 0 8px 30px rgba(0,0,0,.35);
            }

            #bd-cookie-banner h2 {
                font-size: 17px;
                margin: 0 0 12px;
                color: #ffffff;
            }

            #bd-cookie-banner p {
                font-size: 13px;
                line-height: 1.6;
                margin: 0 0 18px;
                color: #bbbbbb;
            }

            .bd-cookie-buttons {
                display: flex;
                gap: 10px;
            }

            .bd-cookie-buttons button {
                flex: 1;
                padding: 12px 8px;
                background: #252525;
                color: #ffffff;
                border: 1px solid #555;
                border-radius: 7px;
                font-size: 13px;
                cursor: pointer;
                transition: background .2s;
            }

            .bd-cookie-buttons button:hover {
                background: #444;
            }

            #bd-cookie-settings {
                display: block;
                margin: 12px auto;
                padding: 6px 10px;
                background: #151515;
                color: #bbbbbb;
                border: 1px solid #444;
                border-radius: 5px;
                font-size: 11px;
                cursor: pointer;
            }

            @media (max-width: 480px) {

                #bd-cookie-banner {
                    bottom: 12px;
                    left: 12px;
                    width: calc(100vw - 24px);
                    max-width: none;
                    padding: 16px;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* ===== УВЕДОМЛЕНИЕ COOKIE ===== */

    function showBanner() {

        if (document.getElementById("bd-cookie-banner")) {
            return;
        }

        const banner = document.createElement("div");

        banner.id = "bd-cookie-banner";

        banner.setAttribute("role", "region");
        banner.setAttribute("aria-label", t.title);

        banner.innerHTML = `
            <h2>${t.title}</h2>
            <p>${t.text}</p>

            <div class="bd-cookie-buttons">
                <button type="button" id="bd-cookie-accept">
                    ${t.accept}
                </button>

                <button type="button" id="bd-cookie-decline">
                    ${t.decline}
                </button>
            </div>
        `;

        document.body.appendChild(banner);

        document.getElementById("bd-cookie-accept")
            .addEventListener("click", function () {

                saveConsent("accepted");

                window["ga-disable-" + measurementId] = false;

                loadAnalytics();

                banner.remove();
            });

        document.getElementById("bd-cookie-decline")
            .addEventListener("click", function () {

                saveConsent("declined");

                disableAnalytics();

                banner.remove();
            });
    }

    /* ===== КНОПКА ИЗМЕНЕНИЯ СОГЛАСИЯ ===== */

    function addSettingsButton() {

        const button = document.createElement("button");

        button.id = "bd-cookie-settings";
        button.type = "button";
        button.textContent = t.settings;

        button.addEventListener("click", showBanner);

        const footer = document.querySelector("footer");

        if (footer) {
            footer.appendChild(button);
        } else {
            document.body.appendChild(button);
        }
    }

    /* ===== ИНИЦИАЛИЗАЦИЯ ===== */

    function init() {

        addStyles();
        addSettingsButton();

        const consent = getConsent();

        if (consent === "accepted") {

            loadAnalytics();

        } else {

            disableAnalytics();

            if (consent !== "declined") {
                showBanner();
            }
        }
    }

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", init);

    } else {

        init();
    }

})();

