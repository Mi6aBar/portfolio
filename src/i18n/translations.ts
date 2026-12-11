export type Locale = "ru" | "en";

export type LocalizedText = Record<Locale, string>;

export const translations = {
  ru: {
    meta: {
      title: "mishabar — портфолио",
      description:
        "Android-приложения, Telegram-боты и проекты mishabar — от морской сферы до повседневных задач",
    },
    header: {
      home: "mishabar",
      nav: {
        telegram: "Каналы и боты",
        apps: "Приложения",
        programs: "Программы",
        sites: "Сайты",
        music: "Музыка",
      },
    },
    hero: {
      role: "разработчик-энтузиаст",
      bio: "Android-приложения, Windows-программы, Telegram-боты и скрипты — от морской сферы до повседневных задач",
      telegram: "Telegram",
      instagram: "Instagram",
    },
    telegram: {
      title: "Каналы и боты",
      open: "Открыть",
      platforms: {
        channel: "Канал",
        bot: "Бот",
      },
      social: {
        Instagram: "Instagram",
        TikTok: "TikTok",
        Chat: "Чат",
      },
    },
    apps: {
      title: "Приложения",
      platform: "Android App",
      rustore: "RuStore",
      openRustore: "Открыть в RuStore",
      downloadTelegram: "Скачать в Телеграм",
      details: "Подробнее",
      expand: "Скриншоты",
      collapse: "Свернуть",
    },
    programs: {
      title: "Программы",
      platform: "Windows",
      openGithub: "Скачать на GitHub",
    },
    sites: {
      title: "Сайты",
      open: "Открыть",
      delta: {
        title: "Дельта",
        description: "Вопросы для подготовки к морским экзаменам",
      },
    },
    music: {
      title: "Музыка",
      listenAll: "Слушать на всех площадках",
      alsoOn: "Доступно на:",
      artistProfile: "Профиль исполнителя",
      listen: "Слушать",
      albumType: "2026",
      platforms: {
        yandex: "Яндекс Музыка",
        spotify: "Spotify",
        apple: "Apple Music",
        vk: "VK Музыка",
        kion: "KION Музыка",
        zvuk: "Звук",
        deezer: "Deezer",
      },
    },
    footer: {
      rights: "Все права защищены.",
      pageViews: "Просмотры",
    },
    backToTop: "Наверх",
    projects: {
      sea_apks: {
        description:
          "Канал с собранием полезных ресурсов для моряков и не только",
      },
      sea_apps_other: {
        description: "Хранилище с другими приложениями, найденными в сети",
      },
      sudovodgmu: {
        description:
          "Сборник полезных учебных материалов за 5 лет обучения на судоводительском факультете ГМУ Ушакова. Лекции, пособия, курсачи, ответы на зачёты, экзамены и многое другое",
      },
      navassist: {
        description:
          "Бот для получения актуальных навигационных оповещений и обновлений в Telegram и по почте",
      },
      impafinder_bot: {
        description:
          "Бот для поиска товаров по названию или номеру IMPA — быстрый доступ к каталогу прямо в мессенджере",
      },
      usd_rub: {
        description:
          "Бот для получения официальных курсов иностранных валют к рублю РФ от Центрального банка",
      },
      navipro: {
        description:
          "Navi Pro — Android-приложение для планирования морских переходов. В нём можно построить и отредактировать маршрут, рассчитать ETA, проверить навигационные предупреждения и подготовить PDF-отчёт или файл для ECDIS",
        detail:
          `Navi Pro — Android-приложение для планирования морских переходов. В нём можно построить и отредактировать маршрут, рассчитать ETA, проверить навигационные предупреждения и подготовить PDF-отчёт или файл для ECDIS.

Планирование перехода — Route
Построение маршрута между портами и произвольными позициями по встроенной сети морских путей.
До 20 портов и позиций в одном переходе. Точки можно добавлять, вставлять между существующими, менять местами и удалять.
Поиск портов по названию и коду UN/LOCODE. В справочнике также доступны дополнительные порты из ADMIRALTY Digital Publications.
Добавление точки по широте и долготе, касанием карты или из сохранённых позиций.
Расчёт общей дистанции и расстояний между портами в морских милях. Общую дистанцию можно скопировать.
Управление каналами, проливами и другими узловыми точками маршрутизации. Доступны поиск, избранное, ручное открытие и закрытие точек, сброс к исходным настройкам и переход к слою каналов на карте.
Возможность учитывать ограничения каналов, обходить участки в районах с сообщениями о пиратстве и учитывать экологические и навигационные ограничения при выборе пути.
Перестроение маршрута после изменения портов или условий маршрутизации.

Редактирование маршрута — Editor
Таблица путевых точек с координатами, нумерацией и дистанциями.
Редактирование координат в таблице и перетаскивание точек на карте.
Добавление точки в конец маршрута, вставка в ближайший участок и удаление точки касанием карты.
Выбор ортодромии или локсодромии для участков. Все участки можно перевести на локсодромию одной командой.
Измерение расстояния между выбранными путевыми точками.
Отмена последней ручной правки или возврат к рассчитанной геометрии маршрута.
Сводка по ECA / DECA с расстоянием внутри и вне зон.
Сводка по Loadline Zones с начальной, определяющей и пересекаемыми зонами. Для сезонных районов учитываются дата и категория длины судна.
Оценка EU ETS по всему переходу и по отдельным участкам с детализацией по портам захода.

Расписание перехода — ETA и Preview
Установка даты и времени отправления для построенного маршрута.
Расчёт ETD, ETA и времени в пути по каждому участку и по переходу в целом. Время отображается в местном формате и UTC.
Настройка скорости, погодной поправки и стоянки в порту. Скорость и погодную поправку можно применить сразу ко всем участкам.
Автоматический выбор часовых поясов с возможностью указать смещение вручную.
Быстрый сдвиг времени отправления на час или сутки вперёд и назад.
Preview показывает расчётное движение судна по карте. Можно перематывать переход и менять шаг перемотки.
В Preview отображаются координаты, пройденная и общая дистанция, текущий участок, местное время, статус «в пути» или «в порту» и пересечение линии перемены дат.

Карта, координаты и измерения
Несколько светлых и тёмных подложек, включая Chart, Dark и Nauto.
Офлайн-карты. Базовые карты Chart, Dark и Nauto встроены в приложение и доступны без интернета. Более детальные тайлы сохраняются в кэше при просмотре онлайн.
Команды перехода к введённым координатам, показа всего маршрута и возврата к обзору мира.
Индикатор масштаба карты и общей дистанции выбранного маршрута.
Position at tap показывает координаты выбранной точки, ближайший порт, расстояние до маршрута и информацию из слоёв в этой позиции. Карточку можно перемещать по экрану.
Сохранение именованных позиций и повторное использование их при планировании.
Линейка для измерения расстояния по нескольким точкам в морских милях, с выбором ортодромии или локсодромии.
Управление подписями городов, стран и путевых точек, отображением границ государств и территориальных вод.

Слои карты — Layers
Экологические и регуляторные районы: ECA / DECA, MARPOL, PSSA, INL, Areas to be Avoided, районы ограничения скорости и Loadline Zones.
Организация движения: схемы разделения движения IMO, архипелаговые морские коридоры, районы судовых донесений, каналы и проливы.
Безопасность и связь: районы пиратства, JWC War Areas, районы NAVAREA и станции NAVTEX.
Покрытие изданий: ADLL, ADRS, e-NP, Total Tide, Routeing Charts, Security Charts, российские лоции, списки огней и морские карты.
Объекты ADMIRALTY: огни, AtoN, радиолокационные ответчики, AIS AtoN, порты, VTS, радиостанции и пункты донесений. Карточку объекта можно открыть с карты.
Отдельные карты часовых поясов и грузовых марок, слой морских портов и слои действующих T&P ADC и T&P NTM.

Навигационные предупреждения — NautoShark
Получение действующих навигационных предупреждений вдоль маршрута через Get warnings.
Использование текущего перехода Navi Pro или маршрута из внешнего файла.
Настройка ширины коридора: готовые значения 5, 10, 25 и 50 морских миль или своё значение от 1 до 500 миль по обе стороны маршрута.
Отображение полученных предупреждений на карте в виде точек, линий и полигонов. Они остаются видимыми после сворачивания панели.
Просмотр текста предупреждения касанием объекта на карте.
Отдельный Warnings PDF по выбранному коридору.
Экспорт предупреждений для Furuno, JRC CSV, JRC UCH, JRC UCHM, Transas, Sperry и SEAiq.
Возможность собрать файл ECDIS и PDF с предупреждениями в один ZIP.

ADMIRALTY Digital Publications — ADP
Просмотр и поиск по портовым записям, огням, средствам навигационного оборудования, радиостанциям, VTS и системам судовых донесений.
Поиск по названию, номеру и тексту записи. Доступны фильтры по слоям и отдельный поиск по диаграммам.
Карточки объектов с данными публикации, координатами, текстом и связанными схемами, если они есть в записи.
Переход от карточки к объекту на карте и открытие карточки касанием объекта.
Полноэкранный просмотр диаграмм с выходом по свайпу вниз.
Проверка установленной недели и доступных обновлений UKHO. Приложение подбирает необходимые пакеты и устанавливает их по порядку.
Импорт скачанных пакетов из файлов, переход к загрузкам UKHO и скачивание полного пакета ADP для Windows.

Временные и предварительные извещения — ADC T&P и NTM T&P
ADC T&P использует данные ADMIRALTY Digital Catalogue. Есть проверка обновлений UKHO, установка каталога и импорт скачанного файла.
NTM T&P собирается по выпускам ADMIRALTY Notices to Mariners. Доступны проверка и загрузка обновлений, а также импорт PDF и JSON и перестроение базы из сохранённых выпусков.
В NTM T&P можно искать извещения по номеру, району, теме и номеру карты, а также просматривать их по географическим районам.
Карточки содержат текст извещения, номера затронутых карт и координаты. Извещения с геометрией можно открыть на карте.
В обоих разделах доступен отбор извещений по коридору текущего или импортированного маршрута, просмотр результатов на карте и отдельный PDF.
Экспорт T&P в пользовательские слои ECDIS для Furuno 3.x, Furuno 5.x, JRC CSV, JRC UCH, JRC UCHM, Transas AIZ, Sperry и SEAiq.

Сохранение, импорт и экспорт маршрутов — Files
Сохранение переходов во внутреннюю библиотеку под своим именем. Вместе с маршрутом сохраняются ручные правки и данные расписания.
Загрузка, перезапись и удаление сохранённых маршрутов.
Импорт готовых маршрутов с предварительным просмотром, сохранением путевых точек и возможностью присоединить файл к началу или концу построенного перехода.
Быстрый экспорт маршрута в GPX, KML, CSV, TXT, RTZ и RUX.
Дополнительные форматы маршрутов для Furuno, JRC, Transas, Wärtsilä NACOS, Kongsberg, eGlobe, Raytheon Anschütz, Sperry Marine, SIMRAD, MaxSea и других систем.
Передача экспортированного файла через стандартное меню Android.

PDF-отчёт по переходу
Настраиваемый состав отчёта. Можно выбрать карту маршрута, карту часовых поясов, Loadline Map, таблицы участков и путевых точек.
Сводка перехода с дистанциями, расписанием и данными ETA, если они рассчитаны.
Разделы ECA / DECA, Loadline Zones и EU ETS.
Таблицы пересечения районов и покрытия навигационных изданий по каждому участку и по всему маршруту.
Разделы T&P ADC и T&P NTM с отдельной настройкой ширины коридора для каждого источника.
Сводка по публикациям ADP и приложение с доступными досье и диаграммами.
Создание PDF в фоне с индикатором прогресса. Готовым отчётом можно поделиться из приложения. Обновления и экспорт запускаются по очереди.

Настройки и доступ
Светлая, тёмная и системная тема, интерфейсы Classic и Glass (Beta).
Настройка подписей под значками, нумерации путевых точек, положения панели и жестов сворачивания и разворачивания. На планшетах от 7″ в альбомной ориентации панель навигации помещается в одну строку.
Режим «держать экран включённым», подтверждение удаления, настройка поведения карточки позиции и подтверждение закрытия Preview.
Просмотр и очистка кэша карт.
Активация приложения на устройстве по email. Оплата через ЮKassa картой, СБП или SberPay, либо через Telegram Stars.
После активации приложение открывается офлайн, а при наличии сети проверяет доступ в фоне. На экране оплаты есть проверка доступа, смена email и сброс незавершённой попытки оплаты.`,
      },
      impacatalogue: {
        description:
          "IMPA Finder — приложение для поиска и управления товарами из каталога IMPA. Более 50 000 позиций, умный поиск, корзина заказов и экспорт в Excel",
        detail:
          `Внимание: После бесплатного пробного периода пользоваться приложением без оплаты не получится!

Полный каталог IMPA
Более 50,000 товаров морского снабжения с кодами IMPA
Иерархическая структура: разделы → категории → подкатегории
Детальная информация о каждом товаре с изображениями

Умный поиск
Поиск по коду IMPA (от 2 цифр)
Поиск по описанию, категории или любому текстовому полю
Автоматическая перестановка слов при отсутствии результатов
Мгновенные результаты при вводе
История поиска

Корзина заказов
Добавление товаров одним нажатием
Управление количеством (+/-)
Добавление комментариев к позициям
Сохранение корзины между сессиями

Экспорт данных
Экспорт корзины в Excel (.xlsx)
Экспорт в CSV
Автоматическое форматирование столбцов
Сохранение в папку Загрузки

Просмотр изображений
Качественные фото товаров
Полноэкранный просмотр с масштабированием
Листание между товарами

Адаптивные темы
Светлая тема
Тёмная тема
AMOLED чёрная тема (экономия батареи)

Удобный интерфейс
Material Design 3
Бесконечная прокрутка без пагинации
Карточный дизайн товаров
Работа полностью офлайн`,
      },
      sire: {
        description:
          "SIRE 2.0 — это профессиональное мобильное приложение для специалистов морской отрасли. Оно предоставляет полный доступ к структуре SIRE 2.0 (Ship Inspection Report) с удобной навигацией, мощным поиском, системой избранного и заметок",
        detail:
          `Внимание: После бесплатного пробного периода пользоваться приложением без оплаты не получится!

SIRE 2.0 — это профессиональное мобильное приложение для специалистов морской отрасли. Оно предоставляет полный доступ к структуре SIRE 2.0 (Ship Inspection Report) с удобной навигацией, мощным поиском, системой избранного и заметок.

Основные функции приложения:

Навигация по структуре SIRE 2.0
Иерархическая навигация по главам, подглавам и вопросам. Полный доступ к 12 главам SIRE 2.0, 74 подглавам и более чем 410 вопросам из библиотеки. Удобная система навигации с хлебными крошками для отслеживания местоположения, возможностью просмотра всех вопросов главы и развертывания разделов.

Мощная система поиска
Полнотекстовый поиск по всем главам, подглавам и вопросам. История поиска сохраняет последние 20 запросов и обеспечивает быстрый доступ к ним. Мгновенные результаты с подсветкой совпадений и фильтрация по категориям и приоритетам.

Система избранного
Добавление вопросов в избранное одним нажатием. Раздел "Избранное" предоставляет быстрый доступ к важным вопросам, с возможностью поиска и фильтрации по категориям. Управление списком: добавление, удаление и очистка всех избранных вопросов.

Система заметок
Добавление персональных заметок к любому вопросу с возможностью редактирования и просмотра прямо в приложении. Удаление заметок одним нажатием. Экспорт вопросов с заметками в Excel и поиск по ним для быстрого доступа.

Фильтр по должностям (Tagged Rank Filter)
Фильтрация вопросов по должностям, таким как Chief Engineer, Master и другим, с возможностью множественного выбора. Дополнительная фильтрация по главам, типам подразделов, категориям и приоритетам. Экспорт отфильтрованных вопросов в Excel с сохранением состояния фильтров.

База данных инспекций (Inspections Base)
База данных реальных инспекций с записями наблюдений. Просмотр детальной информации с фильтрацией по компаниям-инспекторам, портам, уровням риска и категориям. Текстовый поиск по базе и экспорт отфильтрованных данных в Excel/PDF.

Экран замечаний (Observations)
Просмотр замечаний для конкретного вопроса. Детальная информация по каждому замечанию включает компанию-инспектора, порт, уровень риска, категорию, предмет и природу замечания, а также анализ причин и корректирующие действия. Экспорт замечаний по вопросу в Excel/PDF и удобный переход из карточки вопроса.

Экспорт данных в Excel/PDF
Экспорт всех вопросов, избранных, с заметками или отфильтрованных данных в Excel/PDF. Автоматическое форматирование файлов включает цветные заголовки, настройку ширины столбцов, перенос текста и оформление границ. Экспорт содержит полную информацию о вопросе, включая текст на английском и русском, категорию, главу, теги, ранги и пользовательские заметки.

Двуязычная поддержка
Переключение языка на карточке вопроса с показом перевода для выбранного вопроса на русском языке.

Статистика и аналитика
Статистика базы данных: общее количество вопросов, глав, подглав и записей инспекций. Анализ распределения по уровням риска и категориям в инспекциях с процентным соотношением.

Современный интерфейс
Интерфейс, выполненный в стиле Material Design 3, с анимациями и плавными переходами. Адаптивный дизайн для разных размеров экранов, поддержка темной темы и цветовая индикация приоритетов. Удобный карточный интерфейс с кнопкой прокрутки вверх и автоматическим скрытием элементов для улучшения пользовательского опыта.

Система бэкапов
Возможность создания/восстановления бэкапов избранного и заметок в CSV.

Дополнительные возможности
Экран "О приложении" с описанием, статистикой и контактной информацией. Копирование текста вопросов, сохранение состояния при переходах, восстановление позиции скролла и очистка данных. Работа в офлайн-режиме без подключения к интернету.

Приложение незаменимо для подготовки к инспекциям, изучения требований SIRE 2.0 и работы с базами данных инспекций.

Приложение на английском языке.`,
      },
      seacalculator: {
        description:
          "Профессиональное мобильное приложение для морских навигационных расчетов, предназначенное для моряков, капитанов и судоводителей",
        detail:
          `Профессиональное мобильное приложение для морских навигационных расчетов, предназначенное для моряков, капитанов и судоводителей.

Основные функции:

Калькулятор ETA (Estimated Time of Arrival)
Расчет времени прибытия с учетом расстояния, скорости и временных зон
Поддержка всех мировых временных зон (UTC-12 до UTC+14)
Генерация таблицы с различными скоростями и соответствующими ETA
Автоматический расчет времени в пути (TTG - Time to Go)
Отображение ETA в местном времени (LT) и в GMT
Настраиваемый шаг скорости для множественных расчетов

Калькулятор требуемой скорости
Определение необходимой скорости для прибытия в заданное время
Расчет доступного времени для перехода
Учет временных зон отправления и прибытия
Точный расчет с учетом разницы во времени между портами

Калькулятор дней между датами
Расчет количества дней между двумя датами
Отображение результата в днях, месяцах и годах
Удобный инструмент для планирования рейсов и контрактов

Калькулятор времени между событиями
Расчет точной разницы между двумя датами и временем
Отображение результата в днях, часах и минутах
Показ общего количества дней, часов и минут
Дополнительное отображение в годах, месяцах и днях

Калькулятор расхода топлива (Fuel Consumption)
Расчет ходового времени в сутках и часах по дистанции и скорости
Определение общего расхода топлива главным (ME) и вспомогательным (AE) двигателями
Незаменимый помощник при планировании бункеровки судна

Калькулятор истинного ветра (True Wind)
Расчет истинной скорости и направления ветра на основе курса и скорости судна
Точный учет кажущегося (относительного) ветра и угла набегания от бака
Удобная отметка борта набегания (левый борт "P" / правый борт "S")

Калькулятор линейной интерполяции (Linear Interpolation)
Моментальный расчет промежуточных значений по двум известным точкам
Идеально подходит для работы с калибровочными, грузовыми и гидростатическими таблицами судна

Калькулятор ASTM D4311 (Volume Correction Factor)
Расчет коэффициента коррекции объема (VCF) для асфальта
Коррекция объемных измерений с учетом температуры
Соответствие стандарту ASTM D4311
Поддержка плотности при 15°C (в диапазоне 0.8 - 1.1) и температуры от -25°C до 275°C

Калькулятор калибровки UTI
Расчет нулевой коррекции (Zc) для систем UTI
Калибровка на основе показаний сенсора и термометра
Поддержка измерений при холодной и горячей температурах

Универсальный Unit Converter (Премиум-раздел)
Преобразование величин для более чем 10 физических категорий (ускорение, площадь, плотность, температура, время, крутящий момент, давление, сила, масса, расход и др.)
Выбранная пользователем единица измерения автоматически закрепляется первой в списке сравнения
Безопасная система моментальной разовой разблокировки через платежный шлюз ЮKassa

История расчетов
Сохранение до 50 последних расчетов
Полная фильтрация по типу расчетов (ETA, Скорость, Даты, Время, Топливо, Ветер, Интерполяция, ASTM, UTI, Конвертер)
Сортировка по времени (новые/старые)
Возможность удаления отдельных записей (безопасное удаление по уникальным ID)
Детальный просмотр входных данных и результатов
Разворачивающиеся записи для удобного просмотра

Удобный интерфейс
Адаптивный дизайн для мобильных устройств
Поддержка светлой и темной темы
Автоматическое сохранение введенных данных
Интуитивно понятная навигация с удобным выпадающим Dropdown-меню вместо громоздкой сетки вкладок
Валидация входных данных с понятными сообщениями об ошибках
Автоматическое определение системной темы оформления без мерцания при старте`,
      },
      locodefinder: {
        description:
          "LOCODE Finder — мобильное приложение для поиска портов по UN/LOCODE. Поиск по коду, названию порта и стране, работает офлайн",
        detail:
          `Поддерживает поиск по коду порта, названию порта и стране. Удобный интерфейс с двумя информационными кнопками: общая информация о приложении и подробное руководство по использованию UN/LOCODE в AIS системах.

Основные функции
Умный поиск портов по UN/LOCODE
Поиск по названию порта и стране
Современный интерфейс с темной/светлой темой
Информация об использовании в AIS системах
Быстрая работа в офлайн режиме`,
      },
      music_voice: {
        description:
          "Music Voice — офлайн-голосовое управление музыкой в наушниках. Распознавание встроенное и офлайн: звук никуда не уходит, разрешения на интернет у приложения нет",
        detail:
          `Music Voice — офлайн-голосовое управление музыкой в наушниках.

Интерфейс и логика
На Dart (Flutter). Доступ к медиа-сессиям, микрофону и уведомлениям — на Kotlin.

Команды голосом
«Дальше», «назад», «стоп», «продолжай», «тише», «громче»
«Лайк» и «дизлайк» — последняя нажимает кнопку избранного самого плеера
Работает с любым плеером, отдающим медиа-сессию

Распознавание
Встроенное и офлайн: русская модель Vosk лежит внутри APK, звук никуда не уходит
Разрешения на интернет у приложения нет

Слушает постоянно
Без кнопки и без сигнала ассистента
Микрофон держит foreground-сервис с уведомлением, молчание аудиопотока переподключается само

Слова каждой команды
Редактируются, есть возврат к значениям по умолчанию
Английские слова тоже работают: модель слышит их как русское написание («next» → «некст»)

Настройки
«Назад» дважды
Слушать через микрофон наушников (качество хуже)
Язык интерфейса — авто по телефону, русский или английский
Звуки для команд «лайк» и «дизлайк», с возможностью отключения в настройках

На экране
Статус микрофона и последнее услышанное
«Сейчас играет» с прогрессом и кнопками
История команд
Ссылка на другие проекты автора
Тёмная монохромная тема

Разрешения
Микрофон, уведомления, Bluetooth-гарнитура и доступ к уведомлениям
Доступ к уведомлениям нужен только чтобы Android отдал чужие медиа-сессии, сами уведомления не читаются

Скачать пока в Телеграм
all in (arm64, armeabi-v7a, x86_64)
arm64
armeabi-v7a
x86_64

Справка
arm64 (arm64-v8a) — современный 64-битный стандарт для почти всех актуальных смартфонов
armeabi-v7a — старый 32-битный формат для слабых и устаревших мобильных устройств
x86_64 — 64-битная архитектура для обычных компьютеров, серверов и эмуляторов на базе Intel и AMD

Приложение бесплатное.

Видео с настройкой в комментариях, если у вас что-то пошло не так.`,
      },
      converter: {
        description:
          "Быстрый конвертер величин: 22 категории измерений, мгновенный расчёт, русский и английский интерфейс (есть реклама)",
        detail:
          `Конвертер Величин — универсальный, быстрый и точный инструмент для перевода единиц измерения на все случаи жизни.

Забудьте о сложных формулах и долгих поисках нужного коэффициента в интернете. Наше приложение объединяет в себе все необходимые инструменты для моментального преобразования физических величин, инженерных показателей и технических единиц в одном стильном, легком и интуитивно понятном интерфейсе.

Ключевые преимущества:

22 Категории измерений
Переводите любые величины от базовых до узкоспециализированных научно-технических показателей.

Расчеты на лету
Результаты рассчитываются мгновенно по мере того, как вы вводите цифры. Больше никаких лишних кнопок «Рассчитать»!

Адаптивный дизайн
Специальная структура интерфейса подстраивается под размеры экрана вашего смартфона, предотвращая обрезку или наложение даже самых длинных названий на русском языке.

Интеллектуальная локализация
Полная поддержка русского и английского языков. Приложение автоматически определяет системный язык устройства, а также позволяет мгновенно изменить его вручную с помощью стильной кнопки в заголовке без перезапуска приложения.

Тёмная и Светлая темы
Приложение бережно относится к вашему зрению и автоматически подстраивается под системную тему вашего смартфона.

Умное юзабилити
Автоматическое сохранение последнего выбранного состояния (категория, направление перевода и введенное значение), удобная кнопка быстрой очистки поля ввода в одно касание и умный автофокус.

Полный список поддерживаемых категорий
Длина и Расстояние: Метры, километры, дециметры, сантиметры, миллиметры, микрометры, нанометры, мили, ярды, футы, дюймы, морские мили, парсеки и световые годы.
Масса и Вес: Килограммы, граммы, миллиграммы, микрограммы, тонны, фунты, унции, караты, стоуны и граны.
Площадь: Квадратные метры, километры, сантиметры, миллиметры, мили, ярды, футы, дюймы, гектары и акры.
Объем: Кубические метры, дециметры, сантиметры, литры, миллилитры, галлоны (США и Великобритания), кварты, пинты, чашки, жидкие унции, столовые и чайные ложки.
Объем (Сухой): Баррели, бушели, пеки, кварты, пинты и литры для сыпучих материалов.
Скорость: Километры в час, метры в секунду, мили в час, узлы, скорость звука (Мах) и др.
Время: Миллисекунды, наносекунды, секунды, минуты, часы, дни, недели, месяцы, годы, десятилетия, века и тысячелетия.
Температура: Градусы Цельсия (°C), Фаренгейта (°F), Кельвины (K) и Ранкина (°R).
Давление: Паскали, килопаскали, мегапаскали, бары, миллибары, atmospheres, PSI (фунт на кв. дюйм), торры, миллиметры и дюймы ртутного столба.
Энергия и Работа: Джоули, килоджоули, мегаджоули, калории, килокалории, ватт-часы, киловатт-часы, БТЕ (BTU), электронвольты и эрги.
Мощность: Ватты, киловатты, мегаватты, лошадиные силы, БТЕ в час/минуту/секунду и калории в секунду.
Крутящий момент: Ньютон-метры, килоньютон-метры, меганьютон-метры, дина-сантиметры, килограмм-сила-метры, фунт-сила-футы и др.
Ускорение: Метры в секунду квадратную, футы в секунду квадратную, галы и ускорение свободного падения (g-force).
Угол: Градусы, радианы, грады, угловые минуты, секунды и полные обороты.
Хранение данных: Биты, байты, килобайты, мегабайты, гигабайты, терабайты, петабайты, эксабайты и др.
Расход жидкости/газа: Галлоны, унции, литры, кубические метры, ярды и футы во всех временных интервалах (секунда/минута/час/день).
Плотность: Грамм/куб. см, килограмм/куб. метр, фунт/куб. фут, фунт/куб. дюйм, тонна/куб. ярд и др.
Концентрация раствора: Моли, миллимоли и микромоли на кубические метры, дециметры, литры и миллилитры.
Количество вещества: Киломоли, моли, миллимоли и микромоли.
Сила: Ньютоны, килоньютоны, миллиньютоны, дины, килограмм-силы, грамм-силы, фунт-силы (lbf) и унция-силы (ozf).
Освещенность: Люксы, фут-свечи, метр-свечи и единицы пламени.
Электричество: Амперы, миллиамперы, вольты, милливольты, омы, ватты и киловатты.`,
      },
      dreams: {
        description:
          "DreamScape — анализ снов с помощью ИИ, визуализация сновидений, дневник, галерея и музыка для сна (есть реклама и платный контент)",
      },
      tp_chart_master: {
        description:
          "Portable‑программа для Windows: сборка пользовательских ECDIS‑слоев из нотисов ADMIRALTY T&P через ADC. Для Transas, Furuno и JRC.",
      },
    },
  },
  en: {
    meta: {
      title: "mishabar — portfolio",
      description:
        "Android apps, Telegram bots and projects by mishabar — from maritime tools to everyday utilities",
    },
    header: {
      home: "mishabar",
      nav: {
        telegram: "Channels & bots",
        apps: "Apps",
        programs: "Programs",
        sites: "Sites",
        music: "Music",
      },
    },
    hero: {
      role: "developer enthusiast",
      bio: "Android apps, Windows programs, Telegram bots and scripts — from maritime tools to everyday tasks",
      telegram: "Telegram",
      instagram: "Instagram",
    },
    telegram: {
      title: "Channels & bots",
      open: "Open",
      platforms: {
        channel: "Channel",
        bot: "Bot",
      },
      social: {
        Instagram: "Instagram",
        TikTok: "TikTok",
        Chat: "Chat",
      },
    },
    apps: {
      title: "Apps",
      platform: "Android App",
      rustore: "RuStore",
      openRustore: "Open in RuStore",
      downloadTelegram: "Download on Telegram",
      details: "Details",
      expand: "Screenshots",
      collapse: "Collapse",
    },
    programs: {
      title: "Programs",
      platform: "Windows",
      openGithub: "Download on GitHub",
    },
    sites: {
      title: "Sites",
      open: "Open",
      delta: {
        title: "Дельта",
        description: "Questions for maritime exam preparation",
      },
    },
    music: {
      title: "Music",
      listenAll: "Listen on all platforms",
      alsoOn: "Also available on",
      artistProfile: "Artist profile",
      listen: "Listen",
      albumType: "2026",
      platforms: {
        yandex: "Yandex Music",
        spotify: "Spotify",
        apple: "Apple Music",
        vk: "VK Music",
        kion: "KION Music",
        zvuk: "Zvuk",
        deezer: "Deezer",
      },
    },
    footer: {
      rights: "All rights reserved.",
      pageViews: "Page views",
    },
    backToTop: "Back to top",
    projects: {
      sea_apks: {
        description:
          "A channel with useful resources for seafarers and beyond",
      },
      sea_apps_other: {
        description: "A vault of other apps found online",
      },
      sudovodgmu: {
        description:
          "A collection of useful study materials from 5 years at the GMU Ushakov navigation faculty. Lectures, guides, coursework, exam prep and more",
      },
      navassist: {
        description:
          "Bot for receiving up-to-date navigation notices and updates in Telegram and by email",
      },
      impafinder_bot: {
        description:
          "Bot for searching products by IMPA name or number — quick catalog access right in the messenger",
      },
      usd_rub: {
        description:
          "Bot for official foreign exchange rates against the Russian ruble from the Central Bank",
      },
      navipro: {
        description:
          "Navi Pro is an Android app for marine passage planning. It lets you build and edit routes, calculate ETAs, check navigational warnings, and prepare PDF reports or export files for ECDIS",
        detail:
          `Navi Pro is an Android app for marine passage planning. It lets you build and edit routes, calculate ETAs, check navigational warnings, and prepare PDF reports or export files for ECDIS.

Passage planning — Route
Build routes between ports and custom positions using the built-in marine routing network.
Plan a passage with up to 20 ports and positions. Add, insert, reorder, or remove points.
Search for ports by name or UN/LOCODE. The directory also includes additional ports from ADMIRALTY Digital Publications.
Add a position by entering latitude and longitude, tapping the map, or selecting a saved position.
Calculate total passage distance and distances between ports in nautical miles. Copy the total distance to the clipboard.
Manage canals, straits, and other routing chokepoints. Search the list, mark favourites, open or close individual points, restore the defaults, or open the canal layer on the map.
Configure routing to account for canal restrictions, avoid route segments in areas with reported piracy, and factor in environmental and navigational restrictions.
Rebuild the route after changing port calls or routing conditions.

Route editing — Editor
View a waypoint table with coordinates, numbering, and distances.
Edit coordinates in the table or drag waypoints directly on the map.
Tap the map to append a waypoint, insert one into the nearest leg, or delete an existing waypoint.
Choose great-circle or rhumb-line routing for individual segments. Set all segments to rhumb lines in one step.
Measure the distance between selected waypoints.
Undo the last manual edit or restore the original calculated route.
Review distances inside and outside ECA / DECA zones.
Review the initial, governing, and crossed load line zones. Seasonal zones account for the date and vessel length category.
Review EU ETS estimates for the full passage and individual legs, with a breakdown by port call.

Passage schedule — ETA and Preview
Set a departure date and time for a built route.
Calculate ETD, ETA, and steaming time for each leg and the full passage. Times are shown in local time and UTC.
Set speed, a weather factor, and time in port. Apply speed and weather settings to all legs in one step.
Use automatic time zones or enter an offset manually.
Move the departure time forward or back by an hour or a day using quick controls.
Use Preview to follow the vessel's calculated progress on the map. Scrub through the passage and adjust the scrubbing step.
See coordinates, distance travelled, total distance, current leg, local time, whether the vessel is underway or in port, and International Date Line crossings.

Map, coordinates, and measurements
Choose from several light and dark basemaps, including Chart, Dark, and Nauto.
Offline maps. Base maps for Chart, Dark, and Nauto are built in and available without an internet connection. More detailed tiles are cached as you browse online.
Jump to entered coordinates, fit the full route on screen, or return to the world view.
See the map scale and the total distance of the selected route.
Use Position at tap to see coordinates, the nearest port, distance to the route, and information from map layers at the selected position. Move the card around the screen as needed.
Save named positions and reuse them when planning a passage.
Measure distances across several points in nautical miles using either great-circle or rhumb-line distances.
Control city, country, and waypoint labels, as well as state borders and territorial waters.

Map layers — Layers
Environmental and regulatory areas: ECA / DECA, MARPOL, PSSA, INL, Areas to be Avoided, speed restriction areas, and Loadline Zones.
Traffic organisation: IMO traffic separation schemes, archipelagic sea lanes, ship reporting areas, canals, and straits.
Security and communications: piracy areas, JWC War Areas, NAVAREA boundaries, and NAVTEX stations.
Publication coverage: ADLL, ADRS, e-NP, Total Tide, Routeing Charts, Security Charts, Russian Sailing Directions, Lists of Lights, and nautical charts.
ADMIRALTY features: lights, aids to navigation, racons, AIS AtoN, ports, VTS, radio stations, and reporting points. Open a feature's details directly from the map.
Dedicated time zone and load line maps, a seaports layer, and layers for current ADC T&P and NTM T&P notices.

Navigational warnings — NautoShark
Retrieve current navigational warnings along a route using Get warnings.
Use the current Navi Pro route or import a route from a file.
Set the corridor to 5, 10, 25, or 50 nautical miles, or enter a custom distance of 1 to 500 nautical miles on either side of the route.
Display warnings as points, lines, and polygons on the map. They remain visible when the panel is collapsed.
Tap a warning on the map to read its text.
Generate a separate Warnings PDF for the selected corridor.
Export warnings for Furuno, JRC CSV, JRC UCH, JRC UCHM, Transas, Sperry, and SEAiq.
Bundle the ECDIS file and the warnings PDF into one ZIP archive.

ADMIRALTY Digital Publications — ADP
Browse and search port records, lights, aids to navigation, radio stations, VTS, and ship reporting systems.
Search by name, number, or record text. Filter by layer or search diagrams separately.
Open feature records with publication details, coordinates, text, and related diagrams where available.
Jump from a record to its map location or tap a feature on the map to open its record.
View diagrams full screen and swipe down to exit.
Check the installed week and available UKHO updates. The app selects the required packages and installs them in order.
Import previously downloaded packages, open the UKHO downloads page, or download the full ADP package for Windows.

Temporary and Preliminary Notices — ADC T&P and NTM T&P
ADC T&P uses ADMIRALTY Digital Catalogue data. Check for UKHO updates, install the catalogue, or import a downloaded file.
NTM T&P is built from ADMIRALTY Notices to Mariners. Check for and download updates, import PDF or JSON files, and rebuild the database from saved editions.
Search NTM T&P notices by notice number, area, subject, or chart number, or browse by geographical area.
Read notice text, affected chart numbers, and coordinates. Display notices with geographic data on the map.
In either section, filter notices within a corridor around the current or imported route, view the results on the map, and generate a separate PDF.
Export T&P notices as ECDIS user charts for Furuno 3.x, Furuno 5.x, JRC CSV, JRC UCH, JRC UCHM, Transas AIZ, Sperry, and SEAiq.

Saving, importing, and exporting routes — Files
Save passages to the in-app route library under a name of your choice. Manual edits and schedule settings are saved with the route.
Load, overwrite, or delete saved routes.
Preview and open a route file with its original waypoints, or join it to the start or end of a built passage.
Export routes directly to GPX, KML, CSV, TXT, RTZ, and RUX.
Export route formats for Furuno, JRC, Transas, Wärtsilä NACOS, Kongsberg, eGlobe, Raytheon Anschütz, Sperry Marine, SIMRAD, MaxSea, and other systems.
Share exported files through the standard Android share menu.

Passage PDF report
Choose which sections to include, such as the route map, time zone map, Loadline Map, leg tables, and waypoint tables.
Include a passage summary with distances, schedule, and ETA information when available.
Include ECA / DECA, Loadline Zones, and EU ETS sections.
Review area crossings and nautical publication coverage for each leg and for the full route.
Include ADC T&P and NTM T&P sections with a separate corridor width for each source.
Include an ADP publications summary and an appendix with available feature records and diagrams.
Generate the PDF in the background with a progress indicator and share it from the app when it's ready. Updates and exports run one at a time.

Settings and access
Choose a light, dark, or system theme and switch between Classic and Glass (Beta) interfaces.
Configure labels under icons, waypoint numbering, panel placement, and swipe gestures to expand or collapse the panel. On tablets 7″ and larger, the navigation bar fits in one row in landscape orientation.
Keep the screen on while planning, enable deletion confirmations, adjust how the position card behaves, and require confirmation before closing Preview.
View and clear the map cache.
Activate the app on your device using an email address. Pay by card, SBP, or SberPay via YooKassa, or use Telegram Stars.
After activation, open the app offline. When an internet connection is available, access is checked in the background. The payment screen lets you check access, change your email address, or reset an unfinished payment attempt.`,
      },
      impacatalogue: {
        description:
          "IMPA Finder — app for searching and managing products from the IMPA catalog. 50,000+ items, smart search, order cart and Excel export",
        detail:
          `Attention: After the free trial period, the app cannot be used without payment!

Full IMPA catalog
More than 50,000 marine supply items with IMPA codes
Hierarchical structure: sections → categories → subcategories
Detailed information on each item, with images

Smart search
Search by IMPA code (from 2 digits)
Search by description, category, or any text field
Automatic word reordering when there are no results
Instant results as you type
Search history

Order cart
Add items with one tap
Quantity control (+/-)
Comments on line items
Cart saved between sessions

Data export
Export the cart to Excel (.xlsx)
Export to CSV
Automatic column formatting
Save to the Downloads folder

Image viewing
Quality product photos
Full-screen view with zoom
Swipe between products

Adaptive themes
Light theme
Dark theme
AMOLED black theme (saves battery)

Convenient interface
Material Design 3
Infinite scroll without pagination
Card layout for products
Works completely offline`,
      },
      sire: {
        description:
          "SIRE 2.0 is a professional mobile app for maritime industry specialists. Full access to the SIRE 2.0 structure (Ship Inspection Report) with easy navigation, powerful search, favorites and notes",
        detail:
          `Attention: After the free trial period, the app cannot be used without payment!

SIRE 2.0 is a professional mobile app for maritime industry specialists. It provides full access to the SIRE 2.0 structure (Ship Inspection Report) with convenient navigation, powerful search, and a favorites and notes system.

Main features of the app:

Navigation through the SIRE 2.0 structure
Hierarchical navigation by chapters, subchapters, and questions. Full access to 12 SIRE 2.0 chapters, 74 subchapters, and more than 410 questions from the library. A convenient navigation system with breadcrumbs to track your location, the ability to view all questions in a chapter, and expandable sections.

Powerful search
Full-text search across all chapters, subchapters, and questions. Search history keeps the last 20 queries and gives quick access to them. Instant results with match highlighting, and filtering by category and priority.

Favorites
Add questions to favorites with one tap. The Favorites section gives quick access to important questions, with search and filtering by category. List management: add, remove, and clear all favorite questions.

Notes
Add personal notes to any question, and edit and view them right in the app. Delete a note with one tap. Export questions with notes to Excel, and search those notes for quick access.

Rank filter (Tagged Rank Filter)
Filter questions by rank, such as Chief Engineer, Master, and others, with multiple selection. Additional filtering by chapter, subsection type, category, and priority. Export the filtered questions to Excel, keeping the filter state.

Inspections database (Inspections Base)
A database of real inspections with observation records. View detailed information, with filtering by inspecting company, port, risk level, and category. Text search across the database, and export of the filtered data to Excel/PDF.

Observations screen
View the observations for a specific question. The details of each observation include the inspecting company, port, risk level, category, the subject and nature of the observation, plus cause analysis and corrective actions. Export a question's observations to Excel/PDF, and open them from the question card.

Export to Excel/PDF
Export all questions, favorites, questions with notes, or filtered data to Excel/PDF. Automatic file formatting includes colored headers, column widths, text wrapping, and borders. The export contains the full question information, including the English and Russian text, category, chapter, tags, ranks, and the user's notes.

Bilingual support
Switch the language on a question card, showing the Russian translation for the selected question.

Statistics and analytics
Database statistics: the total number of questions, chapters, subchapters, and inspection records. Analysis of how inspections are distributed by risk level and category, with percentages.

Modern interface
An interface in the Material Design 3 style, with animations and smooth transitions. An adaptive layout for different screen sizes, dark theme support, and color coding of priorities. A card interface with a scroll-to-top button and elements that hide automatically to improve the experience.

Backup system
Create and restore backups of favorites and notes as CSV.

Additional features
An About screen with a description, statistics, and contact information. Copy question text, keep state when navigating, restore the scroll position, and clear data. Works offline, without an internet connection.

The app is indispensable for preparing for inspections, studying the SIRE 2.0 requirements, and working with inspection databases.

The app is in English.`,
      },
      seacalculator: {
        description:
          "Professional mobile app for marine navigation calculations, designed for seafarers, captains and ship handlers",
        detail:
          `A professional mobile app for marine navigation calculations, made for seafarers, captains, and navigating officers.

Main features:

ETA calculator (Estimated Time of Arrival)
Arrival time from distance, speed, and time zones
Support for every world time zone (UTC-12 to UTC+14)
A table of different speeds and the matching ETAs
Automatic time-to-go (TTG — Time to Go)
ETA in local time (LT) and in GMT
An adjustable speed step for multiple calculations

Required speed calculator
The speed needed to arrive at a set time
The time available for the passage
Departure and arrival time zones
A precise calculation that includes the time difference between ports

Days between dates calculator
The number of days between two dates
The result in days, months, and years
A practical tool for planning voyages and contracts

Time between events calculator
The exact difference between two dates and times
The result in days, hours, and minutes
The total number of days, hours, and minutes
An additional display in years, months, and days

Fuel consumption calculator (Fuel Consumption)
Steaming time in days and hours from distance and speed
Total fuel used by the main engine (ME) and the auxiliary engine (AE)
A practical aid when planning bunkering

True wind calculator (True Wind)
True wind speed and direction from the ship's course and speed
Accurate allowance for apparent (relative) wind and the angle off the bow
A mark for the side the wind is on (port "P" / starboard "S")

Linear interpolation calculator (Linear Interpolation)
An immediate intermediate value from two known points
Suited to calibration, cargo, and hydrostatic tables

ASTM D4311 calculator (Volume Correction Factor)
The volume correction factor (VCF) for asphalt
Volume readings corrected for temperature
Conforms to ASTM D4311
Density at 15°C (range 0.8–1.1) and temperature from -25°C to 275°C

UTI calibration calculator
Zero correction (Zc) for UTI systems
Calibration from the sensor and thermometer readings
Measurements at cold and hot temperatures

Universal Unit Converter (Premium section)
Conversion for more than 10 physical categories (acceleration, area, density, temperature, time, torque, pressure, force, mass, flow rate, and others)
The unit you select is pinned first in the comparison list
A secure instant one-time unlock through the YooKassa payment gateway

Calculation history
Up to 50 recent calculations are saved
Filtering by calculation type (ETA, Speed, Dates, Time, Fuel, Wind, Interpolation, ASTM, UTI, Converter)
Sorting by time (newer/older)
Individual records can be deleted (safe deletion by unique ID)
A detailed view of the inputs and the results
Expandable records for easier reading

Convenient interface
An adaptive layout for phones
Light and dark themes
Entered data is saved automatically
Navigation through a dropdown menu instead of a large tab grid
Input validation with clear error messages
The system theme is detected automatically, with no flicker on startup`,
      },
      locodefinder: {
        description:
          "LOCODE Finder — mobile app for port search by UN/LOCODE. Search by code, port name and country, works offline",
        detail:
          `Supports search by port code, port name, and country. A convenient interface with two information buttons: general information about the app, and a detailed guide to using UN/LOCODE in AIS systems.

Main features
Smart port search by UN/LOCODE
Search by port name and country
A modern interface with a dark/light theme
Information on use in AIS systems
Fast offline operation`,
      },
      music_voice: {
        description:
          "Music Voice — offline voice control for music in your headphones. Recognition is built in and offline: audio never leaves the device, and the app has no internet permission",
        detail:
          `Music Voice — offline voice control for music in your headphones.

UI and logic
In Dart (Flutter). Media-session, microphone and notification access in Kotlin.

Voice commands
"next", "previous", "stop", "resume", "quieter", "louder"
"like" and "dislike" — the latter presses the player's own favorite button
Works with any player that exposes a media session

Recognition
Built in and offline: the Russian Vosk model ships inside the APK, audio never leaves the device
The app has no internet permission

Always listening
No push-to-talk and no assistant beep
The microphone is held by a foreground service with a notification, and a dead audio stream reconnects on its own

Trigger words
Every command's trigger words are editable, with a reset to defaults
English words work too: the model hears them as their Russian spelling ("next" → "некст")

Settings
Double "previous" for rewind
Take the headset microphone (lower quality)
Interface language — follow the phone, Russian or English
Tones for the "like" and "dislike" commands, switchable off in Settings

On screen
Microphone status and the last thing heard
"Now playing" with progress and buttons
Command history
A link to the author's other projects
Dark monochrome theme

Permissions
Microphone, notifications, Bluetooth headset and notification access
Notification access is only needed so Android hands over other apps' media sessions; the notifications themselves are never read

Download on Telegram for now
all in (arm64, armeabi-v7a, x86_64)
arm64
armeabi-v7a
x86_64

For reference
arm64 (arm64-v8a) is the modern 64-bit standard used by nearly every current smartphone
armeabi-v7a is the old 32-bit format for low-end and outdated phones
x86_64 is the 64-bit architecture for regular computers, servers, and emulators on Intel and AMD

The app is free.

A setup video is in the comments if something does not work.`,
      },
      converter: {
        description:
          "Fast unit converter: 22 measurement categories, instant calculation, Russian and English interface (contains ads)",
        detail:
          `Unit Converter is a universal, fast, and accurate tool for converting units of measurement for everyday use.

Forget complicated formulas and long searches online for the right coefficient. Our app brings together the tools for instant conversion of physical quantities, engineering values, and technical units in one stylish, lightweight, and intuitive interface.

Key advantages:

22 measurement categories
Convert any quantity, from the basics to specialized scientific and technical values.

Live calculation
Results update instantly as you type the numbers. There is no extra Calculate button.

Adaptive design
The layout adjusts to your phone's screen so that even the longest names in Russian are not cut off or overlapping.

Smart localization
Full Russian and English support. The app detects the device language and can also be switched instantly with a button in the header, without a restart.

Dark and light themes
The app is easy on the eyes and automatically follows your phone's system theme.

Smart usability
The last state is saved automatically (category, conversion direction, and the value you entered), with a one-tap clear button and smart autofocus.

Full list of supported categories
Length and distance: Meters, kilometers, decimeters, centimeters, millimeters, micrometers, nanometers, miles, yards, feet, inches, nautical miles, parsecs, and light-years.
Mass and weight: Kilograms, grams, milligrams, micrograms, tonnes, pounds, ounces, carats, stones, and grains.
Area: Square meters, kilometers, centimeters, millimeters, miles, yards, feet, inches, hectares, and acres.
Volume: Cubic meters, decimeters, centimeters, liters, milliliters, gallons (US and UK), quarts, pints, cups, fluid ounces, tablespoons, and teaspoons.
Volume (dry): Barrels, bushels, pecks, quarts, pints, and liters for bulk materials.
Speed: Kilometers per hour, meters per second, miles per hour, knots, the speed of sound (Mach), and others.
Time: Milliseconds, nanoseconds, seconds, minutes, hours, days, weeks, months, years, decades, centuries, and millennia.
Temperature: Celsius (°C), Fahrenheit (°F), kelvin (K), and Rankine (°R).
Pressure: Pascals, kilopascals, megapascals, bars, millibars, atmospheres, PSI (pounds per square inch), torrs, and millimeters and inches of mercury.
Energy and work: Joules, kilojoules, megajoules, calories, kilocalories, watt-hours, kilowatt-hours, BTU, electronvolts, and ergs.
Power: Watts, kilowatts, megawatts, horsepower, BTU per hour/minute/second, and calories per second.
Torque: Newton-meters, kilonewton-meters, meganewton-meters, dyne-centimeters, kilogram-force meters, pound-force feet, and others.
Acceleration: Meters per second squared, feet per second squared, gals, and standard gravity (g-force).
Angle: Degrees, radians, gradians, arcminutes, arcseconds, and full revolutions.
Data storage: Bits, bytes, kilobytes, megabytes, gigabytes, terabytes, petabytes, exabytes, and others.
Liquid/gas flow: Gallons, ounces, liters, cubic meters, yards, and feet across every time interval (second/minute/hour/day).
Density: Grams per cubic centimeter, kilograms per cubic meter, pounds per cubic foot, pounds per cubic inch, tonnes per cubic yard, and others.
Solution concentration: Moles, millimoles, and micromoles per cubic meter, per cubic decimeter, per liter, and per milliliter.
Amount of substance: Kilomoles, moles, millimoles, and micromoles.
Force: Newtons, kilonewtons, millinewtons, dynes, kilogram-force, gram-force, pound-force (lbf), and ounce-force (ozf).
Illuminance: Lux, foot-candles, meter-candles, and flame units.
Electricity: Amperes, milliamperes, volts, millivolts, ohms, watts, and kilowatts.`,
      },
      dreams: {
        description:
          "DreamScape — AI dream analysis, dream visualization, journal, gallery and sleep music (contains ads and paid content)",
      },
      tp_chart_master: {
        description:
          "Portable Windows app for building ECDIS user layers from ADMIRALTY T&P notices via ADC. For Transas, Furuno and JRC.",
      },
    },
  },
} as const;

export type TranslationKey = keyof (typeof translations)["ru"];
