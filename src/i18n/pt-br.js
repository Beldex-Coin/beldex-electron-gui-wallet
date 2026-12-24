export default {
  buttons: {
    advanced: "Avançado",
    new: "Novo",
    addAddressBook: "Adicionar ao catálogo de endereços",
    addWallet: "Adicionar Carteira",
    all: "Todos",
    back: "Voltar",
    browse: "Procurar",
    cancel: "Cancelar",
    change: "Alterar",
    changePassword: "Alterar senha",
    check: "Verificar",
    clear: "Limpar",
    clearAll: "Limpar tudo",
    close: "Fechar",
    ok: "OK",
    prev: "Anterior",
    importWalletAction: "Importar carteira",
    restoreViewOnlyWallet: "Restaurar carteira apenas para visualização",
    contacts: "Contatos",
    copy: "cópia de",
    copyJson: "Copiar JSON",
    copyAddress: "Copiar endereço",
    copyData: "Copiar dados",
    copySignature: "Copiar assinatura",
    createWallet: "Criar carteira",
    decrypt: "Descriptografar",
    addRecord: "Adicionar BNS",
    delete: "Excluir",
    done: "Concluído",
    edit: "Editar",
    editNotes: "Editar notas",
    enter: "Digitar",
    export: "Exportar",
    fromBlockheight: "Da altura do bloco",
    generate: "Gerar",
    import: "Importar",
    importWallet: "Importar carteira | Importar carteiras",
    bns: "Serviço de Nomes BELDEX",
    min: "mín",
    max: "máx.",
    paste: "Colar",
    next: "Próximo",
    purchase: "Comprar",
    openWallet: "Abrir carteira",
    receive: "Receber",
    registerMasterNode: "Registrar Masternode",
    renew: "Renovar",
    rescan: "Verificar novamente",
    restoreWallet: "Restaurar carteira",
    refresh: "Atualizar",
    save: "Salvar",
    saveTxNotes: "Salvar notas de TX",
    selectLocation: "Localização",
    selectWalletFile: "Explorar",
    send: "Enviar",
    sendCoins: "ENVIAR MOEDAS",
    masterNode: "Masternode",
    settings: "CONFIGURAÇÕES",
    showQRCode: "MOSTRAR CÓDIGO QR",
    showTxDetails: "Detalhes TXN",
    sign: "Sinal",
    stake: "Fazer staking",
    sweepAll: "Consolidar tudo",
    unlock: "Desbloquear",
    update: "Atualizar",
    verify: "Verificar",
    viewOnExplorer: "Visualizar no explorador",
    copyId: "Copiar ID",
    copiedId: "ID copiado",
    saveContact: "Salvar contato",
    add: "Adicionar",
    bnsUpdate: "Atualização do BNS",
    bnsRenew: "Renovação do BNS",
    downloadUpdate: "Baixar atualização",
    later: "Mais tarde",
    allowAccess: "Permitir acesso",
    notNow: "Agora não",
    goToStake: "Ir para staking",
    clearForm: "Limpar tudo",
    authorizeTransfer: "Autorizar transferência",
    startOver: "Recomeçar",
    generateProof: "Gerar prova"
  },
  dialog: {
    updateAvailable: {
      title: "Atualização disponível",
      subtitle: "Beldex Electron Wallet",
      message:
        "Uma {newVersion} da Beldex Electron Wallet está disponível. Por favor, atualize sua carteira através do site oficial da Beldex.",
      newVersion: "nova versão",
      downloadLink: "Link oficial para download"
    },
    // Generic buttons
    buttons: {
      ok: "OK",
      cancel: "Cancelar",
      open: "Abrir"
    },

    // Dialogs
    banPeer: {
      title: "Banir pares",
      peerDetailsTitle: "Detalhes dos pares",
      message:
        "Introduzir duração para banir pares, em segundos.\nDefault 3600 = 1 hora.",
      ok: "Banir par",
      description:
        "Insira o tempo de banimento do par em segundos.\nPadrão 3600 = 1 hora (86400 = 24 horas)",
      targetIp: "IP de destino:",
      lengthPlaceholder: "Inserir duração",
      minimum: "Mínimo: 60s",
      invalid: "Insira pelo menos 60 segundos.",
      banAction: "Banir par"
    },
    copyAddress: {
      title: "Copiar endereço",
      message:
        "Existe um id de pagamento associado a este endereço.\nTenha a certeza de copiar este id de pagamanto separadamente."
    },
    copyPrivateKeys: {
      title: "Copiar {type}",
      message:
        "Tenha cuidado a quem envia as suas chaves privadas, pois elas controlam os seus fundos.",
      seedWords: "Palavras Semente",
      viewKey: "Chave de Visualização",
      spendKey: "Chave de Gasto"
    },
    confirmPurchase: {
      title: "Confirmar compra",
      message: "Revise o registro BNS antes de efetuar o pagamento.",
      ok: "Confirmar e pagar"
    },
    deleteAddress: {
      title: "Excluir endereço",
      message: "Tem certeza de que deseja excluir este endereço?",
      heading: "Excluir contato",
      question: "Tem certeza de que deseja excluir {name} dos seus contatos?"
    },
    discardEdit: {
      title: "Tem certeza?",
      message: "Tem certeza de que deseja descartar a edição?",
      ok: "Continuar",
      cancel: "Descartar",
      heading: "Descartar alterações?",
      question: "Você tem edições não salvas neste contato.",
      keepEditing: "Continuar editando"
    },
    showMasterNode: {
      title: "Mostrar nó mestre",
      message: "Deseja continuar?",
      masterNode: "Nó mestre"
    },
    deleteWallet: {
      title: "Apagar carteira",
      message: "Tem certeza de que deseja excluir a carteira atual?",
      ok: "Excluir",
      heading: "Excluir carteira",
      warning:
        "Isso remove os arquivos da carteira deste computador. Você só pode restaurá-la com sua semente de recuperação.",
      confirm: "Excluir carteira",
      deleting: "Excluindo carteira..."
    },
    exit: {
      title: "Sair",
      message: "Tem certeza de que deseja sair da carteira?",
      ok: "Sair da carteira",
      heading: "Sair da carteira",
      question: "Tem certeza de que deseja sair da carteira?",
      confirm: "Sair"
    },
    keyImages: {
      title: "{type} imagens chave",
      subtitle:
        "Exporte imagens de chave para uma carteira somente leitura, ou importe-as de volta.",
      message: "Quer {type} imagens chave?",
      export: "Exportar",
      exportHint: "Gravar imagens de chave em um arquivo",
      import: "Importar",
      importHint: "Carregar chaves a partir de um arquivo"
    },
    bnsUpdate: {
      title: "Atualizar registro do BNS",
      message: "Deseja atualizar o registro BNS?",
      ok: "Atualizar"
    },
    noPassword: {
      title: "Nenhum palavra-passe definida",
      message: "Tem a certeza que deseja criar uma carteira sem palavra-passe?",
      ok: "Sim"
    },
    password: {
      title: "Digite sua senha da carteira",
      message: "Basta clicar em “Enter” se você ainda não definiu uma senha :)",
      heading: "Insira a senha da carteira",
      subtitle: "Insira a senha da sua carteira para continuar.",
      unlocking: "Desbloqueando · {name}",
      placeholder: "Inserir senha",
      hint:
        "Basta clicar em “Desbloquear” se você não tiver definido uma senha para esta carteira.",
      unlock: "Desbloquear",
      showPassword: "Mostrar senha",
      hidePassword: "Ocultar senha"
    },
    purchase: {
      title: "Nome da compra",
      message: "Deseja comprar o nome?",
      ok: "Comprar"
    },
    renew: {
      title: "Renovar nome",
      message: "Deseja renovar o nome?",
      ok: "Renovar"
    },
    registerMasterNode: {
      title: "Registar um nódulo de serviço",
      message: "Pretende registar um nódulo de serviço?",
      ok: "Registrar"
    },
    rescan: {
      title: "Reexaminar carteira",
      message:
        "Aviso: Algumas informações acerca de transações passadas serão perdidas,\ntal como o endereço dos recipientes que serão perdidos.",
      ok: "Digitalizar novamente"
    },
    restart: {
      title: "Reiniciar",
      message: "Alterações requerem um reiniciar. Quer reiniciar agora?",
      ok: "Reiniciar carteira",
      heading: "Reiniciar carteira",
      confirm: "Reiniciar"
    },
    showPrivateKeys: {
      title: "Mostrar chaves privadas",
      message: "Deseja ver as suas chaves privadas?",
      ok: "Revelar chaves",
      subtitle: "Insira a senha da sua carteira para revelar as chaves."
    },
    stake: {
      title: "Fazer staking",
      message: "Deseja participar num nódulo de serviço?",
      ok: "Fazer staking"
    },
    sweepAll: {
      title: "Consolidar tudo",
      message: "Deseja consolidar tudo?",
      ok: "Consolidar tudo"
    },
    sweepAllWarning: {
      title: "Aviso de consolidação total",
      message:
        "Você está prestes a consolidar todos os seus fundos não gastos enviando uma transação para si mesmo. Sua carteira poderá exibir temporariamente um saldo de 0. Após 10 blocos, seus fundos serão desbloqueados e você poderá fazer staking normalmente.",
      ok: "Continuar"
    },
    switchWallet: {
      title: "Trocar de carteira",
      closeMessage: "Tem a certeza que deseja fechar a carteira actual?",
      restartWalletMessage:
        "Tem certeza de que deseja fechar e reiniciar a carteira?",
      restartMessage:
        "A carteira RPC está correntemente em sincronização. \nISe deseja mudar de carteira terá de reiniciar a aplicação. \nPerderá o progresso da sincronização e terá de reexaminar o blockchain."
    },
    transactionDetails: {
      title: "Detalhes das transações",
      subtitle: "Dados brutos retornados pela carteira",
      ok: "Fechar"
    },
    transfer: {
      title: "Transferir",
      message: "Deseja enviar a transação?",
      ok: "Enviar"
    },
    confirmTransaction: {
      title: "Confirmar envio",
      subtitle: "Revise a transferência antes de ela ser transmitida à rede.",
      sendTo: "Enviar para",
      priority: "Prioridade"
    },
    confirmUpdate: {
      title: "Confirmar atualização",
      ok: "Atualizar"
    },
    confirmRenew: {
      title: "Confirmar renovação",
      ok: "Renovar"
    },
    unlockConfirm: {
      title: "Confirmar desbloqueamento",
      ok: "DESBLOQUEAR"
    },
    unlockMasterNode: {
      title: "Desbloquear nódulo de serviço",
      confirmTitle: "Confirmar desbloqueio",
      message: "Deseja desbloquear o nódulo de serviço?",
      ok: "Desbloquear"
    },
    unlockMasterNodeWarning: {
      title: "Aviso de desbloqueio do nó mestre",
      message:
        "Desbloquear uma participação parcial em um nó também removerá a participação de todos os outros participantes. Se estiver participando de um nó compartilhado, é melhor informar o operador e os outros participantes que você está removendo a participação.",
      ok: "Continuar"
    },
    update: {
      availableTitle: "Atualização da Beldex Electron Wallet disponível",
      readyMessage:
        "Uma nova versão da Beldex Electron Wallet está disponível.",
      readyDetail: 'Clique em "Reiniciar carteira" para aplicar a atualização.',
      versionMessage: "A Beldex Electron Wallet v{version} está disponível.",
      manualDetail:
        "Atualizações automáticas não são suportadas para este formato de pacote. Por favor, baixe e instale a versão mais recente manualmente.",
      failedTitle: "Não foi possível atualizar",
      failedMessage:
        "A Beldex Electron Wallet falhou ao atualizar, mas uma nova versão está disponível. Acesse https://beldex.io/ e instale a nova versão manualmente."
    },
    startupError: {
      title: "Erro na inicialização",
      message: "A Beldex Wallet já está aberta, ou a porta {port} está em uso."
    },
    savePng: {
      title: "Salvar imagem em arquivo"
    },
    saveCsvReport: {
      title: "Salvar relatório em CSV",
      filterName: "CSV (delimitado por vírgulas)"
    },
    folderBlocked: {
      title: "Pasta da carteira bloqueada pelo Windows",
      message:
        "A Beldex Wallet precisa de permissão para configurar a pasta da carteira.",
      detail:
        'Clique em "Permitir acesso" para continuar. O Windows pode solicitar confirmação como administrador.'
    },
    signature: {
      title: "Assinatura",
      message:
        "Copie os dados assinados pela chave privada do seu endereço principal abaixo"
    }
  },
  fieldLabels: {
    // Field labels are also all uppercased
    address: "Endereço",
    recipientAddress: "Endereço do destinatário",
    amount: "Valor",
    bchatIdTitle: "ID do BChat",
    ethAddress: "Endereço ETH",
    daemon: "Daemon:",
    refundWalletAddress: "Endereço de carteira para reembolso",
    fullWallet: "Carteira completa",
    liteWallet: "Carteira LITE",
    passwordLabel: "Senha",
    confirmPasswordLabel: "Confirmar senha",
    belnetId: "ID Belnet",
    eth: "ETH",
    backupOwner: "Proprietário de backup",
    confirmPassword: "Confirmar senha (opcional)",
    daemonLogLevel: "Nível de log do daemon",
    daemonP2pPort: "Porta P2P do daemon",
    dataStoragePath: "Armazenamento de dados",
    decryptRecord: "Adicionar registro",
    expirationHeight: "Altura de expiração",
    data: "Dados",
    filter: "Filtro",
    startDate: "Data de início",
    endDate: "Data de término",
    filterTransactionType: "FILTRAR POR TIPO DE TRANSAÇÃO",
    transactionType: "Tipo de transação",
    internalWalletPort: "Porta interna da carteira",
    keyImages: {
      exportDirectory: "Diretório de exportação de imagens de chave",
      importFile: "Arquivo de importação de imagens de chave"
    },
    limitDownloadRate: "Limitar taxa de download",
    limitUploadRate: "Limitar taxa de upload",
    bnsType: "TIPO DE REGISTRO BNS",
    localDaemonIP: "IP do daemon local",
    localDaemonPort: "Porta do daemon local",
    belnetFullAddress: "ENDEREÇO ​​COMPLETO DA BELNET",
    maxIncomingPeers: "Máximo de pares de entrada",
    maxOutgoingPeers: "Máximo de pares de saída",
    message: "Mensagem",
    mnemonicSeed: "Frase de recuperação",
    name: "Nome",
    nameHash: "Hash de nome",
    newWalletName: "Nome da carteira",
    notes: "Observações",
    addressBookNotes: "Notas do livro de endereços",
    optional: "opcional",
    owner: "Proprietário",
    password: "Senha (opcional)",
    paymentId: "ID DE PAGAMENTO",
    priority: "Prioridade",
    remoteNodeHost: "Host do nó remoto",
    remoteNodePort: "Porta do nó remoto",
    restoreFromBlockHeight: "Restaurar a partir da altura do bloco",
    restoreFromDate: "Restaurar a partir da data",
    seedLanguage: "LINGUA DA SEMENTE",
    masterNodeCommand: "Comando do Masternode",
    bchatId: "ID do BCHAT",
    masterNodeKey: "Chave do Masternode",
    signature: "Assinatura",
    totalBalance: "Saldo total",
    to: "Para",
    transactionId: "ID da transação",
    walletFile: "Arquivo da carteira",
    walletLogLevel: "Nível de log da carteira",
    walletName: "Nome da carteira",
    walletRPCPort: "Porta RPC da carteira",
    walletStoragePath: "Armazenamento da carteira",
    confirmNewPassword: "Confirmar Nova Palavra-Passe",
    newPassword: "Nova Palavra-Passe",
    oldPassword: "Antiga Palavra-Passe",
    rescanFullBlockchain: "Reexaminar o blockchain completo",
    rescanSpentOutputs: "Reexaminar saídas gastas",
    transactionNotes: "Notas de Transações",
    chooseNetwork: "Seleccione uma Rede",
    network: "Rede",
    OwnerWalletaddress: "Endereço da carteira do proprietário",
    backupOwnerWalletAddress: "Endereço da carteira do proprietário de backup",
    updateOwner: "Atualizar proprietário",
    updateValues: "Atualizar valores",
    updateHeight: "Atualizar altura",
    walletAddress: "Endereço da carteira",
    privateViewkey: "Chave de visualização privada (private viewkey)",
    privateSpendkey: "Chave de gasto privada (private spendkey)",
    year: "Ano",
    memo: "Observação (Memo)",
    values: "Valores",
    recipientAddressBns: "Endereço do destinatário / nome BNS"
  },
  footer: {
    offline: "Por favor, conecte-se à internet",
    ready: "Sincronizado",
    scanning: "Verificando",
    status: "Estado",
    syncing: "Sincronizando",
    remote: "Remoto",
    wallet: "Carteira",
    updateRequired: "ATUALIZAÇÃO NECESSÁRIA"
  },
  menuItems: {
    about: "Sobre",
    changePassword: "Alterar senha",
    copyAddress: "Copiar Endereço",
    copySeed: "Copiar Semente",
    copyBackupOwner: "Copiar proprietário do backup",
    copyBelnetAddress: "Copiar endereço belnet",
    copyBelnetName: "Copiar nome belnet",
    copyName: "Copiar nome",
    copyWalletName: "Copiar nome da carteira",
    copyOwner: "Proprietário da cópia",
    copyQR: "Copiar código QR",
    copySeedWords: "Copiar palavras semente",
    copySpendKey: "Copiar chave de gasto",
    copyMasterNodeKey: "Copiar chave do nó mestre (master node)",
    copyTransactionId: "Copira ID da transação",
    copyViewKey: "Copiar chave de visualização",
    createNewWallet: "Criar nova carteira",
    deleteContact: "Excluir contato",
    deleteWallet: "Excluir carteira",
    exit: "Sair da carteira",
    importOldGUIWallet: "Importar carteiras da antiga carteira GUI",
    manageKeyImages: "Imagens de chave",
    openWallet: "Abrir carteira",
    rescanWallet: "Reescanear carteira",
    restoreWalletFile: "Restaurar carteira a partir de ficheiro",
    restoreWalletSeed: "Restaurar carteira a partir da semente",
    saveQR: "Salvar código QR para um ficheiro",
    sendToThisAddress: "Enviar para este endereço",
    settings: "Configurações",
    showDetails: "Mostrar detalhes",
    showPrivateKeys: "Mostrar chaves privadas",
    showQRCode: "Mostrar Código QR",
    switchWallet: "Mudar de Carteira",
    viewOnExplorer: "Visualizar no explorador",
    favourite: "Favorito",
    appMenu: {
      view: "Visualizar",
      learnMore: "Saiba mais"
    },
    walletMenuTitle: "Carteira",
    copyBchatId: "Copiar ID do bchat"
  },
  notification: {
    positive: {
      addressCopied: "Copiar endereço para o clipboard",
      subaddressCreated: "Subendereço criado",
      paymentReceived: "Pagamento recebido",
      linkCopied: "Link copiado para a área de transferência",
      backupOwnerCopied:
        "O proprietário do backup copiou para a área de transferência",
      bannedPeer: "{host} banido até {time}",
      copied: "{item} copiado para o clipboard",
      inputHashCopied: "Hash de entrada copiado!",
      outputHashCopied: "Hash de saída copiado!",
      transactionIdCopied: "ID da transação copiado!",
      recipientAddressCopied: "Endereço do destinatário copiado!",
      refundAddressCopied: "Endereço para reembolso copiado!",
      decryptedBNSRecord:
        "Registro BNS descriptografado com sucesso para {name}",
      itemSaved: "{item} salvado em {filename}",
      keyImages: {
        exported: "Imagens de Chave exportadas para {filename}",
        imported: "Imagens de Chave importadas"
      },
      bnsRecordUpdated: "O registro BNS foi atualizado com sucesso",
      belnetAddressCopied: "Endereço completo da Belnet copiado",
      belnetNameCopied: "Nome Belnet copiado",
      passwordUpdated: "Palavra-Passe actualizada",
      namePurchased: "Nome adquirido com sucesso",
      nameRenewed: "Nome renovado com sucesso",
      nameCopied: "Nome copiado para a área de transferência",
      ownerCopied: "O proprietário copiou para a área de transferência",
      qrCopied: "Código QR ccopiado para o clipboard",
      registerMasterNodeSuccess: "Nódulo de serviço registado com sucesso",
      sendSuccess: "Transação enviada com sucesso.",
      masterNodeInfoFilled: "Chave do nó mestre e valor mínimo preenchidos",
      bchatIdCopied: "ID do Bchat copiado para a área de transferência",
      signatureCopied: "Assinatura copiada para a área de transferência",
      signatureVerified: "Assinatura verificada",
      stakeSuccess: "Participação com sucesso",
      transactionNotesSaved: "A nota de transação foi salva",
      paymentReceivedAmount: "Você recebeu {amount} BDX"
    },
    errors: {
      banningPeer: "Erro ao banir par",
      subaddressCreateFailed: "Falha ao criar subendereço",
      fillInputs: "Por favor, preencha os campos",
      swapNoSubAccount:
        "Nenhuma subconta disponível no momento. Tente novamente mais tarde.",
      swapCreateFailed: "Não foi possível criar a troca. Tente novamente.",
      swapProviderUnavailable:
        "O serviço de câmbio está temporariamente indisponível. Tente novamente mais tarde.",
      addressAlreadyExists: "O endereço já existe!",
      pleaseEnterName: "Por favor, insira o nome",
      cannotAccessRemoteNode:
        "Não foi possível aceder ao nódulo remoto, por favor experimente outro nódulo remoto",
      changingPassword: "Erro ao alterar palabra-passe",
      copyWalletFail: "Cópia da carteira falhou",
      copyingPrivateKeys: "Erro ao copiar as chaves privadas",
      dataPathNotFound: "Directoria de armazenamento de dados não encontrada",
      dataPathCreateFailed:
        "Não foi possível criar o diretório de armazenamento de dados",
      differentNetType: "Nódulo remoto está usando um tipo de rede diferente",
      enterSeedWords: "Introduzir palavras semente",
      enterTransactionId: "Insira o ID da transação",
      invalidTransactionId: "O ID da transação tem um formato inválido",
      enterTransactionProof: "Insira a prova da transação",
      enterWalletName: "Introduza o nome da carteira",
      enterName: "Digite um nome",
      enterNameCorrectly: "Por favor, insira o nome corretamente.",
      invalidBchatIdInput: "ID do Bchat inválido",
      errorSavingItem: "Erro salvando {item}",
      failedMasterNodeUnlock: "Falhou o desbloqueamento do nódulo de serviço",
      failedToSetLanguage: "Falhou mudança de língua: {lang}",
      failedWalletImport: "Falhou importação da carteira",
      failedWalletOpen: "Falhou abertura da carteira. Por favor tente de novo.",
      failedWalletRead: "Falha ao ler as carteiras",
      failedWalletRestore:
        "Falha ao restaurar a carteira. Por favor, tente novamente.",
      failedWalletCreation:
        "Falha ao criar a carteira. Por favor, tente novamente.",

      internalError: "Erro interno",
      invalidAddress: "Endereço não válido",
      contactsWaitForSync:
        "Contatos podem ser salvos assim que a sincronização da carteira for concluída",
      invalidAmount: "Quantidade não válida",
      invalidBackupOwner: "Endereço do proprietário de backup inválido",
      invalidNameLength: "Comprimento do nome inválido",
      invalidNameFormat:
        "O nome pode conter apenas caracteres alfanuméricos e hífenes",
      invalidNameHypenNotAllowed:
        "O nome só pode começar ou terminar com caracteres alfanuméricos ou um sublinhado",
      invalidOldPassword: "Palavra-passe antiga inválida",
      invalidPassword: "Palavra-passe inválida",
      invalidOwner: "Endereço do proprietário inválido",
      invalidPaymentId: "ID de pagamento inválido",
      invalidPrivateViewKey: "Chave de visualização privada inválida",
      invalidPublicAddress: "Endereço público inválido",
      invalidRestoreDate: "Data de restauro inválido",
      invalidRestoreHeight: "Altura de restauro inválido",
      invalidSeedLength: "Semente inválida: deve conter 24 ou 25 palavras",
      invalidMasterNodeCommand:
        "Por favor introduza o comando de registro do nódulo de serviço",
      masterNodeCommandWrongDaemon:
        "Prepare este comando no daemon usando o comando {prepareCommand}. Ele deve ser executado no daemon que atuará como masternode.",
      invalidMasterNodeKey: "Chave do nódulo de serviço inválido",
      invalidBchatId: "ID do Bchat inválido",
      invalidBelnetId: "ID do Belnet inválido",
      invalidEthAddress: "Endereço Ethereum inválido",
      enterValidAddress: "Por favor, insira um endereço válido",
      swapForbidden:
        "A SwapSpace não pode processar esta transação para a sua região ou endereço.",
      swapNoOffers: "Não há ofertas disponíveis para este par e valor.",
      swapRateExpired: "A taxa fixa expirou. Solicite uma nova oferta.",
      invalidSignature: "Assinatura inválida",
      invalidWalletPath: "Caminho da carteira inválido",
      keyImages: {
        exporting: "Erro ao exportar as chaves de imagem",
        reading: "Erro ao ler as chaves de imagem",
        importing: "Erro ao importar as chaves de imagem",
        notSyncedFarEnough:
          "Esta carteira ainda não sincronizou o suficiente para corresponder às chaves de imagem exportadas. Aguarde a sincronização terminar e tente importar novamente."
      },
      negativeAmount: "Quantidade não pode ser negativa",
      newPasswordNoMatch: "Nova palavra-passe não coincide",
      newPasswordSame:
        "Não é possível usar a senha antiga. Defina uma senha diferente",
      passwordFieldEmpty: "Por favor, insira sua senha!",
      notEnoughBalance: "Não existe saldo desbloqueado suficiente",
      passwordNoMatch: "Palavra-passe não coincidem",
      remoteCannotBeReached: "Não é possivel contactar o nódulo Remoto",
      selectWalletFile: "Selecionar arquivo de carteira",
      unknownError: "Ocorreu um error desconhecido",
      walletAlreadyExists: "Carteira com esse nome já existe",
      walletPathNotFound:
        "Caminho de armazenamento dos dados da carteira não encontrado",
      walletPathCreateFailed:
        "Não foi possível criar o caminho de armazenamento dos dados da carteira",
      zeroAmount: "Quantidade tem de ser superior a zero",
      greaterHeight: "O valor inserido é maior que a altura do bloco atual",
      walletRpcNotFound:
        "Não foi possível encontrar o RPC da Beldex Wallet. Verifique se o seu antivírus não o removeu.",
      walletRpcStartFailed: "Falha ao iniciar o RPC da carteira",
      walletRpcExited: "O RPC da carteira foi encerrado com o código {code}",
      walletRpcStartTimeout: "Tempo esgotado ao iniciar o RPC da carteira",
      walletRpcPortInUse: "A porta {port} do RPC da carteira está em uso",
      walletRpcConnectFailed: "Não foi possível conectar ao RPC da carteira",
      cannotConnectWalletRpc:
        "Não é possível conectar ao RPC da carteira (wallet-rpc)",
      relayTransactionFailed: "Falha ao transmitir (relay) a transação",
      invalidRelayResponse:
        "Formato inválido na mensagem de retorno do RPC relay_tx",
      incorrectRpcResult: "Resultado incorreto da chamada RPC para {endpoint}",
      bnsNameAlreadyRegistered:
        "Não é possível comprar um nome BNS que já está registrado",
      transactionTooBigSweep:
        'A transação é muito grande; utilize a função "sweep_all" em [masternode -> stakings]',
      cannotConnectDaemonRpc:
        "Não é possível conectar ao RPC do daemon (daemon-rpc)",
      daemonBindLocalOnly:
        "O RPC do daemon local deve estar vinculado apenas ao endereço 127.0.0.1.",
      daemonStartFailed: "Falha ao iniciar o daemon local",
      daemonExited: "O daemon local foi encerrado com o código {code}",
      daemonStartTimeout: "Tempo esgotado ao iniciar o daemon local",
      daemonLocalConnectFailed: "Não foi possível conectar ao daemon local",
      daemonPortInUse: "A porta {port} do daemon local está em uso",
      daemonRemoteConnectFailed: "Não foi possível conectar ao daemon remoto",
      swapExpectedAmount: "{error}. Esperado: {amount}",
      bnsSameOwnerAddress: "Mesmo endereço do proprietário",
      bnsSameWalletAddress: "Mesmo endereço da carteira",
      bnsSameBchatId: "Mesmo ID do BChat",
      bnsSameBelnetId: "Mesmo ID do Belnet",
      bnsSameEthAddress: "Mesmo endereço ETH",
      decryptBNSRecord:
        "O registro BNS fornecido não existe ou não pertence a esta carteira"
    },
    warnings: {
      retryingBackend: "Tentando reconectar ao backend...",
      privateKeysAfterSync:
        "As chaves privadas poderão ser exibidas quando a carteira terminar de sincronizar.",
      noKeyImageExport: "Nenhuma chave de imagem encontrada para exportar",
      usingLocalNode:
        "Não foi possível aceder ao nódulo remoto, mudando para nódulo local apenas",
      localNodeFailedUsingRemote:
        "Não foi possível iniciar o nódulo local, utilizando nódulo remoto",
      usingRemoteNode: "beldexd não encontrado, utilizando nódulo remoto",
      warningPrefix: "Aviso: {message}",
      retryingRemoteNode:
        "Ainda tentando alcançar o nó remoto (tentativa {attempt} de {total})..."
    }
  },
  placeholders: {
    enterAmount: "Por favor, insira o valor",
    additionalNotes: "Notas adicionais",
    addNotesOptional: "Adicionar notas (opcional)",
    addPrivateNote: "Adicionar uma nota privada - Só você pode ver",
    addressBookName: "Nome que pertence a este endereço",
    addressOfSigner: "Endereço público da carteira do signatário",
    beldexAddress: "Insira o endereço Beldex ou name.bdx",
    bnsName: "O nome a ser adquirido através do serviço de nomes Beldex",
    bnsOwner: "O endereço da carteira do proprietário",
    bnsBackupOwner: "O endereço da carteira do proprietário do backup",
    bnsDecryptName: "Um nome BNS que lhe pertence",
    belnetFullAddress:
      "Endereço belnet completo para mapear o nome BNS (sem .bdx)",
    enterAddress: "Insira o endereço",
    enterName: "Insira o nome",
    enterRecipientAddress: "Insira o endereço do destinatário de {coin}",
    enterRefundAddress: "Insira seu endereço para reembolso de {coin}",
    enteroldPassword: "Digite a senha antiga",
    enterNewPassword: "Insira a nova senha",
    createWalletPassword: "Inserir nova senha",
    reEnterPassword: "Insira a nova senha novamente",
    filterTx: "Pesquisar por ID, nome, endereço ou valor",
    hexCharacters: "{count} caracteres hexadecimais",
    mnemonicSeed: "Insira sua frase de recuperação (seed)",
    restoreSeed: "Insira sua frase de recuperação de 25 palavras",
    pasteTransactionId: "Colar o ID da transação",
    pasteTransactionProof: "Colar prova de transação",
    dataToSign:
      "Dados que pretende assinar com a chave privada do seu endereço principal",
    proveOptionalMessage:
      "Mensagem opcional contra a qual a assinatura é assinada",
    recipientWalletAddress: "Endereço da carteira do destinatário",
    selectAFile: "Escolher arquivo",
    bchatId: "O ID do Bchat para vincular ao serviço de nomes Beldex",
    signature: "Assinatura para verificar",
    transactionNotes: "Notas adicionais para anexar à transação",
    unsignedData: "Os dados como deveriam aparecer antes de serem assinados",
    walletName: "Insira o nome da sua carteira",
    hexKey: "Chave hexadecimal de 64 caracteres",
    walletPassword: "Insira a senha",
    reEnterWalletPassword: "Digite novamente a senha",
    enterEthAddress: "Insira seu endereço ETH",
    enterBelnetId: "Insira seu ID da Belnet",
    enterBchatId: "Insira seu ID do BChat",
    enterWalletAddress: "Insira o endereço da sua carteira",
    pasteSignature: "Colar assinatura",
    searchCoins: "Buscar moedas",
    signerAddress: "Endereço do signatário",
    dataThatWasSigned: "Dados que foram assinados",
    searchContacts: "Pesquisar contatos",
    bnsOwnerShort: "Endereço da carteira do proprietário",
    bnsBackupOwnerShort: "Endereço do proprietário do backup",
    bnsValueBchat: "Insira o valor do ID do BChat",
    bnsValueBelnet: "Insira o valor do ID da Belnet",
    bnsValueAddress: "Insira o valor do endereço",
    bnsValueEth: "Insira o valor ETH"
  },
  strings: {
    csvReport: "Relatório CSV",
    transactionNotesHint:
      "As observações são salvas para registrar os detalhes da transação. Você pode alterá-las clicando em editar observação.",
    durationYear: "{count} ano",
    durationYears: "{count} anos",
    changePasswordHint:
      "Use pelo menos 8 caracteres. Você precisará deles para abrir esta carteira.",
    addAddressBookEntry: "Adicionar registo ao livro de endereços",
    addContact: "Adicionar contato",
    contactsStoredNote:
      "Os contatos são armazenados apenas neste dispositivo, dentro do arquivo criptografado da sua carteira.",
    addressBookDetails: "Detalhes do livro de endereço",
    addressBookIsEmpty: "Livro de endereço vazio",
    noContactsYet: "Nenhum contato ainda",
    noContactsYetDisc:
      "Salve os endereços para os quais você envia BDX com frequência, para que possa realizar novos pagamentos com apenas um toque.",
    walletSyncingTitle: "A carteira está sendo sincronizada",
    unusedAddressesSyncingDisc:
      "Subendereços não utilizados aparecerão aqui assim que a carteira estiver totalmente sincronizada.",
    addresses: {
      myPrimaryAddress: "Meu endereço primario",
      myUnusedAddresses: "Endereço não utilizado",
      myUsedAddresses: "Endereços utilizados",
      primaryAddress: "Endereço principal",
      // primaryAddress: "Endereço primario",
      subAddress: "Sub-endereço",
      subAddressIndex: "Índice {index}",
      primaryAccount: "Conta primária",
      scanToSend: "Escaneie para enviar BDX para esta carteira"
    },
    advancedOptions: "Configurações avançadas",
    awaitingConfirmation: "Aguardando confirmação",
    bannedPeers: {
      title: "Pares banidos (banimento serão anulados ao reiniciar a carteira)",
      bannedUntil: "Banido até {time}"
    },
    blockHeight: "Altura do bloco",
    ringSize: "Tamanho do anel",
    height: "Altura",
    cannotSign:
      "Não é possível fazer login com uma carteira somente para visualização.",
    checkTransaction: {
      description:
        "Verifique se os fundos foram pagos para um endereço fornecendo o ID da transação, o endereço do destinatário, a mensagem usada para assinatura e a assinatura. Para um comprovante de pagamento, não é necessário fornecer o endereço do destinatário.",
      infoTitles: {
        confirmations: "Confirmações",
        inPool: "No pool",
        validTransaction: "Transação válida",
        received: "Valor recebido"
      },
      validTransaction: {
        no: "NÃO",
        yes: "SIM"
      }
    },
    closing: "Fechando",
    connectingToBackend: "Conectado ao backend",
    contribution: "Contribuição",
    contributor: "Contribuinte",
    daemon: {
      local: {
        title: "Serviço Local Apenas",
        description:
          "Segurança total, a carteira irá baixar o blockchain completo. Não será capaz de transaccionar até a sincronização completar."
      },
      localRemote: {
        title: "Apenas local + daemon remoto",
        description:
          "Comece rápidamente com esta opção padrão. A carteira irá baixar o blockchain completo, mas usar um nódulo remoto enquanto sincroniza."
      },
      remote: {
        title: "Serviço Remoto Apenas",
        description:
          "Menos segurança, a carteira irá conectar a um nódulo remoto para todas as transações."
      }
    },
    destinationUnknown: "Destino Desconhecido",
    editAddressBookEntry: "Editar registo do livro de endereços",
    expirationHeight: "Altura de expiração",
    encryptedBchatValue: "Valor do Bchat criptografado",
    encryptedBelnetValue: "Valor Belnet criptografado",
    encryptedWalletValue: "Valor da carteira criptografado",
    encryptedEthAddrValue: "Endereço ETH criptografado",
    bns: {
      nextExpiryHeight: "Altura {height}",
      noNamesYet: "Nenhum nome BNS ainda",
      noNamesHint:
        "Os nomes que você adquirir com esta carteira aparecerão aqui.",
      buyAName: "Comprar um nome",
      bchatID: "ID do bate-papo",
      belnetName1Year: "Nome Belnet 1 ano",
      belnetNameXYears: "Nome Belnet {years} anos",
      prices: "Preços :",
      note: "Observação",
      bnsRegistration: "Nome BNS para registro",
      ownerNotes:
        "Use o endereço atual (deixe em branco se for a mesma carteira) ou especifique o endereço se for uma carteira diferente",
      ethNotes: "Nosso endereço ETH é compatível com todas as redes EVM.",
      records: "Registros BNS",
      addRecord: "Adicionar registro",
      fetchNewRecord: "Obtendo o registro BNS da rede...",
      updateOwnerHint:
        "Transferir o nome para um novo proprietário ou proprietário reserva",
      updateValuesHint: "Alterar o BChat, Belnet, endereço ou valor em ETH",
      duration: "Duração"
    },
    bnsPurchaseDescription:
      "Adquira ou atualize um registro do BNS. Se você adquirir um nome, pode levar um ou dois minutos para que ele apareça na lista.",
    bnsDescription:
      "Aqui você pode encontrar todos os nomes BNS pertencentes a esta carteira. Ao descriptografar um registro de sua propriedade, serão exibidos o nome e o valor desse registro BNS.",
    bnsUpdateDescription:
      "Você pode atualizar o proprietário ou os valores, mas não ambos ao mesmo tempo. Para alterar ambos, atualize os valores antes de transferir a propriedade.",
    loadingSettings: "Carregando configurações",
    oxenBalance: "Saldo",
    belnetNameDescription:
      "Compre ou atualize um nome no Belnet. Se você comprar um nome, pode levar um ou dois minutos para que ele apareça na lista. Para saber mais sobre o Belnet, visite: ",
    oxenUnlockedBalance: "Saldo desbloqueado",
    oxenUnlockedShort: "Desbloqueado",
    me: "Meu",
    noTransactionsFound: "Nenhuma transação ainda!",
    notes: "Notas",
    numberOfUnspentOutputs: "Número de outputs não gastos",
    operator: "Operador",
    paymentID: "ID de Pagamento",
    peerList: "Lista de pares",
    peersConnected: "{count} Conectado(s)",
    peerStateSynced: "Sincronizado",
    peerStateSynchronizing: "Sincronizando",
    peerStateConnecting: "Conectando",
    priorityOptions: {
      automatic: "Automatico",
      slow: "Lento",
      normal: "Normal",
      fast: "Rápido",
      fastest: "O Mais Rápido",
      flash: "clarão"
    },
    proveTransactionDescription:
      "Gere uma prova do seu pagamento recebido ou enviado informando o ID da transação, o endereço do destinatário e uma mensagem opcional. Para pagamentos enviados, você receberá uma “Prova de gasto” (Spend Proof), que comprova a autoria da transação. Nesse caso, não é necessário informar o endereço do destinatário.",
    readingWalletList: "Carregando carteiras",
    recentIncomingTransactionsToAddress: "Transações de entrada neste endereço",
    recentTransactionsWithAddress: "Transações recentes",
    rescanModalDescription:
      "Selecione uma nova verificação completa ou uma nova verificação apenas das saídas já gastas.",
    saveSeedWarning: "Por favor copie e salve estes num lugar seguro!",
    saveToAddressBook: "Salvar para o livro de endereço",
    keysAvailableAfterSync:
      "Disponível quando a carteira terminar de sincronizar.",
    seedWords: "Frase de recuperação",
    walletCreated: "Carteira criada",
    selectLanguage: "Selecione língua",
    masterNodeContributionDescription:
      "Contribua com BDX para um masternode e receba uma parte das recompensas geradas. Insira a chave do masternode compartilhada pelo operador.",
    masterNodeRegistrationDescription:
      "Insira o comando {registerCommand} gerado pelo daemon que está sendo registrado para se tornar um Masternode usando o comando {prepareCommand}.",
    masterNodeRegistrationNote:
      "O registro transmite uma transação de *staking* a partir desta carteira. Certifique-se de que o comando tenha sido gerado nas últimas 2 semanas.",
    masterNodeStartStakingDescription: "Para começar a pintar, visite",
    masterNodeStartStakingDescription1: "Guia -->",
    noMasterNodesCurrentlyAvailable:
      "Não há masternodes disponíveis para contribuição no momento.",
    masterNodeDetails: {
      contributors: "Contribuidores",
      lastRewardBlockHeight: "Altura da última recompensa",
      lastUptimeProof: "Última prova de tempo de atividade",
      noUptimeProof: "Nunca",
      maxContribution: "Contribuição máxima",
      minContribution: "Contribuição mínima",
      operatorFee: "Taxa de Operador",
      registrationHeight: "Altura de registro",
      unlockHeight: "Altura de desbloqueio",
      reserved: "Reservado",
      masterNodeKey: "Chave do nó mestre",
      snKey: "Chave MN",
      stakingRequirement: "Requisito de piquetagem",
      totalContributed: "Total contribuído"
    },
    signAndVerifyDescription:
      "Assine os dados com a chave privada do seu endereço principal ou verifique uma assinatura em relação a um endereço público",
    spendKey: "Chave de gasto",
    spendKeyHint:
      "Caso a chave de gasto não seja fornecida, a carteira será restaurada no modo somente leitura.",
    startingDaemon: "Começando serviço",
    startingWallet: "Começando carteira",
    switchToDateSelect: "Mudar para data de seleção",
    progress: {
      gettingTransactionInfo: "Obtendo informações da transação",
      cancelTransactionFromConfirm:
        "Cancelar a transação na janela de confirmação",
      sendingTransaction: "Enviando transação",
      sendingRenewMapping: "Enviando transação de renovação de mapeamento",
      unlocking: "Desbloqueando...",
      registering: "Registrando...",
      staking: "Realizando staking...",
      gettingSweepAllInfo:
        "Obtendo informações da transação de transferência total (sweep all)",
      sweepingAll: "Transferindo tudo (sweep all)"
    },
    switchToHeightSelect: "Mudar para altura de seleção",
    syncingDaemon: "Daemon de sincronização",
    transactionID: "ID da Transação",
    transactionConfirmed: "confirmado",
    transactions: {
      amount: "Quantidade",
      description: "{type} transação",
      fee: "Taxa",
      paidBySender: "pago por remetente",
      received: "Recebido",
      sent: "Enviado",
      sentTo: "{type} transacão enviada a",
      timestamp: "Data e hora",
      date: "Data",
      filterByDate: "Filtrar por data",
      clearDateRange: "Limpar filtro de data",
      filtersLabel: "Filtros",
      filteredCount: "{shown} de {total} transações",
      types: {
        all: "Todos",
        incoming: "Receber",
        outgoing: "Enviado",
        pending: "Pendentes",
        pendingIncoming: "Entradas pendentes",
        pendingOutgoing: "Saídas pendentes",
        miner: "Minerador",
        masterNode: "Nódulo de Serviço",
        governance: "Governança",
        bns: "Bns",
        stake: "Staking",
        failed: "Falhou"
      },
      tabs: {
        incoming: "Entrada",
        outgoing: "Saída"
      },
      recentCount: "{count} recentes",
      noFilterResults: "Nenhuma transação corresponde a estes filtros",
      noFilterResultsHint:
        "Tente um tipo, termo de busca ou intervalo de datas diferente.",
      clearFilters: "Limpar filtros"
    },
    unlockingAtHeight: "Desbloqueio em altura {number}",
    unspentOutputs: "Outputs não-gastos",
    userNotUsedAddress: "Não utilizou este endereço",
    userUsedAddress: "Já utilizou este endereço",
    version: "Versão",
    viewKey: "Chave de visualização (view key)",
    viewOnlyMode:
      "Modo de visualização apenas. Por favor carregue a carteira completa para poder enviar moedas.",
    website: "site",
    privacy: "Privacidade",
    normal: "Normal",
    unitKbps: "Kb/s",
    aboutPanel: {
      walletVersion: "Versão da carteira",
      daemonVersion: "Versão do daemon",
      copyright: "Direitos autorais (c) - 2018-2021, Beldex",
      rights: "Todos os direitos reservados."
    },
    availableBalance: "Saldo disponível",
    confirmed: "Confirmado",
    showBalance: "Mostrar",
    hideBalance: "Ocultar",
    electronWallet: "Electron Wallet",
    languageDefault: "Padrão",
    walletCount: "{count} cofre | {count} cofres",
    selectWalletToUnlock: "Selecione um cofre criptografado para desbloquear",
    opened: "Aberta",
    privacyCurrencies: "Moedas voltadas à privacidade",
    allCurrencies: "Todas as moedas",
    noCoinsFound: "Nenhuma moeda encontrada",
    deregisteredNode: "Nó desregistrado",
    deregisteredNodes: "Nós (nodes) desregistrados",
    none: "Nenhum",
    pageInternalError: "Erro interno",
    newVersionAvailable:
      "Uma nova versão da Beldex Electron Wallet está disponível. Por favor, atualize sua carteira através do site oficial da Beldex.",
    walletsStoredIn:
      "Os arquivos do cofre são armazenados localmente em {path}",
    walletModeSubtitle:
      "Escolha o método de provisionamento para o cofre local criptografado",
    createWalletHint: "Provisionar nova chave de cofre",
    createWalletSubtitle: "Inicializar parâmetros do cofre criptografado",
    restoreWalletHint:
      "Restaurar por meio de uma frase de recuperação de 24 ou 25 palavras",
    restoreWalletSubtitle:
      "Restaurar um cofre criptografado a partir de uma frase de recuperação ou chaves",
    viewOnlyBadge: "Somente visualização",
    viewOnlyTitle: "Esta carteira é apenas para visualização",
    viewOnlyDescription:
      "Carregue a carteira completa para habilitar o envio de moedas.",
    spendKeyNotLoaded: "Chave de gastos não carregada",
    viewOnlyTag: "Somente visualização",
    noSpendKeyViewOnly:
      "Sem chave de gastos — esta carteira será restaurada no modo SOMENTE VISUALIZAÇÃO. Você pode acompanhar o saldo e as transferências recebidas, mas não é possível enviar BDX a partir dela.",
    restorePointSubtitle: "Passo 2 / 2 · escolha de onde começar a verificação",
    restoreFirstBlockHint:
      "A restauração será feita a partir do primeiro bloco ({date}) para garantir que nenhuma transação seja perdida. Se você souber aproximadamente quando esta carteira foi criada, escolher uma data mais recente tornará a restauração muito mais rápida.",
    currentHeight: "Altura atual: {height}",
    passwordsMatch: "As senhas coincidem",
    restoreKeysSubtitle: "Passo 1 / 2 · insira as chaves da sua carteira",
    restoreFromSeedTab: "Restaurar a partir da frase de recuperação (seed)",
    restoreFromKeysTab: "Restaurar a partir das chaves",
    seedWordsHint: "Separe as palavras com espaços",
    seedWordCount: "{count} / 25 palavras",
    importWalletHint: "Arquivos .keys, .wallet ou blob JSON criptografado",
    languageRegional: "Regional",
    networkActive: "{network} ativa",
    connectionTopology: "Selecione a topologia de conexão",
    ringCtEnforced: "Criptografia: Ring-CT obrigatório",
    netTypes: {
      mainnet: "Rede principal",
      stagenet: "Rede de teste intermediária",
      testnet: "Rede de teste"
    },
    availableShort: "Disponível",
    rescanFullHint:
      "Reconstrói o saldo e o histórico a partir da altura de restauração. Mais lento.",
    rescanSpentHint: "Verifica novamente quais saídas foram gastas. Rápido.",
    privateKeysWarning:
      "Nunca compartilhe sua semente de recuperação ou chaves. Qualquer pessoa com elas pode gastar seus BDX. Guarde-as offline em um local seguro.",
    primaryAddressLabel: "Endereço principal",
    stakingSummary: "Resumo do staking",
    totalStaked: "Total em staking",
    rewardsEarned: "Recompensas obtidas",
    activeStakes: "Stakes ativos",
    deregisteredStakes: "Desregistrado",
    unlockPeriod: "Período de desbloqueio",
    unlockPeriodValue: "15 / 30 d",
    stakingUnlockNote:
      "O desbloqueio de um stake leva 15 ou 30 dias, dependendo se foi desbloqueado por um contribuinte ou se o nó foi cancelado.",
    masterNodesHint: "Masternodes",
    noActiveStakes: "Nenhum stake ativo",
    stakingSummaryNote:
      "O staking contribui para a segurança da rede Beldex. Após realizar o staking, os BDX serão desbloqueados em 15 ou 30 dias, dependendo se o desbloqueio foi solicitado por um contribuidor ou se o nó foi desregistrado.",
    readStakingDocs: "Leia a documentação de staking",
    noActiveStakesHint:
      "Para começar a fazer staking, abra a aba Stake e contribua com BDX para um masternode.",
    bnsServiceHint: "Serviço de Nomes Beldex",
    encryptedRecord: "Registro criptografado",
    purchaseSummary: "Resumo da compra",
    estimate: "Estimativa",
    price: "Preço",
    total: "Total",
    bnsPurchaseNote:
      "Pode levar um ou dois minutos para que um novo nome apareça em Meu BNS.",
    yourNames: "Seus nomes",
    activeNames: "Ativo",
    expiringSoon: "Expirando em breve",
    nextExpiry: "Próxima expiração",
    bnsRenewNote:
      "Renove um nome antes da sua altura de expiração para mantê-lo.",
    bnsRenewExtendNote:
      "A renovação estende o prazo de expiração a partir da data de vencimento atual, e não a partir de hoje.",
    masterNodeRegistered: "Registrado",
    masterNodeDeregistered: "Desregistrado",
    keyImage: "Imagem da chave",
    signature: "Assinatura",
    operatorFee: "Taxa do operador",
    masterNodeKeyShort: "Chave MN",
    masterNodesNoneAvailable:
      "Atualmente, não há masternodes disponíveis para contribuição."
  },
  titles: {
    addressBook: "Livro de endereços",
    addressDetails: "Detalhes do endereço",
    contactBook: "Agenda de contatos",
    advanced: {
      checkTransaction: "Verificar transação",
      prove: "Comprovar",
      signAndVerify: "Assinar / Verificar",

      sign: "Sinal",
      verify: "Verificar",
      proofsHowTitle: "Como as provas funcionam",
      proofsHint: "Avançado",
      proofProveHint:
        "Gere uma prova de que você enviou ou recebeu um pagamento.",
      proofCheckHint: "Verifique uma prova que alguém compartilhou com você.",
      proofSignHint:
        "Assine uma mensagem com seu endereço, ou verifique uma assinatura.",
      proofsNote:
        "As provas nunca revelam suas chaves privadas. Compartilhe-as apenas com a pessoa que pediu."
    },
    availableForContribution: "Masternodes disponíveis para contribuição",
    changePassword: "Mudar palavra-passe",
    configure: "Definições de configuração",
    currentlyStakedNodes: "Nós em staking atualmente",
    bnsRecordDetails: "Detalhes do registro do BNS",
    bnsBchatRecords: "Registros de bate-papo",
    bnsBelnetRecords: "Registros de Belnet",
    importFromFile: "Importar do arquivo",
    privateKeys: "Chaves privadas",
    rescanWallet: "Reexaminar carteira",
    restoreFromSeed: "Restaurar da semente",
    bnsServices: "Serviço BNS",
    bns: {
      purchase: "Comprar BNS",
      myBns: "Meu BNS"
    },
    masterNode: {
      registration: "Registrar",
      staking: "Fazer staking",
      myStakes: "Minhas participações"
    },
    masterNodeDetails: "Detalhes do nó mestre",
    settings: {
      title: "Configurações",
      tabs: {
        general: "Geral",
        language: "Língua",
        peers: "Pares",
        about: "Sobre"
      }
    },
    transactionDetails: "Detalhes das transações",
    details: "Detalhes",
    transactions: "Transações",
    wallet: {
      createNew: "Criar nova carteira",
      createdOrRestored: "Carteira criada/restaurada",
      walletRestored: "Carteira Restaurada",
      walletCreated: "Carteira criada",
      walletImported: "Carteira importada",
      importFromFile: "Importar carteira a partir de ficheiro",
      useExistingWallet: "Usar carteira existente",
      restore: "Restaurar",
      importFromLegacyGUI:
        "Importar carteira a partir da antiga carteira GUI (legado)",
      importFromOldGUI: "Importar carteira a partir da antiga carteira GUI",
      restoreFromSeed: "Restaurar carteira a partir de semente",
      restoreViewOnly: "Restaurar carteira visualização-apenas"
    },
    chooseLanguage: "Escolha o seu idioma",
    yourWallets: "Suas carteiras",
    swap: {
      swap: "Trocar",
      exchange: "Intercâmbio",
      privacySwap: "Troca Privada",
      privacySwapDescription:
        "Sua troca será segura com este recurso de troca privada. Sua identidade não ficará visível.",
      history: "História",
      unsupportedpair: "Par de exchanges não suportado",
      minimumAmt: "O valor mínimo é",
      maximumAmt: "O valor máximo é",
      minimumAmtSuffix: "para este par. Aumente o valor para continuar.",
      maximumAmtSuffix: "para este par. Diminua o valor para continuar.",
      transactionDetails: "Detalhes da transação",
      youSend: "Você envia",
      exchangeRate: "Taxa de câmbio",
      fixedRate: "Taxa fixa",
      fixedRateUpdateSec: "A taxa fixa é atualizada a cada 30 segundos",
      serviceFee: "Taxa de serviço",
      fees: "Tarifas",
      allTheFees: "Todas as taxas incluídas na tarifa",
      networkFee: "Taxa de rede",
      youGet: "Você consegue",
      floatingExchangeRate: "Taxa de cambio flutuante",
      fixedExchangeRate: "Taxa de câmbio fixa",
      stillProcessing:
        "Sua transação anterior ainda está em processamento. Você pode criar um novo em 15 minutos",
      minimumExchangeAmtAbove: "O valor mínimo de troca está acima",
      for: "para",
      maximumExchangeAmtUnder: "O valor máximo de troca está abaixo",
      floatingRateDisc:
        "A taxa flutuante pode mudar a qualquer momento devido às condições do mercado, portanto você poderá receber mais ou menos criptografia do que o esperado.",
      fixedRateExactAmtDisc:
        "Com a taxa fixa, você receberá a quantidade exata de criptografia que vê nesta tela.",
      walletAddress: "Endereço da carteira",
      myWalletRequire: "Minha carteira exige",
      agreeWith: "Eu concordo com",
      termOfUse: "Termos de uso",
      and: "e",
      privacyPolicy: "política de Privacidade",
      checkout: "Confira",
      blockchain: "Blockchain",
      exchangefee: "Taxa de câmbio",
      exchangeFeeIncluded:
        "A taxa de troca já está incluída no valor exibido que você receberá",
      networkFeeIncluded:
        "A taxa de rede já está incluída no valor exibido que você receberá",
      guaranteeFee: "Taxa Garantida",
      refundAddress: "Endereço de reembolso",
      exchanging: "Troca",
      confirmingProcess: "Confirmação em andamento",
      Once: "Onças",
      confirmedInBlockchain:
        " for confirmado no blockchain, começaremos a trocá-lo para",
      seenInputExplorer: "Veja o hash de entrada no explorer",
      to: "para",
      pleaseWait: "O processo levará alguns minutos. por favor, aguarde.",
      sendFundsToWallet: "Enviando fundos para sua carteira",
      waitHere: "Você não precisa esperar aqui",
      newTransaction: "Você pode iniciar uma nova transação.",
      checkStatus:
        "Você sempre pode verificar o status desta transação em transação",
      // history: "history",
      transactionPreview: "Visualização da transação",
      transactionID: "ID da transação",
      changellyAddress: "Endereço da exchange",
      completed: "Concluído",
      amountTo: "Valor para",
      amountReceived: "Montante recebido",
      amountSend: "Quantidade enviada",
      inputHash: "Hash de entrada",
      outputHash: "Hash de saída",
      amountFrom: "Valor de",
      paymentNotReceived:
        "Os fundos não foram recebidos em {duration}. Verifique as taxas e crie uma nova transação",
      downloadCsv: "Baixar CSV",
      status: "Status",
      date: "Data",
      exchangeAmount: "Valor de troca",
      receiver: "Receptor",
      confirmations: "Confirmações",
      sendFundDisc: "Envie fundos para o endereço abaixo",
      timeLeft: "Tempo restante para enviar",
      guaranteedRateDisc: "A taxa garantida foi encerrada",
      sendFundsAboveAddress:
        "Observe que você só pode enviar fundos para o endereço acima",
      once: "uma vez",
      swapMaintenance: "BDX Swap está temporariamente em manutenção",
      tryAgainSomeTimes:
        "Por favor, tente novamente mais tarde. Seus fundos e swaps em aberto não são afetados.",
      afterYourFirstTxn: "Após sua primeira transação",
      youWillBeViewHere: "você poderá vê-lo aqui",
      openHistory: "Abrir histórico",
      newTransactionBtn: "Nova transação",
      exchangePair: "Par de troca",
      exchangePairDisc: "Defina o par de exchange preferido",
      walletAddressDisc:
        "Preencha os detalhes do endereço da carteira criptografada",
      payment: "Pagamento",
      paymentDisc: "Deposite o valor necessário para a troca",
      exchangeDisc: "Aguarde até que sua transação seja concluída",
      paymentConfirm: "Confirmar e efetuar pagamento",
      minimumAmtChanged: "O valor mínimo é alterado, o novo valor é ",
      maximumAmtChanged: "O valor máximo é alterado, o novo valor é ",
      network: "REDE",
      giveCorrectAddress:
        "Certifique-se de inserir o endereço correto para a rede selecionada. Caso contrário, você perderá seus fundos.",
      swapType: "Tipo de swap",
      extraIdNotice:
        "Por favor, especifique o {extraId} para o seu endereço de recebimento de {coin}, caso sua carteira o forneça. Sua transação não será processada se você omiti-lo. Se sua carteira não exigir um {extraId}, desmarque a opção.",
      blocksCount: "{count} blocos",
      youSent: "Você enviou",
      ratesRefresh: "As taxas são atualizadas a cada 30 s",
      aggregatorBadge: "Aggregator",
      aggregatorExchangesBadge: "Agregador · Mais de 20 corretoras",
      allFeesIncluded: "Todas as taxas incluídas",
      allTokens: "Todos os tokens",
      category: "CATEGORIA",
      category_rwa: "RWA",
      category_private: "Privadas",
      category_hot: "Em alta",
      bestFixed: "Melhor taxa fixa",
      bestOffer: "Melhor oferta",
      bestRate: "Melhor taxa",
      chooseOffer: "Escolha uma oferta",
      chooseOfferStep: "Escolha a oferta",
      continueToPayment: "Prosseguir para o pagamento",
      editPair: "Editar par",
      eta: "Tempo est.",
      etaMinutes: "{duration} min",
      fastest: "Mais rápida",
      fixedLabel: "Fixa",
      fixedOffersCount: "{count} ofertas com taxa fixa",
      fixedRateGuaranteed:
        "Taxa fixa: o valor que você recebe é garantido. Ao continuar, a taxa fica travada por 10 minutos.",
      floatLabel: "Flutuante",
      floatOffersCount: "{count} ofertas com taxa flutuante",
      floatRateNotice:
        "Taxa flutuante: geralmente oferece o melhor valor, mas o valor final pode mudar conforme o mercado até que a troca seja concluída.",
      foundCount: "Resultados: {count}",
      memoTag: "Memo / tag",
      minimumAmount: "Mínimo:",
      maximumAmount: "Máximo:",
      moreNetworks: "Mais",
      mostPopular: "Mais populares",
      networkOnlyWarning:
        "Envie {coin} somente pela rede {network}. Fundos enviados por outra rede serão perdidos.",
      networksShown: "Exibindo {shown} de {total} redes · role para ver mais",
      noQuote: "Nenhuma cotação disponível",
      offerAboveMax: "Máx. {amount} {coin}",
      offerBelowMin: "Mín. {amount} {coin}",
      offerPosition: "A melhor de {count} ofertas",
      offerPreview: "Prévia da oferta",
      offersAll: "Todas",
      offersCount: "{count} ofertas",
      offersEmpty: "Não há ofertas para este par e valor.",
      offersFixed: "Fixa",
      offersFloat: "Flutuante",
      partner: "Parceiro",
      partnerTermsAgreePrefix: "Concordo com os",
      partnerTermsAgreeSuffix: "de {partner}",
      partnerTermsUnavailable: "Termos do parceiro indisponíveis",
      pasteContractHint:
        "Dica: cole o endereço do contrato para encontrar um token.",
      primaryAccount: "Conta principal",
      usePrimaryAccount: "Usar conta principal",
      quickExchange: "Troca rápida",
      quickExchangeLead:
        "Selecionamos a melhor oferta disponível para o seu par. Revise e continue.",
      quickExchangeLeadOwnWallet:
        "Selecionamos a melhor oferta disponível para o seu par. Revise e continue.",
      quickExchangeNext:
        "A seguir: verificação do endereço da carteira → Confirmação → Pagamento.",
      rate: "Taxa",
      rateChangedConfirm:
        "A taxa mudou. Agora você receberá {amount} {coin}. Continuar?",
      rateChangedTitle: "A taxa mudou",
      rateRefresh: "Atualização da taxa",
      ratesRefreshEvery: "As taxas são atualizadas a cada {seconds} s",
      ratesRefreshIn: "As taxas serão atualizadas em {seconds} s",
      receiveTo: "Receber em",
      refundAddressOptional: "Endereço para reembolso (opcional)",
      refundAddressRequired: "Endereço para reembolso (obrigatório)",
      refundPlaceholder: "Seu endereço {coin}, caso a transação falhe",
      resultsCapped:
        "Exibindo {shown} de {total}. Digite para filtrar a lista.",
      resultsOn: "Tokens na rede {network}",
      searchNetwork: "Pesquisar rede",
      searchTokenPlaceholder: "Pesquisar nome, ticker ou endereço do contrato",
      seeAllOffers: "Ver todas as ofertas",
      selectCoinToReceive: "Selecione a moeda que deseja receber",
      selectCoinToSend: "Selecione a moeda que deseja enviar",
      sortBestRate: "Melhor taxa",
      sortFastest: "Mais rápida",
      sortedByBestRate: "ordenado pela melhor taxa",
      sortedByFastest: "ordenado por rapidez",
      sortLabel: "Ordenar",
      statusVerifying: "Verificando",
      swapspaceHomeNote:
        "A opção Ver ofertas compara as taxas em tempo real de todas as corretoras parceiras. A opção Troca rápida escolhe a melhor oferta para você.",
      swapspaceTab: "SwapSpace",
      swapspaceTermsAccept: "Concordo com os",
      termsOfService: "Termos de Serviço",
      termsOfUse: "Termos de Uso",
      tokensCount: "{count} tokens",
      topRate: "Melhor taxa",
      unavailable: "Indisponível",
      viewOffers: "Ver ofertas",
      youGetBest: "Você recebe (melhor oferta)",
      youGetBestFixed: "Você recebe (melhor oferta com taxa fixa)",
      youGetBestFloat: "Você recebe (melhor oferta com taxa flutuante)",
      confirmingDeposit: "Confirmando depósito",
      inProgress: "Em andamento",
      waitHereDesc:
        "Você pode iniciar uma nova transação e verificar o status desta a qualquer momento em",
      depositAddress: "Endereço de depósito",
      swapHistory: "Histórico de swaps",
      swaps: "trocas",
      noSwapsYet: "Nenhuma troca realizada ainda",
      noSwapsYetDisc:
        "Troque BDX por mais de 100 outras moedas. Todas as suas trocas serão listadas aqui, com seu status em tempo real.",
      newExchange: "Nova troca",
      statusPending: "Pendente",
      statusCompleted: "Concluído",
      statusWaiting: "Aguardando",
      statusRefund: "Reembolso",
      statusFailed: "Falhou",
      statusExpired: "Expirado",
      allStatuses: "Todos os status",
      statusFilterLabel: "Status: {status}",
      noMatchingSwaps: "Nenhum swap corresponde a este filtro",
      noMatchingSwapsDisc:
        "Nenhuma das suas {count} trocas possui o status {status}. Tente outro status ou limpe o filtro.",
      clearFilter: "Limpar filtro",
      swapStatus: "Status do swap",
      depositWindowExpired: "A janela de depósito expirou após {duration}",
      depositWindowExpiredShort: "A janela de depósito expirou",
      durationHours: "{n} hora | {n} horas",
      durationMinutes: "{n} minuto | {n} minutos",
      reviewBeforePaying: "Revise antes de pagar",
      estimate: "Estimativa",
      waitingDeposit: "Aguardando seu depósito",
      checkedAgo: "Verificado há {seconds}s"
    },
    bnsNames: "Nomes BNS",
    masternode: "Masternode",
    activityLedger: "Registro de atividades",
    myWallet: "Minha carteira",
    selectWalletMode: "Selecione o modo da carteira"
  }
};
