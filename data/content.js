/* ==========================================================================
 * WalletLens — Complete Feature List & Release Notes Content Catalog
 * Supported locales: en, ru, uk, de, es, fr, it, ja, pl
 *
 * Adding a future release (e.g. 2.1):
 * 1. Update `meta.latestVersion` (and `minIOS` / `minIPadOS` if raised).
 * 2. Prepend a release entry to each locale's `releases` array using
 *    `audience: "business" | "pro" | "all"` (or an optional custom `title`).
 * 3. Optional per-release `footnote` is supported for OS-gated features.
 * Zero HTML, CSS, or JavaScript renderer changes required.
 * ========================================================================== */
window.WALLETLENS_CONTENT = {
  meta: {
    appName: "WalletLens",
    latestVersion: "2.0",
    minIOS: "17",
    minIPadOS: "17",
    copyrightYear: "2026",
    company: "Myoka Software",
    links: {
      privacy: "https://myoka-software.github.io/walletlens-privacy/",
      terms: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
      support: "mailto:myoka.help@gmail.com"
    }
  },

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
      metaDescription:
        "Explore what’s new in WalletLens {version} and the complete feature list for personal finance, multi-currency tracking, and business expense reports.",
      heroTitle: "Complete Feature List",
      languageLabel: "Language",
      history: {
        title: "Version History",
        intro:
          "WalletLens on iPhone and iPad is frequently updated. Updates are cumulative, so when you use the most recent version of WalletLens, it has all the latest features. You can see all the new features included with each release below."
      },
      audiences: {
        business: "Features for Business subscribers",
        pro: "Features for Pro subscribers",
        all: "Features for everyone"
      },
      releases: [
        {
          version: "2.0",
          date: "December 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Group expenses by business trip or project with dates, reporting currency, and clear settlement status.",
                "Track cash advances, automatically calculate reimbursements, and deposit received payouts directly into a chosen wallet.",
                "Create corporate wallets and cards to separate company-paid expenses from out-of-pocket costs.",
                "Link existing transactions or scan new receipts directly into an active expense report.",
                "Add accounting details (employee name and company or client) to generate audit-ready submissions."
              ]
            },
            {
              audience: "pro",
              items: [
                "Generate polished PDF reports with a summary, category breakdown, VAT/tax table, and numbered receipt attachments.",
                "Export complete ZIP archives bundling the PDF report, structured CSV ledger, and original receipt photos.",
                "Print reports in one tap with AirPrint.",
                "Automatically convert transactions using live or historical exchange rates for the purchase date.",
                "Transfer funds across multi-currency wallets and view unified analytics in your primary currency."
              ]
            },
            {
              audience: "all",
              items: [
                "Extract VAT rates and amounts, merchant tax IDs, and purchase country or city directly on your device.",
                "Enjoy next-generation local merchant learning that remembers your preferred store names and categories.",
                "Scan paper receipts and fiscal QR codes offline (5 free scans per month; unlimited with Pro).",
                "Export personal transactions to CSV anytime at no cost — your data always stays portable.",
                "Includes performance, stability, and usability improvements across the app."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Core Features",
        intro:
          "Everything built into WalletLens for fast, private everyday finance tracking.",
        items: [
          {
            lead: "Wallets & Everyday Tracking.",
            text: "Manage cash, debit and credit cards, and savings in one clean dashboard with instant search, transfers, and rich filters (up to 3 wallets free; unlimited with Pro)."
          },
          {
            lead: "Smart Analytics & Insights.",
            text: "Monitor cash-flow dynamics, category breakdowns, daily trends, and weekly heatmaps; full historical periods, habits, and subscription detection are available with Pro."
          },
          {
            lead: "Flexible Categories.",
            text: "Start with ready-made categories and icons or build your own structure (up to 3 custom categories free; unlimited with custom colors in Pro)."
          },
          {
            lead: "Complete Privacy.",
            text: "No accounts, no cloud servers, and no third-party trackers. All transactions, receipts, and expense reports stay exclusively on your device, with offline OCR protected by Face ID or Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} for iPhone and iPad requires iOS {minIOS}, iPadOS {minIPadOS}, or later. WalletLens is available on the App Store and requires an Apple Account to download. Features are subject to change, and some may require internet access. Additional fees and terms may apply.",
      footer: {
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        support: "Support"
      }
    },

    ru: {
      pageTitle: "Полный список функций — WalletLens",
      metaDescription:
        "Узнайте о новых возможностях WalletLens {version} и изучите полный список функций для личного учёта, мультивалютных финансов и авансовых отчётов.",
      heroTitle: "Полный список функций",
      languageLabel: "Язык",
      history: {
        title: "История версий",
        intro:
          "Приложение WalletLens на iPhone и iPad регулярно обновляется. С каждым обновлением в WalletLens добавляются новые функции. Используйте новейшую версию, чтобы иметь доступ ко всем возможностям. Ниже приведена информация о том, какие новые функции были представлены в каждой из версий."
      },
      audiences: {
        business: "Функции для подписчиков Business",
        pro: "Функции для подписчиков Pro",
        all: "Функции для всех пользователей"
      },
      releases: [
        {
          version: "2.0",
          date: "Декабрь 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Объединяйте расходы по командировкам и проектам с датами, валютой отчёта и наглядным статусом расчёта.",
                "Учитывайте выданные авансы, автоматически рассчитывайте сумму к возмещению и зачисляйте её напрямую в выбранный кошелёк.",
                "Создавайте корпоративные кошельки и карты, чтобы чётко отделять расходы компании от личных средств.",
                "Привязывайте существующие операции или сканируйте новые чеки сразу в активный авансовый отчёт.",
                "Указывайте реквизиты для бухгалтерии (ФИО сотрудника и компанию или заказчика), чтобы формировать готовые к подаче документы."
              ]
            },
            {
              audience: "pro",
              items: [
                "Формируйте аккуратные PDF-отчёты с общей сводкой, разбивкой по категориям, налоговой таблицей (НДС) и пронумерованными чеками.",
                "Выгружайте полные ZIP-архивы: PDF-отчёт, структурированный CSV-реестр и оригиналы фотографий чеков.",
                "Печатайте отчёты в одно касание через AirPrint.",
                "Автоматически конвертируйте операции по актуальному или историческому курсу валют на дату покупки.",
                "Переводите средства между мультивалютными кошельками и просматривайте сводную аналитику в основной валюте."
              ]
            },
            {
              audience: "all",
              items: [
                "Автоматическое извлечение ставки и суммы НДС, налогового номера продавца, страны и города покупки прямо на устройстве.",
                "Новое поколение локального автообучения запоминает привычные названия магазинов и категории.",
                "Мгновенное распознавание бумажных чеков и фискальных QR-кодов офлайн (5 бесплатных сканирований в месяц; безлимит в Pro).",
                "Свободный экспорт личных операций в CSV в любой момент — Ваши данные всегда остаются под контролем.",
                "Внесены улучшения, повышающие производительность, стабильность и удобство работы."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Базовые возможности",
        intro:
          "Всё, что встроено в WalletLens для быстрого и приватного учёта личных финансов.",
        items: [
          {
            lead: "Кошельки и ежедневный учёт.",
            text: "Учитывайте наличные, банковские карты и накопления на одном экране с быстрым вводом, переводами, поиском и фильтрами (до 3 кошельков бесплатно; безлимит в Pro)."
          },
          {
            lead: "Умная аналитика и инсайты.",
            text: "Отслеживайте динамику трат, разбивку по категориям, тренды по дням и тепловую карту недели; полная история, привычки и обнаружение подписок доступны в Pro."
          },
          {
            lead: "Гибкие категории.",
            text: "Используйте готовые наборы и иконки или выстраивайте собственную структуру (до 3 пользовательских категорий бесплатно; безлимит и цвета в Pro)."
          },
          {
            lead: "Полная приватность.",
            text: "Без аккаунтов, облачных серверов и сторонних трекеров. Вся история операций, чеки и отчёты хранятся исключительно на Вашем устройстве, а распознавание выполняется офлайн — под защитой Face ID или Touch ID."
          }
        ]
      },
      requirements:
        "Для WalletLens {version} на iPhone и iPad требуется iOS {minIOS}, iPadOS {minIPadOS} или новее. Приложение WalletLens доступно в App Store. Для его загрузки требуется Аккаунт Apple. Функции приложения могут меняться. Для некоторых функций может требоваться доступ к интернету. За их использование может взиматься дополнительная плата и требоваться соблюдение условий.",
      footer: {
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        support: "Поддержка"
      }
    },

    uk: {
      pageTitle: "Повний список функцій — WalletLens",
      metaDescription:
        "Дізнайтеся про нові можливості WalletLens {version} і повний список функцій для особистого обліку, мультивалютних фінансів та авансових звітів.",
      heroTitle: "Повний список функцій",
      languageLabel: "Мова",
      history: {
        title: "Історія версій",
        intro:
          "Програма WalletLens на iPhone та iPad регулярно оновлюється. З кожним оновленням у WalletLens додаються нові функції. Використовуйте найновішу версію, щоб мати доступ до всіх можливостей. Нижче наведено інформацію про те, які нові функції були представлені в кожній із версій."
      },
      audiences: {
        business: "Функції для підписників Business",
        pro: "Функції для підписників Pro",
        all: "Функції для всіх користувачів"
      },
      releases: [
        {
          version: "2.0",
          date: "Грудень 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Об’єднуйте витрати за відрядженнями та проєктами з датами, валютою звіту й прозорим статусом розрахунку.",
                "Ведіть облік виданих авансів, автоматично розраховуйте суму до відшкодування та зараховуйте її напряму на обраний гаманець.",
                "Створюйте корпоративні гаманці й картки, щоб чітко відокремлювати витрати компанії від власних коштів.",
                "Прив’язуйте наявні операції або скануйте нові чеки одразу до активного авансового звіту.",
                "Вказуйте реквізити для бухгалтерії (ПІБ працівника та компанію або замовника), щоб формувати готові до подання документи."
              ]
            },
            {
              audience: "pro",
              items: [
                "Створюйте охайні PDF-звіти із загальним зведенням, розбивкою за категоріями, податковою таблицею (ПДВ) і пронумерованими чеками.",
                "Вивантажуйте повні ZIP-архіви: PDF-звіт, структурований CSV-реєстр та оригінали фото чеків.",
                "Друкуйте звіти в один дотик через AirPrint.",
                "Автоматично конвертуйте операції за актуальним або історичним курсом валют на дату покупки.",
                "Переказуйте кошти між мультивалютними гаманцями й переглядайте зведену аналітику в основній валюті."
              ]
            },
            {
              audience: "all",
              items: [
                "Автоматичне вилучення ставки й суми ПДВ, податкового номера продавця, країни та міста покупки просто на пристрої.",
                "Нове покоління локального автонавчання запам’ятовує звичні назви магазинів і категорії.",
                "Миттєве розпізнавання паперових чеків і фіскальних QR-кодів офлайн (5 безкоштовних сканувань щомісяця; безліміт у Pro).",
                "Вільний експорт особистих операцій у CSV будь-коли — Ваші дані завжди залишаються під контролем.",
                "Внесено поліпшення продуктивності, стабільності та зручності користування."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Базові можливості",
        intro:
          "Усе, що вбудовано у WalletLens для швидкого та приватного обліку особистих фінансів.",
        items: [
          {
            lead: "Гаманці та щоденний облік.",
            text: "Обліковуйте готівку, банківські картки й заощадження на одному екрані зі швидким введенням, переказами, пошуком і фільтрами (до 3 гаманців безкоштовно; безліміт у Pro)."
          },
          {
            lead: "Розумна аналітика та інсайти.",
            text: "Відстежуйте динаміку витрат, розподіл за категоріями, тренди по днях і теплову карту тижня; повна історія, звички та виявлення підписок доступні в Pro."
          },
          {
            lead: "Гнучкі категорії.",
            text: "Використовуйте готові набори й іконки або створюйте власну структуру (до 3 власних категорій безкоштовно; безліміт і кольори в Pro)."
          },
          {
            lead: "Повна приватність.",
            text: "Жодних акаунтів, хмарних серверів і сторонніх трекерів. Уся історія операцій, чеки та звіти зберігаються виключно на Вашому пристрої, а розпізнавання виконується офлайн — під захистом Face ID або Touch ID."
          }
        ]
      },
      requirements:
        "Для WalletLens {version} на iPhone та iPad потрібна iOS {minIOS}, iPadOS {minIPadOS} або новіша версія. Програма WalletLens доступна в App Store. Для її завантаження потрібен Обліковий запис Apple. Функції програми можуть змінюватися. Для деяких функцій може знадобитися доступ до інтернету. За їх використання може стягуватися додаткова плата та вимагатися дотримання умов.",
      footer: {
        privacy: "Політика конфіденційності",
        terms: "Умови використання",
        support: "Підтримка"
      }
    },

    de: {
      pageTitle: "Vollständige Funktionsliste — WalletLens",
      metaDescription:
        "Entdecken Sie die Neuerungen in WalletLens {version} und alle Funktionen für persönliche Finanzen, mehrere Währungen und Spesenabrechnungen.",
      heroTitle: "Vollständige Funktionsliste",
      languageLabel: "Sprache",
      history: {
        title: "Versionsverlauf",
        intro:
          "WalletLens für iPhone und iPad wird regelmäßig aktualisiert. Updates sind kumulativ, sodass Ihnen mit der neuesten Version von WalletLens stets alle aktuellen Funktionen zur Verfügung stehen. Nachfolgend finden Sie alle neuen Funktionen der jeweiligen Versionen."
      },
      audiences: {
        business: "Funktionen für Business-Abonnenten",
        pro: "Funktionen für Pro-Abonnenten",
        all: "Funktionen für alle Benutzer"
      },
      releases: [
        {
          version: "2.0",
          date: "Dezember 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Bündeln Sie Ausgaben nach Geschäftsreise oder Projekt inklusive Zeitraum, Berichtswährung und Abrechnungsstatus.",
                "Verwalten Sie Barvorschüsse, berechnen Sie Erstattungen automatisch und buchen Sie erhaltene Beträge direkt in ein gewähltes Wallet.",
                "Erstellen Sie Firmen-Wallets und -Karten, um Unternehmensausgaben klar von privat ausgelegten Kosten zu trennen.",
                "Verknüpfen Sie bestehende Transaktionen oder scannen Sie neue Belege direkt in eine aktive Spesenabrechnung.",
                "Ergänzen Sie Buchhaltungsangaben (Name des Mitarbeiters sowie Unternehmen oder Kunde) für prüfungsfertige Einreichungen."
              ]
            },
            {
              audience: "pro",
              items: [
                "Erstellen Sie strukturierte PDF-Berichte mit Gesamtübersicht, Kategoriesummen, MwSt.-/Steueraufstellung und nummerierten Belegen.",
                "Exportieren Sie komplette ZIP-Archive mit PDF-Bericht, CSV-Tabelle und Original-Belegfotos.",
                "Drucken Sie Berichte mit einem Tippen über AirPrint.",
                "Rechnen Sie Buchungen automatisch mit aktuellen oder historischen Wechselkursen zum Kaufdatum um.",
                "Erfassen Sie Umbuchungen zwischen Mehrwährungs-Wallets und sehen Sie einheitliche Analysen in Ihrer Hauptwährung."
              ]
            },
            {
              audience: "all",
              items: [
                "Automatische Erfassung von MwSt.-Sätzen und -Beträgen, Steuernummern sowie Land und Stadt des Einkaufs direkt auf dem Gerät.",
                "Lokales Händler-Lernen der nächsten Generation merkt sich Ihre bevorzugten Namen und Kategorien.",
                "Sofortige Offline-Erkennung von Papierbelegen und QR-Codes (5 kostenlose Scans pro Monat; unbegrenzt mit Pro).",
                "Jederzeitiger CSV-Export persönlicher Transaktionen ohne Aufpreis — Ihre Daten bleiben immer portabel.",
                "Leistungs-, Stabilitäts- und Bedienungsverbesserungen in der gesamten App."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Grundfunktionen",
        intro:
          "Alles, was WalletLens für schnelles und privates Finanzmanagement im Alltag mitbringt.",
        items: [
          {
            lead: "Wallets & tägliche Übersicht.",
            text: "Verwalten Sie Bargeld, Karten und Ersparnisse an einem Ort mit schneller Eingabe, Umbuchungen, Sofortsuche und Filtern (bis zu 3 Wallets kostenlos; unbegrenzt mit Pro)."
          },
          {
            lead: "Smarte Analysen & Einblicke.",
            text: "Verfolgen Sie Ausgabendynamik, Kategorien, tägliche Trends und eine Wochen-Heatmap; vollständige Historie, Gewohnheiten und Abonnement-Erkennung mit Pro."
          },
          {
            lead: "Flexible Kategorien.",
            text: "Starten Sie mit durchdachten Vorlagen und Symbolen oder gestalten Sie Ihre eigene Struktur (bis zu 3 eigene Kategorien kostenlos; unbegrenzt mit Farbauswahl in Pro)."
          },
          {
            lead: "Volle Privatsphäre.",
            text: "Keine Konten, keine Cloud-Server und keine Tracker von Drittanbietern. Alle Buchungen, Belege und Abrechnungen bleiben ausschließlich auf Ihrem Gerät, und die Texterkennung erfolgt offline — geschützt durch Face ID oder Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} für iPhone und iPad erfordert iOS {minIOS}, iPadOS {minIPadOS} oder neuer. WalletLens ist im App Store verfügbar und erfordert zum Laden einen Apple Account. Änderungen der Funktionen vorbehalten; für einige Funktionen ist möglicherweise eine Internetverbindung erforderlich. Möglicherweise fallen zusätzliche Gebühren an und es gelten zusätzliche Bedingungen.",
      footer: {
        privacy: "Datenschutz",
        terms: "Nutzungsbedingungen",
        support: "Support"
      }
    },

    es: {
      pageTitle: "Lista completa de funciones — WalletLens",
      metaDescription:
        "Descubre las novedades de WalletLens {version} y la lista completa de funciones para finanzas personales, multidivisa e informes de gastos.",
      heroTitle: "Lista completa de funciones",
      languageLabel: "Idioma",
      history: {
        title: "Historial de versiones",
        intro:
          "WalletLens para iPhone y iPad se actualiza con frecuencia. Las actualizaciones son acumulativas, por lo que al usar la versión más reciente de WalletLens dispondrás de todas las funciones más nuevas. A continuación puedes consultar las novedades incluidas en cada versión."
      },
      audiences: {
        business: "Funciones para suscriptores de Business",
        pro: "Funciones para suscriptores de Pro",
        all: "Funciones para todos los usuarios"
      },
      releases: [
        {
          version: "2.0",
          date: "Diciembre de 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Agrupa gastos por viaje de negocios o proyecto con fechas, divisa del informe y estado de liquidación.",
                "Registra anticipos de efectivo, calcula reembolsos automáticamente y abona los importes recibidos directamente en la cartera elegida.",
                "Crea carteras y tarjetas corporativas para separar gastos de empresa de tus pagos personales.",
                "Vincula transacciones existentes o escanea nuevos recibos directamente en un informe de gastos activo.",
                "Añade datos contables (nombre del empleado y empresa o cliente) para generar documentos listos para contabilidad."
              ]
            },
            {
              audience: "pro",
              items: [
                "Genera informes PDF impecables con resumen general, totales por categoría, desglose de IVA/impuestos y recibos numerados.",
                "Exporta archivos ZIP completos con el informe PDF, registro CSV estructurado y fotos originales de los recibos.",
                "Imprime informes en un toque con AirPrint.",
                "Convierte operaciones automáticamente con tipos de cambio actuales o históricos de la fecha de compra.",
                "Transfiere fondos entre carteras multidivisa y consulta analíticas unificadas en tu moneda principal."
              ]
            },
            {
              audience: "all",
              items: [
                "Extracción automática del IVA, el NIF del comercio y el país o ciudad de compra directamente en tu dispositivo.",
                "El aprendizaje local de comercios de nueva generación recuerda tus nombres y categorías preferidas.",
                "Escanea recibos en papel y códigos QR fiscales sin conexión (5 escaneos gratuitos al mes; ilimitados con Pro).",
                "Exporta tus transacciones personales en CSV en cualquier momento sin coste: tus datos siempre son tuyos.",
                "Mejoras de rendimiento, estabilidad y usabilidad en toda la app."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Funciones esenciales",
        intro:
          "Todo lo que incluye WalletLens para un control financiero rápido y privado en tu día a día.",
        items: [
          {
            lead: "Carteras y control diario.",
            text: "Organiza efectivo, tarjetas y ahorros en un panel limpio con entrada rápida, transferencias, búsqueda y filtros (hasta 3 carteras gratis; ilimitadas con Pro)."
          },
          {
            lead: "Analíticas e información inteligente.",
            text: "Visualiza dinámica de gastos, desglose por categorías, tendencias diarias y mapa de calor semanal; historial completo, hábitos y detección de suscripciones con Pro."
          },
          {
            lead: "Categorías flexibles.",
            text: "Empieza con plantillas e iconos integrados o diseña tu propia estructura (hasta 3 categorías personalizadas gratis; ilimitadas con colores propios en Pro)."
          },
          {
            lead: "Privacidad total.",
            text: "Sin cuentas, sin servidores en la nube y sin rastreadores de terceros. Todo tu historial, recibos e informes permanecen exclusivamente en tu dispositivo, con lectura OCR sin conexión protegida por Face ID o Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} para iPhone y iPad requiere iOS {minIOS}, iPadOS {minIPadOS} o posterior. WalletLens está disponible en el App Store y requiere una cuenta de Apple para su descarga. Las funciones están sujetas a cambios y algunas pueden requerir conexión a internet. Pueden aplicarse tarifas y condiciones adicionales.",
      footer: {
        privacy: "Política de privacidad",
        terms: "Términos de uso",
        support: "Soporte"
      }
    },

    fr: {
      pageTitle: "Liste complète des fonctionnalités — WalletLens",
      metaDescription:
        "Découvrez les nouveautés de WalletLens {version} et la liste complète des fonctionnalités pour vos finances personnelles, multidevises et notes de frais.",
      heroTitle: "Liste complète des fonctionnalités",
      languageLabel: "Langue",
      history: {
        title: "Historique des versions",
        intro:
          "WalletLens sur iPhone et iPad est régulièrement mis à jour. Les mises à jour sont cumulatives : lorsque vous utilisez la version la plus récente de WalletLens, vous bénéficiez de toutes les dernières fonctionnalités. Découvrez ci-dessous les nouveautés apportées par chaque version."
      },
      audiences: {
        business: "Fonctionnalités pour les abonnés Business",
        pro: "Fonctionnalités pour les abonnés Pro",
        all: "Fonctionnalités pour tous les utilisateurs"
      },
      releases: [
        {
          version: "2.0",
          date: "Décembre 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Regroupez vos dépenses par déplacement ou projet avec dates, devise du rapport et statut de règlement.",
                "Suivez les avances de frais, calculez automatiquement les remboursements et créditez le montant reçu directement sur le portefeuille de votre choix.",
                "Créez des portefeuilles et cartes d’entreprise afin de distinguer frais professionnels et dépenses personnelles.",
                "Associez des transactions existantes ou numérisez des reçus directement dans une note de frais active.",
                "Indiquez vos informations comptables (nom du collaborateur et entreprise ou client) pour préparer des documents prêts pour la comptabilité."
              ]
            },
            {
              audience: "pro",
              items: [
                "Générez des rapports PDF soignés avec synthèse, totaux par catégorie, récapitulatif de TVA/taxes et justificatifs numérotés.",
                "Exportez des archives ZIP complètes incluant le PDF, le grand livre CSV structuré et les photos originales des reçus.",
                "Imprimez vos rapports en un geste via AirPrint.",
                "Convertissez automatiquement vos opérations aux taux de change actuels ou historiques de la date d’achat.",
                "Effectuez des virements entre portefeuilles multidevises et consultez des analyses unifiées dans votre devise principale."
              ]
            },
            {
              audience: "all",
              items: [
                "Extraction automatique des taux et montants de TVA, du numéro fiscal du commerçant et du pays ou de la ville d’achat sur votre appareil.",
                "Apprentissage local nouvelle génération mémorisant vos noms d’enseignes et catégories préférées.",
                "Numérisation instantanée hors ligne des reçus papier et codes QR fiscaux (5 numérisations gratuites par mois ; illimitées avec Pro).",
                "Export CSV de vos transactions personnelles à tout moment sans frais : vos données restent toujours portables.",
                "Améliorations de performances, de stabilité et d’ergonomie dans toute l’application."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Fonctionnalités essentielles",
        intro:
          "Tout ce qu’intègre WalletLens pour un suivi financier quotidien rapide et confidentiel.",
        items: [
          {
            lead: "Portefeuilles et suivi quotidien.",
            text: "Organisez espèces, cartes et épargne au même endroit avec saisie rapide, virements, recherche et filtres (jusqu’à 3 portefeuilles gratuits ; illimités avec Pro)."
          },
          {
            lead: "Analyses intelligentes et tendances.",
            text: "Suivez l’évolution de vos dépenses, la répartition par catégorie, les tendances quotidiennes et la carte thermique hebdomadaire ; historique complet, habitudes et détection des abonnements avec Pro."
          },
          {
            lead: "Catégories flexibles.",
            text: "Commencez avec des modèles et icônes prêts à l’emploi ou créez votre propre organisation (jusqu’à 3 catégories personnalisées gratuites ; illimitées avec choix de couleurs en Pro)."
          },
          {
            lead: "Confidentialité totale.",
            text: "Aucun compte, aucun serveur cloud et aucun traceur tiers. Toutes vos opérations, reçus et notes de frais restent exclusivement sur votre appareil, avec un traitement OCR hors ligne protégé par Face ID ou Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} pour iPhone et iPad nécessite iOS {minIOS}, iPadOS {minIPadOS} ou version ultérieure. WalletLens est disponible dans l’App Store et nécessite un compte Apple pour le téléchargement. Les fonctionnalités peuvent être modifiées et certaines peuvent nécessiter un accès à Internet. Des frais et conditions supplémentaires peuvent s’appliquer.",
      footer: {
        privacy: "Politique de confidentialité",
        terms: "Conditions d’utilisation",
        support: "Assistance"
      }
    },

    it: {
      pageTitle: "Elenco completo delle funzionalità — WalletLens",
      metaDescription:
        "Scopri le novità di WalletLens {version} e l’elenco completo delle funzionalità per finanze personali, multivaluta e note spese.",
      heroTitle: "Elenco completo delle funzionalità",
      languageLabel: "Lingua",
      history: {
        title: "Cronologia delle versioni",
        intro:
          "WalletLens su iPhone e iPad viene aggiornato frequentemente. Gli aggiornamenti sono cumulativi, quindi utilizzando la versione più recente di WalletLens avrai accesso a tutte le ultime funzionalità. Di seguito trovi tutte le novità introdotte in ciascuna versione."
      },
      audiences: {
        business: "Funzionalità per gli abbonati a Business",
        pro: "Funzionalità per gli abbonati a Pro",
        all: "Funzionalità per tutti gli utenti"
      },
      releases: [
        {
          version: "2.0",
          date: "Dicembre 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Raggruppa le spese per trasferta o progetto con date, valuta del report e stato di rimborso sempre chiaro.",
                "Registra gli anticipi di cassa, calcola automaticamente i rimborsi e accredita l’importo ricevuto direttamente nel portafoglio scelto.",
                "Crea portafogli e carte aziendali per separare le spese pagate dall’azienda da quelle personali.",
                "Collega transazioni esistenti o scansiona nuove ricevute direttamente in una nota spese attiva.",
                "Inserisci i dati contabili (nome del dipendente e azienda o cliente) per preparare documenti pronti per la contabilità."
              ]
            },
            {
              audience: "pro",
              items: [
                "Crea report PDF curati con riepilogo generale, totali per categoria, prospetto IVA/imposte e ricevute numerate.",
                "Esporta archivi ZIP completi con report PDF, registro CSV strutturato e foto originali delle ricevute.",
                "Stampa i report con un tocco tramite AirPrint.",
                "Converti automaticamente le operazioni con tassi di cambio attuali o storici riferiti alla data d’acquisto.",
                "Registra trasferimenti tra portafogli multivaluta e consulta analisi unificate nella tua valuta principale."
              ]
            },
            {
              audience: "all",
              items: [
                "Estrazione automatica di aliquote e importi IVA, partita IVA dell’esercente e paese o città d’acquisto sul dispositivo.",
                "Apprendimento locale di nuova generazione che ricorda nomi e categorie dei tuoi negozi abituali.",
                "Riconoscimento istantaneo offline di ricevute cartacee e codici QR fiscali (5 scansioni gratuite al mese; illimitate con Pro).",
                "Esportazione CSV delle transazioni personali in qualsiasi momento senza costi: i tuoi dati restano sempre portabili.",
                "Miglioramenti di prestazioni, stabilità e usabilità in tutta l’app."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Funzionalità principali",
        intro:
          "Tutto ciò che WalletLens offre per una gestione finanziaria quotidiana rapida e privata.",
        items: [
          {
            lead: "Portafogli e gestione quotidiana.",
            text: "Organizza contanti, carte e risparmi in un’unica schermata con inserimento rapido, trasferimenti, ricerca e filtri (fino a 3 portafogli gratis; illimitati con Pro)."
          },
          {
            lead: "Analisi intelligenti e insight.",
            text: "Monitora andamento delle spese, categorie, trend giornalieri e mappa termica settimanale; cronologia completa, abitudini e rilevamento degli abbonamenti con Pro."
          },
          {
            lead: "Categorie flessibili.",
            text: "Inizia con modelli e icone predefiniti o crea la tua struttura (fino a 3 categorie personalizzate gratis; illimitate con colori su misura in Pro)."
          },
          {
            lead: "Privacy totale.",
            text: "Nessun account, nessun server cloud e nessun tracker di terze parti. Cronologia, ricevute e note spese rimangono esclusivamente sul tuo dispositivo, con lettura OCR offline protetta da Face ID o Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} per iPhone e iPad richiede iOS {minIOS}, iPadOS {minIPadOS} o versioni successive. WalletLens è disponibile su App Store e richiede un Apple Account per il download. Le funzionalità sono soggette a modifiche e alcune potrebbero richiedere una connessione a internet. Potrebbero essere applicati costi e termini aggiuntivi.",
      footer: {
        privacy: "Informativa sulla privacy",
        terms: "Termini di utilizzo",
        support: "Supporto"
      }
    },

    ja: {
      pageTitle: "全機能一覧 — WalletLens",
      metaDescription:
        "WalletLens {version}の新機能と、個人向け家計管理・多通貨対応・経費レポートの全機能一覧をご紹介します。",
      heroTitle: "全機能一覧",
      languageLabel: "言語",
      history: {
        title: "バージョン履歴",
        intro:
          "iPhoneおよびiPadのWalletLensは頻繁にアップデートされます。アップデートは累積的に提供されるため、最新バージョンのWalletLensを使用するとすべての最新機能を利用できます。各バージョンで追加された新機能は以下で確認できます。"
      },
      audiences: {
        business: "Business登録者向け機能",
        pro: "Pro登録者向け機能",
        all: "すべてのユーザー向け機能"
      },
      releases: [
        {
          version: "2.0",
          date: "2026年12月",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "出張やプロジェクトごとに経費をまとめ、期間・レポート通貨・精算ステータスをひと目で管理できます。",
                "仮払金の管理、精算額の自動計算、受け取った精算金の指定ウォレットへの直接入金に対応します。",
                "法人カード・会社用ウォレットを作成し、会社決済と個人立替を明確に分離できます。",
                "既存の取引をレポートに紐付けたり、レシートをスキャンして直接追加できます。",
                "経理用情報（氏名および会社名／取引先）を設定し、提出用の書類をそのまま作成できます。"
              ]
            },
            {
              audience: "pro",
              items: [
                "集計サマリー、カテゴリ別内訳、消費税/VAT集計、連番付きレシート一覧を備えた美しいPDFレポートを作成できます。",
                "PDFレポート、構造化CSV台帳、オリジナルレシート画像をまとめたZIPアーカイブを書き出せます。",
                "AirPrint対応で、ワンタップですぐに印刷できます。",
                "購入日の最新または過去の為替レートを使って取引を自動換算します。",
                "多通貨ウォレット間の振替を記録し、メイン通貨に統一された分析を確認できます。"
              ]
            },
            {
              audience: "all",
              items: [
                "消費税・VATの税率と金額、事業者登録番号、購入国・都市をデバイス上で自動抽出します。",
                "次世代ローカル学習エンジンにより、よく使う店舗名やカテゴリを賢く記憶します。",
                "紙レシートやQRコードをオフラインで瞬時に認識します（毎月5回まで無料、Proで無制限）。",
                "個人の取引履歴は追加料金なしでいつでもCSV書き出し可能 — データの自由を保ちます。",
                "アプリ全体のパフォーマンス、安定性、使いやすさを改善しました。"
              ]
            }
          ]
        }
      ],
      core: {
        title: "基本機能",
        intro:
          "高速かつプライベートな毎日の資金管理のためにWalletLensに組み込まれたすべての機能。",
        items: [
          {
            lead: "ウォレットと日々の記録。",
            text: "現金・カード・貯蓄をひとつの画面で管理。素早い入力、振替、検索、フィルターに対応（3ウォレットまで無料、Proで無制限）。"
          },
          {
            lead: "スマート分析とインサイト。",
            text: "支出推移、カテゴリ内訳、日別トレンド、曜日ヒートマップを視覚化。全期間履歴、支出習慣、サブスクリプション検出はProで利用可能。"
          },
          {
            lead: "柔軟なカテゴリ管理。",
            text: "標準カテゴリとアイコンに加え、独自の構成を作成可能（カスタムカテゴリ3件まで無料、Proで無制限＆カラー設定対応）。"
          },
          {
            lead: "完全なプライバシー。",
            text: "アカウント登録なし、クラウドサーバーなし、サードパーティ追跡なし。すべての取引、レシート、経費レポートはデバイス内のみに保存され、OCR処理もオフラインで完結し、Face IDまたはTouch IDで保護されます。"
          }
        ]
      },
      requirements:
        "iPhoneおよびiPad用のWalletLens {version}には、iOS {minIOS}またはiPadOS {minIPadOS}以降が必要です。WalletLensはApp Storeから入手でき、ダウンロードにはApple Accountが必要です。機能は変更される場合があり、一部はインターネットアクセスが必要になることがあります。追加の料金や利用条件が適用される場合があります。",
      footer: {
        privacy: "プライバシーポリシー",
        terms: "利用規約",
        support: "サポート"
      }
    },

    pl: {
      pageTitle: "Pełna lista funkcji — WalletLens",
      metaDescription:
        "Poznaj nowości w WalletLens {version} oraz pełną listę funkcji do finansów osobistych, obsługi wielu walut i raportów wydatków.",
      heroTitle: "Pełna lista funkcji",
      languageLabel: "Język",
      history: {
        title: "Historia wersji",
        intro:
          "Aplikacja WalletLens na iPhone’a i iPada jest regularnie aktualizowana. Aktualizacje są kumulatywne, więc korzystając z najnowszej wersji WalletLens, masz dostęp do wszystkich najnowszych funkcji. Poniżej znajdziesz informacje o nowościach wprowadzonych w każdej wersji."
      },
      audiences: {
        business: "Funkcje dla subskrybentów Business",
        pro: "Funkcje dla subskrybentów Pro",
        all: "Funkcje dla wszystkich użytkowników"
      },
      releases: [
        {
          version: "2.0",
          date: "Grudzień 2026",
          isoDate: "2026-12",
          groups: [
            {
              audience: "business",
              items: [
                "Grupuj wydatki według podróży służbowej lub projektu z datami, walutą raportu i czytelnym statusem rozliczenia.",
                "Rejestruj zaliczki gotówkowe, automatycznie obliczaj zwroty kosztów i księguj otrzymane środki bezpośrednio na wybranym portfelu.",
                "Twórz portfele i karty firmowe, aby wyraźnie oddzielić wydatki spółki od kosztów własnych.",
                "Przypisuj istniejące transakcje lub skanuj paragony bezpośrednio do aktywnego raportu wydatków.",
                "Dodawaj dane księgowe (imię i nazwisko pracownika oraz firmę lub klienta), aby przygotowywać dokumenty gotowe do rozliczenia."
              ]
            },
            {
              audience: "pro",
              items: [
                "Twórz przejrzyste raporty PDF z podsumowaniem, podziałem na kategorie, zestawieniem VAT/podatków i ponumerowanymi paragonami.",
                "Eksportuj kompletne archiwa ZIP z raportem PDF, uporządkowanym plikiem CSV i oryginalnymi zdjęciami paragonów.",
                "Drukuj raporty jednym stuknięciem przez AirPrint.",
                "Automatycznie przeliczaj operacje według bieżącego lub historycznego kursu walut z dnia zakupu.",
                "Wykonuj przelewy między portfelami wielowalutowymi i przeglądaj wspólną analitykę w głównej walucie."
              ]
            },
            {
              audience: "all",
              items: [
                "Automatyczne odczytywanie stawek i kwot VAT, numeru NIP sprzedawcy oraz kraju i miasta zakupu na urządzeniu.",
                "Lokalne uczenie sklepów nowej generacji zapamiętuje Twoje ulubione nazwy i kategorie.",
                "Natychmiastowe rozpoznawanie paragonów papierowych i fiskalnych kodów QR offline (5 darmowych skanów miesięcznie; bez limitu w Pro).",
                "Swobodny eksport osobistych transakcji do CSV w dowolnym momencie — Twoje dane zawsze należą do Ciebie.",
                "Wprowadzono ulepszenia wydajności, stabilności i wygody korzystania z aplikacji."
              ]
            }
          ]
        }
      ],
      core: {
        title: "Podstawowe możliwości",
        intro:
          "Wszystko, co oferuje WalletLens do szybkiego i prywatnego zarządzania codziennymi finansami.",
        items: [
          {
            lead: "Portfele i codzienne finanse.",
            text: "Prowadź gotówkę, karty i oszczędności w jednym miejscu z szybkim dodawaniem, przelewami, wyszukiwaniem i filtrami (do 3 portfeli za darmo; bez limitu w Pro)."
          },
          {
            lead: "Inteligentna analityka i wnioski.",
            text: "Śledź dynamikę wydatków, udział kategorii, trendy dobowe i mapę cieplną tygodnia; pełna historia, nawyki i wykrywanie subskrypcji w Pro."
          },
          {
            lead: "Elastyczne kategorie.",
            text: "Korzystaj z gotowych zestawów i ikon lub stwórz własny podział (do 3 własnych kategorii za darmo; bez limitu i wybór kolorów w Pro)."
          },
          {
            lead: "Pełna prywatność.",
            text: "Bez kont, bez serwerów w chmurze i bez zewnętrznych trackerów. Wszystkie transakcje, paragony i raporty pozostają wyłącznie na Twoim urządzeniu, a odczyt OCR działa offline — pod ochroną Face ID lub Touch ID."
          }
        ]
      },
      requirements:
        "WalletLens {version} dla iPhone’a i iPada wymaga systemu iOS {minIOS}, iPadOS {minIPadOS} lub nowszego. Aplikacja WalletLens jest dostępna w App Store i do jej pobrania wymagane jest konto Apple. Funkcje mogą ulec zmianie, a niektóre z nich mogą wymagać dostępu do internetu. Mogą obowiązywać dodatkowe opłaty i warunki.",
      footer: {
        privacy: "Polityka prywatności",
        terms: "Warunki korzystania",
        support: "Wsparcie"
      }
    }
  }
};
