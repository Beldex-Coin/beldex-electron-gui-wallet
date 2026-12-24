export default {
  buttons: {
    // All button text is uppercased in the gui
    advanced: "Avanzado",
    new: "Nuevo",
    addAddressBook: "Agregar a la libreta de direcciones",
    addWallet: "Agregar billetera",

    all: "Todos",
    back: "Atrás",
    browse: "Explorar",
    cancel: "Cancelar",
    change: "Cambiar",
    changePassword: "Cambiar contraseña",
    check: "Comprobar",
    clear: "Borrar",
    clearAll: "Limpiar todo",
    close: "Cerrar",
    ok: "OK",
    prev: "Anterior",
    importWalletAction: "Importar billetera",
    restoreViewOnlyWallet: "Restaurar billetera de solo lectura",
    contacts: "Contactos",
    copyAddress: "Copiar dirección",
    copyData: "Copiar datos",
    copy: "Copiar",
    copyJson: "Copiar JSON",
    copySignature: "Copiar firma",
    createWallet: "Crear billetera",
    decrypt: "Descifrar",
    addRecord: "Agregar BNS",
    delete: "Eliminar",
    done: "Listo",
    edit: "Editar",
    editNotes: "Editar notas",
    enter: "ingresar",
    export: "Exportar",
    fromBlockheight: "Desde altura de bloque",
    generate: "Generar",
    import: "Importar",
    importWallet: "Importar billetera | Importar billeteras",
    bns: "Servicio de nombres BELDEX",
    min: "mínimo",
    max: "máx.",
    paste: "Pegar",
    next: "Siguiente",
    openWallet: "Abrir billetera",
    purchase: "Compra",
    receive: "Recibir",
    registerMasterNode: "Registrar nodo maestro (Master Node)",
    renew: "Renovar",
    rescan: "Volver a escanear",
    restoreWallet: "Restaurar billetera",
    refresh: "Actualizar",
    save: "Guardar",
    saveTxNotes: "Guardar notas de la transacción",
    selectLocation: "Ubicación",
    selectWalletFile: "Explorar",
    send: "Enviar",
    sendCoins: "ENVIAR MONEDAS",
    masterNode: "Masternodo",
    settings: "CONFIGURACIÓN",
    showQRCode: "MOSTRAR CÓDIGO QR",
    showTxDetails: "Detalles de TXN",
    sign: "Firmar",
    stake: "Hacer staking",
    sweepAll: "Vaciar todo",
    unlock: "Desbloquear",
    update: "Actualizar",
    verify: "Verificar",
    viewOnExplorer: "Ver en el explorador",
    copyId: "Copiar ID",
    copiedId: "ID copiado",
    saveContact: "Guardar contacto",
    add: "Agregar",
    bnsUpdate: "Actualización BNS",
    bnsRenew: "Renovar BNS",
    downloadUpdate: "Descargar actualización",
    later: "Más tarde",
    allowAccess: "Permitir acceso",
    notNow: "Ahora no",
    goToStake: "Ir a staking",
    clearForm: "Borrar todo",
    authorizeTransfer: "Autorizar transferencia",
    startOver: "Empezar de nuevo",
    generateProof: "Generar prueba"
  },
  dialog: {
    updateAvailable: {
      title: "Actualización disponible",
      subtitle: "Beldex Electron Wallet",
      message:
        "Hay una {newVersion} de Beldex Electron Wallet disponible. Por favor, actualiza tu billetera desde el sitio web oficial de Beldex.",
      newVersion: "nueva versión",
      downloadLink: "Enlace de descarga oficial"
    },
    // Generic buttons
    buttons: {
      ok: "Aceptar",
      cancel: "Cancelar",
      open: "ABRIR"
    },

    // Dialogs
    banPeer: {
      title: "Vetar pares",
      peerDetailsTitle: "Detalles del par",
      message:
        "Introduzca el periodo de veto del par en segundos.\nPor defecto 3600 = 1 hora.",
      ok: "Vetar par",
      description:
        "Ingrese la duración para banear al par en segundos.\nPor defecto 3600 = 1 hora (86400 = 24 horas)",
      targetIp: "IP objetivo:",
      lengthPlaceholder: "Ingresar duración",
      minimum: "Mínimo: 60s",
      invalid: "Ingrese al menos 60 segundos.",
      banAction: "Banear par"
    },
    copyAddress: {
      title: "Copiar dirección",
      message:
        "Hay un id de pago asociado a esta dirección.\nAsegúrese de copiar también el id de pago por separado."
    },
    copyPrivateKeys: {
      // Copy {seedWords/viewKey/spendKey}
      title: "Copiar {type}",
      message:
        "Tenga cuidado si comparte sus claves privadas ya que estas permiten controlar sus fondos.",
      seedWords: "Palabras Semilla",
      viewKey: "Clave de Visualización",
      spendKey: "Clave de Gasto"
    },
    confirmPurchase: {
      title: "Confirmar compra",
      message: "Revisa el registro BNS antes de realizar el pago.",
      ok: "Confirmar y pagar"
    },
    deleteAddress: {
      title: "Eliminar dirección",
      message: "¿Estás seguro que deseas eliminar esta dirección?",
      heading: "Eliminar contacto",
      question: "¿Está seguro de que desea eliminar a {name} de sus contactos?"
    },
    discardEdit: {
      title: "Estas segura",
      message: "¿Estás segura de que quieres descartar la edición?",
      ok: "Continuar",
      cancel: "Descartar",
      heading: "¿Descartar cambios?",
      question: "Tiene ediciones sin guardar en este contacto.",
      keepEditing: "Seguir editando"
    },
    showMasterNode: {
      title: "Mostrar nodo maestro",
      message: "¿Quieres continuar?",
      masterNode: "Nodo maestro"
    },
    deleteWallet: {
      title: "Eliminar monedero",
      message: "¿Está seguro de que desea eliminar la billetera actual?",
      ok: "ELIMINAR",
      heading: "Eliminar billetera",
      warning:
        "Esto elimina los archivos de la billetera de esta computadora. Solo puede restaurarla con su semilla de recuperación.",
      confirm: "Eliminar billetera",
      deleting: "Eliminando billetera..."
    },
    exit: {
      title: "Salir",
      message: "¿Está seguro de que desea salir?",
      ok: "Salir de la billetera",
      heading: "Salir de la billetera",
      question: "¿Está seguro de que desea salir de la billetera?",
      confirm: "Salir"
    },
    keyImages: {
      title: "{type} imágenes de la clave",
      subtitle:
        "Exporta las imágenes de clave para una billetera de solo lectura, o impórtalas de nuevo.",
      message: "¿Desea {type} las imágenes de la clave?",
      export: "Exportar",
      exportHint: "Guardar las imágenes de clave en un archivo",
      import: "Importar",
      importHint: "Cargar claves desde un archivo"
    },
    bnsUpdate: {
      title: "Actualizar registro BNS",
      message: "¿Quieres actualizar el registro BNS?",
      ok: "Actualizar"
    },
    noPassword: {
      title: "Sin contraseña",
      message: "¿Está seguro de que quiere crear un monedero sin contraseña?",
      ok: "Sí"
    },
    password: {
      title: "Ingrese su contraseña de billetera",
      message:
        "Simplemente pulsa «Enter» si no has establecido ninguna contraseña :)",
      heading: "Ingrese la contraseña de la billetera",
      subtitle: "Ingrese la contraseña de su billetera para continuar.",
      unlocking: "Desbloqueando · {name}",
      placeholder: "Ingresar contraseña",
      hint:
        'Simplemente haga clic en "Desbloquear" si no ha establecido una contraseña para esta billetera.',
      unlock: "Desbloquear",
      showPassword: "Mostrar contraseña",
      hidePassword: "Ocultar contraseña"
    },
    purchase: {
      title: "Nombre de compra",
      message: "¿Quieres comprar el nombre?",
      ok: "Compra"
    },
    renew: {
      title: "Renovar nombre",
      message: "¿Quieres renovar el nombre?",
      ok: "Renovar"
    },
    registerMasterNode: {
      title: "Registrar nodo de servicio",
      message: "¿Desea registrar el nodo de servicio?",
      ok: "Registrar"
    },
    rescan: {
      title: "Volver a examinar el monedero",
      message:
        "Advertencia: Cierta información de las transacciones\nanteriores, como la dirección del destinatario, se perderá.",
      ok: "VOLVER A EXAMINAR"
    },
    restart: {
      title: "Reiniciar",
      message:
        "Los cambios requieren reiniciar la aplicación ¿Desea reiniciar ahora?",
      ok: "Reiniciar billetera",
      heading: "Reiniciar billetera",
      confirm: "Reiniciar"
    },
    showPrivateKeys: {
      title: "Mostrar claves privadas",
      message: "¿Desea ver sus claves privadas?",
      ok: "Mostrar claves",
      subtitle: "Ingrese la contraseña de su billetera para revelar las claves."
    },
    stake: {
      title: "Hacer staking",
      message: "¿Desea participar reteniendo la cantidad que ha indicado?",
      ok: "Hacer staking"
    },
    sweepAll: {
      title: "Vaciar todo (sweep all)",
      message: "¿Deseas vaciar todo?",
      ok: "Vaciar todo (sweep all)"
    },
    sweepAllWarning: {
      title: "Advertencia sobre la consolidación de fondos («sweep»)",
      message:
        "Estás a punto de consolidar todos tus fondos no gastados enviando una transacción a ti mismo; es posible que tu billetera muestre temporalmente un saldo de 0. Tras 10 bloques, tus fondos se desbloquearán y podrás realizar «staking» con normalidad.",
      ok: "Continuar"
    },
    switchWallet: {
      title: "Cambiar de billetera",
      closeMessage: "¿Confirma que desea cerrar el monedero actual?",
      restartWalletMessage:
        "¿Estás seguro de que quieres cerrar y reiniciar la billetera?",
      restartMessage:
        "El monedero se está sincronizando. \nSi desea cambiar de monedero, tendrá que reiniciar la aplicación. \nEl progreso de la sincronización no se guardará y será necesario volver a examinar la cadena de bloques."
    },
    transactionDetails: {
      title: "Detalles de la transacción",
      subtitle: "Datos sin procesar devueltos por el monedero",
      ok: "Cerrar"
    },
    transfer: {
      title: "Transferir",
      message: "¿Desea enviar la transacción?",
      ok: "Enviar"
    },
    confirmTransaction: {
      title: "Confirmar envío",
      subtitle: "Revisa la transferencia antes de que sea difundida.",
      sendTo: "Enviar a",
      priority: "Prioridad"
    },
    confirmUpdate: {
      title: "Confirmar actualización",
      ok: "Actualizar"
    },
    confirmRenew: {
      title: "Confirmar renovación",
      ok: "Renovar"
    },
    unlockConfirm: {
      title: "Confirmar liberación",
      ok: "LIBERAR"
    },
    unlockMasterNode: {
      title: "Liberar nodo de servicio",
      confirmTitle: "Confirmar liberación",
      message: "¿Desea liberar el nodo de servicio?",
      ok: "Desbloquear"
    },
    unlockMasterNodeWarning: {
      title: "Advertencia liberación nodo de servicio",
      message:
        "Liberar una participación parcial a un nodo hará que el resto de participaciones de otras personas también se liberen. Si se trata de una participación a un nodo compartido, estaría bien que comunicara sus intenciones al operador y al resto de participantes.",
      ok: "Continuar"
    },
    update: {
      availableTitle: "Actualización de Beldex Electron Wallet disponible",
      readyMessage:
        "Hay una nueva versión de Beldex Electron Wallet disponible.",
      readyDetail: "Pulsa «Reiniciar billetera» para aplicar la actualización.",
      versionMessage: "Beldex Electron Wallet v{version} está disponible.",
      manualDetail:
        "Las actualizaciones automáticas no son compatibles con este formato de paquete. Por favor, descarga e instala la última versión manualmente.",
      failedTitle: "No se puede actualizar",
      failedMessage:
        "Beldex Electron Wallet no pudo actualizarse, pero hay una nueva versión disponible. Por favor, visita https://beldex.io/ e instala la nueva versión manualmente."
    },
    startupError: {
      title: "Error al iniciar",
      message: "Beldex Wallet ya está abierta, o el puerto {port} está en uso."
    },
    savePng: {
      title: "Guardar imagen en un archivo"
    },
    saveCsvReport: {
      title: "Guardar informe CSV",
      filterName: "CSV (delimitado por comas)"
    },
    folderBlocked: {
      title: "Carpeta de la billetera bloqueada por Windows",
      message:
        "Beldex Wallet necesita permiso para configurar su carpeta de billetera.",
      detail:
        "Haz clic en «Permitir acceso» para continuar. Es posible que Windows te pida confirmar como administrador."
    },
    signature: {
      title: "Firma",
      message:
        "Copie los datos firmados por la clave privada de su dirección principal a continuación"
    }
  },
  fieldLabels: {
    // Field labels are also all uppercased
    address: "Dirección",
    recipientAddress: "Dirección de la destinataria",
    amount: "Cantidad",
    bchatIdTitle: "ID de BChat",
    ethAddress: "Dirección ETH",
    daemon: "Daemon:",
    refundWalletAddress: "Dirección de la billetera para reembolsos",
    fullWallet: "Billetera completa",
    liteWallet: "Billetera ligera (LITE)",
    passwordLabel: "Contraseña",
    confirmPasswordLabel: "Confirmar contraseña",
    belnetId: "ID de Belnet",
    eth: "ETH",
    backupOwner: "Propietario de la copia de seguridad",
    confirmPassword: "Confirmar contraseña (opcional)",
    daemonLogLevel: "Nivel de registro (log) del daemon",
    daemonP2pPort: "Puerto P2P del daemon",
    dataStoragePath: "Almacenamiento de datos",
    decryptRecord: "Agregar registro",
    expirationHeight: "Altura de expiración",
    data: "Datos",

    filter: "Filtro",
    startDate: "Fecha de inicio",
    endDate: "Fecha de fin",
    filterTransactionType: "FILTRAR POR TIPO DE TRANSACCIÓN",
    transactionType: "Tipo de transacción",
    internalWalletPort: "Puerto de la billetera interna",
    keyImages: {
      exportDirectory: "Directorio de exportación de imágenes de clave",
      importFile: "Archivo de importación de imágenes de clave"
    },
    limitDownloadRate: "Límite de velocidad de descarga",
    limitUploadRate: "Límite de velocidad de subida",
    bnsType: "TIPO DE REGISTRO BNS",
    localDaemonIP: "IP del demonio local",
    localDaemonPort: "Puerto del demonio local",
    belnetFullAddress: "DIRECCIÓN COMPLETA DE BELNET",
    maxIncomingPeers: "Máximo de pares entrantes",
    maxOutgoingPeers: "Máximo de pares salientes",
    message: "Mensaje",
    mnemonicSeed: "Frase de recuperación (Seed)",
    name: "Nombre",
    nameHash: "Hash de nombre",
    newWalletName: "Nombre de la billetera",
    notes: "Notas",
    addressBookNotes: "Notas de la libreta de direcciones",
    optional: "opcional",
    owner: "Propietario",
    password: "Contraseña (opcional)",
    paymentId: "ID DE PAGO",
    priority: "Prioridad",
    remoteNodeHost: "Host del nodo remoto",
    remoteNodePort: "Puerto del nodo remoto",
    restoreFromBlockHeight:
      "Restaurar desde una altura de bloque (block height)",
    restoreFromDate: "Restaurar a partir de una fecha",
    seedLanguage: "IDIOMA SEMILLA",
    totalBalance: "Saldo total",
    masterNodeCommand: "Comando de nodo maestro (master node)",
    masterNodeKey: "Clave de Masternode",
    bchatId: "ID de BCHAT",
    signature: "Firma",
    transactionId: "ID de transacción",
    to: "A",
    walletFile: "Archivo de billetera",
    walletLogLevel: "Nivel de registro (log) de la billetera",
    walletName: "Nombre de la billetera",
    walletRPCPort: "Puerto RPC de la billetera",
    walletStoragePath: "Almacenamiento de la billetera",

    // These are specific labels which do not get uppercased
    confirmNewPassword: "Confirme la nueva contraseña",
    newPassword: "Contraseña nueva",
    oldPassword: "Contraseña antigua",
    rescanFullBlockchain: "Volver a examinar la cadena de bloques entera",
    rescanSpentOutputs: "Volver a examinar las salidas gastadas",
    transactionNotes: "Notas de la Transacción",
    chooseNetwork: "Seleccione una Red",
    network: "Red",

    // wallet UI

    OwnerWalletaddress: "Dirección de billetera del propietario",
    backupOwnerWalletAddress:
      "Dirección de billetera del propietario de respaldo",
    updateOwner: "Actualizar propietario",
    updateValues: "Actualizar valores",
    updateHeight: "Altura de actualización",
    walletAddress: "Dirección de la billetera",
    privateViewkey: "Clave privada de visualización (viewkey)",
    privateSpendkey: "Clave privada de gasto (spendkey)",
    year: "Año",
    memo: "Nota",
    values: "Valores",
    recipientAddressBns: "Dirección del destinatario / nombre BNS"
  },
  footer: {
    offline: "Por favor, conéctese a internet",
    ready: "Sincronizado",
    scanning: "Escaneando",
    status: "Estado",
    syncing: "Sincronizando",
    remote: "Remoto",
    wallet: "Monedero",
    updateRequired: "SE REQUIERE ACTUALIZACIÓN"
  },
  menuItems: {
    about: "Acerca de",
    changePassword: "Cambiar contraseña",
    copyAddress: "Copiar dirección",
    copySeed: "Copiar semilla",
    copyBackupOwner: "Copiar propietario de la copia de seguridad",
    copyBelnetAddress: "Copiar dirección de belnet",
    copyBelnetName: "Copiar el nombre de belnet",
    copyName: "Copiar nombre",
    copyWalletName: "Copiar nombre de la billetera",
    copyOwner: "Dueño de la copia",
    copyQR: "Copiar código QR",
    copySeedWords: "Copiar palabras semilla",
    copySpendKey: "Copiar clave de gasto",
    copyMasterNodeKey: "Copiar clave de nodo maestro («masternode»)",
    copyTransactionId: "Copiar ID de la transacción",
    copyViewKey: "Copiar clave de visualización",
    createNewWallet: "Crear nuevo monedero",
    deleteContact: "Eliminar contacto",
    deleteWallet: "Eliminar monedero",
    exit: "Salir de la billetera",
    importOldGUIWallet: "Importar monedero de una interfaz gráfica antigua",
    manageKeyImages: "Imágenes de clave",
    openWallet: "Abrir monedero",
    rescanWallet: "Volver a escanear el monedero",
    restoreWalletFile: "Restaurar monedero de un archivo",
    restoreWalletSeed: "Restaurar monedero mediante semilla",
    saveQR: "Guardar código QR en archivo",
    sendToThisAddress: "Enviar a esta dirección",
    settings: "Configuración",
    showDetails: "Mostrar detalles",
    showPrivateKeys: "Mostrar claves privadas",
    showQRCode: "Mostrar código QR",
    switchWallet: "Cambiar de monedero",
    viewOnExplorer: "Ver en el explorador",
    favourite: "Favorito",
    appMenu: {
      view: "Ver",
      learnMore: "Más información"
    },
    walletMenuTitle: "Billetera",
    copyBchatId: "Copiar ID de bchat"
  },
  notification: {
    positive: {
      addressCopied: "Dirección copiada al portapapeles",
      subaddressCreated: "Subdirección creada",
      paymentReceived: "Pago recibido",
      linkCopied: "Enlace copiado al portapapeles",
      backupOwnerCopied:
        "Dueño de la copia de seguridad copiado al portapapeles",
      bannedPeer: "{host} vetado hasta {time}",
      copied: "{item} copiado/a al portapapeles",
      inputHashCopied: "¡El hash de entrada ha sido copiado!",
      outputHashCopied: "¡El hash de salida ha sido copiado!",
      transactionIdCopied: "¡El ID de la transacción ha sido copiado!",
      recipientAddressCopied: "¡La dirección del destinatario ha sido copiada!",
      refundAddressCopied: "¡La dirección para reembolsos ha sido copiada!",
      decryptedBNSRecord: "Registro BNS descifrado exitosamente para {name}",
      itemSaved: "{item} guardado/a en {filename}",
      keyImages: {
        exported: "Imágenes de clave exportadas a {filename}",
        imported: "Imágenes de clave importadas"
      },
      bnsRecordUpdated: "El registro BNS se actualizó correctamente",
      belnetAddressCopied: "Dirección completa de belnet copiada",
      belnetNameCopied: "Nombre de Belnet copiado",
      passwordUpdated: "Contraseña actualizada",
      namePurchased: "Nombre comprado exitosamente",
      nameRenewed: "Nombre renovado exitosamente",
      nameCopied: "Nombre copiado al portapapeles",
      ownerCopied: "Propietario copiado al portapapeles",
      qrCopied: "Código QR copiado al portapapeles",
      registerMasterNodeSuccess: "Nodo de servicio registrado correctamente",
      sendSuccess: "Transacción enviada correctamente",
      masterNodeInfoFilled:
        "Clave de nodo maestro y cantidad mínima completadas",
      bchatIdCopied: "ID de Bchat copiado al portapapeles",
      signatureCopied: "Firma copiada al portapapeles",
      signatureVerified: "Firma verificada",
      stakeSuccess: "Participación retenida correctamente",
      transactionNotesSaved: "Notas de la transacción guardadas",
      paymentReceivedAmount: "Has recibido {amount} BDX."
    },
    errors: {
      banningPeer: "Error al vetar el par",
      subaddressCreateFailed: "Error al crear la subdirección",
      fillInputs: "Por favor, completa los campos",
      swapNoSubAccount:
        "No hay subcuentas disponibles en este momento. Por favor, inténtalo de nuevo más tarde.",
      swapCreateFailed:
        "No se pudo crear el intercambio. Por favor, inténtalo de nuevo.",
      swapProviderUnavailable:
        "El servicio de intercambio no está disponible temporalmente. Por favor, inténtelo de nuevo más tarde.",
      addressAlreadyExists: "¡La dirección ya existe!",
      pleaseEnterName: "Por favor, introduce el nombre",
      cannotAccessRemoteNode:
        "No ha sido posible acceder al nodo remoto. Tenga la amabilidad de probar con otro",
      changingPassword: "Error al cambiar la contraseña",
      copyWalletFail: "Error al copiar el monedero",
      copyingPrivateKeys: "Error al copiar las claves privadas",
      dataPathNotFound: "No se ha encontrado la ruta de almacenamiento",
      dataPathCreateFailed: "No se pudo crear la ruta de almacenamiento",
      differentNetType: "El nodo remoto usa un tipo de red diferente",
      enterSeedWords: "Introduzca las palabras semilla",
      enterTransactionId: "Introduzca ID de la transacción",
      invalidTransactionId:
        "El ID de la transacción tiene un formato no válido",
      enterTransactionProof: "Introduzca prueba de transacción",
      enterWalletName: "Introduzca un nombre para el monedero",
      enterName: "Introduce un nombre",
      enterNameCorrectly: "Por favor, introduce el nombre correctamente.",
      invalidBchatIdInput: "ID de Bchat no válido",
      errorSavingItem: "Error al guardar {item}",
      failedMasterNodeUnlock: "La liberación del nodo de servicio ha fallado",
      failedToSetLanguage: "Fallo al cambiar de idioma: {lang}",
      failedWalletImport: "Fallo al importar el monedero",
      failedWalletOpen: "Fallo al abrir el monedero. Inténtelo de nuevo.",
      failedWalletRead: "No se pudieron leer las billeteras",
      failedWalletRestore:
        "Fallo al restaurar el monedero. Inténtelo de nuevo.",
      failedWalletCreation: "Fallo al crear el monedero. Inténtelo de nuevo.",
      internalError: "Error interno",
      invalidAddress: "Dirección no válida",
      contactsWaitForSync:
        "Los contactos se pueden guardar una vez que el monedero haya terminado de sincronizarse.",
      invalidAmount: "Cantidad no válida",
      invalidBackupOwner:
        "La dirección del propietario de la copia de seguridad no es válida",
      invalidNameLength: "Longitud de nombre no válida",
      invalidNameFormat:
        "El nombre solo puede contener caracteres alfanuméricos y guiones",
      invalidNameHypenNotAllowed:
        "El nombre solo puede comenzar o terminar con caracteres alfanuméricos o un guion bajo",
      invalidOldPassword: "Contraseña antigua incorrecta",
      invalidOwner: "Dirección del propietario no válida",
      invalidPassword: "Contraseña incorrecta",
      invalidPaymentId: "id de pago no válido",
      invalidPrivateViewKey: "Clave de visualización privada no válida",
      invalidPublicAddress: "Dirección pública no válida",
      invalidRestoreDate: "Fecha de restauración no válida",
      invalidRestoreHeight: "Altura de bloque no válida",
      invalidSeedLength: "Semilla no válida: debe tener 24 o 25 palabras",
      invalidMasterNodeCommand:
        "Por favor, introduzca el comando para registrar el nodo de servicio",
      masterNodeCommandWrongDaemon:
        "Prepara este comando en el daemon mediante la instrucción {prepareCommand}. Debe ejecutarse desde el daemon que actuará como nodo maestro.",
      invalidMasterNodeKey: "Clave de nodo de servicio no válida",
      invalidBchatId: "ID de Bchat no válido",
      invalidBelnetId: "ID de Belnet no válido",
      invalidEthAddress: "Dirección de Ethereum no válida",
      enterValidAddress: "Por favor, introduce una dirección válida",
      swapForbidden:
        "SwapSpace no puede procesar este intercambio para tu región o dirección.",
      swapNoOffers: "No hay ofertas disponibles para este par y esta cantidad.",
      swapRateExpired: "La tasa fija ha expirado. Solicita una nueva oferta.",
      invalidSignature: "Firma no válida",
      invalidWalletPath: "Ruta del monedero no válida",
      keyImages: {
        exporting: "Error exportando imágenes de clave",
        reading: "Error leyendo imágenes de clave",
        importing: "Error importando imágenes de clave",
        notSyncedFarEnough:
          "Esta billetera aún no se ha sincronizado lo suficiente para coincidir con las imágenes de clave exportadas. Espere a que termine de sincronizar y luego intente importar nuevamente."
      },
      negativeAmount: "La cantidad no puede ser negativa",
      newPasswordNoMatch: "Las contraseñas nuevas no coinciden",
      newPasswordSame:
        "No se puede usar la contraseña anterior. Establezca una contraseña diferente",
      passwordFieldEmpty: "Por favor, introduzca su contraseña",
      notEnoughBalance: "No hay suficiente saldo libre",
      passwordNoMatch: "Las contraseñas no coinciden",
      remoteCannotBeReached: "No se puede conectar con el servicio remoto",
      selectWalletFile: "Seleccionar un archivo de billetera",
      unknownError: "Ha ocurrido un error inesperado",
      walletAlreadyExists: "Ya existe un monedero con este nombre",
      walletPathNotFound: "Ruta no encontrada",
      walletPathCreateFailed:
        "No se pudo crear la ruta de almacenamiento del monedero",
      zeroAmount: "La cantidad debe ser mayor que cero",
      greaterHeight:
        "El valor ingresado es mayor que la altura del bloque actual",
      walletRpcNotFound:
        "No se pudo encontrar el RPC de Beldex Wallet. Asegúrate de que tu antivirus no lo haya eliminado.",
      walletRpcStartFailed: "Error al iniciar el RPC de la billetera",
      walletRpcExited: "El RPC de la billetera finalizó con el código {code}.",
      walletRpcStartTimeout:
        "Se agotó el tiempo de espera al iniciar el RPC de la billetera.",
      walletRpcPortInUse:
        "El puerto {port} del RPC de la billetera está en uso.",
      walletRpcConnectFailed: "No se pudo conectar al RPC de la billetera.",
      cannotConnectWalletRpc:
        "No se puede conectar al RPC de la billetera (wallet-rpc).",
      relayTransactionFailed: "Error al transmitir la transacción.",
      invalidRelayResponse:
        "Formato no válido en el mensaje de respuesta del RPC «relay_tx».",
      incorrectRpcResult:
        "Resultado incorrecto de la llamada RPC a {endpoint}.",
      bnsNameAlreadyRegistered:
        "No se puede comprar un nombre BNS que ya está registrado.",
      transactionTooBigSweep:
        "La transacción es demasiado grande; por favor, utiliza la función «sweep_all» en [masternode -> stakings].",
      cannotConnectDaemonRpc: "No se puede conectar al RPC del daemon.",
      daemonBindLocalOnly:
        "El RPC del daemon local debe estar vinculado únicamente a 127.0.0.1.",
      daemonStartFailed: "Error al iniciar el daemon local.",
      daemonExited: "El daemon local finalizó con el código {code}.",
      daemonStartTimeout:
        "Se agotó el tiempo de espera al iniciar el daemon local.",
      daemonLocalConnectFailed: "No se pudo conectar al daemon local.",
      daemonPortInUse: "El puerto {port} del daemon local está en uso.",
      daemonRemoteConnectFailed: "No se pudo conectar al daemon remoto.",
      swapExpectedAmount: "{error}. Esperado: {amount}",
      bnsSameOwnerAddress: "Misma dirección del propietario",
      bnsSameWalletAddress: "Misma dirección de billetera",
      bnsSameBchatId: "Mismo ID de BChat",
      bnsSameBelnetId: "Mismo ID de Belnet",
      bnsSameEthAddress: "Misma dirección ETH",
      decryptBNSRecord:
        "El registro BNS indicado no existe o no pertenece a esta billetera"
    },
    warnings: {
      retryingBackend: "Reintentando la conexión con el backend...",
      privateKeysAfterSync:
        "Las claves privadas se podrán mostrar cuando la billetera termine de sincronizarse.",
      noKeyImageExport: "No se han encontrado claves para exportar",
      usingLocalNode:
        "No se ha podido acceder al nodo remoto, volviendo al modo local",
      localNodeFailedUsingRemote:
        "No se pudo iniciar el nodo local, utilizando nodo remoto",
      usingRemoteNode: "beldexd no encontrado, utilizando nodo remoto",
      warningPrefix: "Advertencia: {message}",
      retryingRemoteNode:
        "Todavía intentando contactar al nodo remoto (intento {attempt} de {total})..."
    }
  },
  placeholders: {
    enterAmount: "Por favor, ingrese la cantidad",
    additionalNotes: "Notas adicionales",
    addNotesOptional: "Añadir notas (opcional)",
    addPrivateNote: "Añadir una nota privada - Solo tú puedes verla",
    addressBookName: "Nombre asociado a esta dirección",
    addressOfSigner: "Dirección de billetera pública de la firmante",
    beldexAddress: "Introduce una dirección de Beldex o un nombre .bdx",
    bnsName:
      "El nombre que se comprará a través del servicio de nombres Beldex",
    bnsOwner: "La dirección de la billetera de la propietaria",
    bnsBackupOwner:
      "La dirección de la billetera del propietario de la copia de seguridad",
    bnsDecryptName: "Un nombre BNS que te pertenece",
    belnetFullAddress:
      "Dirección belnet completa a la que se asignará el nombre BNS (sin .bdx)",
    enterName: "Ingrese su nombre",
    enterRecipientAddress: "Ingrese la dirección del destinatario de {coin}",
    enterRefundAddress: "Introduce tu dirección de reembolso para {coin}",
    enterAddress: "Ingresa la direccion",
    enteroldPassword: "Ingrese la contraseña anterior",
    enterNewPassword: "Ingrese la nueva contraseña",
    createWalletPassword: "Introducir nueva contraseña",
    reEnterPassword: "Vuelve a introducir la nueva contraseña",
    filterTx: "Buscar por ID, nombre, dirección o importe",
    hexCharacters: "{count} caracteres hexadecimales",
    mnemonicSeed: "Introduce tu semilla de recuperación",
    restoreSeed: "Introduce tu semilla de recuperación de 25 palabras",
    dataToSign:
      "Datos que desea firmar con la clave privada de su dirección principal",
    pasteTransactionId: "Pegar ID de la transacción",
    pasteTransactionProof: "Pegar prueba de la transacción",
    proveOptionalMessage: "Mensaje opcional contra el qué se firma la firma",
    recipientWalletAddress: "Dirección del monedero de destino",
    selectAFile: "Seleccionar archivo",
    transactionNotes: "Notas adicionales para agregar a la transacción",
    bchatId: "El ID de Bchat para vincular al servicio de nombres de Beldex",
    signature: "Firma para verificar",
    unsignedData: "Los datos como deberían verse antes de ser firmados",
    walletName: "Introduce el nombre de tu billetera",
    hexKey: "Clave hexadecimal de 64 caracteres",
    walletPassword: "Introduce la contraseña",
    reEnterWalletPassword: "Escriba la contraseña otra vez",
    enterEthAddress: "Ingrese su dirección ETH",
    enterBelnetId: "Ingrese su ID de Belnet",
    enterBchatId: "Ingrese su ID de BChat",
    enterWalletAddress: "Ingrese su dirección de billetera",
    pasteSignature: "Pegar firma",
    searchCoins: "Buscar monedas",
    signerAddress: "Dirección del firmante",
    dataThatWasSigned: "Datos que fueron firmados",
    searchContacts: "Buscar contactos",
    bnsOwnerShort: "Dirección de billetera del propietario",
    bnsBackupOwnerShort: "Dirección del propietario de la copia de seguridad",
    bnsValueBchat: "Ingrese el valor del ID de BChat",
    bnsValueBelnet: "Ingrese el valor del ID de Belnet",
    bnsValueAddress: "Ingrese el valor de la dirección",
    bnsValueEth: "Ingrese el valor ETH"
  },
  strings: {
    csvReport: "Informe CSV",
    transactionNotesHint:
      "Las notas se guardan para registrar detalles sobre la transacción. Puedes modificarlas seleccionando «Editar nota».",
    durationYear: "{count} año",
    durationYears: "{count} años",
    changePasswordHint:
      "Usa al menos 8 caracteres. Los necesitarás para abrir este monedero.",
    addAddressBookEntry: "Agregar registro a la libreta de direcciones",
    addContact: "Añadir contacto",
    contactsStoredNote:
      "Los contactos se almacenan únicamente en este dispositivo, dentro del archivo cifrado de tu monedero.",
    addressBookDetails: "Detalles de la libreta de direcciones",
    addressBookIsEmpty: "La libreta de direcciones está vacía",
    noContactsYet: "Aún no hay contactos",
    noContactsYetDisc:
      "Guarda las direcciones a las que envías BDX con frecuencia para poder realizar pagos de nuevo con un solo toque.",
    walletSyncingTitle: "La billetera se está sincronizando",
    unusedAddressesSyncingDisc:
      "Las subdirecciones no utilizadas aparecerán aquí una vez que la billetera esté completamente sincronizada.",
    addresses: {
      myPrimaryAddress: "Mi dirección principal",
      myUnusedAddresses: "Dirección no utilizada",
      myUsedAddresses: "Direcciones utilizadas",
      primaryAddress: "Dirección principal",
      // primaryAddress: "Dirección principal",
      subAddress: "Dirección auxiliar",
      subAddressIndex: "Índice {index}",
      primaryAccount: "Cuenta principal",
      scanToSend: "Escanea para enviar BDX a esta billetera"
    },
    advancedOptions: "Configuración avanzada",
    awaitingConfirmation: "En espera de confirmación",
    bannedPeers: {
      title: "Pares vetados (los vetos se anularán si reinicia el monedero)",
      bannedUntil: "Vetado hasta {time}"
    },
    blockHeight: "Altura de bloque",
    ringSize: "Tamaño del anillo",
    height: "Altura",
    cannotSign: "No puedes firmar con una billetera de solo visualización",
    checkTransaction: {
      description:
        "Verificar que los fondos fueron transferidos a un monedero proporcionando el ID de la transacción, la dirección de destino, el mensaje usado para firmar y la firma.\nPara obtener una 'Prueba de Gasto' no es necesario proporcionar la dirección de destino.",
      infoTitles: {
        confirmations: "Confirmaciones",
        inPool: "En la «pool» (grupo)",
        validTransaction: "Transacción válida",
        received: "Cantidad recibida"
      },
      validTransaction: {
        no: "NO",
        yes: "SÍ"
      }
    },
    closing: "Cerrando",
    connectingToBackend: "Conectando con el servicio",
    contribution: "Contribución",
    contributor: "Contribuyente",
    daemon: {
      local: {
        title: "Solo Servicio Local",
        description:
          "Seguridad completa. Se descargará la cadena de bloques entera. No podrá operar hasta que finalice el proceso de sincronización."
      },
      localRemote: {
        title: "Local + solo demonio remoto",
        description:
          "Empiece a operar rápidamente gracias a esta opción predeterminada. Se descargará la cadena de bloques al completo pero se usará un nodo remoto mientras dure la descarga."
      },
      remote: {
        title: "Solo Servicio Remoto",
        description:
          "Menor seguridad. El monedero se conectará a un nodo remoto para realizar cualquier operación."
      }
    },
    destinationUnknown: "Destino Desconocido",
    editAddressBookEntry: "Modificar un registro de la libreta de direcciones",
    expirationHeight: "altura de espiración",
    encryptedBchatValue: "Valor cifrado de Bchat",
    encryptedBelnetValue: "Valor de Belnet cifrado",
    encryptedWalletValue: "Valor de billetera cifrado",
    encryptedEthAddrValue: "Dirección ETH cifrada",
    bns: {
      nextExpiryHeight: "Altura {height}",
      noNamesYet: "Aún no hay nombres BNS",
      noNamesHint:
        "Los nombres que compres con esta billetera aparecerán aquí.",
      buyAName: "Comprar un nombre",
      bchatID: "ID de chat",
      belnetName1Year: "Nombre Belnet 1 año",
      belnetNameXYears: "Nombre Belnet {years} años",
      prices: "Precios :",
      note: "Nota",
      bnsRegistration: "Nombre BNS para registro",
      ownerNotes:
        "Utilice la dirección actual (déjelo en blanco si es la misma billetera) o especifique la dirección si es una billetera diferente",
      ethNotes:
        "Nuestra dirección ETH es compatible con todas las cadenas EVM.",
      records: "Registros BNS",
      addRecord: "Agregar registro",
      fetchNewRecord: "Obteniendo registro BNS de la red...",
      updateOwnerHint:
        "Transferir el nombre a un nuevo propietario o a un propietario de respaldo",
      updateValuesHint: "Cambiar el valor de BChat, Belnet, dirección o ETH",
      duration: "Duración"
    },
    bnsPurchaseDescription:
      "Compre o actualice un registro BNS. Si compra un nombre, puede tardar uno o dos minutos en aparecer en la lista",
    bnsDescription:
      "Aquí puedes encontrar todos los nombres BNS que posee esta billetera. Al descifrar un registro de tu propiedad, se obtienen el nombre y el valor de dicho registro BNS.",
    bnsUpdateDescription:
      "Puedes actualizar el propietario o los valores, pero no ambos a la vez. Para cambiar ambos, actualiza los valores antes de transferir la propiedad.",
    loadingSettings: "Cargando configuración",
    oxenBalance: "Saldo",
    belnetNameDescription:
      "Compre o actualice un nombre en Belnet. Si compra un nombre, puede tardar uno o dos minutos en aparecer en la lista. Para obtener más información sobre Belnet, visite: ",
    oxenUnlockedBalance: "Saldo libre",
    oxenUnlockedShort: "Libre",
    me: "A mí",
    noTransactionsFound: "¡Aún no hay transacciones!",
    notes: "Notas",
    numberOfUnspentOutputs: "Número de salidas no gastadas",
    operator: "Operador",
    paymentID: "ID de pago",
    peerList: "Lista de pares",
    peersConnected: "{count} Conectado",
    peerStateSynced: "Sincronizado",
    peerStateSynchronizing: "Sincronizando",
    peerStateConnecting: "Conectando",
    priorityOptions: {
      automatic: "Automática",
      slow: "Lenta",
      normal: "Normal",
      fast: "Rápida",
      fastest: "La más rápida",
      flash: "destello"
    },
    proveTransactionDescription:
      "Genera un comprobante de tus pagos entrantes o salientes proporcionando el ID de la transacción, la dirección del destinatario y un mensaje opcional. Para los pagos salientes, obtendrás un «comprobante de gasto» (spend proof) que acredita la autoría de la transacción; no es necesario especificar la dirección del destinatario.",
    readingWalletList: "Cargando monederos",
    recentIncomingTransactionsToAddress:
      "Transacciones recientes recibidas en esta dirección",
    recentTransactionsWithAddress: "Transacciones recientes",
    rescanModalDescription:
      "Selecciona un reescaneo completo o un reescaneo solo de las salidas gastadas.",
    saveSeedWarning: "¡Por favor, cópielas y guárdelas en un sitio seguro!",
    saveToAddressBook: "Guardar en la libreta de direcciones",
    keysAvailableAfterSync:
      "Disponible cuando la billetera termine de sincronizarse.",
    seedWords: "Frase de recuperación (Seed)",
    walletCreated: "Cartera creada",
    selectLanguage: "Escoja un idioma",
    masterNodeContributionDescription:
      "Aporta BDX a un masternodo y obtén una parte de sus recompensas. Introduce la clave del masternodo proporcionada por el operador.",
    masterNodeRegistrationDescription:
      "Introduce el comando {registerCommand} generado por el *daemon* que se está registrando para convertirse en *masternode* mediante el comando {prepareCommand}.",
    masterNodeRegistrationNote:
      "El registro emite una transacción de staking desde esta billetera. Asegúrate de que el comando se haya generado en las últimas 2 semanas.",
    masterNodeStartStakingDescription: "Para comenzar a reservar, visite",
    masterNodeStartStakingDescription1: "Pestaña -->",
    noMasterNodesCurrentlyAvailable:
      "Actualmente no hay masternodos disponibles para participar.",
    masterNodeDetails: {
      contributors: "Colaboradores",
      lastRewardBlockHeight: "Altura de la última recompensa",
      lastUptimeProof: "Última prueba de tiempo de actividad",
      noUptimeProof: "Nunca",
      maxContribution: "Contribución máxima",
      minContribution: "Contribución mínima",
      operatorFee: "Tarifa del operador",
      registrationHeight: "Altura de registro",
      unlockHeight: "Altura de desbloqueo",
      reserved: "Reservado",
      masterNodeKey: "Clave de nodo maestro",
      snKey: "Clave MN",
      stakingRequirement: "Requisito de apuesta",
      totalContributed: "Total aportado"
    },
    signAndVerifyDescription:
      "Firme datos con la clave privada de su dirección principal o verifique una firma con una dirección pública.",
    spendKey: "Clave de gasto (spend key)",
    spendKeyHint:
      "Si no se proporciona la clave de gasto, la billetera se restaurará en modo de solo visualización.",
    startingDaemon: "Iniciando servicio",
    startingWallet: "Iniciando monedero",
    switchToDateSelect: "Cambiar a selección por fecha",
    progress: {
      gettingTransactionInfo: "Obteniendo información de la transacción",
      cancelTransactionFromConfirm:
        "Cancelar la transacción desde el cuadro de diálogo de confirmación",
      sendingTransaction: "Enviando transacción",
      sendingRenewMapping: "Enviando transacción de renovación de mapeo",
      unlocking: "Desbloqueando...",
      registering: "Registrando...",
      staking: "Realizando staking...",
      gettingSweepAllInfo:
        "Obteniendo información de la transacción para transferir todos los fondos",
      sweepingAll: "Transfiriendo todos los fondos"
    },
    syncingDaemon: "Sincronización de Daemon",
    switchToHeightSelect: "Cambiar a selección por altura",
    transactionID: "ID de la transacción",
    transactionConfirmed: "confirmada",
    transactions: {
      amount: "Cantidad",
      description: "Transacción {type}",
      fee: "Comisión",
      paidBySender: "pagada por el remitente",
      received: "Recibida",
      sent: "Enviada",
      sentTo: "Transacción {type} enviada a",
      timestamp: "Fecha y hora",
      date: "Fecha",
      filterByDate: "Filtrar por fecha",
      clearDateRange: "Borrar filtro de fecha",
      filtersLabel: "Filtros",
      filteredCount: "{shown} de {total} transacciones",
      types: {
        all: "Todas",
        incoming: "Recibir",
        outgoing: "Enviado",
        pending: "Pendiente",
        pendingIncoming: "Recibida pendiente",
        pendingOutgoing: "Emitida pendiente",
        miner: "Minero",
        masterNode: "Nodo de Servicio",
        governance: "Gobernanza",
        bns: "Bns",
        stake: "«Staking»",
        failed: "Fallida"
      },
      tabs: {
        incoming: "Entrante",
        outgoing: "Saliente"
      },
      recentCount: "{count} recientes",
      noFilterResults: "No hay transacciones que coincidan con estos filtros",
      noFilterResultsHint: "Prueba con otro tipo, búsqueda o rango de fechas.",
      clearFilters: "Borrar filtros"
    },
    unlockingAtHeight: "Desbloqueo en altura {number}",
    unspentOutputs: "Salidas no gastadas",
    userNotUsedAddress: "No ha utilizado esta dirección",
    userUsedAddress: "Ha utilizado esta dirección",
    version: "Versión",
    viewKey: "Clave de visualización («view key»)",
    viewOnlyMode:
      "Este monedero solo permite visualizar operaciones. Por favor, abra uno completo para poder transferir fondos.",
    website: "sitio web",
    privacy: "Privacidad",
    normal: "Normal",
    unitKbps: "Kb/s",
    aboutPanel: {
      walletVersion: "Versión de la billetera",
      daemonVersion: "Versión del demonio",
      copyright: "Derechos de autor (c) - 2018-2021, Beldex",
      rights: "Todos los derechos reservados."
    },
    availableBalance: "Saldo disponible",
    confirmed: "Confirmado",
    showBalance: "Mostrar",
    hideBalance: "Ocultar",
    electronWallet: "Electron Wallet",
    languageDefault: "Por defecto",
    walletCount: "{count} almacén | {count} almacenes",
    selectWalletToUnlock: "Selecciona un almacén cifrado para desbloquearlo",
    opened: "Abierto",
    privacyCurrencies: "Monedas centradas en la privacidad",
    allCurrencies: "Todas las monedas",
    noCoinsFound: "No se encontraron monedas",
    deregisteredNode: "Nodo dado de baja",
    deregisteredNodes: "Nodos dados de baja",
    none: "Ninguno",
    pageInternalError: "Error interno",
    newVersionAvailable:
      "Hay una nueva versión de Beldex Electron Wallet disponible. Por favor, actualiza tu billetera desde el sitio web oficial de Beldex.",
    walletsStoredIn:
      "Los archivos del almacén se almacenan localmente en {path}",
    walletModeSubtitle:
      "Elige el método de aprovisionamiento para el almacén local cifrado",
    createWalletHint: "Generar una nueva clave de almacén",
    createWalletSubtitle: "Inicializar los parámetros del almacén cifrado",
    restoreWalletHint: "Restaurar mediante una frase de 24 o 25 palabras",
    restoreWalletSubtitle:
      "Restaurar una billetera cifrada a partir de una frase semilla o claves",
    viewOnlyBadge: "Solo lectura",
    viewOnlyTitle: "Esta billetera es de solo lectura.",
    viewOnlyDescription:
      "Por favor, carga la billetera completa para poder enviar monedas.",
    spendKeyNotLoaded: "Clave de gasto no cargada",
    viewOnlyTag: "Solo lectura",
    noSpendKeyViewOnly:
      "No hay clave de gasto; esta billetera se restaurará en modo de SOLO LECTURA. Puedes ver el saldo y las transferencias entrantes, pero no puedes enviar BDX desde ella.",
    restorePointSubtitle: "Paso 2 / 2 · elige desde dónde comenzar el escaneo",
    restoreFirstBlockHint:
      "Restaurando desde el primer bloque ({date}) para no omitir ninguna transacción. Si sabes aproximadamente cuándo se creó esta billetera, elegir una fecha posterior hará que la restauración sea mucho más rápida.",
    currentHeight: "Altura actual: {height}",
    passwordsMatch: "Las contraseñas coinciden",
    restoreKeysSubtitle: "Paso 1 / 2 · introduce las claves de tu billetera",
    restoreFromSeedTab: "Restaurar desde una frase semilla",
    restoreFromKeysTab: "Restaurar desde claves",
    seedWordsHint: "Separa las palabras con espacios",
    seedWordCount: "{count} / 25 palabras",
    importWalletHint: "Archivos .keys, .wallet o un blob JSON cifrado",
    languageRegional: "Regional",
    networkActive: "{network} activa",
    connectionTopology: "Seleccione la topología de conexión",
    ringCtEnforced: "Cifrado: Ring-CT obligatorio",
    netTypes: {
      mainnet: "Red principal",
      stagenet: "Red de pruebas intermedia",
      testnet: "Red de pruebas"
    },
    availableShort: "Disponible",
    rescanFullHint:
      "Reconstruye el saldo y el historial desde la altura de restauración. El más lento.",
    rescanSpentHint: "Vuelve a comprobar qué salidas se han gastado. Rápido.",
    privateKeysWarning:
      "Nunca comparta su semilla de recuperación o claves. Cualquiera con ellas puede gastar sus BDX. Guárdelas fuera de línea en un lugar seguro.",
    primaryAddressLabel: "Dirección principal",
    stakingSummary: "Resumen de staking",
    totalStaked: "Total en staking",
    rewardsEarned: "Recompensas obtenidas",
    activeStakes: "Stakes activos",
    deregisteredStakes: "Dado de baja",
    unlockPeriod: "Período de desbloqueo",
    unlockPeriodValue: "15 / 30 d",
    stakingUnlockNote:
      "Desbloquear un stake toma 15 o 30 días, dependiendo de si fue desbloqueado por un contribuyente o si el nodo fue dado de baja.",
    masterNodesHint: "Masternodes",
    noActiveStakes: "No hay stakes activos",
    stakingSummaryNote:
      "El staking contribuye a la seguridad de la red Beldex. Una vez puestos en staking, los BDX se desbloquean después de 15 o 30 días, dependiendo de si el usuario retiró sus fondos o si el nodo fue dado de baja.",
    readStakingDocs: "Lea la documentación sobre staking",
    noActiveStakesHint:
      "Para comenzar a hacer *staking*, abre la pestaña «Stake» y aporta BDX a un *masternode*.",
    bnsServiceHint: "Servicio de Nombres Beldex",
    encryptedRecord: "Registro encriptado",
    purchaseSummary: "Resumen de compra",
    estimate: "Estimación",
    price: "Precio",
    total: "Total",
    bnsPurchaseNote:
      "Puede tardar uno o dos minutos en aparecer un nombre nuevo en «My BNS».",
    yourNames: "Sus nombres",
    activeNames: "Activo",
    expiringSoon: "Vencen pronto",
    nextExpiry: "Próximo vencimiento",
    bnsRenewNote:
      "Renueve un nombre antes de su altura de vencimiento para conservarlo.",
    bnsRenewExtendNote:
      "La renovación extiende el plazo de vencimiento a partir de la fecha de caducidad actual, no desde hoy.",
    masterNodeRegistered: "Registrado",
    masterNodeDeregistered: "Dado de baja",
    keyImage: "Imagen de clave",
    signature: "Firma",
    operatorFee: "Tarifa del operador",
    masterNodeKeyShort: "Clave MN",
    masterNodesNoneAvailable:
      "Actualmente no hay masternodes disponibles para contribución."
  },
  titles: {
    addressBook: "Libreta de direcciones",
    addressDetails: "Detalles de la dirección",
    contactBook: "Libreta de contactos",
    advanced: {
      checkTransaction: "Comprobar transacción",
      prove: "Verificar",
      signAndVerify: "Firmar / Verificar",

      sign: "firmar",
      verify: "Verificar",
      proofsHowTitle: "Cómo funcionan las pruebas",
      proofsHint: "Avanzado",
      proofProveHint: "Genere una prueba de que envió o recibió un pago.",
      proofCheckHint: "Verifique una prueba que alguien compartió con usted.",
      proofSignHint:
        "Firme un mensaje con su dirección, o verifique una firma.",
      proofsNote:
        "Las pruebas nunca revelan sus claves privadas. Solo compártalas con la persona que las solicitó."
    },
    availableForContribution: "Masternodos disponibles para participar",
    changePassword: "Modificar contraseña",
    configure: "Ajustes de configuración",
    currentlyStakedNodes: "Nodos actualmente en «staking»",
    bnsRecordDetails: "Detalles del registro BNS",
    bnsBchatRecords: "registros de chat",
    bnsBelnetRecords: "registros de belnet",
    importFromFile: "Importar desde archivo",
    privateKeys: "Claves privadas",
    rescanWallet: "Volver a examinar monedero",
    restoreFromSeed: "Restaurar desde semilla",
    bnsServices: "servicio BNS",
    bns: {
      purchase: "Comprar BNS",
      myBns: "Mi BNS"
    },
    masterNode: {
      registration: "Registrar",
      staking: "Participar (Stake)",
      myStakes: "Mis participaciones"
    },
    masterNodeDetails: "Detalles del nodo maestro",
    settings: {
      title: "Configuración",
      tabs: {
        general: "General",
        language: "Idioma",
        peers: "Pares",
        about: "Acerca de"
      }
    },
    transactionDetails: "Detalles de la transacción",
    details: "Detalles",
    transactions: "Transacciones",
    wallet: {
      createNew: "Crear un monedero nuevo",
      createdOrRestored: "Monedero creado/restaurado",
      walletRestored: "Monedero restaurado",
      walletCreated: "Monedero creado",
      walletImported: "Cartera importada",
      importFromFile: "Importar monedero de un archivo",
      useExistingWallet: "Usar la billetera existente",
      restore: "Restaurar",
      importFromLegacyGUI: "Importar monedero de una interfaz gráfica heredada",
      importFromOldGUI: "Importar monedero de una interfaz gráfica antigua",
      restoreFromSeed: "Restaurar monedero mediante semilla",
      restoreViewOnly: "Restaurar monedero de solo visualización"
    },
    chooseLanguage: "Elige lengua",
    yourWallets: "Sus Monederos",
    swap: {
      swap: "Intercambio",
      exchange: "Intercambio",
      privacySwap: "Intercambio Privado",
      privacySwapDescription:
        "Tu intercambio será seguro con esta función de intercambio privado. Tu identidad no será visible.",
      history: "Historia",
      unsupportedpair: "Par de intercambio no admitido",
      minimumAmt: "La cantidad mínima es",
      maximumAmt: "La cantidad máxima es",
      minimumAmtSuffix: "para este par. Aumenta la cantidad para continuar.",
      maximumAmtSuffix: "para este par. Disminuye la cantidad para continuar.",
      transactionDetails: "Detalles de la transacción",
      youSend: "Usted envía",
      exchangeRate: "Tipo de cambio",
      fixedRate: "Tipo de interés fijo",
      fixedRateUpdateSec: "La tarifa fija se actualiza cada 30 segundos.",
      serviceFee: "Tarifa de servicio",
      fees: "Honorarios",
      allTheFees: "Todos los honorarios incluidos en la tarifa.",
      networkFee: "Tarifa de red",
      youGet: "Usted obtiene",
      floatingExchangeRate: "Tipo de cambio flotante",
      fixedExchangeRate: "Tipo de cambio fijo",
      stillProcessing:
        "Su transacción anterior aún se está procesando. Puedes crear uno nuevo en 15 minutos.",
      minimumExchangeAmtAbove: "El monto mínimo de cambio está por encima",
      for: "para",
      maximumExchangeAmtUnder: "El importe máximo de cambio está por debajo",
      floatingRateDisc:
        "La tasa flotante puede cambiar en cualquier momento debido a las condiciones del mercado, por lo que es posible que reciba más o menos criptomonedas de lo esperado.",
      fixedRateExactAmtDisc:
        "Con la tasa fija, recibirás la cantidad exacta de criptomonedas que ves en esta pantalla.",
      walletAddress: "Dirección de billetera",
      myWalletRequire: "mi billetera requiere",
      agreeWith: "estoy de acuerdo con",
      termOfUse: "Condiciones de uso",
      and: "y",
      privacyPolicy: "política de privacidad",
      checkout: "Verificar",
      blockchain: "cadena de bloques",
      exchangefee: "Tarifa de cambio",
      exchangeFeeIncluded:
        "La tarifa de cambio ya está incluida en el monto mostrado que recibirás",
      networkFeeIncluded:
        "La tarifa de red ya está incluida en el monto mostrado que recibirás",
      guaranteeFee: "Tarifa Garantizada",
      refundAddress: "Dirección de reembolso",
      exchanging: "Intercambio",
      confirmingProcess: "Confirmando en progreso",
      Once: "Una vez",
      confirmedInBlockchain:
        "está confirmado en la cadena de bloques, comenzaremos a intercambiarlo con",
      seenInputExplorer: "Ver hash de entrada en el explorador",
      to: "a",
      pleaseWait: "El proceso tardará unos minutos. espere por favor.",
      sendFundsToWallet: "Enviar fondos a su billetera",
      waitHere: "No tienes que esperar aquí.",
      newTransaction: "Puede iniciar una nueva transacción.",
      checkStatus:
        "Siempre puedes verificar el estado de esta transacción en transacción",
      // history: "history",
      transactionPreview: "Vista previa de la transacción",
      transactionID: "ID de transacción",
      changellyAddress: "Dirección de intercambio",
      completed: "Terminada",
      amountTo: "Cantidad a",
      amountReceived: "Cantidad recibida",
      amountSend: "Cantidad enviada",
      inputHash: "hash de entrada",
      outputHash: "Hash de salida",
      amountFrom: "Cantidad de",
      paymentNotReceived:
        "Los fondos no se recibieron en {duration}. Por favor verifique las tarifas y cree una nueva transacción",
      downloadCsv: "Descargar CSV",
      status: "Estado",
      date: "fechas",
      exchangeAmount: "Monto del cambio",
      receiver: "Receptor",
      confirmations: "Confirmaciones",
      sendFundDisc: "Envíe fondos a la siguiente dirección",
      timeLeft: "Tiempo restante para enviar",
      guaranteedRateDisc: "La tarifa garantizada ha sido cancelada",
      sendFundsAboveAddress:
        "Tenga en cuenta que solo puede enviar fondos a la dirección anterior",
      once: "una vez",
      swapMaintenance: "BDX Swap está temporalmente en mantenimiento",
      tryAgainSomeTimes:
        "Por favor, inténtalo de nuevo más tarde. Tus fondos y los intercambios abiertos no se ven afectados.",
      afterYourFirstTxn: "Después de su primera transacción",
      youWillBeViewHere: "Lo podrás ver aquí",
      openHistory: "Historia Abierta",
      newTransactionBtn: "Nueva transacción",
      exchangePair: "Par de intercambio",
      exchangePairDisc: "Establecer el par de intercambio preferido",
      walletAddressDisc:
        "Complete los detalles de la dirección de la billetera criptográfica",
      payment: "Pago",
      paymentDisc: "Deposite el monto requerido para el cambio.",
      exchangeDisc: "Espere a que se complete su transacción",
      paymentConfirm: "Confirmar y realizar pago",
      minimumAmtChanged:
        "Se cambia el valor del importe mínimo, el nuevo valor es ",
      maximumAmtChanged:
        "Se cambia el valor del importe máximo, el nuevo valor es ",
      youSent: "Usted envió",
      ratesRefresh: "Las tasas se actualizan cada 30 s",
      aggregatorBadge: "Aggregator",
      aggregatorExchangesBadge:
        "Agregador · Más de 20 plataformas de intercambio",
      allFeesIncluded: "Todas las comisiones incluidas",
      allTokens: "Todos los tokens",
      category: "CATEGORÍA",
      category_rwa: "RWA",
      category_private: "Privadas",
      category_hot: "Populares",
      bestFixed: "Mejor tasa fija",
      bestOffer: "Mejor oferta",
      bestRate: "Mejor tasa",
      chooseOffer: "Elige una oferta",
      chooseOfferStep: "Elige la oferta",
      continueToPayment: "Continuar al pago",
      editPair: "Editar par",
      eta: "Tiempo est.",
      etaMinutes: "{duration} min",
      fastest: "Más rápida",
      fixedLabel: "Fija",
      fixedOffersCount: "{count} ofertas a tasa fija",
      fixedRateGuaranteed:
        "Tipo de cambio fijo: la cantidad que recibes está garantizada. El tipo de cambio queda fijado durante 10:00 minutos una vez que continúas.",
      floatLabel: "Variable",
      floatOffersCount: "{count} ofertas a tasa variable",
      floatRateNotice:
        "Tipo de cambio variable: suele ofrecer la mejor cantidad, pero el importe final puede variar según el mercado hasta que se complete el intercambio.",
      foundCount: "Resultados: {count}",
      memoTag: "Memo / etiqueta",
      minimumAmount: "Mínimo:",
      maximumAmount: "Máximo:",
      moreNetworks: "Más",
      mostPopular: "Más populares",
      networkOnlyWarning:
        "Envía {coin} únicamente a través de la red {network}. Los fondos enviados a través de otra red se perderán.",
      networksShown:
        "Mostrando {shown} de {total} redes · desplázate para ver más",
      noQuote: "No hay cotización disponible",
      offerAboveMax: "Máx. {amount} {coin}",
      offerBelowMin: "Mín. {amount} {coin}",
      offerPosition: "La mejor de {count} ofertas",
      offerPreview: "Vista previa de la oferta",
      offersAll: "Todas",
      offersCount: "{count} ofertas",
      offersEmpty: "No hay ofertas para este par y esta cantidad.",
      offersFixed: "Fija",
      offersFloat: "Variable",
      partner: "Socio",
      partnerTermsAgreePrefix: "Acepto las",
      partnerTermsAgreeSuffix: "de {partner}",
      partnerTermsUnavailable: "Condiciones del socio no disponibles",
      pasteContractHint:
        "Consejo: pega la dirección de un contrato para encontrar un token.",
      primaryAccount: "Cuenta principal",
      usePrimaryAccount: "Usar cuenta principal",
      quickExchange: "Intercambio rápido",
      quickExchangeLead:
        "Hemos seleccionado la mejor oferta disponible para tu par. Revisa y continúa.",
      quickExchangeLeadOwnWallet:
        "Hemos seleccionado la mejor oferta disponible para tu par. Revisa y continúa.",
      quickExchangeNext:
        "A continuación: verificación de la dirección de la billetera → Confirmación → Pago.",
      rate: "Tasa",
      rateChangedConfirm:
        "La tasa ha cambiado. Ahora recibirás {amount} {coin}. ¿Continuar?",
      rateChangedTitle: "La tasa cambió",
      rateRefresh: "Actualización de la tasa",
      ratesRefreshEvery: "Las tasas se actualizan cada {seconds} s",
      ratesRefreshIn: "Las tasas se actualizan en {seconds} s",
      receiveTo: "Recibir en",
      refundAddressOptional: "Dirección de reembolso (opcional)",
      refundAddressRequired: "Dirección de reembolso (obligatoria)",
      refundPlaceholder:
        "Tu dirección de {coin}, en caso de que falle el intercambio",
      resultsCapped:
        "Mostrando {shown} de {total}. Escribe para filtrar la lista.",
      resultsOn: "Tokens en {network}",
      searchNetwork: "Buscar red",
      searchTokenPlaceholder:
        "Buscar por nombre, ticker o dirección del contrato",
      seeAllOffers: "Ver todas las ofertas",
      selectCoinToReceive: "Selecciona la moneda que vas a recibir",
      selectCoinToSend: "Selecciona la moneda que vas a enviar",
      sortBestRate: "Mejor tasa",
      sortFastest: "Más rápida",
      sortedByBestRate: "ordenado por la mejor tarifa",
      sortedByFastest: "ordenado por el más rápido",
      sortLabel: "Ordenar",
      statusVerifying: "Verificando",
      swapspaceHomeNote:
        "«Ver ofertas» compara las tasas en tiempo real de todas las plataformas asociadas. «Intercambio rápido» elige la mejor oferta para ti.",
      swapspaceTab: "SwapSpace",
      swapspaceTermsAccept: "Acepto las",
      termsOfService: "Condiciones de servicio",
      termsOfUse: "Condiciones de uso",
      tokensCount: "{count} tokens",
      topRate: "Mejor tasa",
      unavailable: "No disponible",
      viewOffers: "Ver ofertas",
      youGetBest: "Obtendrás (la mejor oferta)",
      youGetBestFixed: "Obtendrás (la mejor oferta a tasa fija)",
      youGetBestFloat: "Obtendrás (la mejor oferta a tasa variable)",
      confirmingDeposit: "Confirmando depósito",
      inProgress: "En curso",
      waitHereDesc:
        "Puede iniciar una nueva transacción y verificar el estado de esta en cualquier momento en",
      depositAddress: "Dirección de depósito",
      swapHistory: "Historial de swaps",
      swaps: "Intercambios (*swaps*)",
      noSwapsYet: "Aún no hay intercambios",
      noSwapsYetDisc:
        "Intercambia BDX por más de 100 criptomonedas. Cada intercambio que realices aparecerá aquí con su estado en tiempo real.",
      newExchange: "Nuevo intercambio",
      statusPending: "Pendiente",
      statusCompleted: "Completado",
      statusWaiting: "Esperando",
      statusRefund: "Reembolso",
      statusFailed: "Fallido",
      statusExpired: "Expirado",
      allStatuses: "Todos los estados",
      statusFilterLabel: "Estado: {status}",
      noMatchingSwaps: "Ningún swap coincide con este filtro",
      noMatchingSwapsDisc:
        "Ninguno de tus {count} intercambios tiene el estado «{status}». Prueba con otro estado o borra el filtro.",
      clearFilter: "Borrar filtro",
      swapStatus: "Estado del swap",
      depositWindowExpired:
        "La ventana de depósito expiró después de {duration}",
      depositWindowExpiredShort: "La ventana de depósito expiró",
      durationHours: "{n} hora | {n} horas",
      durationMinutes: "{n} minuto | {n} minutos",
      reviewBeforePaying: "Revisar antes de pagar",
      estimate: "Estimación",
      waitingDeposit: "Esperando su depósito",
      checkedAgo: "Comprobado hace {seconds} s",
      network: "RED",
      giveCorrectAddress:
        "Por favor, asegúrese de ingresar la dirección correcta para la red seleccionada. De lo contrario, perderá sus fondos.",
      swapType: "Tipo de swap",
      extraIdNotice:
        "Por favor, especifica el {extraId} para tu dirección de recepción de {coin}, si tu billetera lo proporciona. Si lo omites, la transacción no podrá realizarse. Si tu billetera no requiere un {extraId}, desmarca la casilla.",
      blocksCount: "{count} bloques"
    },
    bnsNames: "Nombres BNS",
    masternode: "Masternode",
    activityLedger: "Registro de actividad",
    myWallet: "Mi billetera",
    selectWalletMode: "Seleccionar el modo de billetera"
  }
};
