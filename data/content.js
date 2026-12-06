/*
 * WalletLens — Complete Feature List & Release Notes
 * Supported locales: en, ru, uk, de, es, fr, it, ja, pl
 *
 * Adding a future release (e.g. 2.1):
 * Prepend a release object to each locale's `releases` array.
 * No icons or HTML/CSS edits required — just plain text and optional "business" / "pro" badges.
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
      heroIntro: "WalletLens is updated regularly with new capabilities. Keep the app up to date to get the latest features. Below is the complete overview of what’s new in each version and the core features included in WalletLens.",
      historyTitle: "Version History",
      coreTitle: "Core Features",
      coreIntro: "Everything built into WalletLens for fast, private everyday finance tracking on your device.",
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
          heading: "WalletLens 2.0",
          date: "December 2026",
          groups: [
            {
              title: "Features for Business subscribers",
              badge: "business",
              items: [
                "Group expenses by business trip or project with dates, reporting currency, and clear settlement status.",
                "Track cash advances, automatically calculate reimbursements, and deposit received reimbursements directly into a chosen wallet.",
                "Create corporate wallets and cards to separate company-paid expenses from out-of-pocket costs.",
                "Link existing transactions or scan new receipts directly into an active expense report.",
                "Add accounting details (employee name and company or client) and export audit-ready PDF reports, complete ZIP archives, or print via AirPrint."
              ]
            },
            {
              title: "Features for Pro subscribers",
              badge: "pro",
              items: [
                "Generate polished PDF reports with a summary, category breakdown, VAT/tax table, and numbered receipt attachments.",
                "Export complete ZIP archives bundling the PDF report, structured CSV ledger, and original receipt photos.",
                "Print reports in one tap directly from your device with AirPrint.",
                "Automatically convert transactions using live or historical exchange rates for the purchase date.",
                "Record cross-currency transfers between wallets and view unified multi-currency analytics in your primary currency.",
                "Unlock unlimited offline receipt scanning, unlimited wallets and custom categories, custom colors, and full analytics history with spending habits and recurring subscriptions."
              ]
            },
            {
              title: "Features for all users",
              items: [
                "Extract VAT, tax amounts, merchant tax IDs, and purchase country/city automatically on your device.",
                "Enjoy next-generation local merchant learning that remembers your preferred store names and categories.",
                "Scan paper receipts and fiscal QR codes 100% offline (includes 5 free receipt scans every month).",
                "Export your personal transactions to CSV anytime for free — your data always stays portable.",
                "Includes performance, stability, and usability improvements across the app."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Wallets & Everyday Tracking.",
          text: "Manage cash, debit and credit cards, personal wallets, and savings in one clean dashboard with instant search, transfers, and rich filters (up to 3 wallets free; unlimited with Pro).",
          badge: "pro"
        },
        {
          lead: "Smart Analytics & Insights.",
          text: "Monitor spending dynamics, category breakdowns, daily trends, and weekday spending heatmaps, plus full historical periods, spending habits, and recurring subscription detection with Pro.",
          badge: "pro"
        },
        {
          lead: "Flexible Categories.",
          text: "Start with curated categories and icons or create your own structure (up to 3 custom categories free; unlimited categories and custom colors with Pro).",
          badge: "pro"
        },
        {
          lead: "Private by Default.",
          text: "No accounts, no cloud servers, and no third-party trackers. All transactions, receipts, OCR recognition, and expense reports stay exclusively on your device, protected by Face ID or Touch ID."
        }
      ]
    },

    ru: {
      pageTitle: "Полный список функций — WalletLens",
      heroTitle: "Полный список функций",
      heroIntro: "Приложение WalletLens регулярно обновляется. С каждым обновлением добавляются новые функции. Используйте новейшую версию, чтобы иметь доступ ко всем возможностям. Ниже приведена информация о том, какие новые функции были представлены в каждой из версий, а также обзор базовых возможностей.",
      historyTitle: "История версий",
      coreTitle: "Базовые возможности",
      coreIntro: "Всё, что встроено в WalletLens для быстрого и приватного учёта финансов прямо на Вашем устройстве.",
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
          heading: "WalletLens 2.0",
          date: "Декабрь 2026",
          groups: [
            {
              title: "Функции для подписчиков Business",
              badge: "business",
              items: [
                "Объединяйте расходы по командировкам и проектам с датами, валютой отчёта и наглядным статусом расчёта.",
                "Учитывайте выданные авансы, автоматически рассчитывайте сумму к возмещению и зачисляйте её напрямую в выбранный кошелёк.",
                "Создавайте корпоративные кошельки и карты, чтобы чётко отделять расходы компании от личных средств.",
                "Привязывайте существующие транзакции или сканируйте новые чеки сразу в активный авансовый отчёт.",
                "Указывайте реквизиты для бухгалтерии (ФИО сотрудника и компанию или заказчика) и выгружайте готовые PDF-отчёты, полные ZIP-архивы или печатайте через AirPrint."
              ]
            },
            {
              title: "Функции для подписчиков Pro",
              badge: "pro",
              items: [
                "Формируйте аккуратные PDF-отчёты с итоговой сводкой, разбивкой по категориям, налоговой таблицей (НДС) и пронумерованными чеками.",
                "Выгружайте полные ZIP-архивы: PDF-отчёт, структурированный CSV-реестр и оригиналы фотографий чеков.",
                "Печатайте отчёты в одно касание прямо с устройства через AirPrint.",
                "Автоматически конвертируйте операции по актуальному или историческому курсу валют на дату покупки.",
                "Ведите кросс-валютные переводы между кошельками и смотрите единую мультивалютную аналитику в основной валюте.",
                "Безлимитное офлайн-сканирование чеков, неограниченное число кошельков и категорий, выбор цветов, полная история аналитики, анализ привычек и регулярных подписок."
              ]
            },
            {
              title: "Функции для всех пользователей",
              items: [
                "Автоматическое распознавание НДС, суммы налога, налогового номера продавца, страны и города покупки прямо на устройстве.",
                "Новое поколение локального автообучения запоминает привычные названия магазинов и категории.",
                "Мгновенное распознавание бумажных чеков и фискальных QR-кодов полностью офлайн (5 бесплатных сканирований каждый месяц).",
                "Бесплатный экспорт личных транзакций в CSV в любой момент — Ваши данные всегда принадлежат только Вам.",
                "Внесены улучшения, повышающие производительность, стабильность и удобство работы."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Кошельки и ежедневный учёт.",
          text: "Ведите наличные, банковские карты, личные кошельки и накопления на одном экране с быстрым вводом, переводами, поиском и фильтрами (до 3 кошельков бесплатно; безлимит в Pro).",
          badge: "pro"
        },
        {
          lead: "Умная аналитика и инсайты.",
          text: "Отслеживайте динамику трат, разбивку по категориям, дневные тренды и тепловую карту расходов по дням недели; полная история, привычки и регулярные подписки доступны в Pro.",
          badge: "pro"
        },
        {
          lead: "Гибкие категории.",
          text: "Используйте готовый набор категорий и иконок или настраивайте собственную структуру (до 3 пользовательских категорий бесплатно; безлимит и цвета в Pro).",
          badge: "pro"
        },
        {
          lead: "Приватность по умолчанию.",
          text: "Без аккаунтов, облачных серверов и сторонних трекеров. Вся история операций, чеки, распознавание и отчёты хранятся исключительно локально на Вашем устройстве под защитой Face ID или Touch ID."
        }
      ]
    },

    uk: {
      pageTitle: "Повний список функцій — WalletLens",
      heroTitle: "Повний список функцій",
      heroIntro: "Застосунок WalletLens регулярно оновлюється. Із кожним оновленням додаються нові функції. Використовуйте найновішу версію, щоб мати доступ до всіх можливостей. Нижче наведено перелік нововведень кожної версії та огляд базових можливостей.",
      historyTitle: "Історія версій",
      coreTitle: "Базові можливості",
      coreIntro: "Усе, що вбудовано у WalletLens для швидкого та приватного обліку фінансів просто на Вашому пристрої.",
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
          heading: "WalletLens 2.0",
          date: "Грудень 2026",
          groups: [
            {
              title: "Функції для підписників Business",
              badge: "business",
              items: [
                "Об’єднуйте витрати за відрядженнями та проєктами з датами, валютою звіту й прозорим статусом розрахунку.",
                "Ведіть облік виданих авансів, автоматично розраховуйте суму до відшкодування та зараховуйте її напряму на обраний гаманець.",
                "Створюйте корпоративні гаманці й картки, щоб чітко відокремлювати витрати компанії від власних коштів.",
                "Прив’язуйте наявні транзакції або скануйте нові чеки одразу до активного авансового звіту.",
                "Вказуйте реквізити для бухгалтерії (ПІБ працівника та компанію або замовника) й експортуйте готові PDF-звіти, повні ZIP-архіви або друкуйте через AirPrint."
              ]
            },
            {
              title: "Функції для підписників Pro",
              badge: "pro",
              items: [
                "Створюйте охайні PDF-звіти з підсумками, розбивкою за категоріями, податковою таблицею (ПДВ) і пронумерованими чеками.",
                "Вивантажуйте повні ZIP-архіви: PDF-звіт, структурований CSV-реєстр та оригінали фото чеків.",
                "Друкуйте звіти в один дотик просто з пристрою через AirPrint.",
                "Автоматично конвертуйте операції за актуальним або історичним курсом валют на дату покупки.",
                "Виконуйте крос-валютні перекази між гаманцями та переглядайте єдину мультивалютну аналітику в основній валюті.",
                "Безлімітне офлайн-сканування чеків, необмежена кількість гаманців і категорій, власні кольори, повна історія аналітики, аналіз звичок і регулярних підписок."
              ]
            },
            {
              title: "Функції для всіх користувачів",
              items: [
                "Автоматичне розпізнавання ПДВ, сум податків, податкового номера продавця, країни та міста покупки просто на пристрої.",
                "Нове покоління локального автонавчання запам’ятовує звичні назви магазинів і категорії.",
                "Миттєве розпізнавання паперових чеків і фіскальних QR-кодів на 100% офлайн (5 безкоштовних сканувань щомісяця).",
                "Безкоштовний експорт особистих транзакцій у CSV будь-коли — Ваші дані завжди під Вашим контролем.",
                "Внесено поліпшення продуктивності, стабільності та зручності користування."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Гаманці та щоденний облік.",
          text: "Керуйте готівкою, картками, особистими гаманцями й заощадженнями на одному екрані зі швидким додаванням, переказами, пошуком і фільтрами (до 3 гаманців безкоштовно; безліміт у Pro).",
          badge: "pro"
        },
        {
          lead: "Розумна аналітика та інсайти.",
          text: "Відстежуйте динаміку витрат, розподіл за категоріями, щоденні тренди й теплову карту за днями тижня; повна історія, звички та регулярні підписки доступні у Pro.",
          badge: "pro"
        },
        {
          lead: "Гнучкі категорії.",
          text: "Користуйтеся готовим набором категорій та іконок або створюйте власну структуру (до 3 користувацьких категорій безкоштовно; безліміт і кольори у Pro).",
          badge: "pro"
        },
        {
          lead: "Приватність за замовчуванням.",
          text: "Жодних акаунтів, хмарних серверів і сторонніх трекерів. Усі транзакції, чеки, розпізнавання та звіти зберігаються виключно локально на Вашому пристрої під захистом Face ID або Touch ID."
        }
      ]
    },

    de: {
      pageTitle: "Vollständige Liste der Funktionen — WalletLens",
      heroTitle: "Vollständige Liste der Funktionen",
      heroIntro: "WalletLens wird regelmäßig mit neuen Funktionen aktualisiert. Halten Sie die App auf dem neuesten Stand, um alle Möglichkeiten zu nutzen. Unten finden Sie die Übersicht aller Neuerungen jeder Version sowie die Kernfunktionen von WalletLens.",
      historyTitle: "Versionsverlauf",
      coreTitle: "Kernfunktionen",
      coreIntro: "Alles, was WalletLens für schnelles, privates Finanzmanagement direkt auf Ihrem Gerät mitbringt.",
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
          heading: "WalletLens 2.0",
          date: "Dezember 2026",
          groups: [
            {
              title: "Funktionen für Business-Abonnenten",
              badge: "business",
              items: [
                "Bündeln Sie Ausgaben nach Geschäftsreise oder Projekt inklusive Zeitraum, Berichtswährung und Abrechnungsstatus.",
                "Verwalten Sie Barvorschüsse, berechnen Sie Erstattungen automatisch und buchen Sie erhaltene Erstattungen direkt in ein gewähltes Wallet.",
                "Erstellen Sie Firmen-Wallets und Firmenkarten, um Unternehmensausgaben klar von privat ausgelegten Kosten zu trennen.",
                "Verknüpfen Sie bestehende Transaktionen oder scannen Sie neue Belege direkt in eine aktive Spesenabrechnung.",
                "Ergänzen Sie Buchhaltungsangaben (Name des Mitarbeiters sowie Unternehmen oder Kunde) und exportieren Sie prüfungsfertige PDF-Berichte, komplette ZIP-Archive oder drucken Sie per AirPrint."
              ]
            },
            {
              title: "Funktionen für Pro-Abonnenten",
              badge: "pro",
              items: [
                "Erstellen Sie strukturierte PDF-Berichte mit Gesamtübersicht, Kategoriesummen, MwSt.-/Steueraufstellung und nummerierten Belegen.",
                "Exportieren Sie komplette ZIP-Archive mit PDF-Bericht, CSV-Tabelle und Original-Belegfotos.",
                "Drucken Sie Berichte mit einem Tippen direkt über AirPrint.",
                "Rechnen Sie Buchungen automatisch mit aktuellen oder historischen Wechselkursen zum Kaufdatum um.",
                "Erfassen Sie währungsübergreifende Umbuchungen und sehen Sie einheitliche Mehrwährungs-Analysen in Ihrer Hauptwährung.",
                "Unbegrenztes Offline-Belegscannen, unbegrenzte Wallets und eigene Kategorien, individuelle Farben sowie voller Analyseverlauf mit Ausgabegewohnheiten und wiederkehrenden Abonnements."
              ]
            },
            {
              title: "Funktionen für alle Benutzer",
              items: [
                "Automatische Erkennung von MwSt., Steuerbeträgen, Steuernummern sowie Land und Stadt des Einkaufs direkt auf dem Gerät.",
                "Lokales Händler-Lernen der nächsten Generation merkt sich Ihre bevorzugten Namen und Kategorien.",
                "Sofortige Erkennung von Papierbelegen und QR-Codes zu 100 % offline (inklusive 5 kostenloser Scans pro Monat).",
                "Kostenloser CSV-Export persönlicher Transaktionen jederzeit — Ihre Daten bleiben immer portabel.",
                "Leistungs-, Stabilitäts- und Bedienungsverbesserungen in der gesamten App."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Wallets & tägliche Übersicht.",
          text: "Verwalten Sie Bargeld, Karten, persönliche Wallets und Ersparnisse an einem Ort mit schneller Eingabe, Umbuchungen, Sofortsuche und Filtern (bis zu 3 Wallets kostenlos; unbegrenzt mit Pro).",
          badge: "pro"
        },
        {
          lead: "Smarte Analysen & Einblicke.",
          text: "Verfolgen Sie Ausgabendynamik, Kategorien, Tagestrends und eine Wochentags-Heatmap; vollständige Historie, Gewohnheiten und Abonnement-Erkennung mit Pro.",
          badge: "pro"
        },
        {
          lead: "Flexible Kategorien.",
          text: "Starten Sie mit durchdachten Standardkategorien oder erstellen Sie eigene Strukturen (bis zu 3 eigene Kategorien kostenlos; unbegrenzt und mit eigenen Farben in Pro).",
          badge: "pro"
        },
        {
          lead: "Privatsphäre als Standard.",
          text: "Keine Konten, keine Cloud-Server und keine Tracker von Drittanbietern. Alle Buchungen, Belege, OCR-Erkennung und Abrechnungen bleiben ausschließlich lokal auf Ihrem Gerät — geschützt durch Face ID oder Touch ID."
        }
      ]
    },

    es: {
      pageTitle: "Lista completa de funciones — WalletLens",
      heroTitle: "Lista completa de funciones",
      heroIntro: "WalletLens se actualiza periódicamente con nuevas funciones. Mantén la app al día para disfrutar de todas sus capacidades. A continuación encontrarás las novedades de cada versión y el resumen de las funciones principales.",
      historyTitle: "Historial de versiones",
      coreTitle: "Funciones principales",
      coreIntro: "Todo lo que incluye WalletLens para un control financiero rápido y privado directamente en tu dispositivo.",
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
          heading: "WalletLens 2.0",
          date: "Diciembre de 2026",
          groups: [
            {
              title: "Funciones para suscriptores de Business",
              badge: "business",
              items: [
                "Agrupa gastos por viaje de negocios o proyecto con fechas, divisa del informe y estado de liquidación.",
                "Controla anticipos en efectivo, calcula reembolsos automáticamente e ingresa el reembolso recibido directamente en la cartera elegida.",
                "Crea carteras y tarjetas corporativas para separar gastos de empresa de tus pagos personales.",
                "Vincula transacciones existentes o escanea nuevos recibos directamente en un informe de gastos activo.",
                "Añade datos contables (nombre del empleado y empresa o cliente) y exporta informes PDF listos para contabilidad, archivos ZIP completos o imprime con AirPrint."
              ]
            },
            {
              title: "Funciones para suscriptores de Pro",
              badge: "pro",
              items: [
                "Genera informes PDF impecables con resumen general, totales por categoría, desglose de IVA/impuestos y recibos numerados.",
                "Exporta archivos ZIP completos con el informe PDF, registro CSV estructurado y fotos originales de los recibos.",
                "Imprime informes en un toque directamente desde tu dispositivo con AirPrint.",
                "Convierte operaciones automáticamente con tipos de cambio actuales o históricos de la fecha de compra.",
                "Registra transferencias entre carteras en distintas divisas y consulta analíticas multidivisa en tu moneda principal.",
                "Desbloquea escaneos ilimitados sin conexión, carteras y categorías personalizadas ilimitadas, colores propios e historial completo de analíticas con hábitos y suscripciones recurrentes."
              ]
            },
            {
              title: "Funciones para todos los usuarios",
              items: [
                "Extrae automáticamente IVA, importes fiscales, NIF/ID fiscal del comercio y país o ciudad directamente en tu dispositivo.",
                "El aprendizaje local de comercios de nueva generación recuerda tus nombres y categorías preferidas.",
                "Escanea recibos en papel y códigos QR fiscales 100 % sin conexión (incluye 5 escaneos gratuitos al mes).",
                "Exporta tus transacciones personales en CSV gratis en cualquier momento: tus datos siempre son tuyos.",
                "Mejoras de rendimiento, estabilidad y usabilidad en toda la app."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Carteras y control diario.",
          text: "Organiza efectivo, tarjetas, carteras personales y ahorros en un panel limpio con entrada rápida, transferencias, búsqueda y filtros (hasta 3 carteras gratis; ilimitadas con Pro).",
          badge: "pro"
        },
        {
          lead: "Analíticas e información inteligente.",
          text: "Visualiza dinámica de gastos, desglose por categorías, tendencias diarias y mapa de calor semanal; historial completo, hábitos y suscripciones recurrentes con Pro.",
          badge: "pro"
        },
        {
          lead: "Categorías flexibles.",
          text: "Empieza con categorías integradas o diseña tu propia estructura (hasta 3 categorías personalizadas gratis; ilimitadas y colores propios con Pro).",
          badge: "pro"
        },
        {
          lead: "Privacidad por defecto.",
          text: "Sin cuentas, sin servidores en la nube y sin rastreadores de terceros. Todo tu historial, recibos, OCR e informes permanecen exclusivamente en tu dispositivo, protegidos con Face ID o Touch ID."
        }
      ]
    },

    fr: {
      pageTitle: "Liste complète des fonctionnalités — WalletLens",
      heroTitle: "Liste complète des fonctionnalités",
      heroIntro: "WalletLens est régulièrement mis à jour avec de nouvelles fonctionnalités. Utilisez la dernière version pour profiter de toutes les possibilités. Voici le détail des nouveautés par version ainsi que les fonctionnalités essentielles de WalletLens.",
      historyTitle: "Historique des versions",
      coreTitle: "Fonctionnalités essentielles",
      coreIntro: "Tout ce qu’intègre WalletLens pour un suivi financier rapide et confidentiel directement sur votre appareil.",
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
          heading: "WalletLens 2.0",
          date: "Décembre 2026",
          groups: [
            {
              title: "Fonctionnalités pour les abonnés Business",
              badge: "business",
              items: [
                "Regroupez vos dépenses par déplacement ou projet avec dates, devise du rapport et statut de règlement.",
                "Suivez les avances de frais, calculez automatiquement les remboursements et créditez le remboursement reçu directement sur le portefeuille de votre choix.",
                "Créez des portefeuilles et cartes d’entreprise afin de distinguer frais professionnels et dépenses personnelles.",
                "Associez des transactions existantes ou numérisez des reçus directement dans une note de frais active.",
                "Indiquez vos informations comptables (nom du collaborateur et entreprise ou client) et exportez des rapports PDF, des archives ZIP complètes ou imprimez via AirPrint."
              ]
            },
            {
              title: "Fonctionnalités pour les abonnés Pro",
              badge: "pro",
              items: [
                "Générez des rapports PDF soignés avec synthèse, totaux par catégorie, récapitulatif de TVA/taxes et justificatifs numérotés.",
                "Exportez des archives ZIP complètes incluant le PDF, le grand livre CSV structuré et les photos originales des reçus.",
                "Imprimez vos rapports en un geste directement depuis votre appareil via AirPrint.",
                "Convertissez automatiquement vos opérations aux taux de change actuels ou historiques de la date d’achat.",
                "Enregistrez des virements multidevises entre portefeuilles et consultez des analyses multidevises unifiées dans votre devise principale.",
                "Numérisation hors ligne illimitée, portefeuilles et catégories personnalisées illimités, couleurs sur mesure et historique analytique complet avec habitudes et abonnements récurrents."
              ]
            },
            {
              title: "Fonctionnalités pour tous les utilisateurs",
              items: [
                "Extraction automatique de la TVA, des montants de taxe, numéros fiscaux et pays/ville d’achat sur l’appareil.",
                "Apprentissage local nouvelle génération mémorisant vos noms d’enseignes et catégories préférées.",
                "Reconnaissance instantanée des reçus papier et codes QR fiscaux 100 % hors ligne (5 numérisations gratuites par mois).",
                "Export CSV gratuit de vos transactions personnelles à tout moment : vos données restent toujours portables.",
                "Améliorations de performances, de stabilité et d’ergonomie dans toute l’application."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Portefeuilles et suivi quotidien.",
          text: "Organisez espèces, cartes, portefeuilles personnels et épargne au même endroit avec saisie rapide, virements, recherche et filtres (jusqu’à 3 portefeuilles gratuits ; illimités avec Pro).",
          badge: "pro"
        },
        {
          lead: "Analyses intelligentes et tendances.",
          text: "Suivez l’évolution de vos dépenses, la répartition par catégorie, les tendances quotidiennes et la carte thermique hebdomadaire ; historique complet, habitudes et abonnements récurrents avec Pro.",
          badge: "pro"
        },
        {
          lead: "Catégories flexibles.",
          text: "Commencez avec des catégories prêtes à l’emploi ou créez votre propre organisation (jusqu’à 3 catégories personnalisées gratuites ; illimitées et couleurs personnalisées avec Pro).",
          badge: "pro"
        },
        {
          lead: "Confidentialité par défaut.",
          text: "Aucun compte, aucun serveur cloud et aucun traceur tiers. Toutes vos opérations, reçus, reconnaissance OCR et notes de frais restent exclusivement sur votre appareil, protégés par Face ID ou Touch ID."
        }
      ]
    },

    it: {
      pageTitle: "Elenco completo delle funzionalità — WalletLens",
      heroTitle: "Elenco completo delle funzionalità",
      heroIntro: "WalletLens viene aggiornato regolarmente con nuove funzioni. Mantieni l’app aggiornata per accedere a tutte le novità. Di seguito trovi l’elenco delle novità introdotte in ogni versione e le funzionalità principali di WalletLens.",
      historyTitle: "Cronologia delle versioni",
      coreTitle: "Funzionalità principali",
      coreIntro: "Tutto ciò che WalletLens offre per una gestione finanziaria rapida e privata direttamente sul tuo dispositivo.",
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
          heading: "WalletLens 2.0",
          date: "Dicembre 2026",
          groups: [
            {
              title: "Funzionalità per gli abbonati Business",
              badge: "business",
              items: [
                "Raggruppa le spese per trasferta o progetto con date, valuta del report e stato di rimborso sempre chiaro.",
                "Registra gli anticipi di cassa, calcola automaticamente i rimborsi e accredita l’importo rimborsato direttamente nel portafoglio scelto.",
                "Crea portafogli e carte aziendali per separare le spese pagate dall’azienda da quelle personali.",
                "Collega transazioni esistenti o scansiona nuove ricevute direttamente in una nota spese attiva.",
                "Inserisci i dati contabili (nome del dipendente e azienda o cliente) ed esporta report PDF pronti per la contabilità, archivi ZIP completi o stampa con AirPrint."
              ]
            },
            {
              title: "Funzionalità per gli abbonati Pro",
              badge: "pro",
              items: [
                "Crea report PDF curati con riepilogo generale, totali per categoria, prospetto IVA/imposte e ricevute numerate.",
                "Esporta archivi ZIP completi con report PDF, registro CSV strutturato e foto originali delle ricevute.",
                "Stampa i report con un tocco direttamente dal tuo dispositivo tramite AirPrint.",
                "Converti automaticamente le operazioni con tassi di cambio attuali o storici riferiti alla data d’acquisto.",
                "Registra trasferimenti tra portafogli in valute diverse e consulta analisi multivaluta unificate nella tua valuta principale.",
                "Scansioni offline illimitate, portafogli e categorie personalizzate illimitati, colori su misura e cronologia analitica completa con abitudini e abbonamenti ricorrenti."
              ]
            },
            {
              title: "Funzionalità per tutti gli utenti",
              items: [
                "Estrazione automatica di IVA, imposte, partita IVA dell’esercente e paese/città direttamente sul dispositivo.",
                "Apprendimento locale di nuova generazione che ricorda nomi e categorie dei tuoi negozi abituali.",
                "Riconoscimento istantaneo di ricevute cartacee e codici QR fiscali 100% offline (include 5 scansioni gratuite al mese).",
                "Esportazione CSV gratuita delle transazioni personali in qualsiasi momento: i tuoi dati restano sempre portabili.",
                "Miglioramenti di prestazioni, stabilità e usabilità in tutta l’app."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Portafogli e gestione quotidiana.",
          text: "Organizza contanti, carte, portafogli personali e risparmi in un’unica schermata con inserimento rapido, trasferimenti, ricerca e filtri (fino a 3 portafogli gratis; illimitati con Pro).",
          badge: "pro"
        },
        {
          lead: "Analisi intelligenti e insight.",
          text: "Monitora andamento delle spese, categorie, trend giornalieri e mappa termica settimanale; cronologia completa, abitudini e abbonamenti ricorrenti con Pro.",
          badge: "pro"
        },
        {
          lead: "Categorie flessibili.",
          text: "Inizia con categorie predefinite o personalizza icone e struttura (fino a 3 categorie personalizzate gratis; illimitate e colori personalizzati con Pro).",
          badge: "pro"
        },
        {
          lead: "Privacy per impostazione predefinita.",
          text: "Nessun account, nessun server cloud e nessun tracker di terze parti. Cronologia, ricevute, OCR e note spese rimangono esclusivamente sul tuo dispositivo, protetti da Face ID o Touch ID."
        }
      ]
    },

    ja: {
      pageTitle: "すべての機能のリスト — WalletLens",
      heroTitle: "すべての機能のリスト",
      heroIntro: "WalletLensは定期的にアップデートされ、新しい機能が追加されます。最新バージョンをご利用いただくことで、すべての機能にアクセスできます。各バージョンで追加された新機能と基本機能の一覧は以下のとおりです。",
      historyTitle: "バージョン履歴",
      coreTitle: "基本機能",
      coreIntro: "デバイス上で高速かつプライベートに家計・経費を管理するためのWalletLensの中核機能。",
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
          heading: "WalletLens 2.0",
          date: "2026年12月",
          groups: [
            {
              title: "Businessサブスクリプション向けの機能",
              badge: "business",
              items: [
                "出張やプロジェクトごとに経費をまとめ、期間・レポート通貨・精算ステータスを一目で管理できます。",
                "仮払金（前渡金）を記録して精算額を自動計算し、受け取った精算金を選択したウォレットに直接入金記録できます。",
                "法人カード・会社用ウォレットを作成し、会社決済と個人立替を明確に分離できます。",
                "既存の取引をレポートに紐付けたり、レシートをスキャンして直接追加できます。",
                "経理用情報（氏名および会社名／取引先）を設定し、提出用のPDFレポート、ZIPアーカイブ出力、AirPrint印刷ができます。"
              ]
            },
            {
              title: "Proサブスクリプション向けの機能",
              badge: "pro",
              items: [
                "集計サマリー、カテゴリ別内訳、消費税/VAT集計、連番付きレシート一覧を備えた美しいPDFレポートを作成できます。",
                "PDFレポート、構造化CSV台帳、オリジナルレシート画像をまとめたZIPアーカイブを書き出せます。",
                "AirPrint対応で、デバイスからワンタップでそのまま印刷できます。",
                "購入日の最新または過去の為替レートを使って取引を自動換算します。",
                "異なる通貨のウォレット間での振替を記録し、メイン通貨に統一された外貨分析を確認できます。",
                "無制限のオフラインレシートスキャン、無制限のウォレット・カスタムカテゴリ、カスタムカラー、全期間分析・支出習慣・定期サブスクリプション検出が利用できます。"
              ]
            },
            {
              title: "すべてのユーザー向けの機能",
              items: [
                "消費税・VAT、税額、事業者登録番号、購入国・都市をデバイス上で自動抽出します。",
                "次世代ローカル学習エンジンにより、よく使う店舗名やカテゴリを賢く記憶します。",
                "紙レシートやQRコードを100%オフラインで瞬時に認識します（毎月5回まで無料）。",
                "個人の取引履歴はいつでも無料でCSV書き出し可能 — データの自由を保ちます。",
                "アプリ全体のパフォーマンス、安定性、使いやすさを改善しました。"
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "ウォレットと日々の記録。",
          text: "現金・カード・個人用ウォレットや貯蓄をひとつの画面で管理。素早い入力、振替、検索、フィルターに対応（3ウォレットまで無料、Proで無制限）。",
          badge: "pro"
        },
        {
          lead: "スマート分析とインサイト。",
          text: "支出推移、カテゴリ内訳、日別トレンド、曜日別ヒートマップを視覚化。全期間履歴、支出習慣、定期サブスクリプション検出はProで利用可能。",
          badge: "pro"
        },
        {
          lead: "柔軟なカテゴリ管理。",
          text: "標準カテゴリに加え、独自のカテゴリとアイコンを作成可能（カスタムカテゴリ3件まで無料、Proで無制限＆カスタムカラー対応）。",
          badge: "pro"
        },
        {
          lead: "デフォルトで完全なプライバシー。",
          text: "アカウント登録なし、クラウドサーバーなし、サードパーティ追跡なし。すべての取引、レシート、OCR処理、経費レポートはFace ID / Touch ID保護のもとデバイス内のみに保存されます。"
        }
      ]
    },

    pl: {
      pageTitle: "Pełna lista funkcji — WalletLens",
      heroTitle: "Pełna lista funkcji",
      heroIntro: "Aplikacja WalletLens jest regularnie aktualizowana i wzbogacana o nowe możliwości. Korzystaj z najnowszej wersji, aby mieć dostęp do wszystkich funkcji. Poniżej znajdziesz listę nowości w poszczególnych wersjach oraz przegląd funkcji podstawowych.",
      historyTitle: "Historia wersji",
      coreTitle: "Podstawowe możliwości",
      coreIntro: "Wszystko, co oferuje WalletLens do szybkiego i prywatnego zarządzania finansami bezpośrednio na Twoim urządzeniu.",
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
          heading: "WalletLens 2.0",
          date: "Grudzień 2026",
          groups: [
            {
              title: "Funkcje dla subskrybentów Business",
              badge: "business",
              items: [
                "Grupuj wydatki według podróży służbowej lub projektu z datami, walutą raportu i czytelnym statusem rozliczenia.",
                "Rejestruj zaliczki gotówkowe, automatycznie obliczaj zwroty kosztów i księguj otrzymany zwrot bezpośrednio na wybranym portfelu.",
                "Twórz portfele i karty firmowe, aby wyraźnie oddzielić wydatki spółki od kosztów własnych.",
                "Przypisuj istniejące transakcje lub skanuj paragony bezpośrednio do aktywnego raportu wydatków.",
                "Dodawaj dane księgowe (imię i nazwisko pracownika oraz firmę lub klienta) i eksportuj gotowe raporty PDF, pełne archiwa ZIP lub drukuj przez AirPrint."
              ]
            },
            {
              title: "Funkcje dla subskrybentów Pro",
              badge: "pro",
              items: [
                "Twórz przejrzyste raporty PDF z podsumowaniem, podziałem na kategorie, zestawieniem VAT/podatków i ponumerowanymi paragonami.",
                "Eksportuj kompletne archiwa ZIP z raportem PDF, uporządkowanym plikiem CSV i oryginalnymi zdjęciami paragonów.",
                "Drukuj raporty jednym stuknięciem prosto z urządzenia przez AirPrint.",
                "Automatycznie przeliczaj operacje według bieżącego lub historycznego kursu walut z dnia zakupu.",
                "Rejestruj przelewy wielowalutowe między portfelami i korzystaj ze spójnej analityki wielowalutowej w głównej walucie.",
                "Nielimitowane skanowanie paragonów offline, nieograniczona liczba portfeli i własnych kategorii, własne kolory oraz pełna historia analityki z nawykami i wykrywaniem subskrypcji."
              ]
            },
            {
              title: "Funkcje dla wszystkich użytkowników",
              items: [
                "Automatyczne odczytywanie VAT, kwot podatku, numeru NIP/ID sprzedawcy oraz kraju i miasta zakupu na urządzeniu.",
                "Lokalne uczenie sklepów nowej generacji zapamiętuje Twoje ulubione nazwy i kategorie.",
                "Natychmiastowe rozpoznawanie paragonów papierowych i fiskalnych kodów QR w 100% offline (5 darmowych skanów miesięcznie).",
                "Darmowy eksport osobistych transakcji do CSV w dowolnym momencie — Twoje dane zawsze należą do Ciebie.",
                "Wprowadzono ulepszenia wydajności, stabilności i wygody korzystania z aplikacji."
              ]
            }
          ]
        }
      ],
      coreFeatures: [
        {
          lead: "Portfele i codzienne finanse.",
          text: "Prowadź gotówkę, karty, portfele osobiste i oszczędności w jednym miejscu z szybkim dodawaniem, przelewami, wyszukiwaniem i filtrami (do 3 portfeli za darmo; bez limitu w Pro).",
          badge: "pro"
        },
        {
          lead: "Inteligentna analityka i wnioski.",
          text: "Śledź dynamikę wydatków, udział kategorii, trendy dzienne i mapę cieplną dni tygodnia; pełna historia, nawyki i wykrywanie subskrypcji w Pro.",
          badge: "pro"
        },
        {
          lead: "Elastyczne kategorie.",
          text: "Korzystaj z gotowych kategorii lub stwórz własny podział i ikony (do 3 własnych kategorii za darmo; bez limitu i własne kolory w Pro).",
          badge: "pro"
        },
        {
          lead: "Prywatność w standardzie.",
          text: "Bez kont, bez serwerów w chmurze i bez zewnętrznych trackerów. Wszystkie transakcje, paragony, OCR i raporty pozostają wyłącznie lokalnie na Twoim urządzeniu, chronione przez Face ID lub Touch ID."
        }
      ]
    }
  }
};
