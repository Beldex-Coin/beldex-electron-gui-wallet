export default {
  buttons: {
    // All button text is uppercased in the gui
    advanced: "Дополнительно",
    new: "Создать",
    addAddressBook: "Добавить в адресную книгу",
    addWallet: "Добавить кошелек",
    all: "Все",
    back: "Назад",
    browse: "Обзор",
    cancel: "Отмена",
    change: "Изменить",
    changePassword: "Изменить пароль",
    check: "Проверить",
    clear: "Очистить",
    clearAll: "Очистить все",
    close: "Закрыть",
    ok: "ОК",
    prev: "Назад",
    importWalletAction: "Импортировать кошелёк",
    restoreViewOnlyWallet: "Восстановить кошелёк только для просмотра",
    contacts: "Контакты",
    copy: "копировать",
    copyJson: "Копировать JSON",
    copyAddress: "Копировать адрес",
    copyData: "Копировать данные",
    copySignature: "Копировать подпись",
    createWallet: "Создать кошелек",
    decrypt: "Расшифровать",
    addRecord: "Добавить БНС",
    delete: "Удалить",
    done: "Готово",
    edit: "Редактировать",
    editNotes: "Редактировать примечания",
    enter: "Входить",
    export: "Экспорт",
    fromBlockheight: "Из Блокхайта",
    generate: "Сгенерировать",
    import: "Импорт",
    importWallet: "Импорт кошелька | Импорт кошельков",
    bns: "Служба имен BELDEX",
    next: "Далее",
    min: "Мин.",
    max: "Макс",
    paste: "Вставить",
    openWallet: "Открыть кошелек",
    purchase: "Покупка",
    receive: "Получить",
    registerMasterNode: "Зарегистрировать мастер-ноду",
    renew: "Продлить",
    rescan: "Повторно сканировать",
    restoreWallet: "Восстановить кошелек",
    refresh: "Обновить",
    save: "Сохранить",
    saveTxNotes: "Сохранить заметки",
    selectLocation: "Расположение",
    selectWalletFile: "Обзор",
    send: "Отправить",
    sendCoins: "Отправить монеты",
    masterNode: "Мастернода",
    settings: "Настройки",
    showQRCode: "Показать QR-код",
    showTxDetails: "Подробности транзакции",
    sign: "Знак",
    stake: "Стейк",
    sweepAll: "Списать все",
    unlock: "Разблокировать",
    update: "Обновлять",
    verify: "Проверять",
    viewOnExplorer: "Просмотреть в проводнике",
    copyId: "Копировать ID",
    copiedId: "ID скопирован",
    saveContact: "Сохранить контакт",
    add: "Добавлять",
    bnsUpdate: "Обновление БНС",
    bnsRenew: "БНС Продлить",
    downloadUpdate: "Загрузить обновление",
    later: "Позже",
    allowAccess: "Разрешить доступ",
    notNow: "Не сейчас",
    goToStake: "Перейти к стейкингу",
    clearForm: "Очистить всё",
    authorizeTransfer: "Авторизовать перевод",
    startOver: "Начать заново",
    generateProof: "Создать доказательство"
  },
  dialog: {
    updateAvailable: {
      title: "Доступно обновление",
      subtitle: "Beldex Electron Wallet",
      message:
        "Доступна {newVersion} Beldex Electron Wallet. Пожалуйста, обновите кошелёк с официального сайта Beldex.",
      newVersion: "новая версия",
      downloadLink: "Официальная ссылка для скачивания"
    },
    // Generic buttons
    buttons: {
      ok: "ОК",
      cancel: "Отмена",
      open: "Открыть"
    },

    // Dialogs
    banPeer: {
      title: "Забанить пира",
      peerDetailsTitle: "Данные пира",
      message:
        "Введите время, на которое нужно забанить пира (сек).\nПо-умолчанию 3600 = 1 час.",
      ok: "Забанить",
      description:
        "Введите время блокировки пира в секундах.\nПо умолчанию 3600 = 1 час (86400 = 24 часа)",
      targetIp: "Целевой IP:",
      lengthPlaceholder: "Введите продолжительность",
      minimum: "Минимум: 60с",
      invalid: "Введите не менее 60 секунд.",
      banAction: "Заблокировать пира"
    },
    copyAddress: {
      title: "Копировать адрес",
      message:
        "С этим адресом ассоциирован payment id.\nPayment id необходимо скопировать отдельно."
    },
    copyPrivateKeys: {
      // Copy {seedWords/viewKey/spendKey}
      title: "Скопировать: {type}",
      message:
        "Будьте внимательны, владелец приватных ключей может контролировать ваши средства.",
      seedWords: "Семя-фраза",
      viewKey: "Ключ Просмотра",
      spendKey: "Ключ Отправки"
    },
    confirmPurchase: {
      title: "Подтвердить покупку",
      message: "Проверьте запись BNS перед оплатой.",
      ok: "Подтвердить и оплатить"
    },
    deleteAddress: {
      title: "Удалить адрес",
      message: "Вы уверены, что хотите удалить этот адрес?",
      heading: "Удалить контакт",
      question: "Вы уверены, что хотите удалить {name} из контактов?"
    },
    discardEdit: {
      title: "Вы уверены?",
      message: "Вы уверены, что хотите отменить редактирование?",
      ok: "Продолжить",
      cancel: "Отменить",
      heading: "Отменить изменения?",
      question: "У вас есть несохраненные изменения для этого контакта.",
      keepEditing: "Продолжить редактирование"
    },
    showMasterNode: {
      title: "Показать главный узел",
      message: "Вы хотите продолжить?",
      masterNode: "Главный узел"
    },
    deleteWallet: {
      title: "Удалить кошелек",
      message: "Вы уверены, что хотите удалить текущий кошелек?",
      ok: "УДАЛИТЬ",
      heading: "Удалить кошелек",
      warning:
        "Это удалит файлы кошелька с этого компьютера. Вы сможете восстановить его только с помощью вашей seed-фразы восстановления.",
      confirm: "Удалить кошелек",
      deleting: "Удаление кошелька..."
    },
    exit: {
      title: "Выйти",
      message: "Вы уверены, что хотите выйти из кошелька?",
      ok: "Выйти из кошелька",
      heading: "Выйти из кошелька",
      question: "Вы уверены, что хотите выйти из кошелька?",
      confirm: "Выход"
    },
    keyImages: {
      title: "{type} ключевых образов",
      subtitle:
        "Экспортируйте образы ключей для кошелька только для просмотра или импортируйте их обратно.",
      message: "Вы уверены, что хотите произвести {type} ключевых образов?",
      export: "Экспорт",
      exportHint: "Записать образы ключей в файл",
      import: "Импорт",
      importHint: "Загрузить образы ключей из файла"
    },
    bnsUpdate: {
      title: "Обновить запись BNS",
      message: "Вы хотите обновить запись BNS?",
      ok: "Обновлять"
    },
    noPassword: {
      title: "Пароль не задан",
      message: "Вы уверены, что хотите создать кошелек без пароля?",
      ok: "Да"
    },
    password: {
      title: "Введите пароль своего кошелька",
      message: "Если вы не устанавливали пароль, просто нажмите «Enter» :)",
      heading: "Введите пароль кошелька",
      subtitle: "Введите пароль вашего кошелька, чтобы продолжить.",
      unlocking: "Разблокировка · {name}",
      placeholder: "Введите пароль",
      hint:
        "Просто нажмите «Разблокировать», если вы не устанавливали пароль для этого кошелька.",
      unlock: "Разблокировать",
      showPassword: "Показать пароль",
      hidePassword: "Скрыть пароль"
    },
    purchase: {
      title: "Название покупки",
      message: "Вы хотите приобрести это имя?",
      ok: "Покупка"
    },
    renew: {
      title: "Обновить имя",
      message: "Вы хотите обновить название?",
      ok: "Продлить"
    },
    registerMasterNode: {
      title: "Регистрация сервисной ноды",
      message: "Вы уверены, что хотите зарегистрировать сервисную ноду?",
      ok: "Зарегистрировать"
    },
    rescan: {
      title: "Пересканировать кошелек",
      message:
        "Внимание: Часть информации о предыдущих тразакциях\n(например, адрес получателя) будет потеряна.",
      ok: "ПЕРЕСКАНИРОВАТЬ"
    },
    restart: {
      title: "ПЕРЕЗАГРУЗИТЬ",
      message: "Изменения требуют перезагрузки. Выполнить сейчас?",
      ok: "Перезапустить кошелек",
      heading: "Перезапустить кошелек",
      confirm: "Перезапустить"
    },
    showPrivateKeys: {
      title: "Показать закрытые ключи",
      message: "Вы уверены, что хотите посмотреть приватные ключи?",
      ok: "Показать ключи",
      subtitle: "Введите пароль кошелька, чтобы показать ключи."
    },
    stake: {
      title: "Стейк",
      message: "Вы уверены, что хотите начать стейк ноды?",
      ok: "Стейк"
    },
    sweepAll: {
      title: "Перевести все средства",
      message: "Вы хотите перевести все средства?",
      ok: "Перевести все средства"
    },
    sweepAllWarning: {
      title: "Предупреждение: объединение всех средств (sweep all)",
      message:
        "Вы собираетесь объединить все свои неиспользованные средства, отправив транзакцию самому себе. На время обработки ваш баланс может отображаться как 0; через 10 блоков средства станут доступны, и вы сможете снова использовать их для стейкинга.",
      ok: "Продолжить"
    },
    switchWallet: {
      title: "Сменить кошелек",
      closeMessage: "Вы уверены, что хотите закрыть текущий кошелек?",
      restartWalletMessage:
        "Вы уверены, что хотите закрыть и перезапустить кошелек?",
      restartMessage:
        "Запущен RPC кошелька.\nЕсли вы хотите переключить кошельки, перезапустите приложение. \nПрогресс синхронизации будет потерян и вам придется пересканировать блокчейн."
    },
    transactionDetails: {
      title: "Детали транзакции",
      subtitle: "Необработанные данные, полученные от кошелька",
      ok: "Закрыть"
    },
    transfer: {
      title: "Перевод",
      message: "Вы уверены, что хотите отправить эту транзакцию?",
      ok: "Отправить"
    },
    confirmTransaction: {
      title: "Подтвердить отправку",
      subtitle: "Проверьте перевод перед его отправкой в сеть.",
      sendTo: "Отправить",
      priority: "Приоритет"
    },
    confirmUpdate: {
      title: "Подтвердить обновление",
      ok: "Обновить"
    },
    confirmRenew: {
      title: "Подтвердить обновление",
      ok: "Обновить"
    },
    unlockConfirm: {
      title: "Подтвердить разблокировку",
      ok: "РАЗБЛОКИРОВАТЬ"
    },
    unlockMasterNode: {
      title: "Разблокировать сервисную ноду",
      confirmTitle: "Подтверждение разблокировки",
      message: "Вы уверены, что хотите разблокировать сервисную ноду?",
      ok: "Разблокировать"
    },
    unlockMasterNodeWarning: {
      title: "Предупреждение о разблокировке главного узла",
      message:
        "Разблокировка частичной доли в узле также приведет к снятию стейкинга с других участников. Если вы размещаете средства в общем узле, лучше всего сообщить об этом оператору и другим участникам.",
      ok: "Продолжить"
    },
    update: {
      availableTitle: "Доступно обновление Beldex Electron Wallet",
      readyMessage: "Вышла новая версия Beldex Electron Wallet.",
      readyDetail:
        "Нажмите «Перезапустить кошелек» (Restart Wallet), чтобы применить обновление.",
      versionMessage: "Доступна версия Beldex Electron Wallet v{version}.",
      manualDetail:
        "Для данного формата пакета автоматические обновления не поддерживаются. Пожалуйста, скачайте и установите последнюю версию вручную.",
      failedTitle: "Не удалось обновить",
      failedMessage:
        "Обновление Beldex Electron Wallet не удалось, однако доступна новая версия. Пожалуйста, перейдите на сайт https://beldex.io/ и установите новую версию вручную."
    },
    startupError: {
      title: "Ошибка при запуске",
      message: "Beldex Wallet уже запущен, либо порт {port} занят."
    },
    savePng: {
      title: "Сохранить образ в файл"
    },
    saveCsvReport: {
      title: "Сохранить отчет в формате CSV",
      filterName: "CSV (разделитель — запятая)"
    },
    folderBlocked: {
      title: "Папка кошелька заблокирована Windows",
      message:
        "Beldex Wallet требуется разрешение для настройки папки кошелька.",
      detail:
        "Нажмите «Разрешить доступ» (Allow access), чтобы продолжить. Windows может запросить подтверждение от имени администратора."
    },
    signature: {
      title: "Подпись",
      message:
        "Скопируйте ниже данные, подписанные приватным ключом вашего основного адреса"
    }
  },
  fieldLabels: {
    // Field labels are also all uppercased
    address: "Адрес",
    recipientAddress: "Адрес получателя",
    amount: "Сумма",
    bchatIdTitle: "Идентификатор BChat",
    ethAddress: "Адрес ETH",
    daemon: "Демон:",
    refundWalletAddress: "Адрес кошелька для возврата",
    fullWallet: "Полный кошелёк",
    liteWallet: "Облегчённый кошелёк",
    passwordLabel: "Пароль",
    confirmPasswordLabel: "Подтвердите пароль",
    belnetId: "Идентификатор Белнета",
    eth: "ЭТХ",
    backupOwner: "Владелец резервной копии",
    confirmPassword: "Подтвердить пароль (необязательно)",
    daemonLogLevel: "Уровень логирования демона",
    daemonP2pPort: "Порт Daemon P2P",
    dataStoragePath: "Хранилище данных",
    decryptRecord: "Добавить запись",
    expirationHeight: " Высота истечения срока действия",
    data: "Данные",
    filter: "Фильтр",
    startDate: "Дата начала",
    endDate: "Дата окончания",
    filterTransactionType: "ТИП ТРАНЗАКЦИИ",
    transactionType: "Тип транзакции",
    internalWalletPort: "Порт внутреннего кошелька",
    keyImages: {
      exportDirectory: "Директория для экспорта образов ключей (Key Images)",
      importFile: "Файл для импорта образов ключей (Key Images)"
    },
    limitDownloadRate: "Ограничение скорости загрузки",
    limitUploadRate: "Ограничение скорости отдачи",
    bnsType: "ТИП ЗАПИСИ BNS",
    localDaemonIP: "IP-адрес локального демона",
    localDaemonPort: "Порт локального демона",
    belnetFullAddress: "ПОЛНЫЙ АДРЕС БЕЛНЕТА",
    maxIncomingPeers: "Макс. число входящих соединений",
    maxOutgoingPeers: "Макс. число исходящих соединений",
    message: "Сообщение",
    mnemonicSeed: "Мнемоническая фраза для восстановления",
    name: "Имя",
    nameHash: "Хэш имени",
    newWalletName: "Название кошелька",
    notes: "Заметки",
    addressBookNotes: "Примечания к адресной книге",
    optional: "необязательно",
    owner: "Владелец",
    password: "Пароль (необязательно)",
    paymentId: "ИДЕНТИФИКАТОР ПЛАТЕЖА",
    priority: "Приоритет",
    remoteNodeHost: "Хост удаленной ноды",
    remoteNodePort: "Порт удаленной ноды",
    restoreFromBlockHeight: "Восстановление с указанной высоты блока",
    restoreFromDate: "Восстановление с указанной даты",
    seedLanguage: "Семенной язык",
    masterNodeCommand: "Команда для мастер-ноды",
    masterNodeKey: "Ключ мастерноды",
    bchatId: "БЧАТ-идентификатор",
    signature: "Подпись",
    totalBalance: "Итоговый баланс",
    transactionId: "ID транзакции",
    to: "К",
    walletFile: "Файл кошелька",
    walletLogLevel: "Уровень логирования кошелька",
    walletName: "Имя кошелька",
    walletRPCPort: "RPC-порт кошелька",
    walletStoragePath: "Хранилище кошелька",
    confirmNewPassword: "Подтвердите Новый Пароль",
    newPassword: "Новый Пароль",
    oldPassword: "Старый Пароль",
    rescanFullBlockchain: "Пересканировать весь блокчейн",
    rescanSpentOutputs: "Пересканировать потраченные выходы",
    transactionNotes: "Заметки Транзакции",
    chooseNetwork: "Выберите сеть",
    network: "Сеть",
    OwnerWalletaddress: "Адрес кошелька владельца",
    backupOwnerWalletAddress: "Адрес кошелька владельца резервной копии",
    updateOwner: "Обновить владельца",
    updateValues: "Обновить значения",
    updateHeight: "Обновить высоту",
    walletAddress: "Адрес кошелька",
    privateViewkey: "Приватный ключ просмотра",
    privateSpendkey: "Приватный ключ расходования",
    year: "Год",
    memo: "Примечание (Memo)",
    values: "Значения",
    recipientAddressBns: "Адрес получателя / имя BNS"
  },
  footer: {
    offline: "Пожалуйста, подключитесь к интернету",
    ready: "Синхронизировано",
    scanning: "Сканирование",
    status: "Статус",
    syncing: "Синхронизация",
    remote: "Удаленная нода",
    wallet: "Кошелек",
    updateRequired: "ТРЕБУЕТСЯ ОБНОВЛЕНИЕ"
  },
  menuItems: {
    about: "Информация",
    changePassword: "Сменить пароль",
    copyAddress: "Копировать адрес",
    copySeed: "Копировать семя",
    copyBackupOwner: "Копировать владельца резервной копии",
    copyBelnetAddress: "Скопировать адрес Belnet",
    copyBelnetName: "Скопировать имя бельнет",
    copyName: "Копировать имя",
    copyWalletName: "Копировать название кошелька",
    copyOwner: "Копировать владельца",
    copyQR: "Копировать QR код",
    copySeedWords: "Копировать Семя-фразу",
    copySpendKey: "Копировать Ключ Отправки",
    copyMasterNodeKey: "Скопировать ключ мастерноды",
    copyTransactionId: "Копировать ID транзакции",
    copyViewKey: "Копировать Ключ Просмотра",
    createNewWallet: "Создать новый кошелек",
    deleteContact: "Удалить контакт",
    deleteWallet: "Удалить кошелек",
    exit: "Выход из кошелька",
    importOldGUIWallet: "Импортировать кошельки из старого GUI",
    manageKeyImages: "Ключевые образы (key images)",
    openWallet: "Открыть кошелек",
    rescanWallet: "Пересканировать кошелек",
    restoreWalletFile: "Восстановить кошелек из файла",
    restoreWalletSeed: "Восстановить кошелек из Семя-фразы",
    saveQR: "Сохранить QR код в файл",
    sendToThisAddress: "Отправить на этот адрес",
    settings: "Настройки",
    showDetails: "Показать подробности",
    showPrivateKeys: "Показать приватные ключи",
    showQRCode: "Показать QR Код",
    switchWallet: "Переключить Кошелек",
    viewOnExplorer: "Посмотреть в обозревателе блокчейна",
    favourite: "Любимый",
    appMenu: {
      view: "Просмотр",
      learnMore: "Подробнее"
    },
    walletMenuTitle: "Кошелек",
    copyBchatId: "Скопировать bchat ID"
  },
  notification: {
    positive: {
      addressCopied: "Адрес скопирован в буфере",
      subaddressCreated: "Субадрес создан",
      paymentReceived: "Платёж получен",
      linkCopied: "Ссылка скопирована в буфер обмена",
      backupOwnerCopied: "Резервный владелец скопирован в буфер обмена",
      bannedPeer: "{host} забанен до {time}",
      copied: "{item} скопирован в буфер",
      inputHashCopied: "Хеш входных данных скопирован!",
      outputHashCopied: "Хеш выходных данных скопирован!",
      transactionIdCopied: "ID транзакции скопирован!",
      recipientAddressCopied: "Адрес получателя скопирован!",
      refundAddressCopied: "Адрес возврата скопирован!",
      decryptedBNSRecord:
        "Registro BNS descriptografado com sucesso para {name}",
      itemSaved: "{item} сохранен в {filename}",
      keyImages: {
        exported: "Ключевые образы экспортированы в {filename}",
        imported: "Ключевые образы импортированы"
      },
      bnsRecordUpdated: "Запись BNS успешно обновлена",
      belnetAddressCopied: "Полный адрес Belnet скопирован",
      belnetNameCopied: "Название Белнет скопировано",
      passwordUpdated: "Пароль обновлен",
      namePurchased: "Имя успешно куплено",
      nameRenewed: "Имя успешно продлено",
      nameCopied: "Имя скопировано в буфер обмена",
      ownerCopied: "Владелец скопировал текст в буфер обмена",
      qrCopied: "QR код скопирован в буфер",
      registerMasterNodeSuccess: "Сервисная нода успешно зарегистрирована",
      sendSuccess: "Транзакция успешно отправлена",
      masterNodeInfoFilled: "Ключ мастерноды и минимальная сумма заполнены",
      bchatIdCopied: "Идентификатор Bchat скопирован в буфер обмена",
      signatureCopied: "Подпись скопирована в буфер обмена",
      signatureVerified: "Подпись проверена",
      stakeSuccess: "Стейк успешно начат",
      transactionNotesSaved: "Заметка о транзакции сохранена",
      paymentReceivedAmount: "Вы получили {amount} BDX"
    },
    errors: {
      banningPeer: "Ошибка бана пира",
      subaddressCreateFailed: "Не удалось создать субадрес",
      fillInputs: "Пожалуйста, заполните все поля",
      swapNoSubAccount:
        "Сейчас нет доступных субаккаунтов. Пожалуйста, попробуйте позже.",
      swapCreateFailed:
        "Не удалось создать обмен. Пожалуйста, попробуйте ещё раз.",
      swapProviderUnavailable:
        "Сервис обмена временно недоступен. Пожалуйста, попробуйте позже.",
      addressAlreadyExists: "Этот адрес уже существует!",
      pleaseEnterName: "Пожалуйста, введите имя",
      cannotAccessRemoteNode:
        "Не удалось подключиться к удаленной ноде, пожалуйста выберите другую ноду",
      changingPassword: "Ошибка смены пароля",
      copyWalletFail: "Не удалось скопировать кошелек",
      copyingPrivateKeys: "Не удалось скопировать приватные ключи",
      dataPathNotFound: "Папка хранилища данных не найдена",
      dataPathCreateFailed: "Не удалось создать папку хранилища данных",
      differentNetType: "Удаленная нода использует другой тип сети (nettype)",
      enterSeedWords: "Введите Семя-фразу",
      enterTransactionId: "Введите идентификатор транзакции",
      invalidTransactionId: "Неверный формат идентификатора транзакции",
      enterTransactionProof: "Введите подтверждение транзакции",
      enterWalletName: "Введите имя кошелька",
      enterName: "Введите имя",
      enterNameCorrectly: "Пожалуйста, введите корректное имя.",
      invalidBchatIdInput: "Недействительный идентификатор BChat",
      errorSavingItem: "Ошибка сохранения {item}",
      failedMasterNodeUnlock: "Не удалось разблокировать сервисную ноду",
      failedToSetLanguage: "Не удалось переключить язык: {lang}",
      failedWalletImport: "Не удалось импортировать кошелек",
      failedWalletOpen: "Не удалось открыть кошелек. Попробуйте еще раз.",
      failedWalletRead: "Не удалось прочитать кошельки",
      failedWalletRestore:
        "Не удалось восстановить кошелек. Пожалуйста, попробуйте снова.",
      failedWalletCreation:
        "Не удалось создать кошелек. Пожалуйста, попробуйте снова.",
      internalError: "Внутренняя ошибка",
      invalidAddress: "Адрес не верен",
      contactsWaitForSync:
        "Контакты можно сохранять после завершения синхронизации кошелька.",
      invalidAmount: "Сумма не верна",
      invalidBackupOwner: "Адрес резервного владельца недействителен",
      invalidNameLength: "Неверная длина имени",
      invalidNameFormat:
        "Имя может содержать только буквенно-цифровые символы и дефисы",
      invalidNameHypenNotAllowed:
        "Имя может начинаться или заканчиваться только буквенно-цифровыми символами или символом подчеркивания",
      invalidOldPassword: "Старый пароль не верен",
      invalidOwner: "Адрес владельца недействителен",
      invalidPassword: "Неверный пароль",
      invalidPaymentId: "Payment id не верен",
      invalidPrivateViewKey: "Неверный приватный ключ просмотра",
      invalidPublicAddress: "Неверный публичный адрес",
      invalidRestoreDate: "Неверная дата восстановления",
      invalidRestoreHeight: "Неверная высота блока восстановления",
      invalidSeedLength:
        "Некорректная сид-фраза: она должна состоять из 24 или 25 слов",
      invalidMasterNodeCommand:
        "Пожалуйста введите команду регистрации сервисной ноды",
      masterNodeCommandWrongDaemon:
        "Подготовьте эту команду в демоне, используя {prepareCommand}. Ее необходимо выполнить в том демоне, который будет выступать в качестве мастер-ноды.",
      invalidMasterNodeKey: "Ключ сервисной ноды указан неверно",
      invalidBchatId: "Идентификатор Bchat недействителен",
      invalidBelnetId: "Недействительный идентификатор Belnet",
      invalidEthAddress: "Недействительный адрес Ethereum",
      enterValidAddress: "Пожалуйста, введите действительный адрес",
      swapForbidden:
        "SwapSpace не может обработать этот обмен для вашего региона или адреса.",
      swapNoOffers: "Предложения по данной паре и сумме отсутствуют.",
      swapRateExpired:
        "Срок действия фиксированного курса истек. Пожалуйста, запросите новое предложение.",
      invalidSignature: "Неверная подпись",
      invalidWalletPath: "Неверный путь к кошельку",
      keyImages: {
        exporting: "Ошибка экспорта ключевых образов",
        reading: "Ошибка чтения ключевых образов",
        importing: "Ошибка импорта ключевых образов",
        notSyncedFarEnough:
          "Этот кошелёк ещё недостаточно синхронизирован, чтобы соответствовать экспортированным ключевым образам. Дождитесь завершения синхронизации и повторите попытку импорта."
      },
      negativeAmount: "Сумма не может быть отрицательной",
      newPasswordNoMatch: "Новые пароли не совпадают",
      newPasswordSame:
        "Нельзя использовать старый пароль. Установите другой пароль",
      passwordFieldEmpty: "Пожалуйста введите ваш пароль",
      notEnoughBalance: "Разблокированный баланс недостаточен",
      passwordNoMatch: "Пароли не совпадают",
      remoteCannotBeReached: "Не удалось связаться с удаленным демоном",
      selectWalletFile: "Выберите файл кошелька",
      unknownError: "Произошла неизвестная ошибка",
      walletAlreadyExists: "Кошелек с таким именем уже существует",
      walletPathNotFound: "Путь к хранилищу данных кошелька не найден",
      walletPathCreateFailed:
        "Не удалось создать путь к хранилищу данных кошелька",
      zeroAmount: "Сумма должна быть больше нуля",
      greaterHeight: "Введенное значение больше текущей высоты блока",
      walletRpcNotFound:
        "Не удалось найти RPC-интерфейс Beldex Wallet. Убедитесь, что ваш антивирус не удалил его.",
      walletRpcStartFailed: "Не удалось запустить RPC-интерфейс кошелька",
      walletRpcExited:
        "Процесс RPC-интерфейса кошелька завершился с кодом {code}",
      walletRpcStartTimeout:
        "Истекло время ожидания при запуске RPC-интерфейса кошелька",
      walletRpcPortInUse:
        "Порт {port}, используемый RPC-интерфейсом кошелька, занят",
      walletRpcConnectFailed:
        "Не удалось подключиться к RPC-интерфейсу кошелька",
      cannotConnectWalletRpc: "Не удается подключиться к wallet-rpc",
      relayTransactionFailed: "Не удалось передать транзакцию",
      invalidRelayResponse:
        "Неверный формат ответного сообщения от RPC-метода relay_tx",
      incorrectRpcResult: "Некорректный результат вызова RPC-метода {endpoint}",
      bnsNameAlreadyRegistered:
        "Невозможно приобрести имя BNS, которое уже зарегистрировано",
      transactionTooBigSweep:
        "Транзакция слишком велика; пожалуйста, выполните операцию sweep_all в разделе [masternode -> stakings]",
      cannotConnectDaemonRpc: "Не удается подключиться к daemon-rpc",
      daemonBindLocalOnly:
        "Локальный RPC-интерфейс демона должен быть привязан только к адресу 127.0.0.1.",
      daemonStartFailed: "Не удалось запустить локальный демон",
      daemonExited: "Процесс локального демона завершился с кодом {code}",
      daemonStartTimeout:
        "Истекло время ожидания при запуске локального демона",
      daemonLocalConnectFailed: "Не удалось подключиться к локальному демону",
      daemonPortInUse: "Порт {port}, используемый локальным демоном, занят",
      daemonRemoteConnectFailed: "Не удалось подключиться к удаленному демону",
      swapExpectedAmount: "{error}. Ожидается: {amount}",
      bnsSameOwnerAddress: "Тот же адрес владельца",
      bnsSameWalletAddress: "Тот же адрес кошелька",
      bnsSameBchatId: "Тот же BChat ID",
      bnsSameBelnetId: "Тот же Belnet ID",
      bnsSameEthAddress: "Тот же ETH-адрес",
      decryptBNSRecord:
        "Указанная запись BNS не существует или не принадлежит этому кошельку"
    },
    warnings: {
      retryingBackend: "Повторная попытка подключения к серверной части...",
      privateKeysAfterSync:
        "Приватные ключи можно будет показать после завершения синхронизации кошелька.",
      noKeyImageExport: "Не найдено ключевых образов для экспорта",
      usingLocalNode:
        "Не удалось подключиться к удаленной ноде, переключаемся на локальную ноду",
      localNodeFailedUsingRemote:
        "Не удалось запустить локальную ноду, используется удаленная нода",
      usingRemoteNode: "Не найден файл beldexd, используется удаленная нода",
      warningPrefix: "Предупреждение: {message}",
      retryingRemoteNode:
        "Все еще пытаемся подключиться к удаленному узлу (попытка {attempt} из {total})..."
    }
  },
  placeholders: {
    enterAmount: "Пожалуйста, введите сумму",
    additionalNotes: "Дополнительные заметки",
    addNotesOptional: "Добавьте примечания (необязательно)",
    addPrivateNote: "Добавьте личную заметку - Её видите только вы",
    addressBookName: "Имя для этого адреса",
    addressOfSigner: "Публичный адрес кошелька подписавшего",
    beldexAddress: "Введите адрес Beldex или имя в формате .bdx",
    dataToSign:
      "Данные, которые вы хотите подписать закрытым ключом вашего основного адреса",
    filterTx: "Поиск по ID, имени, адресу или сумме",
    hexCharacters: "Шестнадцатеричных символов: {count}",
    bnsName: "Название, которое можно приобрести через Beldex Name Service",
    bnsOwner: "Адрес кошелька владельца",
    bnsBackupOwner: "Адрес кошелька резервного владельца",
    bnsDecryptName: "Имя BNS, которое принадлежит вам.",
    belnetFullAddress:
      "Полный адрес Belnet для сопоставления имени BNS (без расширения .bdx)",
    enterName: "Введите имя",
    enterRecipientAddress: "Введите адрес получателя {coin}",
    enterRefundAddress: "Введите адрес {coin} для возврата",
    enterAddress: "Введите адрес",
    enteroldPassword: "Введите старый пароль",
    enterNewPassword: "Введите новый пароль",
    createWalletPassword: "Введите новый пароль",
    reEnterPassword: "Введите новый пароль еще раз",
    mnemonicSeed: "Введите вашу мнемоническую фразу для восстановления",
    restoreSeed: "Введите вашу фразу восстановления из 25 слов",
    pasteTransactionId: "Вставить идентификатор транзакции",
    pasteTransactionProof: "Вставить подтверждение транзакции",
    proveOptionalMessage:
      "Необязательное сообщение, против которого подписывается подпись",
    recipientWalletAddress: "Адрес кошелька получателя",
    selectAFile: "Выберите файл",
    bchatId: "Идентификатор Bchat для привязки к службе имен Beldex",
    signature: "Подпись для проверки",
    unsignedData:
      "Данные, как они должны выглядеть до того, как они были подписаны",
    transactionNotes: "Дополнительные заметки для приосединения к транзакции",
    walletName: "Введите название кошелька",
    hexKey: "64-символьный hex-ключ",
    walletPassword: "Введите пароль",
    reEnterWalletPassword: "Повторно введите пароль",
    enterEthAddress: "Введите свой ETH-адрес",
    enterBelnetId: "Введите свой идентификационный номер Belnet.",
    enterBchatId: "Введите свой BChat ID",
    enterWalletAddress: "Введите адрес вашего кошелька",
    pasteSignature: "Вставить подпись",
    searchCoins: "Поиск монет",
    signerAddress: "Адрес подписанта",
    dataThatWasSigned: "Подписанные данные",
    searchContacts: "Поиск контактов",
    bnsOwnerShort: "Адрес кошелька владельца",
    bnsBackupOwnerShort: "Адрес владельца резервной копии",
    bnsValueBchat: "Введите значение BChat ID",
    bnsValueBelnet: "Введите значение Belnet ID",
    bnsValueAddress: "Введите значение адреса",
    bnsValueEth: "Введите значение ETH"
  },
  strings: {
    csvReport: "CSV-отчёт",
    transactionNotesHint:
      "Заметки сохраняются для уточнения деталей транзакции. Вы можете изменить их, нажав «Редактировать заметку».",
    durationYear: "{count} год",
    durationYears: "{count} лет",
    changePasswordHint:
      "Используйте не менее 8 символов. Этот пароль понадобится для открытия кошелька.",
    addAddressBookEntry: "Добавить запись в адресную книгу",
    addContact: "Добавить контакт",
    contactsStoredNote:
      "Контакты хранятся только на этом устройстве внутри зашифрованного файла кошелька.",
    addressBookDetails: "Детальные данные адресной книги",
    addressBookIsEmpty: "Адресная книга пуста",
    noContactsYet: "Контактов пока нет",
    noContactsYetDisc:
      "Сохраняйте адреса, на которые часто отправляете BDX, чтобы повторять переводы одним нажатием.",
    walletSyncingTitle: "Кошелёк синхронизируется",
    unusedAddressesSyncingDisc:
      "Неиспользуемые субадреса появятся здесь после полной синхронизации кошелька.",
    addresses: {
      myPrimaryAddress: "Мой основной адрес",
      myUnusedAddresses: "Неиспользованный адрес",
      myUsedAddresses: "Использованные адреса",
      primaryAddress: "Основной адрес",
      // primaryAddress: "Основной адрес",
      subAddress: "Суб-адрес",
      subAddressIndex: "Индекс {index}",
      primaryAccount: "Основная учетная запись",
      scanToSend: "Отсканируйте, чтобы отправить BDX на этот кошелёк"
    },
    advancedOptions: "Дополнительные настройки",
    awaitingConfirmation: "Ожидание подтверждения",
    bannedPeers: {
      title: "Забаненные пиры (баны будут сняты при перезагрузке кошелька)",
      bannedUntil: "Забанено до {time}"
    },
    blockHeight: "Высота блока",
    ringSize: "Размер кольца",
    height: "Высота",
    cannotSign:
      "Подписать документ с помощью кошелька, предназначенного только для просмотра, невозможно.",
    checkTransaction: {
      description:
        "Убедитесь, что средства были переведены на указанный адрес, предоставив идентификатор транзакции, адрес получателя, сообщение, использованное для подписи, и подпись.\nДля подтверждения расходования средств адрес получателя указывать не нужно.",
      infoTitles: {
        confirmations: "Подтверждения",
        inPool: "В пуле",
        validTransaction: "Корректная транзакция",
        received: "Полученная сумма"
      },
      validTransaction: {
        no: "НЕТ",
        yes: "ДА"
      }
    },
    closing: "Закрытие",
    connectingToBackend: "Подключение...",
    contribution: "Вклад",
    contributor: "Автор",
    daemon: {
      local: {
        title: "Только Локальная Нода",
        description:
          "Полная безопасность, кошелек загрузит весь блокчейн. Вы не сможете совершать платежи до завершения синхронизации."
      },
      localRemote: {
        title: "Локальный режим + только удаленная нода (daemon)",
        description:
          "Начните рабоать с кошельком быстрее, используя эту опцию (по-умолчанию). Кошелек загрузит весь блокчейн, но до окончания синхронизации будет использовать удаленную ноду."
      },
      remote: {
        title: "Только Удаленная Нода",
        description:
          "Меньшая безопасность, кошелек подключится к удаленной ноде для проведения всех транзакций."
      }
    },
    destinationUnknown: "Назначение Неизвестно",
    editAddressBookEntry: "Редактировать запись адресной книги",
    expirationHeight: "Высота выдоха",
    encryptedBchatValue: "Зашифрованное значение Bchat",
    encryptedBelnetValue: "Зашифрованное значение Belnet",
    encryptedWalletValue: "Зашифрованное значение кошелька",
    encryptedEthAddrValue: "Зашифрованный адрес ETH",
    bns: {
      nextExpiryHeight: "Высота {height}",
      noNamesYet: "Пока нет имён BNS",
      noNamesHint:
        "Имена, приобретённые с помощью этого кошелька, появятся здесь.",
      buyAName: "Купить имя",
      bchatID: "Идентификатор Бчата",
      belnetName1Year: "Бельнет Имя 1 год",
      belnetNameXYears: "Бельнет Имя {years} лет",
      prices: "Цены :",
      note: "Примечание",
      bnsRegistration: "Название BNS для регистрации",
      ownerNotes:
        "Укажите текущий адрес (оставьте поле пустым, если используется тот же кошелек) или укажите адрес, если используется другой кошелек.",
      ethNotes: "Наш ETH-адрес совместим со всеми цепочками EVM.",
      records: "БНС отчеты",
      addRecord: "Добавить запись",
      fetchNewRecord: "Получение записи BNS из сети...",
      updateOwnerHint: "Передать имя новому владельцу или резервному владельцу",
      updateValuesHint: "Изменить значение BChat, Belnet, адреса или ETH",
      duration: "Продолжительность"
    },
    bnsPurchaseDescription:
      "Приобретите или обновите запись в BNS. Если вы приобретаете имя, может потребоваться одна-две минуты, чтобы оно появилось в списке.",
    bnsDescription:
      "Здесь отображаются все имена BNS, принадлежащие этому кошельку. При расшифровке записи, которой вы владеете, будут показаны имя и значение этой BNS-записи.",
    bnsUpdateDescription:
      "Вы можете изменить либо владельца, либо параметры, но не то и другое одновременно. Чтобы изменить и то, и другое, сначала обновите параметры, а затем передайте право собственности.",
    loadingSettings: "Загрузка настроек",
    oxenBalance: "Баланс",
    belnetNameDescription:
      "Приобретите или обновите имя на Belnet. После покупки имени может потребоваться минута-две, чтобы оно появилось в списке. Для получения дополнительной информации о Belnet посетите: ",
    oxenUnlockedBalance: "Разблокированый баланс",
    oxenUnlockedShort: "Разблокировано",
    me: "Мне",
    noTransactionsFound: "Транзакций пока нет!",
    notes: "Заметки",
    numberOfUnspentOutputs: "Количество непотраченных выходов",
    operator: "Оператор",
    paymentID: "Идентификатор платежа",
    peerList: "Список пиров",
    peersConnected: "{count} Подключено",
    peerStateSynced: "Синхронизировано",
    peerStateSynchronizing: "Синхронизация",
    peerStateConnecting: "Подключение",
    proveTransactionDescription:
      "Создайте подтверждение входящего или исходящего платежа, указав идентификатор транзакции (ID), адрес получателя и (по желанию) сообщение. Для исходящих платежей создается «подтверждение расхода» (spend proof), которое доказывает, что транзакция была совершена вами; в этом случае указывать адрес получателя не требуется.",
    priorityOptions: {
      automatic: "Автоматически",
      slow: "Медленно",
      normal: "Нормально",
      fast: "Быстро",
      fastest: "Очень быстро",
      flash: "вспышка"
    },
    readingWalletList: "Загрузка кошельков",
    recentIncomingTransactionsToAddress:
      "Недавние входящие транзакции на этот адрес",
    recentTransactionsWithAddress: "Недавние транзакции",
    rescanModalDescription:
      "Выберите полное повторное сканирование (rescan) или сканирование только потраченных выходов (spent outputs).",
    saveSeedWarning:
      "Пожалуйста, скопируйте фразу и храните ее в безопасном месте!",
    saveToAddressBook: "Сохранить в адресной книге",
    keysAvailableAfterSync:
      "Будет доступно после завершения синхронизации кошелька.",
    seedWords: "Мнемоническая фраза для восстановления",
    walletCreated: "Кошелек создан",
    selectLanguage: "Выберите язык",
    masterNodeContributionDescription:
      "Внесите BDX в мастерноду и получайте часть вознаграждений. Введите ключ мастерноды, предоставленный ее оператором.",
    masterNodeRegistrationDescription:
      "Введите команду {registerCommand}, сформированную демоном, который регистрируется в качестве мастерноды (с использованием команды {prepareCommand}).",
    masterNodeRegistrationNote:
      "Регистрация отправляет стейкинговую транзакцию из этого кошелька. Убедитесь, что команда была создана в течение последних 2 недель.",
    masterNodeStartStakingDescription:
      "Для начала обучения, пожалуйста, посетите",
    masterNodeStartStakingDescription1: "Вкладка -->",
    noMasterNodesCurrentlyAvailable:
      "В данный момент нет мастернод, доступных для внесения средств.",
    masterNodeDetails: {
      contributors: "Авторы",
      lastRewardBlockHeight: "Высота последней награды",
      lastUptimeProof: "Последнее подтверждение работоспособности",
      noUptimeProof: "Никогда",
      maxContribution: "Максимальный вклад",
      minContribution: "Минимальный вклад",
      operatorFee: "Комиссия оператора",
      registrationHeight: "Высота регистрации",
      unlockHeight: "Высота разблокировки",
      reserved: "Сдержанный",
      masterNodeKey: "Ключ главного узла",
      snKey: "Миннесота Ключ",
      stakingRequirement: "Требование к стейкингу",
      totalContributed: "Всего внесено"
    },
    signAndVerifyDescription:
      "Подписывайте данные закрытым ключом вашего основного адреса или проверяйте подпись по общедоступному адресу.",
    spendKey: "Ключ для расходования средств (Spend key)",
    spendKeyHint:
      "Если ключ для совершения транзакций не будет предоставлен, кошелек будет восстановлен в режиме только для просмотра.",
    startingDaemon: "Запуск демона",
    startingWallet: "Запуск кошелька",
    switchToDateSelect: "Переключиться на выбор даты",
    progress: {
      gettingTransactionInfo: "Получение информации о транзакции",
      cancelTransactionFromConfirm:
        "Отмена транзакции в диалоговом окне подтверждения",
      sendingTransaction: "Отправка транзакции",
      sendingRenewMapping: "Отправка транзакции продления привязки",
      unlocking: "Разблокировка...",
      registering: "Регистрация...",
      staking: "Стейкинг...",
      gettingSweepAllInfo:
        "Получение информации обо всех транзакциях консолидации",
      sweepingAll: "Консолидация всех средств"
    },
    switchToHeightSelect: "Переключиться на выбор высоты блока",
    syncingDaemon: "Демон синхронизации",
    transactionID: "ID транзакции",
    transactionConfirmed: "подтверждено",
    transactions: {
      amount: "Сумма",
      description: "Транзакция: {type}",
      fee: "Комиссия",
      paidBySender: "оплачивается отправителем",
      received: "Получено",
      sent: "Отправлено",
      sentTo: "Транзакция отправлена: {type}",
      timestamp: "Отметка времени",
      date: "Дата",
      filterByDate: "Фильтр по дате",
      clearDateRange: "Очистить фильтр по дате",
      filtersLabel: "Фильтры",
      filteredCount: "{shown} из {total} транзакций",
      types: {
        all: "Все",
        incoming: "Получать",
        outgoing: "Отправил",
        pending: "Ожидающие",
        pendingIncoming: "Ожидающие входящие",
        pendingOutgoing: "Ожидающие исходящие",
        miner: "Майнер",
        masterNode: "Сервисная Нода",
        governance: "Управление",
        bns: "Бнс",
        stake: "Стейкинг (блокировка средств)",
        failed: "Не удавшиеся"
      },
      tabs: {
        incoming: "Входящие",
        outgoing: "Исходящие"
      },
      recentCount: "{count} последних",
      noFilterResults: "Нет транзакций, соответствующих выбранным фильтрам",
      noFilterResultsHint:
        "Попробуйте изменить тип, поисковый запрос или диапазон дат.",
      clearFilters: "Сбросить фильтры"
    },
    unlockingAtHeight: "Разблокировка на высоте {number}",
    unspentOutputs: "Непотраченные выходы",
    userNotUsedAddress: "Вы не использовали этот адрес",
    userUsedAddress: "Вы использовали этот адрес",
    version: "Версия",
    viewKey: "Ключ просмотра (View Key)",
    viewOnlyMode:
      "Режим просмотра. Пожалуйста загрузите полный кошелек, чтобы отправлять монеты.",
    website: "Веб-сайт",
    privacy: "Приватность",
    normal: "Нормальный",
    unitKbps: "КБ/с",
    aboutPanel: {
      walletVersion: "Версия кошелька",
      daemonVersion: "Версия демона",
      copyright: "Авторские права (c) - 2018-2021, Beldex",
      rights: "Все права защищены."
    },
    availableBalance: "Доступный баланс",
    confirmed: "Подтверждено",
    showBalance: "Показать",
    hideBalance: "Скрыть",
    electronWallet: "Electron Wallet",
    languageDefault: "По умолчанию",
    walletCount: "{count} хранилище | {count} хранилищ",
    selectWalletToUnlock: "Выберите зашифрованное хранилище для разблокировки",
    opened: "Открыт",
    privacyCurrencies: "Приватные валюты",
    allCurrencies: "Все валюты",
    noCoinsFound: "Монеты не найдены",
    deregisteredNode: "Нода исключена из сети (дерегистрирована)",
    deregisteredNodes: "Удалённые узлы",
    none: "Нет",
    pageInternalError: "Внутренняя ошибка",
    newVersionAvailable:
      "Доступна новая версия Beldex Electron Wallet. Пожалуйста, обновите кошелёк с официального сайта Beldex.",
    walletsStoredIn: "Файлы хранилища сохраняются локально по пути: {path}",
    walletModeSubtitle:
      "Выберите способ создания зашифрованного локального хранилища",
    createWalletHint: "Создать новый ключ хранилища",
    createWalletSubtitle: "Инициализировать параметры зашифрованного хранилища",
    restoreWalletHint: "Восстановить с помощью фразы из 24 или 25 слов",
    restoreWalletSubtitle:
      "Восстановить зашифрованное хранилище из seed-фразы или ключей",
    viewOnlyBadge: "Только для просмотра",
    viewOnlyTitle: "Этот кошелёк доступен только для просмотра",
    viewOnlyDescription:
      "Загрузите полный кошелёк, чтобы включить отправку монет.",
    spendKeyNotLoaded: "Ключ расходования не загружен",
    viewOnlyTag: "Только для просмотра",
    noSpendKeyViewOnly:
      "Ключ расходования отсутствует — этот кошелёк будет восстановлен в режиме ТОЛЬКО ДЛЯ ПРОСМОТРА. Вы сможете отслеживать баланс и входящие переводы, но не сможете отправлять BDX.",
    restorePointSubtitle:
      "Шаг 2 / 2 · выберите, с какого момента начать сканирование",
    restoreFirstBlockHint:
      "Восстановление начинается с самого первого блока ({date}), чтобы не пропустить ни одной транзакции. Если вы примерно знаете, когда был создан этот кошелёк, выберите более позднюю дату, чтобы значительно ускорить восстановление.",
    currentHeight: "Текущая высота {height}",
    passwordsMatch: "Пароли совпадают",
    restoreKeysSubtitle: "Шаг 1 / 2 · введите ключи кошелька",
    restoreFromSeedTab: "Восстановить из seed-фразы",
    restoreFromKeysTab: "Восстановить с помощью ключей",
    seedWordsHint: "Разделяйте слова пробелами",
    seedWordCount: "{count} / 25 слов",
    importWalletHint: "Файлы .keys, .wallet или зашифрованный JSON-блок",
    languageRegional: "Региональный",
    networkActive: "{network} активна",
    connectionTopology: "Выберите топологию подключения",
    ringCtEnforced: "Шифрование: принудительное использование Ring-CT",
    netTypes: {
      mainnet: "Основная сеть",
      stagenet: "Промежуточная сеть",
      testnet: "Тестовая сеть"
    },
    availableShort: "Доступно",
    rescanFullHint:
      "Восстанавливает баланс и историю от высоты восстановления. Самый медленный способ.",
    rescanSpentHint: "Повторно проверяет, какие выходы потрачены. Быстро.",
    privateKeysWarning:
      "Никогда не делитесь своей seed-фразой или ключами. Тот, у кого они есть, может потратить ваши BDX. Храните их офлайн в безопасном месте.",
    primaryAddressLabel: "Основной адрес",
    stakingSummary: "Сводка по стейкингу",
    totalStaked: "Всего в стейкинге",
    rewardsEarned: "Полученные награды",
    activeStakes: "Активные стейки",
    deregisteredStakes: "Исключена из сети",
    unlockPeriod: "Период разблокировки",
    unlockPeriodValue: "15 / 30 д",
    stakingUnlockNote:
      "Разблокировка стейка занимает 15 или 30 дней, в зависимости от того, был ли он разблокирован участником или была ли отменена регистрация узла.",
    masterNodesHint: "Мастерноды",
    noActiveStakes: "Нет активных стейков",
    stakingSummaryNote:
      "Стейкинг способствует безопасности сети Beldex. После того как токены BDX были заблокированы в стейкинге, они становятся доступными через 15 или 30 дней — в зависимости от того, были ли они разблокированы самим участником или же нода была исключена из сети.",
    readStakingDocs: "Прочтите документацию по стейкингу",
    noActiveStakesHint:
      "Чтобы начать стейкинг, откройте вкладку «Стейкинг» (Stake) и внесите BDX в мастерноду.",
    bnsServiceHint: "Служба имен Beldex (BNS)",
    encryptedRecord: "Зашифрованная запись",
    purchaseSummary: "Сводка о покупке",
    estimate: "Оценка",
    price: "Цена",
    total: "Итого",
    bnsPurchaseNote:
      "Может потребоваться минута или две, прежде чем новое имя отобразится в разделе «Мои BNS».",
    yourNames: "Ваши имена",
    activeNames: "Активные",
    expiringSoon: "Скоро истекает срок действия",
    nextExpiry: "Следующее истечение",
    bnsRenewNote: "Продлите имя до высоты его истечения, чтобы сохранить его.",
    bnsRenewExtendNote:
      "Продление увеличивает высоту блока истечения срока действия относительно текущего срока, а не от сегодняшней даты.",
    masterNodeRegistered: "Зарегистрирован",
    masterNodeDeregistered: "Исключена из сети",
    keyImage: "Образ ключа",
    signature: "Подпись",
    operatorFee: "Комиссия оператора",
    masterNodeKeyShort: "Ключ MN",
    masterNodesNoneAvailable:
      "В настоящее время нет доступных мастернод для внесения средств."
  },
  titles: {
    addressBook: "Адресная книга",
    addressDetails: "Данные адреса",
    contactBook: "Контактная книга",
    advanced: {
      checkTransaction: "Проверить транзакцию",
      prove: "Подтверждение",
      signAndVerify: "Подписать / Проверить",
      sign: "знак",
      verify: "Проверять",
      proofsHowTitle: "Как работают доказательства",
      proofsHint: "Продвинутые",
      proofProveHint:
        "Создайте доказательство того, что вы отправили или получили платеж.",
      proofCheckHint: "Проверьте доказательство, которым с вами поделились.",
      proofSignHint: "Подпишите сообщение своим адресом или проверьте подпись.",
      proofsNote:
        "Доказательства никогда не раскрывают ваши приватные ключи. Делитесь ими только с тем, кто их запросил."
    },
    availableForContribution: "Мастерноды, доступные для внесения средств",
    changePassword: "Сменить пароль",
    configure: "Параметры конфигурации",
    currentlyStakedNodes: "Узлы, участвующие в стейкинге",
    bnsRecordDetails: "Детали записи BNS",
    bnsBchatRecords: "Бчат записи",
    bnsBelnetRecords: "Рекорды Белнета",
    importFromFile: "Импорт из файла",
    privateKeys: "Приватные ключи",
    rescanWallet: "Пересканировать кошелек",
    restoreFromSeed: "Восстановить из семян",
    bnsServices: "БНС Сервис",
    bns: {
      purchase: "Купить БНС",
      myBns: "Мой БНС"
    },
    masterNode: {
      registration: "Зарегистрировать",
      staking: "Стейкинг",
      myStakes: "Мои стейки"
    },
    masterNodeDetails: "Подробная информация о мастерноде",
    settings: {
      title: "Настройки",
      tabs: {
        general: "Общие",
        language: "Язык",
        peers: "Пиры",
        about: "О программе"
      }
    },
    transactionDetails: "Данные транзакции",
    details: "Подробности",
    transactions: "Транзакции",
    wallet: {
      createNew: "Создать новый кошелек",
      createdOrRestored: "Кошелек создан/восстановлен",
      walletRestored: "Кошелек восстановлен",
      walletCreated: "Кошелек создан",
      walletImported: "Кошелек импортирован",
      importFromFile: "Импортировать кошелек из файла",
      useExistingWallet: "Использовать существующий кошелек",
      restore: "Восстановление",
      importFromLegacyGUI: "Импортировать кошелек из предыдущего GUI",
      importFromOldGUI: "Импортировать кошелек из старого  GUI",
      restoreFromSeed: "Восстановить кошелек из Семя-фразы",
      restoreViewOnly: "Восстановить кошелек только-для-чтения"
    },
    chooseLanguage: "Выберите язык",
    yourWallets: "Ваши Кошельки",
    swap: {
      swap: "Менять",
      exchange: "Обмен",
      privacySwap: "Приватный Обмен",
      privacySwapDescription:
        "Ваш обмен будет защищён с помощью этой функции приватного обмена. Ваша личность не будет видна.",
      history: "История",
      unsupportedpair: "Неподдерживаемая обменная пара",
      minimumAmt: "Минимальная сумма",
      maximumAmt: "Максимальная сумма",
      minimumAmtSuffix: "для этой пары. Увеличьте сумму, чтобы продолжить.",
      maximumAmtSuffix: "для этой пары. Уменьшите сумму, чтобы продолжить.",
      transactionDetails: "Детали транзакции",
      youSend: "Вы отправляете",
      exchangeRate: "Обменный курс",
      fixedRate: "Фиксированная ставка",
      fixedRateUpdateSec:
        "Фиксированная скорость обновляется каждые 30 секунд.",
      serviceFee: "Комиссия за обслуживание",
      fees: "Сборы",
      allTheFees: "Все сборы включены в стоимость проживания",
      networkFee: "Сетевая плата",
      youGet: "Вы получаете",
      floatingExchangeRate: "Плавающий обменный курс",
      fixedExchangeRate: "Фиксированный обменный курс",
      stillProcessing:
        "Ваша предыдущая транзакция все еще обрабатывается. Создать новый можно за 15 минут.",
      minimumExchangeAmtAbove: "Минимальная сумма обмена указана выше",
      for: "для",
      maximumExchangeAmtUnder: "Максимальная сумма обмена не превышает",
      floatingRateDisc:
        "Плавающая ставка может измениться в любой момент в зависимости от рыночных условий, поэтому вы можете получить больше или меньше криптовалюты, чем ожидалось.",
      fixedRateExactAmtDisc:
        "При фиксированной ставке вы получите именно ту сумму криптовалюты, которую видите на этом экране.",
      walletAddress: "Адрес кошелька",
      myWalletRequire: "Мой кошелек требует",
      agreeWith: "я согласен с",
      termOfUse: "Условия эксплуатации",
      and: "и",
      privacyPolicy: "политика конфиденциальности",
      checkout: "Проверить",
      blockchain: "блокчейн",
      exchangefee: "Комиссия за обмен",
      exchangeFeeIncluded:
        "Комиссия за обмен уже включена в отображаемую сумму, которую вы получите.",
      networkFeeIncluded:
        "Комиссия за сеть уже включена в отображаемую сумму, которую вы получите.",
      guaranteeFee: "Гарантированная ставка",
      refundAddress: "Адрес возврата",
      exchanging: "Обмен",
      confirmingProcess: "Подтверждение в процессе",
      Once: "Один раз",
      confirmedInBlockchain:
        "подтвержден в блокчейне, мы начнем его обменивать на",
      seenInputExplorer: "Посмотреть входной хэш в проводнике",
      to: "к",
      pleaseWait: "Процесс займет несколько минут. пожалуйста, подождите.",
      sendFundsToWallet: "Отправка средств на ваш кошелек",
      waitHere: "Вам не придется ждать здесь",
      newTransaction: "Вы можете инициировать новую транзакцию.",
      checkStatus:
        "Вы всегда можете проверить статус этой транзакции в транзакции",
      transactionPreview: "Предварительный просмотр транзакции",
      transactionID: "ID транзакции",
      changellyAddress: "Адрес биржи",
      completed: "Завершенный",
      amountTo: "Равняться",
      amountReceived: "Полученная сумма",
      amountSend: "Отправленная сумма",
      inputHash: "Входной хеш",
      outputHash: "Выходной хэш",
      amountFrom: "Сумма от",
      paymentNotReceived:
        "Деньги не поступили в течение {duration}. Пожалуйста, проверьте тарифы и создайте новую транзакцию.",
      downloadCsv: "Скачать CSV-файл",
      status: "Положение дел",
      date: "Дата",
      exchangeAmount: "Сумма обмена",
      receiver: "Получатель",
      confirmations: "Подтверждения",
      sendFundDisc: "Отправьте средства на адрес ниже",
      timeLeft: "Осталось время отправить",
      guaranteedRateDisc: "Гарантированная ставка прекращена",
      sendFundsAboveAddress:
        "Обратите внимание, что вы можете отправить средства только на указанный выше адрес.",
      once: "один раз",
      swapMaintenance: "BDX Swap временно находится на обслуживании",
      tryAgainSomeTimes:
        "Пожалуйста, повторите попытку позже. Ваши средства и открытые свопы не затронуты.",
      afterYourFirstTxn: "После вашей первой транзакции",
      youWillBeViewHere: "вы сможете просмотреть это здесь",
      openHistory: "Открыть историю",
      newTransactionBtn: "Новая транзакция",
      exchangePair: "Биржевая пара",
      exchangePairDisc: "Установите предпочтительную обменную пару",
      walletAddressDisc: "Заполните данные адреса криптокошелька",
      payment: "Оплата",
      paymentDisc: "Внесите необходимую для обмена сумму",
      exchangeDisc: "Дождитесь завершения транзакции",
      paymentConfirm: "Подтвердить и выполнить платеж",
      minimumAmtChanged: "Минимальное значение суммы изменено, новое значение ",
      maximumAmtChanged:
        "Максимальное значение суммы изменено, новое значение равно ",
      network: "СЕТЬ",
      giveCorrectAddress:
        "Пожалуйста, убедитесь, что вы ввели правильный адрес для выбранной сети. В противном случае вы потеряете свои средства.",
      swapType: "Тип обмена",
      extraIdNotice:
        "Пожалуйста, укажите {extraId} для вашего адреса получения {coin}, если ваш кошелек его предоставляет. Если вы не укажете этот идентификатор, транзакция не будет выполнена. Если ваш кошелек не требует {extraId}, снимите галочку.",
      blocksCount: "{count} блоков",
      youSent: "Вы отправили",
      ratesRefresh: "Курсы обновляются каждые 30 с",
      aggregatorBadge: "Aggregator",
      aggregatorExchangesBadge: "Агрегатор · Более 20 бирж",
      allFeesIncluded: "Все комиссии включены",
      allTokens: "Все токены",
      category: "КАТЕГОРИЯ",
      category_rwa: "RWA",
      category_private: "Приватные",
      category_hot: "Популярные",
      bestFixed: "Лучший фиксированный",
      bestOffer: "Лучшее предложение",
      bestRate: "Лучший курс",
      chooseOffer: "Выберите предложение",
      chooseOfferStep: "Выберите предложение",
      continueToPayment: "Перейти к оплате",
      editPair: "Изменить пару",
      eta: "Время",
      etaMinutes: "{duration} мин",
      fastest: "Самое быстрое",
      fixedLabel: "Фиксированный",
      fixedOffersCount: "Фиксированных предложений: {count}",
      fixedRateGuaranteed:
        "Фиксированный курс: сумма, которую вы получите, гарантирована. После того как вы продолжите, курс будет зафиксирован на 10 минут.",
      floatLabel: "Плавающий",
      floatOffersCount: "Предложений с плавающим курсом: {count}",
      floatRateNotice:
        "Плавающий курс: как правило, позволяет получить наиболее выгодную сумму, однако итоговый результат может измениться в зависимости от рыночных условий до момента завершения обмена.",
      foundCount: "Найдено: {count}",
      memoTag: "Memo / тег",
      minimumAmount: "Минимум:",
      maximumAmount: "Максимум:",
      moreNetworks: "Ещё",
      mostPopular: "Самые популярные",
      networkOnlyWarning:
        "Отправляйте {coin} только через сеть {network}. Средства, отправленные через другую сеть, будут потеряны.",
      networksShown:
        "Показано сетей: {shown} из {total} · прокрутите, чтобы увидеть больше",
      noQuote: "Котировка недоступна",
      offerAboveMax: "Макс. {amount} {coin}",
      offerBelowMin: "Мин. {amount} {coin}",
      offerPosition: "Лучшее из предложений: {count}",
      offerPreview: "Предварительный просмотр предложения",
      offersAll: "Все",
      offersCount: "Предложений: {count}",
      offersEmpty: "Предложений по этой паре и сумме нет.",
      offersFixed: "Фиксированный",
      offersFloat: "Плавающий",
      partner: "Партнёр",
      partnerTermsAgreePrefix: "Я принимаю",
      partnerTermsAgreeSuffix: "сервиса {partner}",
      partnerTermsUnavailable: "Условия партнёра недоступны",
      pasteContractHint: "Совет: вставьте адрес контракта, чтобы найти токен.",
      primaryAccount: "Основной счет",
      usePrimaryAccount: "Использовать основной счет",
      quickExchange: "Быстрый обмен",
      quickExchangeLead:
        "Мы подобрали лучшее из доступных предложений для вашей пары. Ознакомьтесь с ним и продолжите.",
      quickExchangeLeadOwnWallet:
        "Мы подобрали лучшее из доступных предложений для вашей пары. Ознакомьтесь с ним и продолжите.",
      quickExchangeNext:
        "Далее: проверка адреса кошелька → Оформление заказа → Оплата.",
      rate: "Курс",
      rateChangedConfirm:
        "Курс изменился. Теперь вы получите {amount} {coin}. Продолжить?",
      rateChangedTitle: "Курс изменился",
      rateRefresh: "Обновление курса",
      ratesRefreshEvery: "Курсы обновляются каждые {seconds} с",
      ratesRefreshIn: "Курсы обновятся через {seconds} с",
      receiveTo: "Получить на",
      refundAddressOptional: "Адрес для возврата средств (необязательно)",
      refundAddressRequired: "Адрес для возврата средств (обязательно)",
      refundPlaceholder: "Ваш адрес {coin} на случай, если обмен не удастся",
      resultsCapped:
        "Показано {shown} из {total}. Введите текст, чтобы сузить список.",
      resultsOn: "Токены в сети {network}",
      searchNetwork: "Поиск сети",
      searchTokenPlaceholder: "Поиск по названию, тикеру или адресу контракта",
      seeAllOffers: "Посмотреть все предложения",
      selectCoinToReceive: "Выберите монету для получения",
      selectCoinToSend: "Выберите монету для отправки",
      sortBestRate: "Лучший курс",
      sortFastest: "Самое быстрое",
      sortedByBestRate: "отсортировано по лучшему тарифу",
      sortedByFastest: "отсортировано по скорости",
      sortLabel: "Сортировка",
      statusVerifying: "Проверка",
      swapspaceHomeNote:
        "«Посмотреть предложения» сравнивает актуальные курсы всех бирж-партнёров. «Быстрый обмен» сам выберет для вас лучшее предложение.",
      swapspaceTab: "SwapSpace",
      swapspaceTermsAccept: "Я принимаю",
      termsOfService: "Условия предоставления услуг",
      termsOfUse: "Условия использования",
      tokensCount: "Токенов: {count}",
      topRate: "Лучший курс",
      unavailable: "Недоступно",
      viewOffers: "Посмотреть предложения",
      youGetBest: "Вы получаете (лучшее предложение)",
      youGetBestFixed:
        "Вы получаете (лучшее предложение с фиксированным курсом)",
      youGetBestFloat: "Вы получаете (лучшее предложение с плавающим курсом)",
      confirmingDeposit: "Подтверждение депозита",
      inProgress: "В процессе",
      waitHereDesc:
        "Вы можете начать новую транзакцию и проверить статус этой в любое время в",
      depositAddress: "Адрес для депозита",
      swapHistory: "История обменов",
      swaps: "обмены",
      noSwapsYet: "Обменов пока нет",
      noSwapsYetDisc:
        "Обменивайте BDX на более чем 100 монет. Все совершённые вами обмены будут отображаться здесь с актуальным статусом.",
      newExchange: "Новый обмен",
      statusPending: "В ожидании",
      statusCompleted: "Завершено",
      statusWaiting: "Ожидание",
      statusRefund: "Возврат",
      statusFailed: "Не удалось",
      statusExpired: "Истекший",
      allStatuses: "Все статусы",
      statusFilterLabel: "Статус: {status}",
      noMatchingSwaps: "Нет обменов по этому фильтру",
      noMatchingSwapsDisc:
        "Ни один из ваших {count} обменов не имеет статус «{status}». Попробуйте выбрать другой статус или сбросьте фильтр.",
      clearFilter: "Сбросить фильтр",
      swapStatus: "Статус обмена",
      depositWindowExpired: "Окно депозита истекло через {duration}",
      depositWindowExpiredShort: "Окно депозита истекло",
      durationHours: "{n} час | {n} часа | {n} часов",
      durationMinutes: "{n} минута | {n} минуты | {n} минут",
      reviewBeforePaying: "Проверьте перед оплатой",
      estimate: "Оценка",
      waitingDeposit: "Ожидание вашего депозита",
      checkedAgo: "Проверено {seconds} с назад"
    },
    bnsNames: "Имена BNS",
    masternode: "Мастернода",
    activityLedger: "Журнал активности",
    myWallet: "Мой кошелек",
    selectWalletMode: "Выберите режим кошелька"
  }
};
