export default {
  buttons: {
    // All button text is uppercased in the gui
    advanced: "Avancé",
    new: "Nouveau",
    addAddressBook: "Ajouter au carnet d'adresses",
    addWallet: "Ajouter un portefeuille",

    all: "Tout",
    back: "Retour",
    browse: "Parcourir",
    cancel: "Annuler",
    change: "Modifier",
    changePassword: "Changer le mot de passe",
    check: "Vérifier",
    clear: "Effacer",
    clearAll: "Tout effacer",
    close: "Fermer",
    ok: "OK",
    prev: "Précédent",
    importWalletAction: "Importer un portefeuille",
    restoreViewOnlyWallet:
      "Restaurer un portefeuille en mode « lecture seule »",
    contacts: "Contacts",
    copy: "copie",
    copyJson: "Copier JSON",
    copyAddress: "Copier l'adresse",
    copyData: "Copier les données",
    copySignature: "Copier la signature",
    createWallet: "Créer un portefeuille",
    decrypt: "Déchiffrer",
    addRecord: "Ajouter un BNS",
    delete: "Supprimer",
    done: "Terminé",
    edit: "Modifier",
    editNotes: "Modifier les notes",
    enter: "Entrer",
    export: "Exporter",
    fromBlockheight: "De la hauteur du bloc",
    generate: "Générer",
    import: "Importer",
    importWallet: "Importer un portefeuille | Importer des portefeuilles",
    bns: "Service de noms BELDEX",
    min: "min",
    max: "Max",
    paste: "Coller",
    next: "Suivant",
    openWallet: "Ouvrir un portefeuille",
    purchase: "Achat",
    receive: "Recevoir",
    registerMasterNode: "Enregistrer un nœud maître (Master Node)",
    renew: "Renouveler",
    rescan: "Analyser à nouveau (Rescan)",
    restoreWallet: "Restaurer un portefeuille",
    refresh: "Rafraîchir",
    save: "Enregistrer",
    saveTxNotes: "Sauvegarder les notes de transaction",
    selectLocation: "Emplacement",
    selectWalletFile: "Parcourir",
    send: "Envoyer",
    sendCoins: "ENVOYER DES PIECES",
    masterNode: "Masternode",
    settings: "RÉGLAGES",
    showQRCode: "AFFICHER LE QR CODE",
    showTxDetails: "Détails TXN",
    sign: "Signe",
    stake: "Staker (Participer au staking)",
    sweepAll: "Tout transférer (Sweep All)",
    unlock: "Déverrouiller",
    update: "Mise à jour",
    verify: "Vérifier",
    viewOnExplorer: "Voir dans l'explorateur",
    copyId: "Copier l'identifiant",
    copiedId: "Identifiant copié",
    saveContact: "Enregistrer le contact",
    add: "Ajouter",
    bnsUpdate: "Mise à jour du BNS",
    bnsRenew: "BNS Renouveler",
    downloadUpdate: "Télécharger la mise à jour",
    later: "Plus tard",
    allowAccess: "Autoriser l'accès",
    notNow: "Pas maintenant",
    goToStake: "Aller au staking",
    clearForm: "Tout effacer",
    authorizeTransfer: "Autoriser le transfert",
    startOver: "Recommencer",
    generateProof: "Générer une preuve"
  },
  dialog: {
    updateAvailable: {
      title: "Mise à jour disponible",
      subtitle: "Beldex Electron Wallet",
      message:
        "Une {newVersion} du portefeuille Beldex Electron est disponible. Veuillez mettre à jour votre portefeuille depuis le site officiel de Beldex.",
      newVersion: "nouvelle version",
      downloadLink: "Lien de téléchargement officiel"
    },
    // Generic buttons
    buttons: {
      ok: "OK",
      cancel: "Annuler",
      open: "OUVRIR"
    },

    // Dialogs
    banPeer: {
      title: "Pair exclu",
      peerDetailsTitle: "Détails du pair",
      message:
        "Entrez le temps en secondes pour exclure un pair.\nDefaut 3600 = 1 heure.",
      ok: "Pair exclu",
      description:
        "Entrez la durée de bannissement du pair en secondes.\nPar défaut 3600 = 1 heure (86400 = 24 heures)",
      targetIp: "IP cible :",
      lengthPlaceholder: "Entrer la durée",
      minimum: "Minimum : 60s",
      invalid: "Entrez au moins 60 secondes.",
      banAction: "Bannir le pair"
    },
    copyAddress: {
      title: "Adresse de copie",
      message:
        "Un identifiant de paiement est associé à cette adresse.\nAssurez-vous de copier l'identifiant de paiement séparément."
    },
    copyPrivateKeys: {
      title: "Copier {type}",
      message:
        "Faites attention à qui vous envoyez vos clés privées, car ils peuvent contrôler vos fonds.",
      seedWords: "mots-clés",
      viewKey: "Clé d’affichage",
      spendKey: "Clé de dépenses"
    },
    confirmPurchase: {
      title: "Confirmer l'achat",
      message: "Consultez le dossier BNS avant de payer.",
      ok: "Confirmer et payer"
    },

    deleteAddress: {
      title: "Supprimer l'adresse",
      message: "Êtes-vous sûr de vouloir supprimer cette adresse ?",
      heading: "Supprimer le contact",
      question: "Êtes-vous sûr de vouloir supprimer {name} de vos contacts ?"
    },
    discardEdit: {
      title: "Es-tu sûr?",
      message: "Êtes-vous sûr de vouloir supprimer la modification ?",
      ok: "Continuer",
      cancel: "Annuler",
      heading: "Abandonner les modifications ?",
      question: "Vous avez des modifications non enregistrées pour ce contact.",
      keepEditing: "Continuer l'édition"
    },
    showMasterNode: {
      title: "Afficher le nœud maître",
      message: "Voulez-vous continuer ?",
      masterNode: "Nœud maître"
    },
    deleteWallet: {
      title: "Supprimer le portefeuille",
      message: "Voulez-vous vraiment supprimer le portefeuille actuel ?",
      ok: "Supprimer",
      heading: "Supprimer le portefeuille",
      warning:
        "Cela supprime les fichiers du portefeuille de cet ordinateur. Vous ne pouvez le restaurer qu'avec votre phrase de récupération.",
      confirm: "Supprimer le portefeuille",
      deleting: "Suppression du portefeuille..."
    },
    exit: {
      title: "Quitter",
      message: "Êtes-vous sûr de vouloir quitter le portefeuille ?",
      ok: "Quitter le portefeuille",
      heading: "Quitter le portefeuille",
      question: "Êtes-vous sûr de vouloir quitter le portefeuille ?",
      confirm: "Quitter"
    },
    keyImages: {
      title: "{type} images clés",
      subtitle:
        "Exportez des images clés pour un portefeuille en lecture seule ou réimportez-les.",
      message: "Souhaitez-vous {type} les images clés ?",
      export: "Exporter",
      exportHint: "Écrire des images clés dans un fichier",
      import: "Importer",
      importHint: "Charger des images clés à partir d'un fichier"
    },
    bnsUpdate: {
      title: "Mettre à jour l'enregistrement BNS",
      message: "Souhaitez-vous mettre à jour l'enregistrement BNS ?",
      ok: "Mise à jour"
    },
    noPassword: {
      title: "Aucun mot de passe défini",
      message:
        "Êtes-vous sûr de vouloir créer un portefeuille sans mot de passe ?",
      ok: "Oui"
    },
    password: {
      title: "Entrez votre mot de passe de portefeuille",
      message:
        "Appuyez simplement sur « Entrée » si vous n'avez pas défini de mot de passe :)",
      heading: "Entrez le mot de passe du portefeuille",
      subtitle: "Entrez le mot de passe de votre portefeuille pour continuer.",
      unlocking: "Déverrouillage · {name}",
      placeholder: "Entrer le mot de passe",
      hint:
        "Cliquez simplement sur « Déverrouiller » si vous n'avez pas défini de mot de passe pour ce portefeuille.",
      unlock: "Déverrouiller",
      showPassword: "Afficher le mot de passe",
      hidePassword: "Masquer le mot de passe"
    },
    purchase: {
      title: "Nom d'achat",
      message: "Souhaitez-vous acheter le nom ?",
      ok: "Achat"
    },
    renew: {
      title: "Renouveler le nom",
      message: "Souhaitez-vous renouveler le nom ?",
      ok: "Renouveler"
    },
    registerMasterNode: {
      title: "Enregistrer le nœud de master",
      message: "Voulez-vous enregistrer le nœud de master ?",
      ok: "S'inscrire"
    },
    rescan: {
      title: "Réanalyser le portefeuille",
      message:
        "Avertissement: Quelques informations sur les transactions précédentes \nTelles que l'adresse du destinataire seront perdues.",
      ok: "RÉANALYSER"
    },
    restart: {
      title: "REDÉMARRER",
      message:
        "Les modifications nécessitent un redémarrage. Voulez-vous redémarrer maintenant ?",
      ok: "Redémarrer le portefeuille",
      heading: "Redémarrer le portefeuille",
      confirm: "Redémarrer"
    },
    showPrivateKeys: {
      title: "Afficher les clés privées",
      message: "Voulez-vous afficher vos clés privées ?",
      ok: "Afficher les clés",
      subtitle:
        "Entrez le mot de passe de votre portefeuille pour révéler les clés."
    },
    stake: {
      title: "Staker",
      message: "Voulez-vous miser ?",
      ok: "Staker"
    },
    sweepAll: {
      title: "Tout transférer (Sweep all)",
      message: "Voulez-vous tout transférer ?",
      ok: "Tout transférer"
    },
    sweepAllWarning: {
      title: "Avertissement concernant le regroupement des fonds (« Sweep »)",
      message:
        "Vous êtes sur le point de regrouper tous vos fonds non dépensés en effectuant une transaction vers vous-même. Votre portefeuille pourrait afficher temporairement un solde de 0 ; après 10 blocs, vos fonds seront débloqués et vous pourrez reprendre le « staking » normalement.",
      ok: "Continuer"
    },
    switchWallet: {
      title: "Changer de portefeuille",
      closeMessage: "Êtes-vous sûr de vouloir fermer le portefeuille actuel ?",
      restartWalletMessage:
        "Êtes-vous sûr de vouloir fermer et redémarrer le portefeuille ?",
      restartMessage:
        "Le portefeuille RPC est en cours de synchronisation. \nSi vous souhaitez changer de portefeuille, vous devez redémarrer l'application. \nVous allez perdre votre progression concernant la  synchronisation, vous devrez à nouveau analyser la blockchain."
    },
    transactionDetails: {
      title: "Détails de la transaction",
      subtitle: "Données brutes renvoyées par le portefeuille",
      ok: "Fermer"
    },
    transfer: {
      title: "Transfert",
      message: "Voulez-vous envoyer la transaction ?",
      ok: "Envoyer"
    },
    confirmTransaction: {
      title: "Confirmer l'envoi",
      subtitle: "Vérifiez le transfert avant sa diffusion.",
      sendTo: "Envoyer à",
      priority: "Priorité"
    },
    confirmUpdate: {
      title: "Confirmer la mise à jour",
      ok: "Mettre à jour"
    },
    confirmRenew: {
      title: "Confirmer le renouvellement",
      ok: "Renouveler"
    },
    unlockConfirm: {
      title: "Confirmer le déverrouillage",
      ok: "Déverrouiller"
    },
    unlockMasterNode: {
      title: "Déverrouiller le nœud de master",
      confirmTitle: "Confirmer le déverrouillage",
      message: "Voulez-vous déverrouiller le nœud de master ?",
      ok: "Déverrouiller"
    },
    unlockMasterNodeWarning: {
      title: "Avertissement de déverrouillage du nœud maître",
      message:
        "Débloquer une participation partielle dans un nœud entraînera également le déblocage pour tous les autres participants. Si vous participez à un nœud partagé, il est préférable d'informer l'opérateur et les autres participants de votre intention de débloquer votre participation.",
      ok: "Continuer"
    },
    update: {
      availableTitle: "Mise à jour de Beldex Electron Wallet disponible",
      readyMessage:
        "Une nouvelle version de Beldex Electron Wallet est disponible.",
      readyDetail:
        "Cliquez sur « Redémarrer le portefeuille » pour appliquer la mise à jour.",
      versionMessage: "Beldex Electron Wallet v{version} est disponible.",
      manualDetail:
        "Les mises à jour automatiques ne sont pas prises en charge pour ce format de paquet. Veuillez télécharger et installer manuellement la dernière version.",
      failedTitle: "Impossible d'effectuer la mise à jour",
      failedMessage:
        "La mise à jour de Beldex Electron Wallet a échoué, mais une nouvelle version est disponible. Veuillez vous rendre sur https://beldex.io/ pour installer manuellement la nouvelle version."
    },
    startupError: {
      title: "Erreur au démarrage",
      message: "Beldex Wallet est déjà ouvert, ou le port {port} est utilisé."
    },
    savePng: {
      title: "Enregistrer l'image dans un fichier"
    },
    saveCsvReport: {
      title: "Enregistrer le rapport CSV",
      filterName: "CSV (délimité par des virgules)"
    },
    folderBlocked: {
      title: "Dossier du portefeuille bloqué par Windows",
      message:
        "Beldex Wallet a besoin d'une autorisation pour configurer le dossier de votre portefeuille.",
      detail:
        "Cliquez sur « Autoriser l'accès » pour continuer. Windows pourrait vous demander une confirmation en tant qu'administrateur."
    },
    signature: {
      title: "Signature",
      message:
        "Copiez ci-dessous les données signées par la clé privée de votre adresse principale"
    }
  },
  fieldLabels: {
    // Field labels are also all uppercased
    address: "Adresse",
    recipientAddress: "Adresse du destinataire",
    amount: "Montant",
    bchatIdTitle: "Identifiant BChat",
    ethAddress: "Adresse ETH",
    daemon: "Daemon :",
    refundWalletAddress: "Adresse du portefeuille de remboursement",
    fullWallet: "Portefeuille complet",
    liteWallet: "Portefeuille léger (LITE)",
    passwordLabel: "Mot de passe",
    confirmPasswordLabel: "Confirmer le mot de passe",
    belnetId: "Identifiant Belnet",
    eth: "ETH",
    backupOwner: "Propriétaire de la sauvegarde",
    confirmPassword: "Confirmer le mot de passe (facultatif)",
    daemonLogLevel: "Niveau de journalisation du démon",
    daemonP2pPort: "Port P2P du démon",
    dataStoragePath: "Stockage des données",
    decryptRecord: "Ajouter un enregistrement",
    expirationHeight: "Hauteur d'expiration",
    data: "Donnés",
    filter: "Filtre",
    startDate: "Date de début",
    endDate: "Date de fin",
    filterTransactionType: "FILTRER PAR TYPE DE TRANSACTION",
    transactionType: "Type d'opération",
    internalWalletPort: "Port interne du portefeuille",
    keyImages: {
      exportDirectory: "Répertoire d'exportation des « key images »",
      importFile: "Fichier d'importation des « key images »"
    },
    limitDownloadRate: "Limiter le débit de téléchargement",
    limitUploadRate: "Limiter le débit d'envoi",
    bnsType: "Propriétaire de la sauvegarde",
    localDaemonIP: "IP du démon local",
    localDaemonPort: "Port du démon local",
    belnetFullAddress: "ADRESSE COMPLÈTE DE BELNET",
    maxIncomingPeers: "Nombre maximal de pairs entrants",
    maxOutgoingPeers: "Nombre maximal de pairs sortants",
    message: "Message",
    mnemonicSeed: "Phrase de récupération (Recovery Seed)",
    name: "Nom",
    nameHash: "Hash de nom",
    newWalletName: "Nom du portefeuille",
    notes: "Notes",
    addressBookNotes: "Remarques du carnet d'adresses",
    optional: "facultatif",
    owner: "Propriétaire",
    password: "Mot de passe (facultatif)",
    paymentId: "ID DE PAIEMENT",
    priority: "Priorité",
    remoteNodeHost: "Hôte du nœud distant",
    remoteNodePort: "Port du nœud distant",
    restoreFromBlockHeight: "Restaurer à partir d'une hauteur de bloc",
    restoreFromDate: "Restaurer à partir d'une date",
    bchatId: "Identifiant BCHAT",
    seedLanguage: "LANGAGE SEED",
    totalBalance: "Solde total",
    to: "Pour",
    masterNodeCommand: "Commande de nœud maître (Master Node)",
    masterNodeKey: "Clé de masternode",
    signature: "Signature",
    transactionId: "ID de transaction",
    walletFile: "Fichier de portefeuille",
    walletLogLevel: "Niveau de journalisation du portefeuille",
    walletName: "Nom du portefeuille",
    walletRPCPort: "Port RPC du portefeuille",
    walletStoragePath: "Stockage du portefeuille",

    // These are specific labels which do not get uppercased
    confirmNewPassword: "Confirmez le nouveau mot de passe",
    newPassword: "Nouveau mot de passe",
    oldPassword: "Ancien mot de passe",
    rescanFullBlockchain: "Scanner de nouveau la blockchain complète",
    rescanSpentOutputs: "Nouvelle analyse des sorties dépensées",
    transactionNotes: "Notes de transaction",
    chooseNetwork: "Choisir un réseau",
    network: "Réseau",

    // wallet UI

    OwnerWalletaddress: "Adresse du portefeuille du propriétaire",
    backupOwnerWalletAddress:
      "Adresse du portefeuille du propriétaire de sauvegarde",
    updateOwner: "Mettre à jour le propriétaire",
    updateValues: "Mettre à jour les valeurs",
    updateHeight: "Hauteur de mise à jour",
    walletAddress: "Adresse du portefeuille",
    privateViewkey: "Clé d'affichage privée",
    privateSpendkey: "Clé de dépense privée",
    year: "Année",
    memo: "Mémo",
    values: "Valeurs",
    recipientAddressBns: "Adresse du destinataire / nom BNS"
  },
  footer: {
    offline: "Veuillez vous connecter à internet",
    ready: "Synchronisé",
    scanning: "Analyse",
    status: "Statut",
    syncing: "Synchronisation",
    remote: "Nœuds éloignés",
    wallet: "Portefeuille",
    updateRequired: "MISE À JOUR REQUISE"
  },
  menuItems: {
    about: "A propos",
    changePassword: "Changer le mot de passe",
    copyAddress: "Copier l’adresse",
    copySeed: "Copier la graine",
    copyBackupOwner: "Copier le propriétaire de la sauvegarde",
    copyBelnetAddress: "Copier l'adresse Belnet",
    copyBelnetName: "Copier le nom Belnet",
    copyName: "Copier le nom",
    copyWalletName: "Copier le nom du portefeuille",
    copyOwner: "Propriétaire de la copie",
    copyQR: "Copier le QR code",
    copySeedWords: "Copier les mots clés",
    copySpendKey: "Copier la clé de dépense",
    copyMasterNodeKey: "Copier la clé du masternode",
    copyTransactionId: "Copier l'ID de transaction",
    copyViewKey: "Copier la clé de visibilité",
    createNewWallet: "Créer un nouveau portefeuille",
    deleteContact: "Supprimer le contact",
    deleteWallet: "Supprimer le portefeuille",
    exit: "Quitter le portefeuille",
    importOldGUIWallet: "Importer le portefeuille depuis l’ancien GUI",
    manageKeyImages: "Images des clés",
    openWallet: "Ouvrir le portefeuille",
    rescanWallet: "Nouvelle analyse du portefeuille",
    restoreWalletFile: "Restaurer le portefeuille à partir d'un fichier",
    restoreWalletSeed: "Restaurer le portefeuille depuis les mots clés(SEED)",
    saveQR: "Enregistrer le QR code dans un fichier",
    sendToThisAddress: "Envoyer à cette adresse",
    settings: "Réglages",
    showDetails: "Afficher les détails",
    showPrivateKeys: "Afficher les clés privées",
    showQRCode: "Afficher le QR code",
    switchWallet: "Changer de portefeuille",
    viewOnExplorer: "Voir sur l'explorateur",
    favourite: "Préféré",
    appMenu: {
      view: "Voir",
      learnMore: "En savoir plus"
    },
    walletMenuTitle: "Portefeuille",
    copyBchatId: "Copier l'ID bchat"
  },
  notification: {
    positive: {
      addressCopied: "Adresse copiée dans le presse-papier",
      subaddressCreated: "Sous-adresse créée",
      paymentReceived: "Paiement reçu",
      linkCopied: "Lien copié dans le presse-papiers",
      backupOwnerCopied:
        "Sauvegarde du propriétaire copiée dans le presse-papiers",
      bannedPeer: "Banni {host} jusqu'au {time}",
      copied: "{item}copié dans le presse-papier",
      inputHashCopied: "Le hash d'entrée a été copié !",
      outputHashCopied: "Le hash de sortie a été copié !",
      transactionIdCopied: "L'identifiant de transaction a été copié !",
      recipientAddressCopied: "L'adresse du destinataire a été copié !",
      refundAddressCopied: "L'adresse de remboursement a été copié !",
      decryptedBNSRecord:
        "Enregistrement BNS déchiffré avec succès pour {name}",
      itemSaved: "{item}enregistré dans {filename}",
      keyImages: {
        exported: "Images clés exportées vers {filename}",
        imported: "Images clés importées"
      },
      bnsRecordUpdated: "L'enregistrement BNS a été mis à jour avec succès.",
      belnetAddressCopied: "Adresse Belnet complète copiée",
      belnetNameCopied: "Nom Belnet copié",
      passwordUpdated: "Mot de passe mis à jour",
      namePurchased: "Nom acheté avec succès",
      nameRenewed: "Nom renouvelé avec succès",
      nameCopied: "Nom copié dans le presse-papiers",
      ownerCopied: "Copie du propriétaire dans le presse-papiers",
      qrCopied: "QR code copié dans le presse-papier",
      registerMasterNodeSuccess: "Nœud de master enregistré avec succès",
      sendSuccess: "Transaction envoyée avec succès",
      masterNodeInfoFilled: "Clé du masternode et montant minimal renseignés",
      bchatIdCopied: "Identifiant Bchat copié dans le presse-papiers",
      signatureCopied: "Signature copiée dans le presse-papiers",
      signatureVerified: "Signature vérifiée",
      stakeSuccess: "Mise placée avec succès",
      transactionNotesSaved: "Notes de transaction enregistrées",
      paymentReceivedAmount: "Vous avez reçu {amount} BDX."
    },
    errors: {
      banningPeer: "Erreur d'exclusion d'un pair",
      subaddressCreateFailed: "Échec de la création de la sous-adresse",
      fillInputs: "Veuillez remplir les champs",
      swapNoSubAccount:
        "Aucun sous-compte disponible pour le moment. Veuillez réessayer plus tard.",
      swapCreateFailed: "Impossible de créer l’échange. Veuillez réessayer.",
      swapProviderUnavailable:
        "Le service d’échange est temporairement indisponible. Veuillez réessayer plus tard.",
      addressAlreadyExists: "L'adresse existe déjà !",
      pleaseEnterName: "Veuillez saisir le nom",
      cannotAccessRemoteNode:
        "Impossible d'accéder au nœud distant, veuillez essayer un autre nœud distant",
      changingPassword: "Erreur de changement de mot de passe",
      copyWalletFail: "Echec de la copie du portefeuille",
      copyingPrivateKeys: "Erreur de la copie des clés privées",
      dataPathNotFound: "Chemin de stockage des données introuvable",
      dataPathCreateFailed:
        "Impossible de créer le chemin de stockage des données",
      differentNetType: "Le nœud distant utilise un 'nettoype' différent",
      enterSeedWords: "Entrez les mots clés",
      enterTransactionId: "Saisissez l'ID de transaction",
      invalidTransactionId: "Le format de l'ID de transaction n'est pas valide",
      enterTransactionProof: "Saisissez la preuve de transaction",
      enterWalletName: "Entrez un nom de portefeuille",
      enterName: "Entrez un nom",
      enterNameCorrectly: "Veuillez saisir le nom correctement.",
      invalidBchatIdInput: "Identifiant BChat invalide",
      errorSavingItem: "Erreur de sauvegarde {item}",
      failedMasterNodeUnlock: "Erreur de déverrouillage du nœud de master",
      failedToSetLanguage: "Impossible de définir la langue : {lang}",
      failedWalletImport: "Echec d'import du portefeuille",
      failedWalletOpen:
        "Echec de l'ouverture du portefeuille : veuillez essayer de nouveau.",
      failedWalletRead: "Impossible de lire les portefeuilles",
      failedWalletRestore:
        "Echec de la restauration du portefeuille. Veuillez réessayer.",
      failedWalletCreation:
        "Echec de la création du portefeuille. Veuillez réessayer.",
      internalError: "Erreur interne",
      invalidAddress: "Adresse non valide",
      contactsWaitForSync:
        "Les contacts peuvent être enregistrés une fois la synchronisation du portefeuille terminée",
      invalidAmount: "Montant non valide",
      invalidBackupOwner: "Adresse du propriétaire de la sauvegarde non valide",
      invalidNameLength: "Longueur du nom invalide",
      invalidNameFormat:
        "Le nom ne peut contenir que des caractères alphanumériques et des traits d'union",
      invalidNameHypenNotAllowed:
        "Le nom ne peut commencer ou se terminer que par des caractères alphanumériques ou un trait de soulignement",
      invalidOldPassword: "Ancien mot de passe non valide",
      invalidOwner: "Adresse du propriétaire non valide",
      invalidPassword: "Mot de passe non valide",
      invalidPaymentId: "ID de paiement non valide",
      invalidPrivateViewKey: "Clé de visibilité privée non valide",
      invalidPublicAddress: "Adresse publique non valide",
      invalidRestoreDate: "Date de restauration non valide",
      invalidRestoreHeight: "Hauteur de restauration non valide",
      invalidSeedLength:
        "Graine (seed) invalide : elle doit comporter 24 ou 25 mots",
      invalidMasterNodeCommand:
        "Veuillez entrer la commande d'inscription d'un nœud de master",
      masterNodeCommandWrongDaemon:
        "Préparez cette commande dans le démon (daemon) en utilisant la commande {prepareCommand}. Elle doit être exécutée depuis le démon qui servira de nœud maître.",
      invalidMasterNodeKey: "Clé du nœud de master non valide",
      invalidBchatId: "Identifiant Bchat non valide",
      invalidBelnetId: "Identifiant Belnet invalide",
      invalidEthAddress: "Adresse Ethereum invalide",
      enterValidAddress: "Veuillez saisir une adresse valide",
      swapForbidden:
        "SwapSpace ne peut pas traiter cet échange pour votre région ou votre adresse.",
      swapNoOffers:
        "Aucune offre n'est disponible pour cette paire et ce montant.",
      swapRateExpired:
        "Le taux fixe a expiré. Veuillez demander une nouvelle offre.",
      invalidSignature: "Signature invalide",
      invalidWalletPath: "Chemin du portefeuille non valide",
      keyImages: {
        exporting: "Erreur de l'exportation des clés images",
        reading: "Erreur de lecture des clés images",
        importing: "Erreur d'importation des clés images",
        notSyncedFarEnough:
          "Ce portefeuille n'est pas encore assez synchronisé pour correspondre aux clés images exportées. Attendez la fin de la synchronisation, puis réessayez d'importer."
      },
      negativeAmount: "Le montant ne peut être négatif",
      newPasswordNoMatch: "Les nouveaux mots de passe ne correspondent pas",
      newPasswordSame:
        "Impossible d'utiliser l'ancien mot de passe. Définissez un mot de passe différent",
      passwordFieldEmpty: "s'il vous plait entrez votre mot de passe",
      notEnoughBalance: "Pas assez de solde débloqué",
      passwordNoMatch: "Les mots de passe ne correspondent pas",
      remoteCannotBeReached: "La démon distant ne peut pas être atteint",
      selectWalletFile: "Sélectionner un fichier de portefeuille",
      unknownError: "Une erreur inconnue s'est produite",
      walletAlreadyExists: "Un portefeuille avec ce nom existe déjà",
      walletPathNotFound:
        "Chemin de stockage des données du portefeuille introuvable",
      walletPathCreateFailed:
        "Impossible de créer le chemin de stockage des données du portefeuille",
      zeroAmount: "Le montant doit être supérieur à zéro",
      greaterHeight:
        "La valeur saisie est supérieure à la hauteur actuelle du bloc",
      walletRpcNotFound:
        "Impossible de trouver le RPC de Beldex Wallet. Veuillez vérifier que votre antivirus ne l'a pas supprimé.",
      walletRpcStartFailed: "Échec du démarrage du RPC du portefeuille",
      walletRpcExited:
        "Le RPC du portefeuille s'est arrêté avec le code {code}.",
      walletRpcStartTimeout:
        "Délai dépassé lors du démarrage du RPC du portefeuille.",
      walletRpcPortInUse:
        "Le port {port} du RPC du portefeuille est déjà utilisé.",
      walletRpcConnectFailed:
        "Impossible de se connecter au RPC du portefeuille.",
      cannotConnectWalletRpc:
        "Impossible de se connecter au RPC du portefeuille (wallet-rpc).",
      relayTransactionFailed: "Échec de la transmission de la transaction.",
      invalidRelayResponse:
        "Format invalide du message de retour du RPC « relay_tx ».",
      incorrectRpcResult:
        "Résultat incorrect provenant de l'appel RPC {endpoint}.",
      bnsNameAlreadyRegistered:
        "Impossible d'acheter un nom BNS déjà enregistré.",
      transactionTooBigSweep:
        "La transaction est trop volumineuse ; veuillez utiliser la fonction « sweep_all » dans la section [masternode -> stakings].",
      cannotConnectDaemonRpc:
        "Impossible de se connecter au RPC du démon (daemon-rpc).",
      daemonBindLocalOnly:
        "Le RPC du démon local doit être lié uniquement à l'adresse 127.0.0.1.",
      daemonStartFailed: "Échec du démarrage du démon local.",
      daemonExited: "Le démon local s'est arrêté avec le code {code}.",
      daemonStartTimeout: "Délai dépassé lors du démarrage du démon local.",
      daemonLocalConnectFailed: "Impossible de se connecter au démon local.",
      daemonPortInUse: "Le port {port} du démon local est déjà utilisé.",
      daemonRemoteConnectFailed: "Impossible de se connecter au démon distant.",
      swapExpectedAmount: "{error}. Attendu : {amount}",
      bnsSameOwnerAddress: "Même adresse de propriétaire",
      bnsSameWalletAddress: "Même adresse de portefeuille",
      bnsSameBchatId: "Même identifiant BChat",
      bnsSameBelnetId: "Même identifiant Belnet",
      bnsSameEthAddress: "Même adresse ETH",
      decryptBNSRecord:
        "L'enregistrement BNS indiqué n'existe pas ou n'appartient pas à ce portefeuille"
    },
    warnings: {
      retryingBackend: "Tentative de reconnexion au backend...",
      privateKeysAfterSync:
        "Les clés privées pourront être affichées lorsque le portefeuille aura terminé sa synchronisation.",
      noKeyImageExport: "Aucune clé image n'a été trouvé pour l'export",
      usingLocalNode:
        "Impossible d'accéder au nœud distant, basculement en local uniquement",
      localNodeFailedUsingRemote:
        "Le nœud local n'a pas pu démarrer, utilisation du nœud distant",
      usingRemoteNode: "beldexd introuvable, utilisation du nœud distant",
      warningPrefix: "Avertissement : {message}",
      retryingRemoteNode:
        "Tentative de connexion au nœud distant en cours (tentative {attempt} sur {total})..."
    }
  },
  placeholders: {
    enterAmount: "Veuillez saisir le montant",
    additionalNotes: "Remarques supplémentaires",
    addNotesOptional: "Ajouter des remarques (facultatif)",
    addPrivateNote: "Ajouter une note privée - Vous seul pouvez la voir",
    addressBookName: "Nom rattaché à cette adresse",
    addressOfSigner: "Adresse du portefeuille public du signataire",
    beldexAddress: "Saisissez une adresse Beldex ou un nom .bdx",
    bnsName: "Le nom à acheter via Beldex Name Service",
    bnsOwner: "L'adresse du portefeuille du propriétaire",
    bnsBackupOwner:
      "L'adresse du portefeuille du propriétaire de la sauvegarde",
    bnsDecryptName: "Un nom BNS qui vous appartient",
    belnetFullAddress:
      "Adresse Belnet complète à laquelle associer le nom BNS (sans .bdx)",
    enterName: "Entrez le nom",
    enterRecipientAddress: "Saisissez votre adresse de destinataire {coin}",
    enterRefundAddress: "Saisissez votre adresse de remboursement en {coin}",
    enterAddress: "Entrer l'adresse",
    enteroldPassword: "Entrez l'ancien mot de passe",
    enterNewPassword: "Entrez un nouveau mot de passe",
    createWalletPassword: "Saisir un nouveau mot de passe",
    reEnterPassword: "Saisir à nouveau le nouveau mot de passe",
    filterTx: "Rechercher par ID, nom, adresse ou montant",
    hexCharacters: "{count} caractères hexadécimaux",
    mnemonicSeed: "Saisissez votre phrase de récupération",
    restoreSeed: "Entrez votre graine de récupération de 25 mots",
    pasteTransactionId: "Coller l'ID de transaction",
    pasteTransactionProof: "Coller la preuve de transaction",
    proveOptionalMessage:
      "Message facultatif contre lequel la signature est signée",
    dataToSign:
      "Données que vous souhaitez signer avec la clé privée de votre adresse principale",
    recipientWalletAddress: "Adresse du portefeuille du destinataire",
    reEnterWalletPassword: "Entrez à nouveau le mot de passe",
    selectAFile: "Choisir un fichier",
    bchatId: "L'identifiant Bchat à lier au service de noms Beldex",
    signature: "Signature à vérifier",
    transactionNotes: "Notes additionnelles attachées à la transaction",
    unsignedData:
      "Les données telles qu'elles devraient apparaître avant leur signature",
    walletName: "Saisissez le nom de votre portefeuille",
    hexKey: "Clé hexadécimale de 64 caractères",
    walletPassword: "Saisissez le mot de passe",
    enterEthAddress: "Saisissez votre adresse ETH",
    enterBelnetId: "Saisissez votre identifiant Belnet",
    enterBchatId: "Saisissez votre identifiant BChat",
    enterWalletAddress: "Entrez votre adresse de portefeuille",
    pasteSignature: "Coller la signature",
    searchCoins: "Rechercher des cryptomonnaies",
    signerAddress: "Adresse du signataire",
    dataThatWasSigned: "Données signées",
    searchContacts: "Rechercher des contacts",
    bnsOwnerShort: "Adresse du portefeuille propriétaire",
    bnsBackupOwnerShort: "Adresse du propriétaire de la sauvegarde",
    bnsValueBchat: "Entrez la valeur de l'ID BChat",
    bnsValueBelnet: "Entrez la valeur de l'ID Belnet",
    bnsValueAddress: "Entrez la valeur de l'adresse",
    bnsValueEth: "Entrez la valeur ETH"
  },
  strings: {
    csvReport: "Rapport CSV",
    transactionNotesHint:
      "Des notes peuvent être ajoutées pour préciser les détails d'une transaction. Vous pouvez les modifier en sélectionnant « Modifier la note ».",
    durationYear: "{count} an",
    durationYears: "{count} an(s)",
    changePasswordHint:
      "Utilisez au moins 8 caractères. Vous en aurez besoin pour ouvrir ce portefeuille.",
    addAddressBookEntry: "Ajoutez une entrée de carnet d'adresses",
    addContact: "Ajouter un contact",
    contactsStoredNote:
      "Les contacts sont stockés uniquement sur cet appareil, dans votre fichier de portefeuille crypté.",
    addressBookIsEmpty: "Le carnet d'adresses est vide",
    noContactsYet: "Aucun contact pour le moment",
    noContactsYetDisc:
      "Enregistrez les adresses auxquelles vous envoyez souvent des BDX pour effectuer de nouveaux transferts en un seul clic.",
    walletSyncingTitle: "Portefeuille en cours de synchronisation",
    unusedAddressesSyncingDisc:
      "Les sous-adresses inutilisées apparaîtront ici une fois le portefeuille entièrement synchronisé.",
    addressBookDetails: "Détails du carnet d’adresse",
    addresses: {
      myPrimaryAddress: "Mon adresse principale",
      myUnusedAddresses: "Adresse inutilisée",
      myUsedAddresses: "Adresses utilisées",
      primaryAddress: "Adresse principale",
      // primaryAddress: "Adresse principale",
      subAddress: "Sous adresse",
      subAddressIndex: "Index {index}",
      primaryAccount: "Compte principal",
      scanToSend: "Scannez pour envoyer des BDX à ce portefeuille"
    },
    advancedOptions: "Paramètres avancés",
    awaitingConfirmation: "En attente de confirmation",
    bannedPeers: {
      title:
        "Les pairs exclus (les exclusions seront effacées si le portefeuille est redémarré)",
      bannedUntil: "Exclu jusqu'au {time}"
    },
    blockHeight: "Hauteur de bloc",
    ringSize: "Taille de l’anneau",
    height: "Hauteur",
    cannotSign:
      "Vous ne pouvez pas vous connecter avec un portefeuille en lecture seule",
    checkTransaction: {
      description:
        "Vérifiez que les fonds ont été versés à une adresse en fournissant l'identifiant de transaction, l'adresse du destinataire, le message utilisé pour la signature et la signature. Pour une « preuve de dépense », vous n'avez pas besoin de fournir l'adresse du destinataire.",
      infoTitles: {
        confirmations: "Confirmations",
        inPool: "Dans le pool",
        validTransaction: "Transaction valide",
        received: "Montant reçu"
      },
      validTransaction: {
        no: "NON",
        yes: "OUI"
      }
    },
    closing: "Fermeture",
    connectingToBackend: "Connexion à l'arrière-plan",
    contribution: "Contribution",
    contributor: "Donateur",
    daemon: {
      local: {
        title: "Démon local seulement",
        description:
          "Sécurité totale, le portefeuille téléchargera la chaîne de blocs entière. Vous ne pourrez pas faire de transactions jusqu'à ce que la synchronisation soit complète."
      },
      localRemote: {
        title: "Démon local et distant uniquement",
        description:
          "Vous pourrez utiliser rapidement le portefeuille avec cette option par défaut. Le portefeuille téléchargera la chaîne de blocs entière, mais utilise un nœud distant pendant la synchronisation."
      },
      remote: {
        title: "Démon distant seulement",
        description:
          "Moins de sécurité, le portefeuille se connectera à un noeud distant pour faire toutes les transactions."
      }
    },
    destinationUnknown: "Destination inconnue",
    editAddressBookEntry: "Modifiez l'entrée du carnet d'adresses",
    expirationHeight: "Hauteur d'expiration",
    encryptedBchatValue: "Valeur Bchat chiffrée",
    encryptedBelnetValue: "Valeur Belnet chiffrée",
    encryptedWalletValue: "Valeur du portefeuille chiffrée",
    encryptedEthAddrValue: "Adresse ETH chiffrée",
    bns: {
      nextExpiryHeight: "Hauteur {height}",
      noNamesYet: "Aucun nom BNS pour l'instant",
      noNamesHint:
        "Les noms que vous achetez avec ce portefeuille apparaîtront ici.",
      buyAName: "Acheter un nom",
      bchatID: "Identifiant Bchat",
      belnetName1Year: "Belnet Nom 1 an",
      belnetNameXYears: "Nom Belnet {years} ans",
      prices: "Tarifs :",
      note: "Note",
      bnsRegistration: "Nom BNS pour l'enregistrement",
      ownerNotes:
        "Utilisez l'adresse actuelle (laissez vide si c'est le même portefeuille) ou spécifiez l'adresse s'il s'agit d'un portefeuille différent",
      ethNotes: "Notre adresse ETH est compatible avec toutes les chaînes EVM.",
      records: "Enregistrements BNS",
      addRecord: "Ajouter un enregistrement",
      fetchNewRecord:
        "Récupération de l'enregistrement BNS depuis le réseau...",
      updateOwnerHint:
        "Transférer le nom à un nouveau propriétaire ou à un propriétaire de secours",
      updateValuesHint: "Modifier l'adresse BChat, Belnet ou la valeur ETH",
      duration: "Durée"
    },
    bnsPurchaseDescription:
      "Achetez ou mettez à jour une fiche BNS. Si vous achetez un nom, son affichage dans la liste peut prendre une ou deux minutes.",
    bnsDescription:
      "Vous trouverez ici tous les noms BNS détenus par ce portefeuille. Le déchiffrement d'un enregistrement dont vous êtes propriétaire révèle le nom et la valeur de cet enregistrement BNS.",
    bnsUpdateDescription:
      "Vous pouvez modifier le propriétaire ou les valeurs, mais pas les deux simultanément. Pour effectuer les deux changements, mettez à jour les valeurs avant de transférer la propriété.",
    loadingSettings: "Chargement des réglages",
    oxenBalance: "Solde",
    belnetNameDescription:
      "Achetez ou mettez à jour un nom sur Belnet. Si vous achetez un nom, son affichage dans la liste peut prendre une ou deux minutes. Pour en savoir plus sur Belnet, consultez : ",
    oxenUnlockedBalance: "Solde débloqué",
    oxenUnlockedShort: "Débloqué",
    me: "Moi",
    noTransactionsFound: "Aucune transaction pour le moment !",
    notes: "Notes",
    numberOfUnspentOutputs: "Nombre de sorties non dépensées",
    operator: "Opérateur",
    paymentID: "ID de paiement",
    peerList: "Liste des pairs",
    peersConnected: "{count} connecté(s)",
    peerStateSynced: "Synchronisé",
    peerStateSynchronizing: "Synchronisation en cours",
    peerStateConnecting: "Connexion en cours",
    priorityOptions: {
      automatic: "Automatique",
      slow: "Lent",
      normal: "Normal",
      fast: "Rapide",
      fastest: "Le plus rapide",
      flash: "éclair"
    },
    proveTransactionDescription:
      "Générez une preuve de votre paiement entrant ou sortant en fournissant l'identifiant de la transaction, l'adresse du destinataire et, éventuellement, un message. Pour les paiements sortants, vous obtenez une « preuve de dépense » (Spend proof) qui atteste que vous êtes à l'origine de la transaction ; il n'est pas nécessaire de préciser l'adresse du destinataire.",
    readingWalletList: "Chargement des portefeuilles",
    recentIncomingTransactionsToAddress:
      "Transactions récentes entrantes vers cette adresse",
    recentTransactionsWithAddress: "Transactions récentes",
    rescanModalDescription:
      "Choisissez entre une analyse complète (rescan) ou une analyse limitée aux sorties dépensées.",
    saveSeedWarning:
      "Veuillez copier et enregistrer cela dans un lieu sécurisé !",
    saveToAddressBook: "Enregistrez dans le carnet d'adresses",
    keysAvailableAfterSync:
      "Disponible lorsque le portefeuille aura terminé sa synchronisation.",
    seedWords: "Phrase de récupération (Recovery Seed)",
    walletCreated: "Portefeuille créé",
    selectLanguage: "Sélectionnez une langue",
    masterNodeContributionDescription:
      "Contribuez en BDX à un masternode et percevez une part de ses récompenses. Saisissez la clé de masternode fournie par l'opérateur.",
    masterNodeRegistrationDescription:
      "Saisissez la commande {registerCommand} générée par le démon qui s'enregistre pour devenir un masternode via la commande {prepareCommand}.",
    masterNodeRegistrationNote:
      "L'enregistrement diffuse une transaction de « staking » (mise en jeu) depuis ce portefeuille. Assurez-vous que la commande a été générée au cours des deux dernières semaines.",
    masterNodeStartStakingDescription:
      "Pour commencer le stage, veuillez visiter",
    masterNodeStartStakingDescription1: "Onglet -->",
    noMasterNodesCurrentlyAvailable:
      "Aucun masternode n'est actuellement disponible pour une contribution.",
    masterNodeDetails: {
      contributors: "Contributeurs",
      lastRewardBlockHeight: "Hauteur de la dernière récompense",
      lastUptimeProof: "Dernière preuve de disponibilité",
      noUptimeProof: "Jamais",
      maxContribution: "Cotisation maximale",
      minContribution: "Contribution minimale",
      operatorFee: "Frais d'opérateur",
      registrationHeight: "Hauteur d'enregistrement",
      unlockHeight: "Hauteur de déverrouillage",
      reserved: "Réservé",
      masterNodeKey: "Clé du nœud maître",
      snKey: "Clé MN",
      stakingRequirement: "Exigence de jalonnement",
      totalContributed: "Total contribué"
    },
    signAndVerifyDescription:
      "Signez des données avec la clé privée de votre adresse principale ou vérifiez une signature par rapport à une adresse publique",
    spendKey: "Clé de dépense (Spend key)",
    spendKeyHint: `Si la clé de dépense n'est pas fournie, le portefeuille sera restauré en mode lecture seule.`,
    startingDaemon: "Démarrage du démon",
    startingWallet: "Démarrage du portefeuille",
    switchToDateSelect: "Basculer vers la sélection par date",
    progress: {
      gettingTransactionInfo: "Récupération des informations de la transaction",
      cancelTransactionFromConfirm:
        "Annuler la transaction depuis la fenêtre de confirmation",
      sendingTransaction: "Envoi de la transaction",
      sendingRenewMapping:
        "Envoi de la transaction de renouvellement de mappage",
      unlocking: "Déverrouillage en cours...",
      registering: "Enregistrement en cours...",
      staking: "Mise en jalonnement (staking) en cours...",
      gettingSweepAllInfo:
        "Récupération des informations de la transaction de regroupement (sweep all)",
      sweepingAll: "Regroupement de tous les fonds"
    },
    switchToHeightSelect: "Basculer vers la sélection par hauteur",
    syncingDaemon: "Démon de synchronisation",
    transactionID: "ID de transaction",
    transactionConfirmed: "confirmée",
    transactions: {
      amount: "Montant",
      description: "Transaction {type}",
      fee: "Frais",
      paidBySender: "Payé par l'expéditeur",
      received: "Reçu",
      sent: "Envoyé",
      sentTo: "Transaction {type} envoyée à",
      timestamp: "Horodatage",
      date: "Date",
      filterByDate: "Filtrer par date",
      clearDateRange: "Effacer le filtre de date",
      filtersLabel: "Filtres",
      filteredCount: "{shown} sur {total} transactions",
      types: {
        all: "Toutes",
        incoming: "Recevoir",
        outgoing: "Envoyé",
        pending: "En attente",
        pendingIncoming: "Envoyé",
        pendingOutgoing: "Recevoir",
        miner: "Mineur",
        masterNode: "Noeud de master",
        governance: "Gouvernance",
        bns: "Bns",
        stake: "Mise en jeu (staking)",
        failed: "Echouées"
      },
      tabs: {
        incoming: "Entrants",
        outgoing: "Sortants"
      },
      recentCount: "{count} récents",
      noFilterResults: "Aucune transaction ne correspond à ces filtres",
      noFilterResultsHint:
        "Essayez un autre type, une autre recherche ou une autre plage de dates.",
      clearFilters: "Effacer les filtres"
    },
    unlockingAtHeight: "Déverrouillage en hauteur {number}",
    unspentOutputs: "Sorties non dépensées",
    userNotUsedAddress: "Vous n'avez pas utilisé cette adresse",
    userUsedAddress: "Vous avez utilisé cette adresse",
    version: "Version",
    viewKey: "Clé de visualisation",
    viewOnlyMode:
      "Mode d'affichage seulement. Veuillez charger le portefeuille complet pour envoyer des pièces.",
    website: "site web",
    privacy: "Confidentialité",
    normal: "Normal",
    unitKbps: "Ko/s",
    aboutPanel: {
      walletVersion: "Version du portefeuille",
      daemonVersion: "Version du démon",
      copyright: "Copyright (c) - 2018-2021, Beldex",
      rights: "Tous droits réservés."
    },
    availableBalance: "Solde disponible",
    confirmed: "Confirmé",
    showBalance: "Afficher",
    hideBalance: "Masquer",
    electronWallet: "Electron Wallet",
    languageDefault: "Par défaut",
    walletCount: "{count} coffre-fort | {count} coffres-forts",
    selectWalletToUnlock: "Sélectionnez un coffre-fort chiffré à déverrouiller",
    opened: "Ouvert",
    privacyCurrencies: "Cryptomonnaies axées sur la confidentialité",
    allCurrencies: "Toutes les devises",
    noCoinsFound: "Aucune pièce trouvée",
    deregisteredNode: "Nœud désenregistré",
    deregisteredNodes: "Nœuds désinscrits",
    none: "Aucun",
    pageInternalError: "Erreur interne",
    newVersionAvailable:
      "Une nouvelle version du portefeuille Beldex Electron est disponible. Veuillez mettre à jour votre portefeuille depuis le site officiel de Beldex.",
    walletsStoredIn:
      "Les fichiers du coffre-fort sont stockés localement dans {path}",
    walletModeSubtitle:
      "Choisissez la méthode d'approvisionnement pour le coffre-fort local chiffré",
    createWalletHint: "Fournir une nouvelle clé de coffre-fort",
    createWalletSubtitle: "Initialiser les paramètres du coffre-fort chiffré",
    restoreWalletHint: "Restaurer via un mot-clé de 24 ou 25 mots",
    restoreWalletSubtitle:
      "Restaurer un coffre-fort chiffré à partir de graines ou de clés",
    viewOnlyBadge: "Lecture seule",
    viewOnlyTitle: "Ce portefeuille est en lecture seule",
    viewOnlyDescription:
      "Veuillez charger le portefeuille complet pour permettre l'envoi de pièces.",
    spendKeyNotLoaded: "Clé de dépense non chargée",
    viewOnlyTag: "Visualisation uniquement",
    noSpendKeyViewOnly:
      "Aucune clé de dépense : ce portefeuille sera restauré en AFFICHAGE UNIQUEMENT. Vous pouvez consulter le solde et les transferts entrants, mais vous ne pouvez pas envoyer de BDX à partir de celui-ci.",
    restorePointSubtitle:
      "Étape 2 / 2 · Choisissez par où commencer la numérisation",
    restoreFirstBlockHint:
      "Restauration à partir du tout premier bloc ({date}) afin qu'aucune transaction ne soit manquée. Si vous savez approximativement quand ce portefeuille a été créé, une date ultérieure rend la restauration beaucoup plus rapide.",
    currentHeight: "Hauteur actuelle {height}",
    passwordsMatch: "Les mots de passe correspondent",
    restoreKeysSubtitle: "Étape 1/2 · entrez les clés de votre portefeuille",
    restoreFromSeedTab: "Restaurer à partir de la graine",
    restoreFromKeysTab: "Restaurer à partir des clés",
    seedWordsHint: "Séparez les mots par des espaces",
    seedWordCount: "{count} / 25 mots",
    importWalletHint: ".keys, .wallet ou blob JSON chiffré",
    languageRegional: "Régional",
    networkActive: "{network} actif",
    connectionTopology: "Sélectionnez la topologie de connexion",
    ringCtEnforced: "Chiffrement : Ring-CT imposé",
    netTypes: {
      mainnet: "Réseau principal",
      stagenet: "Réseau intermédiaire",
      testnet: "Réseau de test"
    },
    availableShort: "Disponible",
    rescanFullHint:
      "Reconstruit le solde et l'historique à partir de la hauteur de restauration. Le plus lent.",
    rescanSpentHint:
      "Vérifie à nouveau quelles sorties sont dépensées. Rapide.",
    privateKeysWarning:
      "Ne partagez jamais votre phrase de récupération ou vos clés. Quiconque les possède peut dépenser vos BDX. Stockez-les hors ligne dans un endroit sûr.",
    primaryAddressLabel: "Adresse principale",
    stakingSummary: "Résumé du staking",
    totalStaked: "Total staké",
    rewardsEarned: "Récompenses gagnées",
    activeStakes: "Stakes actifs",
    deregisteredStakes: "Désenregistré",
    unlockPeriod: "Période de déverrouillage",
    unlockPeriodValue: "15 / 30 j",
    stakingUnlockNote:
      "Le déverrouillage d'un stake prend 15 ou 30 jours, selon qu'il a été déverrouillé par un contributeur ou que le nœud a été désinscrit.",
    masterNodesHint: "Masternodes",
    noActiveStakes: "Aucun stake actif",
    stakingSummaryNote:
      "Le « staking » (mise en jeu) contribue à la sécurité du réseau Beldex. Une fois mis en jeu, les BDX sont débloqués après 15 ou 30 jours, selon que les fonds ont été retirés par un contributeur ou que le nœud a été désenregistré.",
    readStakingDocs: "Lisez la documentation sur le staking",
    noActiveStakesHint:
      "Pour commencer le « staking », ouvrez l'onglet « Stake » et contribuez en BDX à un masternode.",
    bnsServiceHint: "Service de Noms Beldex",
    encryptedRecord: "Enregistrement chiffré",
    purchaseSummary: "Résumé de l'achat",
    estimate: "Estimation",
    price: "Prix",
    total: "Total",
    bnsPurchaseNote:
      "Il peut s'écouler une ou deux minutes avant qu'un nouveau nom n'apparaisse dans « My BNS ».",
    yourNames: "Vos noms",
    activeNames: "Actif",
    expiringSoon: "Expire bientôt",
    nextExpiry: "Prochaine expiration",
    bnsRenewNote:
      "Renouvelez un nom avant sa hauteur d'expiration pour le conserver.",
    bnsRenewExtendNote:
      "Le renouvellement prolonge la durée de validité à partir de la date d'expiration actuelle, et non à partir d'aujourd'hui.",
    masterNodeRegistered: "Enregistré",
    masterNodeDeregistered: "Désenregistré",
    keyImage: "Image de clé",
    signature: "Signature",
    operatorFee: "Frais de l'opérateur",
    masterNodeKeyShort: "Clé MN",
    masterNodesNoneAvailable:
      "Il n'y a actuellement aucun masternode disponible pour contribution."
  },
  titles: {
    addressBook: "Carnet d'adresses",
    addressDetails: "Détails de l'adresse",
    contactBook: "Contacter Réserver",
    advanced: {
      checkTransaction: "Vérifier la transaction",
      prove: "Preuve",
      signAndVerify: "Signer / Vérifier",
      sign: "Signe",
      verify: "Vérifier",
      proofsHowTitle: "Comment fonctionnent les preuves",
      proofsHint: "Avancé",
      proofProveHint:
        "Générez une preuve que vous avez envoyé ou reçu un paiement.",
      proofCheckHint: "Vérifiez une preuve partagée avec vous.",
      proofSignHint:
        "Signez un message avec votre adresse, ou vérifiez une signature.",
      proofsNote:
        "Les preuves ne révèlent jamais vos clés privées. Ne les partagez qu'avec la personne qui les a demandées."
    },
    availableForContribution: "Masternodes disponibles pour une contribution",
    changePassword: "Changer de mot de passe",
    configure: "Paramètres de configuration",
    currentlyStakedNodes: "Nœuds actuellement utilisés pour le « staking »",
    bnsRecordDetails: "Détails de l'enregistrement BNS",
    bnsBchatRecords: "Enregistrements Bchat",
    bnsBelnetRecords: "Enregistrements Belnet",
    privateKeys: "Clés privées",
    importFromFile: "Importer depuis un fichier",
    rescanWallet: "Analysez de nouveau le portefeuille",
    restoreFromSeed: "Restaurer à partir de la graine",
    bnsServices: "Service BNS",
    bns: {
      purchase: "Acheter des BNS",
      myBns: "Mon BNS"
    },
    masterNode: {
      registration: "Enregistrer",
      staking: "Mise (Stake)",
      myStakes: "Mes participations"
    },
    masterNodeDetails: "Détails du masternode",
    settings: {
      title: "Réglages",
      tabs: {
        general: "Général",
        language: "Langue",
        peers: "Pairs",
        about: "À propos"
      }
    },
    transactionDetails: "Détails de la transaction",
    details: "Détails",
    transactions: "Transactions",
    wallet: {
      createNew: "Créer un nouveau portefeuille",
      createdOrRestored: "Créer ou restaurer un portefeuille",
      walletRestored: "Portefeuille restauré",
      walletCreated: "Portefeuille créé",
      walletImported: "Portefeuille importé",
      importFromFile: "Importer un portefeuille à partir d'un fichier",
      useExistingWallet: "Utiliser un portefeuille existant",
      restore: "Restaurer",
      importFromLegacyGUI:
        "Importer un portefeuille à partir d'un héritage GUI",
      importFromOldGUI: "Importer un portefeuille à partir d'un ancien GUI",
      restoreFromSeed: "Restaurer un portefeuille à partir de mots clés",
      restoreViewOnly: "Restaurer un portefeuille en mode d'affichage seulement"
    },
    chooseLanguage: "Choisissez la langue",
    yourWallets: "Vos portefeuilles",
    swap: {
      swap: "Échanger",
      exchange: "Échange",
      privacySwap: "Échange Privé",
      privacySwapDescription:
        "Votre échange sera sécurisé grâce à cette fonction d’échange privé. Votre identité ne sera pas visible.",
      history: "Histoire",
      unsupportedpair: "Paire d'échange non prise en charge",
      minimumAmt: "Le montant minimum est",
      maximumAmt: "Le montant maximum est",
      minimumAmtSuffix:
        "pour cette paire. Augmentez le montant pour continuer.",
      maximumAmtSuffix: "pour cette paire. Diminuez le montant pour continuer.",
      transactionDetails: "Détails de la transaction",
      youSend: "Vous envoyez",
      exchangeRate: "Taux de change",
      fixedRate: "Taux fixe",
      fixedRateUpdateSec: "Le taux fixe est mis à jour toutes les 30 secondes",
      serviceFee: "Frais de service",
      fees: "Frais",
      allTheFees: "Tous frais inclus dans le tarif",
      networkFee: "Frais de réseau",
      youGet: "Vous obtenez",
      floatingExchangeRate: "Taux de change flottant",
      fixedExchangeRate: "Taux de change fixe",
      stillProcessing:
        "Votre transaction précédente est toujours en cours de traitement. Vous pouvez en créer un nouveau en 15 minutes",
      minimumExchangeAmtAbove: "Le montant minimum d'échange est supérieur",
      for: "pour",
      maximumExchangeAmtUnder: "Le montant maximum d'échange est inférieur à",
      floatingRateDisc:
        "Le taux variable peut changer à tout moment en raison des conditions du marché, vous pourriez donc recevoir plus ou moins de crypto que prévu.",
      fixedRateExactAmtDisc:
        "Avec le taux fixe, vous recevrez le montant exact de crypto que vous voyez sur cet écran.",
      walletAddress: "Adresse du portefeuille",
      myWalletRequire: "Mon portefeuille nécessite",
      agreeWith: "je suis d'accord avec",
      termOfUse: "Conditions d'utilisation",
      and: "et",
      privacyPolicy: "politique de confidentialité",
      checkout: "Vérifier",
      blockchain: "chaîne de blocs",
      exchangefee: "Frais de change",
      exchangeFeeIncluded:
        "Les frais de change sont déjà inclus dans le montant affiché que vous obtiendrez",
      networkFeeIncluded:
        "Les frais de réseau sont déjà inclus dans le montant affiché que vous recevrez",
      guaranteeFee: "Tarif Garanti",
      refundAddress: "Adresse de remboursement",
      exchanging: "Échanger",
      confirmingProcess: "Confirmation en cours",
      Once: "Une fois",
      confirmedInBlockchain:
        "est confirmé dans la blockchain, nous allons commencer à l'échanger vers",
      seenInputExplorer: "Voir le hachage d'entrée dans l'explorateur",
      to: "à",
      pleaseWait:
        "Le processus prendra quelques minutes. S'il vous plaît, attendez.",
      sendFundsToWallet: "Envoi de fonds vers votre portefeuille",
      waitHere: "Vous n'êtes pas obligé d'attendre ici",
      newTransaction: "Vous pouvez lancer une nouvelle transaction.",
      checkStatus:
        "Vous pouvez toujours vérifier le statut de cette transaction dans transaction",
      // history: "history",
      transactionPreview: "Aperçu de la transaction",
      transactionID: "ID de transaction",
      changellyAddress: "Adresse d'échange",
      completed: "Complété",
      amountTo: "S'élever à",
      amountReceived: "Montant reçu",
      amountSend: "Montant envoyé",
      inputHash: "Hachage d'entrée",
      outputHash: "Hachage de sortie",
      amountFrom: "Montant à partir de",
      paymentNotReceived:
        "Les fonds n'ont pas été reçus dans les {duration}. Veuillez vérifier les tarifs et créer une nouvelle transaction",
      downloadCsv: "Télécharger CSV",
      status: "Statut",
      date: "Date",
      exchangeAmount: "Montant d'échange",
      receiver: "Destinataire",
      confirmations: "Confirmations",
      sendFundDisc: "Envoyez des fonds à l'adresse ci-dessous",
      timeLeft: "Temps restant pour envoyer",
      guaranteedRateDisc: "Le tarif garanti a été résilié",
      sendFundsAboveAddress:
        "Veuillez noter que vous pouvez envoyer des fonds uniquement à l'adresse ci-dessus.",
      once: "une fois",
      swapMaintenance: "BDX Swap est temporairement en maintenance",
      tryAgainSomeTimes:
        "Veuillez réessayer plus tard. Vos fonds et vos swaps en cours ne sont pas affectés.",
      afterYourFirstTxn: "Après votre première transaction",
      youWillBeViewHere: "vous pourrez le voir ici",
      openHistory: "Ouvrir l'historique",
      newTransactionBtn: "Nouvelle opération",
      exchangePair: "Paire d'échange",
      exchangePairDisc: "Définir la paire d'échange préférée",
      walletAddressDisc:
        "Remplissez les détails de l'adresse du portefeuille crypto",
      payment: "Paiement",
      paymentDisc: "Déposez le montant requis pour l’échange",
      exchangeDisc: "Attendez que votre transaction soit terminée",
      paymentConfirm: "Confirmer et effectuer le paiement",
      minimumAmtChanged:
        "La valeur du montant minimum est modifiée, la nouvelle valeur est ",
      maximumAmtChanged:
        "La valeur du montant maximum est modifiée, la nouvelle valeur est ",
      network: "RÉSEAU",
      giveCorrectAddress:
        "Veuillez vous assurer de saisir l'adresse correcte pour le réseau sélectionné. Sinon, vous perdrez vos fonds.",
      swapType: "Type de swap",
      extraIdNotice:
        "Veuillez indiquer le {extraId} correspondant à votre adresse de réception {coin}, si votre portefeuille le propose. Votre transaction ne pourra pas aboutir si vous l'omettez. Si votre portefeuille ne nécessite pas de {extraId}, décochez la case.",
      blocksCount: "{count} blocs",
      youSent: "Vous avez envoyé",
      ratesRefresh: "Les taux sont actualisés toutes les 30 secondes",
      aggregatorBadge: "Aggregator",
      aggregatorExchangesBadge: "Agrégateur · Plus de 20 plateformes d'échange",
      allFeesIncluded: "Tous les frais inclus",
      allTokens: "Tous les jetons",
      category: "CATÉGORIE",
      category_rwa: "RWA",
      category_private: "Privées",
      category_hot: "Tendance",
      bestFixed: "Meilleur taux fixe",
      bestOffer: "Meilleure offre",
      bestRate: "Meilleur taux",
      chooseOffer: "Choisissez une offre",
      chooseOfferStep: "Choisissez une offre",
      continueToPayment: "Continuer vers le paiement",
      editPair: "Modifier la paire",
      eta: "Durée estimée",
      etaMinutes: "{duration} min",
      fastest: "La plus rapide",
      fixedLabel: "Fixe",
      fixedOffersCount: "{count} offres à taux fixe",
      fixedRateGuaranteed:
        "Taux fixe : le montant que vous recevez est garanti. Le taux est bloqué pendant 10 minutes une fois que vous poursuivez.",
      floatLabel: "Flottant",
      floatOffersCount: "{count} offres à taux flottant",
      floatRateNotice:
        "Taux variable : offre généralement le meilleur montant, mais celui-ci peut varier en fonction du marché jusqu’à ce que l’échange soit finalisé.",
      foundCount: "Résultats : {count}",
      memoTag: "Mémo / tag",
      minimumAmount: "Minimum :",
      maximumAmount: "Maximum :",
      moreNetworks: "Plus",
      mostPopular: "Les plus populaires",
      networkOnlyWarning:
        "Envoyez {coin} uniquement via le réseau {network}. Les fonds envoyés sur un autre réseau seront perdus.",
      networksShown:
        "Affichage de {shown} réseaux sur {total} · faites défiler pour en voir plus",
      noQuote: "Aucune cotation disponible",
      offerAboveMax: "Max. {amount} {coin}",
      offerBelowMin: "Min. {amount} {coin}",
      offerPosition: "Meilleure sur {count} offres",
      offerPreview: "Aperçu de l'offre",
      offersAll: "Toutes",
      offersCount: "{count} offres",
      offersEmpty: "Aucune offre pour cette paire et ce montant.",
      offersFixed: "Fixe",
      offersFloat: "Flottant",
      partner: "Partenaire",
      partnerTermsAgreePrefix: "J'accepte les",
      partnerTermsAgreeSuffix: "de {partner}",
      partnerTermsUnavailable: "Conditions du partenaire indisponibles",
      pasteContractHint:
        "Astuce : collez une adresse de contrat pour trouver un jeton.",
      primaryAccount: "Compte principal",
      usePrimaryAccount: "Utiliser le compte principal",
      quickExchange: "Échange rapide",
      quickExchangeLead:
        "Nous avons sélectionné la meilleure offre disponible pour votre paire. Vérifiez les détails et poursuivez.",
      quickExchangeLeadOwnWallet:
        "Nous avons sélectionné la meilleure offre disponible pour votre paire. Vérifiez les détails et poursuivez.",
      quickExchangeNext:
        "Ensuite : vérification de l'adresse du portefeuille → Récapitulatif → Paiement.",
      rate: "Taux",
      rateChangedConfirm:
        "Le taux a changé. Vous recevrez désormais {amount} {coin}. Continuer ?",
      rateChangedTitle: "Le taux a changé",
      rateRefresh: "Actualisation du taux",
      ratesRefreshEvery: "Les taux sont actualisés toutes les {seconds} s",
      ratesRefreshIn: "Actualisation des taux dans {seconds} s",
      receiveTo: "Recevoir sur",
      refundAddressOptional: "Adresse de remboursement (facultatif)",
      refundAddressRequired: "Adresse de remboursement (obligatoire)",
      refundPlaceholder: "Votre adresse {coin}, au cas où l'échange échouerait",
      resultsCapped:
        "Affichage de {shown} sur {total}. Saisissez un texte pour affiner la liste.",
      resultsOn: "Jetons sur {network}",
      searchNetwork: "Rechercher un réseau",
      searchTokenPlaceholder:
        "Rechercher un nom, un ticker ou une adresse de contrat",
      seeAllOffers: "Voir toutes les offres",
      selectCoinToReceive: "Sélectionnez la pièce à recevoir",
      selectCoinToSend: "Sélectionnez la pièce à envoyer",
      sortBestRate: "Meilleur taux",
      sortFastest: "La plus rapide",
      sortedByBestRate: "trié par meilleur taux",
      sortedByFastest: "trié par rapidité",
      sortLabel: "Trier",
      statusVerifying: "Vérification",
      swapspaceHomeNote:
        "« Voir les offres » compare les taux en temps réel de toutes les plateformes partenaires. « Échange rapide » sélectionne la meilleure offre pour vous.",
      swapspaceTab: "SwapSpace",
      swapspaceTermsAccept: "J'accepte les",
      termsOfService: "Conditions d'utilisation",
      termsOfUse: "Conditions d'utilisation",
      tokensCount: "{count} jetons",
      topRate: "Meilleur taux",
      unavailable: "Indisponible",
      viewOffers: "Voir les offres",
      youGetBest: "Vous obtenez (la meilleure offre)",
      youGetBestFixed: "Vous obtenez (la meilleure offre à taux fixe)",
      youGetBestFloat: "Vous obtenez (la meilleure offre à taux flottant)",
      confirmingDeposit: "Confirmation du dépôt",
      inProgress: "En cours",
      waitHereDesc:
        "Vous pouvez démarrer une nouvelle transaction et vérifier le statut de celle-ci à tout moment dans",
      depositAddress: "Adresse de dépôt",
      swapHistory: "Historique des swaps",
      swaps: "Échanges (swaps)",
      noSwapsYet: "Aucun échange (swap) pour l'instant",
      noSwapsYetDisc:
        "Échangez des BDX contre plus de 100 autres cryptomonnaies. Chaque échange que vous effectuez apparaîtra ici, accompagné de son état en temps réel.",
      newExchange: "Nouvel échange",
      statusPending: "En attente",
      statusCompleted: "Terminé",
      statusWaiting: "En attente",
      statusRefund: "Remboursement",
      statusFailed: "Échec",
      statusExpired: "Expiré",
      allStatuses: "Tous les statuts",
      statusFilterLabel: "Statut : {status}",
      noMatchingSwaps: "Aucun échange ne correspond à ce filtre",
      noMatchingSwapsDisc:
        "Aucun de vos {count} échanges ne présente le statut {status}. Essayez un autre statut ou effacez le filtre.",
      clearFilter: "Effacer le filtre",
      swapStatus: "Statut du swap",
      depositWindowExpired: "La fenêtre de dépôt a expiré après {duration}",
      depositWindowExpiredShort: "La fenêtre de dépôt a expiré",
      durationHours: "{n} heure | {n} heures",
      durationMinutes: "{n} minute | {n} minutes",
      reviewBeforePaying: "Vérifier avant de payer",
      estimate: "Estimation",
      waitingDeposit: "En attente de votre dépôt",
      checkedAgo: "Vérifié il y a {seconds} s"
    },
    bnsNames: "Noms BNS",
    masternode: "Masternode",
    activityLedger: "Registre d'activité",
    myWallet: "Mon portefeuille",
    selectWalletMode: "Sélectionner le mode du portefeuille"
  }
};
