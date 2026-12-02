const electronAPI = window.electronAPI;

export const clipboard = {
  writeText: text => electronAPI.clipboard.writeText(text),
  // Async: resolves to "" outside a user click/keypress (see preload).
  readText: () => electronAPI.clipboard.readText(),
  writeImage: image => {
    const dataUrl = image && image.dataUrl ? image.dataUrl : image;
    electronAPI.clipboard.writeImageFromDataUrl(dataUrl);
  }
};

export const nativeImage = {
  createFromDataURL: dataUrl => ({
    dataUrl
  })
};

export const appIpc = {
  on: (channel, listener) => electronAPI.ipc.on(channel, listener),
  send: (channel, ...args) => electronAPI.ipc.send(channel, ...args)
};

export const shell = {
  openExternal: url => electronAPI.shell.openExternal(url)
};

export const dialog = {
  selectWalletFile: () => electronAPI.dialog.selectWalletFile(),
  selectFile: options => electronAPI.dialog.selectFile(options),
  selectDirectory: options => electronAPI.dialog.selectDirectory(options)
};
