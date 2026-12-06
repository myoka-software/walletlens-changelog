/*
 * WalletLens — Complete Feature List & Release Notes
 * Supported locales: en, ru, uk, de, es, fr, it, ja, pl
 *
 * To add a new release (e.g., 2.1):
 * Prepend a new release object to each locale's `releases` array.
 */
window.WALLETLENS_CONTENT = {
  supportedLocales: [
    { code: "en", label: "English" },
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "de", label: "Deutsch" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "it", label: "Italiano" },
    { code: "ja", label: "日本語" },
    { code: "pl", label: "Polski" }
  ],

  locales: {
    en: {
      pageTitle: "Complete Feature List — WalletLens",
      heroTitle: "Complete Feature List",
      heroVersion: "Version 2.0",
      heroSubtitle: "Everything new in WalletLens 2.0 and the full overview of personal, multi-currency, and business expense capabilities.",
      whatsNewEyebrow: "Release Notes",
      whatsNewTitle: "What’s New in WalletLens",
      coreEyebrow: "Core Platform",
      coreTitle: "Everything Included in WalletLens",
      coreSubtitle: "Built for speed, clarity, and complete privacy — right on your device.",
      subscriptionFootnote: "Some features require a WalletLens Pro or Business subscription.",
      languageLabel: "Language",
      footer: {
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        support: "Support",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Version 2.0",
          date: "December 2026",
          summary: "Our biggest update yet: full business trip expense reporting, audit-ready PDF and ZIP exports, live & historical exchange rates, and next-generation offline receipt & tax recognition.",
          groups: [
            {
              icon: "briefcase",
              title: "Trips & Expense Reports",
              badge: "business",
              items: [
                { text: "Group expenses by business trip or project with dates, destinations, and clear settlement status." },
                { text: "Track cash advances and automatically calculate reimbursements and remaining balances." },
                { text: "Create corporate wallets and cards to separate company-paid expenses from out-of-pocket costs." },
                { text: "Link existing transactions or scan new receipts directly into an active expense report." },
                { text: "Add accounting metadata — cost center, project code, and employee details — ready for finance teams." }
              ]
            },
            {
              icon: "export",
              title: "PDF, ZIP & AirPrint Export",
              badge: "pro",
              items: [
                { text: "Generate polished PDF reports featuring an executive summary, category totals, VAT/tax breakdown, and numbered receipt attachments." },
                { text: "Export complete ZIP packages bundling the PDF report, structured CSV ledger, and original receipt photos." },
                { text: "Print reports in one tap directly from your device with AirPrint." },
                { text: "Accounting-ready export and AirPrint tailored specifically for Business Expense Reports.", badge: "business" },
                { text: "Export your personal transactions to CSV anytime for free — your data always stays portable." }
              ]
            },
            {
              icon: "currency",
              title: "Exchange Rates & Conversion",
              badge: "pro",
              items: [
                { text: "Automatically convert expenses using live and historical exchange rates for the exact purchase date." },
                { text: "Record cross-currency transfers between wallets with transparent exchange rate and amount tracking." },
                { text: "View unified multi-currency analytics automatically normalized into your primary currency." },
                { text: "Fetch exchange rates anonymously from public sources without ever transmitting personal or financial data." }
              ]
            },
            {
              icon: "scanner",
              title: "Smarter Scanner & Taxes",
              items: [
                { text: "Automatically extract VAT, tax amounts, merchant tax IDs, and purchase country/city directly on your device." },
                { text: "Next-generation local merchant learning remembers your preferred store names and categories over time." },
                { text: "Instant recognition of paper receipts and fiscal QR codes — 100% offline with zero cloud uploads." },
                { text: "Includes 5 free receipt scans every month; unlock unlimited receipt scanning with Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Wallets & Everyday Tracking",
          description: "Organize cash, debit cards, and personal or work accounts in one clean dashboard. Add expenses, income, and transfers in seconds with instant search and rich filters. Up to 3 wallets free; unlimited wallets and custom colors with Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Smart Analytics & Insights",
          description: "Explore spending dynamics, category breakdowns, daily trends, and weekday spending heatmaps. Uncover spending habits, recurring subscriptions, and full historical periods with Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Flexible Categories",
          description: "Start with curated categories or tailor your own icons and structure. Up to 3 custom categories included free; unlimited custom categories and color themes with Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Private by Default",
          description: "No accounts, no cloud servers, and no third-party analytics trackers. All transactions, receipts, OCR processing, and expense reports stay exclusively on your device, protected by Face ID or Touch ID."
        }
      ]
    },

    ru: {
      pageTitle: "Полный список функций — WalletLens",
      heroTitle: "Полный список функций",
      heroVersion: "Версия 2.0",
      heroSubtitle: "Все нововведения WalletLens 2.0 и полный обзор возможностей для личного бюджета, мультивалютного учёта и командировочных отчётов.",
      whatsNewEyebrow: "История изменений",
      whatsNewTitle: "Что нового в WalletLens",
      coreEyebrow: "Базовые возможности",
      coreTitle: "Всё, что есть в WalletLens",
      coreSubtitle: "Создано для скорости, ясности и полной приватности — прямо на Вашем устройстве.",
      subscriptionFootnote: "Некоторые функции требуют подписки WalletLens Pro или Business.",
      languageLabel: "Язык",
      footer: {
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        support: "Поддержка",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Версия 2.0",
          date: "Декабрь 2026",
          summary: "Самое масштабное обновление WalletLens: полноценные авансовые отчёты по командировкам, аудит-экспорт в PDF и ZIP, актуальные и исторические курсы валют, а также новое поколение офлайн-сканера чеков с распознаванием налогов.",
          groups: [
            {
              icon: "briefcase",
              title: "Командировки и авансовые отчёты",
              badge: "business",
              items: [
                { text: "Объединяйте расходы по поездкам и проектам с датами, направлением и наглядным статусом расчёта." },
                { text: "Учитывайте выданные авансы и автоматически рассчитывайте сумму к возмещению или остаток." },
                { text: "Создавайте корпоративные счета и карты, чтобы чётко отделять расходы компании от личных средств." },
                { text: "Привязывайте существующие транзакции или сканируйте новые чеки сразу в нужный отчёт." },
                { text: "Добавляйте бухгалтерские реквизиты — центр затрат, код проекта и данные сотрудника — для быстрой сдачи отчётности." }
              ]
            },
            {
              icon: "export",
              title: "Экспорт в PDF, ZIP и AirPrint",
              badge: "pro",
              items: [
                { text: "Формируйте аккуратные PDF-отчёты с итоговой сводкой, разбивкой по категориям, налоговой таблицей (НДС) и пронумерованными чеками." },
                { text: "Выгружайте полные ZIP-архивы: PDF-отчёт, структурированный CSV-реестр и оригиналы фотографий чеков." },
                { text: "Печатайте готовые отчёты в одно касание прямо с устройства через AirPrint." },
                { text: "Бухгалтерский экспорт и печать AirPrint, специально адаптированные для командировочных отчётов.", badge: "business" },
                { text: "Бесплатный экспорт личных транзакций в CSV в любой момент — Ваши данные всегда принадлежат только Вам." }
              ]
            },
            {
              icon: "currency",
              title: "Курсы валют и конвертация",
              badge: "pro",
              items: [
                { text: "Автоматический пересчёт трат по актуальному и историческому курсу на точную дату покупки." },
                { text: "Кросс-валютные переводы между счетами с прозрачным отображением курса и сумм." },
                { text: "Единая мультивалютная аналитика с автоматическим приведением всех трат к основной валюте." },
                { text: "Анонимная загрузка курсов из открытых источников без передачи личных или финансовых данных." }
              ]
            },
            {
              icon: "scanner",
              title: "Умнее сканер чеков и налоги",
              items: [
                { text: "Автоматическое распознавание НДС, суммы налога, налогового номера продавца, страны и города покупки прямо на устройстве." },
                { text: "Новое поколение локального автообучения запоминает привычные названия магазинов и категории." },
                { text: "Мгновенное распознавание бумажных чеков и фискальных QR-кодов — полностью офлайн, без отправки фото в облако." },
                { text: "5 бесплатных сканирований чеков каждый месяц; безлимитное сканирование доступно в Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Кошельки и ежедневный учёт",
          description: "Ведите наличные, банковские карты, личные и рабочие счета на одном экране. Быстрый ввод операций, переводы, мгновенный поиск и гибкие фильтры. До 3 кошельков бесплатно; безлимит и выбор цветов в Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Умная аналитика и инсайты",
          description: "Наглядная динамика трат, структура по категориям, дневные тренды и тепловая карта расходов по дням недели. Глубокая история, анализ привычек и регулярных подписок доступны в Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Гибкие категории",
          description: "Продуманный набор базовых категорий и возможность создавать собственные. До 3 пользовательских категорий бесплатно; безлимит и настройка цветов в Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Приватность по умолчанию",
          description: "Без аккаунтов, облачных серверов и сторонних трекеров. Вся история операций, чеки, распознавание и отчёты хранятся исключительно локально на Вашем устройстве под защитой Face ID или Touch ID."
        }
      ]
    },

    uk: {
      pageTitle: "Повний список функцій — WalletLens",
      heroTitle: "Повний список функцій",
      heroVersion: "Версія 2.0",
      heroSubtitle: "Усі нововведення WalletLens 2.0 та повний огляд можливостей для особистих фінансів, мультивалютного обліку та авансових звітів.",
      whatsNewEyebrow: "Історія змін",
      whatsNewTitle: "Що нового у WalletLens",
      coreEyebrow: "Базові можливості",
      coreTitle: "Усе, що є у WalletLens",
      coreSubtitle: "Створено для швидкості, ясності та повної приватності — просто на Вашому пристрої.",
      subscriptionFootnote: "Деякі функції потребують підписки WalletLens Pro або Business.",
      languageLabel: "Мова",
      footer: {
        privacy: "Політика конфіденційності",
        terms: "Умови використання",
        support: "Підтримка",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Версія 2.0",
          date: "Грудень 2026",
          summary: "Наймасштабніше оновлення WalletLens: повноцінні звіти про відрядження, аудит-експорт у PDF та ZIP, актуальні й історичні курси валют і нове покоління офлайн-сканера чеків із розпізнаванням податків.",
          groups: [
            {
              icon: "briefcase",
              title: "Відрядження та авансові звіти",
              badge: "business",
              items: [
                { text: "Об’єднуйте витрати за поїздками та проєктами з датами, напрямками й прозорим статусом розрахунку." },
                { text: "Ведіть облік виданих авансів та автоматично розраховуйте суму до відшкодування або залишок." },
                { text: "Створюйте корпоративні рахунки й картки, щоб чітко відокремлювати витрати компанії від власних коштів." },
                { text: "Прив’язуйте наявні транзакції або скануйте нові чеки одразу до потрібного звіту." },
                { text: "Додавайте бухгалтерські реквізити — центр витрат, код проєкту та дані працівника — готові для фінвідділу." }
              ]
            },
            {
              icon: "export",
              title: "Експорт у PDF, ZIP та AirPrint",
              badge: "pro",
              items: [
                { text: "Створюйте охайні PDF-звіти з підсумками, розбивкою за категоріями, податковою таблицею (ПДВ) і пронумерованими чеками." },
                { text: "Вивантажуйте повні ZIP-архіви: PDF-звіт, структурований CSV-реєстр та оригінали фото чеків." },
                { text: "Друкуйте звіти в один дотик просто з пристрою через AirPrint." },
                { text: "Бухгалтерський експорт і друк AirPrint, створені спеціально для звітів про відрядження.", badge: "business" },
                { text: "Безкоштовний експорт особистих транзакцій у CSV будь-коли — Ваші дані завжди під Вашим контролем." }
              ]
            },
            {
              icon: "currency",
              title: "Курси валют і конвертація",
              badge: "pro",
              items: [
                { text: "Автоматичний перерахунок витрат за актуальним та історичним курсом на точну дату покупки." },
                { text: "Крос-валютні перекази між гаманцями з прозорим обліком курсу й сум." },
                { text: "Єдина мультивалютна аналітика з автоматичним переведенням усіх витрат в основну валюту." },
                { text: "Анонімне завантаження курсів із відкритих джерел без передачі особистих або фінансових даних." }
              ]
            },
            {
              icon: "scanner",
              title: "Розумніший сканер чеків і податки",
              items: [
                { text: "Автоматичне розпізнавання ПДВ, сум податків, податкового номера продавця, країни та міста покупки просто на пристрої." },
                { text: "Нове покоління локального автонавчання запам’ятовує звичні назви магазинів і категорії." },
                { text: "Миттєве розпізнавання паперових чеків і фіскальних QR-кодів — 100% офлайн без надсилання в хмару." },
                { text: "5 безкоштовних сканувань чеків щомісяця; безлімітне сканування доступне з Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Гаманці та щоденний облік",
          description: "Керуйте готівкою, картками, особистими та робочими рахунками на одному екрані. Швидке додавання операцій, перекази, миттєвий пошук і фільтри. До 3 гаманців безкоштовно; безліміт і власні кольори у Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Розумна аналітика та інсайти",
          description: "Динаміка витрат, розподіл за категоріями, щоденні тренди й теплова карта витрат за днями тижня. Повна історія, аналіз звичок і регулярних підписок доступні у Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Гнучкі категорії",
          description: "Продуманий набір стандартних категорій і можливість створювати власні. До 3 користувацьких категорій безкоштовно; безліміт і налаштування кольорів у Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Приватність за замовчуванням",
          description: "Жодних акаунтів, хмарних серверів і сторонніх трекерів. Усі транзакції, чеки, розпізнавання та звіти зберігаються виключно локально на Вашому пристрої під захистом Face ID або Touch ID."
        }
      ]
    },

    de: {
      pageTitle: "Vollständige Liste der Funktionen — WalletLens",
      heroTitle: "Vollständige Liste der Funktionen",
      heroVersion: "Version 2.0",
      heroSubtitle: "Alle Neuerungen in WalletLens 2.0 und die komplette Übersicht aller Funktionen für persönliche Finanzen, Mehrwährungskonten und Spesenabrechnungen.",
      whatsNewEyebrow: "Versionshinweise",
      whatsNewTitle: "Neu in WalletLens",
      coreEyebrow: "Kernfunktionen",
      coreTitle: "Alles, was WalletLens bietet",
      coreSubtitle: "Entwickelt für Geschwindigkeit, Klarheit und maximale Privatsphäre — direkt auf Ihrem Gerät.",
      subscriptionFootnote: "Einige Funktionen erfordern ein WalletLens Pro- oder Business-Abonnement.",
      languageLabel: "Sprache",
      footer: {
        privacy: "Datenschutzerklärung",
        terms: "Nutzungsbedingungen",
        support: "Support",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Version 2.0",
          date: "Dezember 2026",
          summary: "Unser bisher größtes Update: vollständige Reisekosten- und Spesenabrechnungen, prüfungsfertige PDF- und ZIP-Exporte, aktuelle und historische Wechselkurse sowie Offline-Beleg- und Steuererkennung der nächsten Generation.",
          groups: [
            {
              icon: "briefcase",
              title: "Reisen & Spesenabrechnungen",
              badge: "business",
              items: [
                { text: "Bündeln Sie Ausgaben nach Geschäftsreise oder Projekt inklusive Zeitraum, Reiseziel und Abrechnungsstatus." },
                { text: "Verwalten Sie Barvorschüsse und berechnen Sie Erstattungen sowie Restsalden automatisch." },
                { text: "Trennen Sie Firmenkarten und Geschäftskonten sauber von privat ausgelegten Kosten." },
                { text: "Verknüpfen Sie bestehende Transaktionen oder scannen Sie Belege direkt in eine aktive Abrechnung." },
                { text: "Ergänzen Sie Buchhaltungsdaten wie Kostenstelle, Projektcode und Mitarbeiterangaben für die Finanzbuchhaltung." }
              ]
            },
            {
              icon: "export",
              title: "PDF-, ZIP- & AirPrint-Export",
              badge: "pro",
              items: [
                { text: "Erstellen Sie strukturierte PDF-Berichte mit Gesamtübersicht, Kategoriesummen, MwSt.-/Steueraufstellung und nummerierten Belegen." },
                { text: "Exportieren Sie komplette ZIP-Archive mit PDF-Bericht, CSV-Tabelle und Original-Belegfotos." },
                { text: "Drucken Sie Berichte mit einem Tippen direkt über AirPrint." },
                { text: "Buchhaltungsfertiger Export und AirPrint speziell für geschäftliche Spesenabrechnungen.", badge: "business" },
                { text: "Kostenloser CSV-Export persönlicher Transaktionen jederzeit — Ihre Daten bleiben immer portabel." }
              ]
            },
            {
              icon: "currency",
              title: "Wechselkurse & Umrechnung",
              badge: "pro",
              items: [
                { text: "Automatische Umrechnung mit aktuellen und historischen Wechselkursen exakt zum Kaufdatum." },
                { text: "Währungsübergreifende Umbuchungen zwischen Geldbörsen mit transparenter Kursanzeige." },
                { text: "Einheitliche Mehrwährungs-Analysen, automatisch in Ihre Hauptwährung umgerechnet." },
                { text: "Anonyme Kursabfragen über öffentliche Dienste ohne Übermittlung persönlicher oder finanzieller Daten." }
              ]
            },
            {
              icon: "scanner",
              title: "Schlauerer Scanner & Steuern",
              items: [
                { text: "Automatische Erkennung von MwSt., Steuerbeträgen, Steuernummern sowie Land und Stadt des Einkaufs direkt auf dem Gerät." },
                { text: "Lokales Händler-Lernen der nächsten Generation merkt sich Ihre bevorzugten Namen und Kategorien." },
                { text: "Sofortige Erkennung von Papierbelegen und QR-Codes — 100 % offline ohne Cloud-Upload." },
                { text: "5 kostenlose Belegscans pro Monat inklusive; unbegrenztes Scannen mit Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Geldbörsen & tägliche Übersicht",
          description: "Verwalten Sie Bargeld, Karten sowie private und geschäftliche Konten an einem Ort. Blitzschnelle Eingabe, Umbuchungen, Sofortsuche und Filter. Bis zu 3 Geldbörsen kostenlos; unbegrenzt und mit eigenen Farben in Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Smarte Analysen & Einblicke",
          description: "Verfolgen Sie Ausgabendynamik, Kategorien, Tagestrends und eine Wochentags-Heatmap. Vollständige Historie, Ausgabegewohnheiten und wiederkehrende Abonnements mit Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Flexible Kategorien",
          description: "Starten Sie mit durchdachten Standardkategorien oder erstellen Sie eigene Strukturen. Bis zu 3 eigene Kategorien kostenlos; unbegrenzte Kategorien und Farben in Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Privatsphäre als Standard",
          description: "Keine Konten, keine Cloud-Server und keine Tracking-Dienste. Alle Buchungen, Belege, OCR-Erkennung und Abrechnungen bleiben ausschließlich lokal auf Ihrem Gerät — geschützt durch Face ID oder Touch ID."
        }
      ]
    },

    es: {
      pageTitle: "Lista completa de funciones — WalletLens",
      heroTitle: "Lista completa de funciones",
      heroVersion: "Versión 2.0",
      heroSubtitle: "Todas las novedades de WalletLens 2.0 y el resumen completo de funciones para finanzas personales, multidivisa e informes de gastos.",
      whatsNewEyebrow: "Notas de la versión",
      whatsNewTitle: "Novedades de WalletLens",
      coreEyebrow: "Plataforma principal",
      coreTitle: "Todo lo que incluye WalletLens",
      coreSubtitle: "Diseñado para ofrecer rapidez, claridad y privacidad total, directamente en tu dispositivo.",
      subscriptionFootnote: "Algunas funciones requieren una suscripción a WalletLens Pro o Business.",
      languageLabel: "Idioma",
      footer: {
        privacy: "Política de privacidad",
        terms: "Términos de uso",
        support: "Soporte",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Versión 2.0",
          date: "Diciembre de 2026",
          summary: "Nuestra mayor actualización hasta ahora: informes completos de gastos de viaje, exportación en PDF y ZIP lista para contabilidad, tipos de cambio actuales e históricos y escáner sin conexión con reconocimiento fiscal.",
          groups: [
            {
              icon: "briefcase",
              title: "Viajes e informes de gastos",
              badge: "business",
              items: [
                { text: "Agrupa gastos por viaje de negocios o proyecto con fechas, destinos y estado de liquidación." },
                { text: "Controla anticipos en efectivo y calcula automáticamente reembolsos y saldos pendientes." },
                { text: "Crea carteras y tarjetas corporativas para separar gastos de empresa de tus pagos personales." },
                { text: "Vincula transacciones existentes o escanea nuevos recibos directamente en un informe activo." },
                { text: "Añade datos contables — centro de costes, código de proyecto e información del empleado — listos para contabilidad." }
              ]
            },
            {
              icon: "export",
              title: "Exportación PDF, ZIP y AirPrint",
              badge: "pro",
              items: [
                { text: "Genera informes PDF impecables con resumen general, totales por categoría, desglose de IVA/impuestos y recibos numerados." },
                { text: "Exporta archivos ZIP completos con el informe PDF, registro CSV estructurado y fotos originales de los recibos." },
                { text: "Imprime informes en un toque directamente desde tu dispositivo con AirPrint." },
                { text: "Exportación contable y AirPrint adaptados específicamente a los informes de gastos Business.", badge: "business" },
                { text: "Exporta tus transacciones personales en CSV gratis en cualquier momento: tus datos siempre son tuyos." }
              ]
            },
            {
              icon: "currency",
              title: "Tipos de cambio y conversión",
              badge: "pro",
              items: [
                { text: "Convierte gastos automáticamente con tipos de cambio actuales e históricos de la fecha exacta de compra." },
                { text: "Registra transferencias entre carteras en distintas divisas con seguimiento transparente del tipo de cambio." },
                { text: "Consulta analíticas multidivisa unificadas automáticamente en tu moneda principal." },
                { text: "Obtén tipos de cambio de forma anónima sin enviar nunca datos personales ni financieros." }
              ]
            },
            {
              icon: "scanner",
              title: "Escáner más inteligente e impuestos",
              items: [
                { text: "Extrae automáticamente IVA, importes fiscales, NIF/ID fiscal del comercio y país o ciudad directamente en tu dispositivo." },
                { text: "El aprendizaje local de comercios de nueva generación recuerda tus nombres y categorías preferidas." },
                { text: "Reconocimiento instantáneo de recibos en papel y códigos QR fiscales, 100 % sin conexión." },
                { text: "Incluye 5 escaneos gratuitos al mes; desbloquea escaneos ilimitados con Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Carteras y control diario",
          description: "Organiza efectivo, tarjetas y cuentas personales o de trabajo en un panel limpio. Añade movimientos y transferencias al instante con búsqueda y filtros. Hasta 3 carteras gratis; ilimitadas y colores personalizados con Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Analíticas e información inteligente",
          description: "Visualiza dinámica de gastos, desglose por categorías, tendencias diarias y mapa de calor por día de la semana. Historial completo, hábitos y suscripciones recurrentes con Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Categorías flexibles",
          description: "Empieza con categorías integradas o diseña tu propia estructura. Hasta 3 categorías personalizadas gratis; categorías y colores ilimitados con Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Privacidad por defecto",
          description: "Sin cuentas, sin servidores en la nube y sin rastreadores de terceros. Todo tu historial, recibos, OCR e informes permanecen exclusivamente en tu dispositivo, protegidos con Face ID o Touch ID."
        }
      ]
    },

    fr: {
      pageTitle: "Liste complète des fonctionnalités — WalletLens",
      heroTitle: "Liste complète des fonctionnalités",
      heroVersion: "Version 2.0",
      heroSubtitle: "Toutes les nouveautés de WalletLens 2.0 ainsi que l’aperçu complet des fonctionnalités personnelles, multidevises et notes de frais.",
      whatsNewEyebrow: "Notes de version",
      whatsNewTitle: "Nouveautés de WalletLens",
      coreEyebrow: "Fonctionnalités clés",
      coreTitle: "Tout ce qu’inclut WalletLens",
      coreSubtitle: "Conçu pour la rapidité, la clarté et une confidentialité absolue — directement sur votre appareil.",
      subscriptionFootnote: "Certaines fonctionnalités nécessitent un abonnement WalletLens Pro ou Business.",
      languageLabel: "Langue",
      footer: {
        privacy: "Politique de confidentialité",
        terms: "Conditions d’utilisation",
        support: "Assistance",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Version 2.0",
          date: "Décembre 2026",
          summary: "Notre plus grande mise à jour : notes de frais professionnelles complètes, exports PDF et ZIP prêts pour la comptabilité, taux de change en direct et historiques, et reconnaissance hors ligne des reçus et taxes nouvelle génération.",
          groups: [
            {
              icon: "briefcase",
              title: "Voyages et notes de frais",
              badge: "business",
              items: [
                { text: "Regroupez vos dépenses par déplacement ou projet avec dates, destinations et statut de règlement." },
                { text: "Suivez les avances de frais et calculez automatiquement les remboursements et soldes restants." },
                { text: "Créez des portefeuilles et cartes d’entreprise afin de distinguer frais professionnels et dépenses personnelles." },
                { text: "Associez des transactions existantes ou numérisez des reçus directement dans une note de frais active." },
                { text: "Ajoutez vos métadonnées comptables — centre de coûts, code projet et informations collaborateur." }
              ]
            },
            {
              icon: "export",
              title: "Export PDF, ZIP et AirPrint",
              badge: "pro",
              items: [
                { text: "Générez des rapports PDF soignés avec synthèse, totaux par catégorie, récapitulatif de TVA/taxes et justificatifs numérotés." },
                { text: "Exportez des archives ZIP complètes incluant le PDF, le grand livre CSV structuré et les photos originales des reçus." },
                { text: "Imprimez vos rapports en un geste directement depuis votre appareil via AirPrint." },
                { text: "Export comptable et impression AirPrint dédiés aux notes de frais Business.", badge: "business" },
                { text: "Export CSV gratuit de vos transactions personnelles à tout moment : vos données restent toujours portables." }
              ]
            },
            {
              icon: "currency",
              title: "Taux de change et conversion",
              badge: "pro",
              items: [
                { text: "Conversion automatique aux taux de change actuels et historiques exacts de la date d’achat." },
                { text: "Virements multidevises entre portefeuilles avec suivi transparent du taux et des montants." },
                { text: "Analyses multidevises unifiées automatiquement converties dans votre devise principale." },
                { text: "Récupération anonyme des taux de change publics sans jamais transmettre de données personnelles ou financières." }
              ]
            },
            {
              icon: "scanner",
              title: "Scanner plus intelligent et taxes",
              items: [
                { text: "Extraction automatique de la TVA, des montants de taxe, numéros fiscaux et pays/ville d’achat sur l’appareil." },
                { text: "Apprentissage local nouvelle génération mémorisant vos noms d’enseignes et catégories préférées." },
                { text: "Reconnaissance instantanée des reçus papier et codes QR fiscaux — 100 % hors ligne, sans envoi vers le cloud." },
                { text: "5 numérisations de reçus gratuites par mois ; numérisations illimitées avec Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Portefeuilles et suivi quotidien",
          description: "Organisez espèces, cartes et comptes personnels ou professionnels au même endroit. Saisie rapide, virements, recherche instantanée et filtres avancés. Jusqu’à 3 portefeuilles gratuits ; illimités et couleurs personnalisées avec Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Analyses intelligentes et tendances",
          description: "Suivez l’évolution de vos dépenses, la répartition par catégorie, les tendances quotidiennes et la carte thermique hebdomadaire. Historique complet, habitudes et abonnements récurrents avec Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Catégories flexibles",
          description: "Commencez avec des catégories soignées ou créez votre propre organisation. Jusqu’à 3 catégories personnalisées gratuites ; illimitées et couleurs personnalisées avec Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Confidentialité par défaut",
          description: "Aucun compte, aucun serveur cloud et aucun traceur tiers. Toutes vos opérations, reçus, reconnaissance OCR et notes de frais restent exclusivement sur votre appareil, protégés par Face ID ou Touch ID."
        }
      ]
    },

    it: {
      pageTitle: "Elenco completo delle funzionalità — WalletLens",
      heroTitle: "Elenco completo delle funzionalità",
      heroVersion: "Versione 2.0",
      heroSubtitle: "Tutte le novità di WalletLens 2.0 e la panoramica completa delle funzioni per finanze personali, multivaluta e note spese aziendali.",
      whatsNewEyebrow: "Note di rilascio",
      whatsNewTitle: "Novità di WalletLens",
      coreEyebrow: "Funzionalità principali",
      coreTitle: "Tutto ciò che offre WalletLens",
      coreSubtitle: "Progettato per velocità, chiarezza e privacy totale — direttamente sul tuo dispositivo.",
      subscriptionFootnote: "Alcune funzionalità richiedono un abbonamento a WalletLens Pro o Business.",
      languageLabel: "Lingua",
      footer: {
        privacy: "Informativa sulla privacy",
        terms: "Termini di utilizzo",
        support: "Supporto",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Versione 2.0",
          date: "Dicembre 2026",
          summary: "Il nostro aggiornamento più importante: note spese complete per viaggi di lavoro, esportazioni PDF e ZIP pronte per la contabilità, tassi di cambio live e storici e riconoscimento offline di ricevute e imposte di nuova generazione.",
          groups: [
            {
              icon: "briefcase",
              title: "Viaggi e note spese",
              badge: "business",
              items: [
                { text: "Raggruppa le spese per trasferta o progetto con date, destinazioni e stato di rimborso sempre chiaro." },
                { text: "Registra gli anticipi di cassa e calcola automaticamente rimborsi e saldi residui." },
                { text: "Crea portafogli e carte aziendali per separare le spese pagate dall’azienda da quelle personali." },
                { text: "Collega transazioni esistenti o scansiona nuove ricevute direttamente in una nota spese attiva." },
                { text: "Inserisci metadati contabili — centro di costo, codice progetto e dati del dipendente — pronti per l’amministrazione." }
              ]
            },
            {
              icon: "export",
              title: "Esportazione PDF, ZIP e AirPrint",
              badge: "pro",
              items: [
                { text: "Crea report PDF curati con riepilogo generale, totali per categoria, prospetto IVA/imposte e ricevute numerate." },
                { text: "Esporta archivi ZIP completi con report PDF, registro CSV strutturato e foto originali delle ricevute." },
                { text: "Stampa i report con un tocco direttamente dal tuo dispositivo tramite AirPrint." },
                { text: "Esportazione contabile e AirPrint dedicati alle note spese aziendali.", badge: "business" },
                { text: "Esportazione CSV gratuita delle transazioni personali in qualsiasi momento: i tuoi dati restano sempre portabili." }
              ]
            },
            {
              icon: "currency",
              title: "Tassi di cambio e conversione",
              badge: "pro",
              items: [
                { text: "Conversione automatica con tassi di cambio attuali e storici riferiti alla data esatta dell’acquisto." },
                { text: "Trasferimenti tra portafogli in valute diverse con tracciamento trasparente del tasso applicato." },
                { text: "Analisi multivaluta unificate e convertite automaticamente nella tua valuta principale." },
                { text: "Richieste anonime ai servizi pubblici di cambio senza mai inviare dati personali o finanziari." }
              ]
            },
            {
              icon: "scanner",
              title: "Scanner più smart e tasse",
              items: [
                { text: "Estrazione automatica di IVA, imposte, partita IVA dell’esercente e paese/città direttamente sul dispositivo." },
                { text: "Apprendimento locale di nuova generazione che ricorda nomi e categorie dei tuoi negozi abituali." },
                { text: "Riconoscimento istantaneo di ricevute cartacee e codici QR fiscali — 100% offline senza caricamenti sul cloud." },
                { text: "Include 5 scansioni gratuite al mese; scansioni illimitate con Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Portafogli e gestione quotidiana",
          description: "Organizza contanti, carte e conti personali o di lavoro in un’unica schermata. Inserimento rapido, trasferimenti, ricerca istantanea e filtri. Fino a 3 portafogli gratis; illimitati e colori personalizzati con Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Analisi intelligenti e insight",
          description: "Monitora andamento delle spese, categorie, trend giornalieri e mappa termica settimanale. Cronologia completa, abitudini di spesa e abbonamenti ricorrenti con Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Categorie flessibili",
          description: "Inizia con categorie predefinite o personalizza icone e struttura. Fino a 3 categorie personalizzate gratis; illimitate e colori personalizzati con Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Privacy per impostazione predefinita",
          description: "Nessun account, nessun server cloud e nessun tracker di terze parti. Cronologia, ricevute, OCR e note spese rimangono esclusivamente sul tuo dispositivo, protetti da Face ID o Touch ID."
        }
      ]
    },

    ja: {
      pageTitle: "すべての機能のリスト — WalletLens",
      heroTitle: "すべての機能のリスト",
      heroVersion: "バージョン 2.0",
      heroSubtitle: "WalletLens 2.0のすべての新機能と、家計管理・外貨換算・出張経費精算の全機能一覧。",
      whatsNewEyebrow: "リリースノート",
      whatsNewTitle: "WalletLensの新機能",
      coreEyebrow: "基本機能",
      coreTitle: "WalletLensのすべての機能",
      coreSubtitle: "スピード、見やすさ、そして完全なプライバシーのために設計 — すべてデバイス上で完結します。",
      subscriptionFootnote: "一部の機能にはWalletLens ProまたはBusinessのサブスクリプションが必要です。",
      languageLabel: "言語",
      footer: {
        privacy: "プライバシーポリシー",
        terms: "利用規約",
        support: "サポート",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "バージョン 2.0",
          date: "2026年12月",
          summary: "これまでで最大のアップデート。出張・経費精算レポート、経理対応のPDF/ZIPエクスポート、リアルタイムおよび過去の為替レート換算、次世代オフラインレシート・税金認識を搭載しました。",
          groups: [
            {
              icon: "briefcase",
              title: "出張・経費精算レポート",
              badge: "business",
              items: [
                { text: "出張やプロジェクトごとに経費をまとめ、期間・訪問先・精算ステータスを一目で管理できます。" },
                { text: "仮払金（前渡金）を記録し、立替精算額や残高を自動計算します。" },
                { text: "法人カード・会社用ウォレットを作成し、会社決済と個人立替を明確に分離できます。" },
                { text: "既存の取引をレポートに紐付けたり、レシートをスキャンして直接追加できます。" },
                { text: "部門コード・プロジェクトコード・社員情報などの会計メタデータを記録できます。" }
              ]
            },
            {
              icon: "export",
              title: "PDF・ZIP・AirPrintエクスポート",
              badge: "pro",
              items: [
                { text: "集計サマリー、カテゴリ別内訳、消費税/VAT集計、連番付きレシート一覧を備えた美しいPDFレポートを作成。" },
                { text: "PDFレポート、構造化CSV台帳、オリジナルレシート画像をまとめたZIPアーカイブを書き出し。" },
                { text: "AirPrint対応で、デバイスからワンタップでそのまま印刷できます。" },
                { text: "経費精算レポート専用の経理向けエクスポートおよびAirPrint印刷。", badge: "business" },
                { text: "個人の取引履歴はいつでも無料でCSV書き出し可能 — データの自由を保ちます。" }
              ]
            },
            {
              icon: "currency",
              title: "為替レートと自動換算",
              badge: "pro",
              items: [
                { text: "購入日当日の過去レートおよび最新レートを使って支出を自動換算します。" },
                { text: "異なる通貨のウォレット間での振替を、適用レートと金額を明確に保ったまま記録。" },
                { text: "外貨支出を含む分析データを、メイン通貨に統一して自動集計します。" },
                { text: "個人情報や取引内容を一切送信せず、公開為替サービスから匿名でレートを取得します。" }
              ]
            },
            {
              icon: "scanner",
              title: "スキャナー強化と税金認識",
              items: [
                { text: "消費税・VAT、税額、事業者登録番号、購入国・都市をデバイス上で自動抽出します。" },
                { text: "次世代ローカル学習エンジンにより、よく使う店舗名やカテゴリを賢く記憶します。" },
                { text: "紙レシートやQRコードを瞬時に読み取り — クラウド送信なしの100%オフライン処理。" },
                { text: "毎月5回まで無料でスキャン可能。Proで回数無制限のスキャンを解放できます。", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "ウォレットと日々の記録",
          description: "現金・カード・個人用/仕事用口座をひとつの画面で管理。素早い入力、振替、検索、多彩なフィルターに対応。3ウォレットまで無料、Proで無制限＆カスタムカラー対応。",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "スマート分析とインサイト",
          description: "支出推移、カテゴリ内訳、日別トレンド、曜日別ヒートマップを視覚化。全期間の履歴、支出習慣、定期サブスクリプション検出はProで利用できます。",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "柔軟なカテゴリ管理",
          description: "標準カテゴリに加え、独自のカテゴリとアイコンを自由に作成可能。カスタムカテゴリ3件まで無料、Proで無制限＆カスタムカラー対応。",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "デフォルトで完全なプライバシー",
          description: "アカウント登録なし、クラウドサーバーなし、サードパーティ追跡なし。すべての取引、レシート、OCR処理、経費レポートはFace ID / Touch ID保護のもと、デバイス内のみに保存されます。"
        }
      ]
    },

    pl: {
      pageTitle: "Pełna lista funkcji — WalletLens",
      heroTitle: "Pełna lista funkcji",
      heroVersion: "Wersja 2.0",
      heroSubtitle: "Wszystkie nowości w WalletLens 2.0 oraz pełny przegląd możliwości do finansów osobistych, wielowalutowości i rozliczeń delegacji.",
      whatsNewEyebrow: "Informacje o wydaniu",
      whatsNewTitle: "Co nowego w WalletLens",
      coreEyebrow: "Podstawowe możliwości",
      coreTitle: "Wszystko w WalletLens",
      coreSubtitle: "Zaprojektowane z myślą o szybkości, przejrzystości i pełnej prywatności — bezpośrednio na Twoim urządzeniu.",
      subscriptionFootnote: "Niektóre funkcje wymagają subskrypcji WalletLens Pro lub Business.",
      languageLabel: "Język",
      footer: {
        privacy: "Polityka prywatności",
        terms: "Warunki korzystania",
        support: "Wsparcie",
        copyright: "© 2026 Myoka Software"
      },
      releases: [
        {
          version: "2.0",
          badge: "Wersja 2.0",
          date: "Grudzień 2026",
          summary: "Nasza największa aktualizacja: pełne rozliczenia podróży służbowych, eksport PDF i ZIP gotowy dla księgowości, bieżące i historyczne kursy walut oraz skaner paragonów offline nowej generacji z rozpoznawaniem podatków.",
          groups: [
            {
              icon: "briefcase",
              title: "Podróże i rozliczenia wydatków",
              badge: "business",
              items: [
                { text: "Grupuj wydatki według podróży służbowej lub projektu z datami, celem wyjazdu i czytelnym statusem rozliczenia." },
                { text: "Rejestruj zaliczki gotówkowe i automatycznie obliczaj zwroty kosztów oraz pozostałe saldo." },
                { text: "Twórz portfele i karty firmowe, aby wyraźnie oddzielić wydatki spółki od kosztów własnych." },
                { text: "Przypisuj istniejące transakcje lub skanuj paragony bezpośrednio do aktywnego raportu wydatków." },
                { text: "Dodawaj dane księgowe — centrum kosztów, kod projektu i dane pracownika — gotowe do rozliczenia." }
              ]
            },
            {
              icon: "export",
              title: "Eksport PDF, ZIP i AirPrint",
              badge: "pro",
              items: [
                { text: "Twórz przejrzyste raporty PDF z podsumowaniem, podziałem na kategorie, zestawieniem VAT/podatków i ponumerowanymi paragonami." },
                { text: "Eksportuj kompletne archiwa ZIP z raportem PDF, uporządkowanym plikiem CSV i oryginalnymi zdjęciami paragonów." },
                { text: "Drukuj raporty jednym stuknięciem prosto z urządzenia przez AirPrint." },
                { text: "Księgowy eksport i drukowanie AirPrint przygotowane specjalnie dla raportów wydatków Business.", badge: "business" },
                { text: "Darmowy eksport osobistych transakcji do CSV w dowolnym momencie — Twoje dane zawsze należą do Ciebie." }
              ]
            },
            {
              icon: "currency",
              title: "Kursy walut i przeliczanie",
              badge: "pro",
              items: [
                { text: "Automatyczne przeliczanie wydatków według bieżących i historycznych kursów z dokładnego dnia zakupu." },
                { text: "Przelewy wielowalutowe między portfelami z przejrzystym zapisem kursu i kwot." },
                { text: "Spójna analityka wielowalutowa automatycznie przeliczana na Twoją główną walutę." },
                { text: "Anonimowe pobieranie kursów z publicznych źródeł bez przesyłania danych osobowych ani finansowych." }
              ]
            },
            {
              icon: "scanner",
              title: "Mądrzejszy skaner i podatki",
              items: [
                { text: "Automatyczne odczytywanie VAT, kwot podatku, numeru NIP/ID sprzedawcy oraz kraju i miasta zakupu na urządzeniu." },
                { text: "Lokalne uczenie sklepów nowej generacji zapamiętuje Twoje ulubione nazwy i kategorie." },
                { text: "Natychmiastowe rozpoznawanie paragonów papierowych i fiskalnych kodów QR — w 100% offline." },
                { text: "5 darmowych skanów paragonów miesięcznie; nielimitowane skanowanie w planie Pro.", badge: "pro" }
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          icon: "wallets",
          title: "Portfele i codzienne finanse",
          description: "Prowadź gotówkę, karty oraz konta osobiste i służbowe w jednym miejscu. Szybkie dodawanie operacji, przelewy, błyskawiczne wyszukiwanie i filtry. Do 3 portfeli za darmo; bez limitu i własne kolory w Pro.",
          badge: "pro"
        },
        {
          icon: "analytics",
          title: "Inteligentna analityka i wnioski",
          description: "Śledź dynamikę wydatków, udział kategorii, trendy dzienne i mapę cieplną dni tygodnia. Pełna historia, nawyki zakupowe i wykrywanie subskrypcji w Pro.",
          badge: "pro"
        },
        {
          icon: "categories",
          title: "Elastyczne kategorie",
          description: "Korzystaj z gotowych kategorii lub stwórz własny podział i ikony. Do 3 własnych kategorii za darmo; bez limitu i własne kolory w Pro.",
          badge: "pro"
        },
        {
          icon: "privacy",
          title: "Prywatność w standardzie",
          description: "Bez kont, bez serwerów w chmurze i bez zewnętrznych trackerów. Wszystkie transakcje, paragony, OCR i raporty pozostają wyłącznie lokalnie na Twoim urządzeniu, chronione przez Face ID lub Touch ID."
        }
      ]
    }
  }
};
