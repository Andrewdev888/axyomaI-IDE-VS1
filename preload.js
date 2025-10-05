const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Eventos del menÃº - Archivo
  onMenuNewFile: (callback) => ipcRenderer.on('menu-new-file', callback),
  
  // Eventos del menÃº - EdiciÃ³n
  onMenuUndo: (callback) => ipcRenderer.on('menu-undo', callback),
  onMenuRedo: (callback) => ipcRenderer.on('menu-redo', callback),
  onMenuCut: (callback) => ipcRenderer.on('menu-cut', callback),
  onMenuCopy: (callback) => ipcRenderer.on('menu-copy', callback),
  onMenuPaste: (callback) => ipcRenderer.on('menu-paste', callback),
  onMenuSelectAll: (callback) => ipcRenderer.on('menu-select-all', callback),
  onMenuFind: (callback) => ipcRenderer.on('menu-find', callback),
  onMenuReplace: (callback) => ipcRenderer.on('menu-replace', callback),
  
  // Eventos del menÃº - Ver (Temas)
  onMenuThemeDark: (callback) => ipcRenderer.on('menu-theme-dark', callback),
  onMenuThemeLight: (callback) => ipcRenderer.on('menu-theme-light', callback),
  onMenuThemeElectric: (callback) => ipcRenderer.on('menu-theme-electric', callback),
  onMenuThemePastel: (callback) => ipcRenderer.on('menu-theme-pastel', callback),
  onMenuSettings: (callback) => ipcRenderer.on('menu-settings', callback),
  onMenuToggleOutput: (callback) => ipcRenderer.on('menu-toggle-output', callback),
  
  // Eventos del menÃº - Ejecutar
  onMenuRunCode: (callback) => ipcRenderer.on('menu-run-code', callback),
  onMenuStopExecution: (callback) => ipcRenderer.on('menu-stop-execution', callback),
  onMenuClearOutput: (callback) => ipcRenderer.on('menu-clear-output', callback),
  
  // Eventos del menÃº - Ayuda
  onMenuShowShortcuts: (callback) => ipcRenderer.on('menu-show-shortcuts', callback),
  
  // Manejo de archivos
  onFileOpened: (callback) => ipcRenderer.on('file-opened', (event, data) => callback(data)),
  onFileSaved: (callback) => ipcRenderer.on('file-saved', (event, data) => callback(data)),
  onRequestFileContent: (callback) => ipcRenderer.on('request-file-content', callback),

  // Enviar contenido al proceso principal
  saveFileContent: (content) => ipcRenderer.send('save-file-content', content),

  // Terminal
  createTerminal: () => ipcRenderer.send('terminal-create'),
  onTerminalReady: (callback) => ipcRenderer.on('terminal-ready', callback),
  onTerminalData: (callback) => ipcRenderer.on('terminal-data', (event, data) => callback(data)),
  onTerminalExit: (callback) => ipcRenderer.on('terminal-exit', callback),
  terminalInput: (data) => ipcRenderer.send('terminal-input', data),
  terminalResize: (cols, rows) => ipcRenderer.send('terminal-resize', { cols, rows }),
  killTerminal: () => ipcRenderer.send('terminal-kill'),

  // Menu - Terminal
  onMenuToggleTerminal: (callback) => ipcRenderer.on('menu-toggle-terminal', callback),
  onMenuNewTerminal: (callback) => ipcRenderer.on('menu-new-terminal', callback),
  onMenuClearTerminal: (callback) => ipcRenderer.on('menu-clear-terminal', callback)
});
