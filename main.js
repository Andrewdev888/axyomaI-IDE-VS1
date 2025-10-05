const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const os = require('os');

let mainWindow;
let currentFilePath = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 650,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    icon: path.join(__dirname, process.platform === 'win32' ? 'assets/icon.ico' : 'assets/logo.png'),
    titleBarStyle: 'default',
    backgroundColor: '#1a1a2e',
    title: 'Axyoma - Editor de Codigo'
  });

  mainWindow.loadFile('index.html');
  
  // Menu personalizado
  createMenu();
  
  // Cleanup al cerrar
  mainWindow.on('closed', () => {
    // La terminal se limpia automáticamente
  });
}

function createMenu() {
  const template = [
    {
      label: 'Archivo',
      submenu: [
        {
          label: 'Nuevo',
          accelerator: 'CmdOrCtrl+N',
          click: () => mainWindow.webContents.send('menu-new-file')
        },
        {
          label: 'Abrir...',
          accelerator: 'CmdOrCtrl+O',
          click: () => openFile()
        },
        {
          label: 'Guardar',
          accelerator: 'CmdOrCtrl+S',
          click: () => saveFile()
        },
        {
          label: 'Guardar como...',
          accelerator: 'CmdOrCtrl+Shift+S',
          click: () => saveFileAs()
        },
        { type: 'separator' },
        {
          label: 'Salir',
          accelerator: 'CmdOrCtrl+Q',
          click: () => app.quit()
        }
      ]
    },
    {
      label: 'Edicion',
      submenu: [
        {
          label: 'Deshacer',
          accelerator: 'CmdOrCtrl+Z',
          click: () => mainWindow.webContents.send('menu-undo')
        },
        {
          label: 'Rehacer',
          accelerator: 'CmdOrCtrl+Shift+Z',
          click: () => mainWindow.webContents.send('menu-redo')
        },
        { type: 'separator' },
        {
          label: 'Cortar',
          accelerator: 'CmdOrCtrl+X',
          click: () => mainWindow.webContents.send('menu-cut')
        },
        {
          label: 'Copiar',
          accelerator: 'CmdOrCtrl+C',
          click: () => mainWindow.webContents.send('menu-copy')
        },
        {
          label: 'Pegar',
          accelerator: 'CmdOrCtrl+V',
          click: () => mainWindow.webContents.send('menu-paste')
        },
        {
          label: 'Seleccionar todo',
          accelerator: 'CmdOrCtrl+A',
          click: () => mainWindow.webContents.send('menu-select-all')
        },
        { type: 'separator' },
        {
          label: 'Buscar',
          accelerator: 'CmdOrCtrl+F',
          click: () => mainWindow.webContents.send('menu-find')
        },
        {
          label: 'Reemplazar',
          accelerator: 'CmdOrCtrl+H',
          click: () => mainWindow.webContents.send('menu-replace')
        }
      ]
    },
    {
      label: 'Ver',
      submenu: [
        {
          label: 'Tema oscuro',
          accelerator: 'CmdOrCtrl+1',
          click: () => mainWindow.webContents.send('menu-theme-dark')
        },
        {
          label: 'Tema claro',
          accelerator: 'CmdOrCtrl+2',
          click: () => mainWindow.webContents.send('menu-theme-light')
        },
        {
          label: 'Tema electrico',
          accelerator: 'CmdOrCtrl+3',
          click: () => mainWindow.webContents.send('menu-theme-electric')
        },
        {
          label: 'Tema pastel',
          accelerator: 'CmdOrCtrl+4',
          click: () => mainWindow.webContents.send('menu-theme-pastel')
        },
        { type: 'separator' },
        {
          label: 'Terminal',
          accelerator: 'CmdOrCtrl+J',
          click: () => mainWindow.webContents.send('menu-toggle-terminal')
        },
        {
          label: 'Configuracion',
          accelerator: 'CmdOrCtrl+,',
          click: () => mainWindow.webContents.send('menu-settings')
        },
        { type: 'separator' },
        {
          label: 'Mostrar/Ocultar salida',
          accelerator: 'CmdOrCtrl+`',
          click: () => mainWindow.webContents.send('menu-toggle-output')
        },
        { type: 'separator' },
        { role: 'reload', label: 'Recargar' },
        { role: 'toggleDevTools', label: 'Herramientas de desarrollo' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'Zoom normal' },
        { role: 'zoomIn', label: 'Aumentar zoom' },
        { role: 'zoomOut', label: 'Reducir zoom' }
      ]
    },
    {
      label: 'Ejecutar',
      submenu: [
        {
          label: 'Ejecutar codigo',
          accelerator: 'F5',
          click: () => mainWindow.webContents.send('menu-run-code')
        },
        {
          label: 'Detener ejecucion',
          accelerator: 'Shift+F5',
          click: () => mainWindow.webContents.send('menu-stop-execution')
        },
        { type: 'separator' },
        {
          label: 'Limpiar salida',
          accelerator: 'CmdOrCtrl+K',
          click: () => mainWindow.webContents.send('menu-clear-output')
        }
      ]
    },
    {
      label: 'Terminal',
      submenu: [
        {
          label: 'Nueva terminal',
          accelerator: 'CmdOrCtrl+Shift+`',
          click: () => mainWindow.webContents.send('menu-new-terminal')
        },
        {
          label: 'Limpiar terminal',
          accelerator: 'CmdOrCtrl+Shift+K',
          click: () => mainWindow.webContents.send('menu-clear-terminal')
        }
      ]
    },
    {
      label: 'Ayuda',
      submenu: [
        {
          label: 'Atajos de teclado',
          click: () => mainWindow.webContents.send('menu-show-shortcuts')
        },
        {
          label: 'Acerca de Axyoma',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Acerca de Axyoma',
              message: 'Axyoma Editor v1.0.0',
              detail: 'Editor de codigo altamente personalizable y multiplataforma.\n\nDesarrollado con Electron y Monaco Editor.\n\n(c) 2025 Axyoma Team',
              buttons: ['OK']
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// Terminal usando child_process (no requiere node-pty)
const { spawn } = require('child_process');
let terminalProcess = null;

// Crear proceso de terminal
ipcMain.on('terminal-create', (event) => {
  if (terminalProcess) {
    terminalProcess.kill();
  }

  const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
  const cwd = app.getPath('home');

  try {
    terminalProcess = spawn(shell, [], {
      cwd: cwd,
      env: process.env,
      shell: true
    });

    terminalProcess.stdout.on('data', (data) => {
      event.sender.send('terminal-data', data.toString());
    });

    terminalProcess.stderr.on('data', (data) => {
      event.sender.send('terminal-data', data.toString());
    });

    terminalProcess.on('exit', (code) => {
      event.sender.send('terminal-data', `\nProceso terminado con código: ${code}\n`);
      event.sender.send('terminal-exit');
      terminalProcess = null;
    });

    terminalProcess.on('error', (error) => {
      event.sender.send('terminal-data', `Error: ${error.message}\n`);
    });

    event.reply('terminal-ready');
    event.sender.send('terminal-data', `Terminal iniciada en: ${cwd}\n`);
    event.sender.send('terminal-data', `Escribe comandos y presiona Enter\n\n`);
  } catch (error) {
    event.reply('terminal-data', `Error al crear terminal: ${error.message}\n`);
  }
});

// Enviar datos a la terminal
ipcMain.on('terminal-input', (event, data) => {
  if (terminalProcess && terminalProcess.stdin) {
    terminalProcess.stdin.write(data);
  }
});

// Cerrar terminal
ipcMain.on('terminal-kill', () => {
  if (terminalProcess) {
    terminalProcess.kill();
    terminalProcess = null;
  }
});

async function openFile() {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Todos los archivos', extensions: ['*'] },
      { name: 'JavaScript', extensions: ['js', 'jsx', 'mjs'] },
      { name: 'TypeScript', extensions: ['ts', 'tsx'] },
      { name: 'Web', extensions: ['html', 'css', 'scss', 'json'] },
      { name: 'Python', extensions: ['py'] },
      { name: 'Java', extensions: ['java'] },
      { name: 'C/C++', extensions: ['c', 'cpp', 'h', 'hpp'] },
      { name: 'Texto', extensions: ['txt', 'md'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      currentFilePath = filePath;
      mainWindow.webContents.send('file-opened', {
        path: filePath,
        content: content,
        name: path.basename(filePath)
      });
    } catch (error) {
      dialog.showErrorBox('Error', `No se pudo abrir el archivo: ${error.message}`);
    }
  }
}

async function saveFile() {
  if (!currentFilePath) {
    return saveFileAs();
  }
  
  mainWindow.webContents.send('request-file-content');
}

async function saveFileAs() {
  const result = await dialog.showSaveDialog(mainWindow, {
    filters: [
      { name: 'JavaScript', extensions: ['js'] },
      { name: 'HTML', extensions: ['html'] },
      { name: 'CSS', extensions: ['css'] },
      { name: 'Python', extensions: ['py'] },
      { name: 'Java', extensions: ['java'] },
      { name: 'TypeScript', extensions: ['ts'] },
      { name: 'JSON', extensions: ['json'] },
      { name: 'Texto', extensions: ['txt'] },
      { name: 'Todos los archivos', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    currentFilePath = result.filePath;
    mainWindow.webContents.send('request-file-content');
  }
}

// Recibir contenido del editor para guardar
ipcMain.on('save-file-content', async (event, content) => {
  if (currentFilePath) {
    try {
      await fs.writeFile(currentFilePath, content, 'utf-8');
      mainWindow.webContents.send('file-saved', {
        path: currentFilePath,
        name: path.basename(currentFilePath)
      });
    } catch (error) {
      dialog.showErrorBox('Error', `No se pudo guardar el archivo: ${error.message}`);
    }
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
