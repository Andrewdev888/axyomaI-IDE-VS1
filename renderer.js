let editor;
let currentTheme = 'dark';
let currentLanguage = 'javascript';
let currentFilePath = null;
let outputVisible = false;

// Configuracion del editor (personalizable)
let editorConfig = {
    fontSize: 14,
    fontFamily: "'Consolas', 'Courier New', monospace",
    tabSize: 4,
    wordWrap: 'off',
    minimap: true,
    lineNumbers: 'on',
    cursorStyle: 'line',
    bracketPairColorization: true,
    renderWhitespace: 'none'
};

// Cargar configuracion guardada
function loadSettings() {
    const saved = localStorage.getItem('axyoma-settings');
    if (saved) {
        editorConfig = { ...editorConfig, ...JSON.parse(saved) };
    }
}

// Guardar configuracion
function saveSettings() {
    localStorage.setItem('axyoma-settings', JSON.stringify(editorConfig));
}

// Cargar tema guardado
function loadTheme() {
    const savedTheme = localStorage.getItem('axyoma-theme');
    if (savedTheme) {
        currentTheme = savedTheme;
        applyTheme(currentTheme);
    }
}

// Inicializar Monaco Editor
require.config({ 
    paths: { 
        'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' 
    } 
});

require(['vs/editor/editor.main'], function() {
    loadSettings();
    loadTheme();
    
    editor = monaco.editor.create(document.getElementById('editor-container'), {
        value: `// Bienvenido a Axyoma - Editor de Codigo Personalizable
// Presiona F5 para ejecutar tu codigo JavaScript

console.log("Hola desde Axyoma!");

// Prueba los 4 temas disponibles:
// Ctrl+1 = Tema Oscuro
// Ctrl+2 = Tema Claro  
// Ctrl+3 = Tema Electrico (neon)
// Ctrl+4 = Tema Pastel

// Ejemplo de funcion
function saludar(nombre) {
    return "Hola, " + nombre + "! Bienvenido a Axyoma";
}

console.log(saludar("Programador"));

// Explora la configuracion (Ctrl+,) para personalizar:
// - Tamano de fuente
// - Familia de fuente
// - Minimapa
// - Y mucho mas...
`,
        language: 'javascript',
        theme: getMonacoTheme(currentTheme),
        fontSize: editorConfig.fontSize,
        fontFamily: editorConfig.fontFamily,
        tabSize: editorConfig.tabSize,
        wordWrap: editorConfig.wordWrap,
        minimap: {
            enabled: editorConfig.minimap
        },
        automaticLayout: true,
        scrollBeyondLastLine: false,
        renderWhitespace: editorConfig.renderWhitespace,
        lineNumbers: editorConfig.lineNumbers,
        cursorStyle: editorConfig.cursorStyle,
        folding: true,
        bracketPairColorization: {
            enabled: editorConfig.bracketPairColorization
        },
        formatOnPaste: true,
        formatOnType: true,
        smoothScrolling: true,
        cursorBlinking: 'smooth'
    });

    // Actualizar informacion de posicion del cursor
    editor.onDidChangeCursorPosition((e) => {
        updateCursorPosition(e.position);
    });

    // Actualizar informacion de seleccion
    editor.onDidChangeCursorSelection((e) => {
        updateSelection(e.selection);
    });

    // Focus en el editor al cargar
    editor.focus();
});

function getMonacoTheme(theme) {
    const themes = {
        'dark': 'vs-dark',
        'light': 'vs',
        'electric': 'vs-dark',
        'pastel': 'vs-dark'
    };
    return themes[theme] || 'vs-dark';
}

function updateCursorPosition(position) {
    document.getElementById('lineCol').textContent = `Ln ${position.lineNumber}, Col ${position.column}`;
}

function updateSelection(selection) {
    const model = editor.getModel();
    if (!model) return;
    
    const selectedText = model.getValueInRange(selection);
    const selectedLength = selectedText.length;
    
    if (selectedLength > 0) {
        document.getElementById('selectedText').textContent = `${selectedLength} seleccionados`;
    } else {
        document.getElementById('selectedText').textContent = '0 seleccionados';
    }
}

function detectLanguage(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const languageMap = {
        'js': 'javascript',
        'jsx': 'javascript',
        'mjs': 'javascript',
        'ts': 'typescript',
        'tsx': 'typescript',
        'py': 'python',
        'java': 'java',
        'c': 'c',
        'cpp': 'cpp',
        'cs': 'csharp',
        'php': 'php',
        'rb': 'ruby',
        'go': 'go',
        'rs': 'rust',
        'html': 'html',
        'css': 'css',
        'scss': 'scss',
        'json': 'json',
        'xml': 'xml',
        'md': 'markdown',
        'sql': 'sql',
        'sh': 'shell',
        'yaml': 'yaml',
        'yml': 'yaml',
        'txt': 'plaintext'
    };
    
    return languageMap[ext] || 'plaintext';
}

function getLanguageDisplayName(language) {
    const displayNames = {
        'javascript': 'JavaScript',
        'typescript': 'TypeScript',
        'python': 'Python',
        'java': 'Java',
        'c': 'C',
        'cpp': 'C++',
        'csharp': 'C#',
        'php': 'PHP',
        'ruby': 'Ruby',
        'go': 'Go',
        'rust': 'Rust',
        'html': 'HTML',
        'css': 'CSS',
        'scss': 'SCSS',
        'json': 'JSON',
        'xml': 'XML',
        'markdown': 'Markdown',
        'sql': 'SQL',
        'shell': 'Shell',
        'yaml': 'YAML',
        'plaintext': 'Texto plano'
    };
    
    return displayNames[language] || 'Texto plano';
}

// ===== FUNCIONES DE EJECUCION DE CODIGO =====
function runCode() {
    const code = editor.getValue();
    const model = editor.getModel();
    const language = model ? monaco.editor.getModel(model.uri).getLanguageId() : 'javascript';
    
    showOutput();
    clearOutputContent();
    
    const statusEl = document.getElementById('executionStatus');
    statusEl.textContent = 'Ejecutando...';
    statusEl.className = 'execution-status running status-item';
    
    try {
        if (language === 'javascript') {
            executeJavaScript(code);
        } else if (language === 'html') {
            executeHTML(code);
        } else if (language === 'css') {
            executeCSS(code);
        } else if (language === 'json') {
            executeJSON(code);
        } else {
            addOutputLine(`Lenguaje "${getLanguageDisplayName(language)}" detectado.`, 'info');
            addOutputLine('Este editor puede ejecutar JavaScript y mostrar HTML/CSS.', 'info');
            addOutputLine('Para otros lenguajes, necesitas ejecutarlos en tu terminal local.', 'warning');
            statusEl.textContent = 'No ejecutable';
            statusEl.className = 'execution-status status-item';
        }
    } catch (error) {
        addOutputLine(`Error: ${error.message}`, 'error');
        statusEl.textContent = 'Error';
        statusEl.className = 'execution-status error status-item';
    }
}

function executeJavaScript(code) {
    const outputContent = document.getElementById('output-content');
    const previewFrame = document.getElementById('preview-frame');
    
    previewFrame.style.display = 'none';
    outputContent.style.display = 'block';
    
    const originalConsole = {
        log: console.log,
        error: console.error,
        warn: console.warn,
        info: console.info
    };
    
    const logs = [];
    console.log = (...args) => {
        logs.push({ type: 'log', args });
        addOutputLine(args.map(arg => formatValue(arg)).join(' '), 'log');
    };
    
    console.error = (...args) => {
        logs.push({ type: 'error', args });
        addOutputLine(args.map(arg => formatValue(arg)).join(' '), 'error');
    };
    
    console.warn = (...args) => {
        logs.push({ type: 'warn', args });
        addOutputLine(args.map(arg => formatValue(arg)).join(' '), 'warning');
    };
    
    console.info = (...args) => {
        logs.push({ type: 'info', args });
        addOutputLine(args.map(arg => formatValue(arg)).join(' '), 'info');
    };
    
    try {
        const result = eval(code);
        
        if (result !== undefined && logs.length === 0) {
            addOutputLine(`Resultado: ${formatValue(result)}`, 'success');
        }
        
        if (logs.length === 0 && result === undefined) {
            addOutputLine('Codigo ejecutado sin salida.', 'info');
        }
        
        const statusEl = document.getElementById('executionStatus');
        statusEl.textContent = 'Completado';
        statusEl.className = 'execution-status success status-item';
        
    } catch (error) {
        addOutputLine(`Error de ejecucion: ${error.message}`, 'error');
        if (error.stack) {
            addOutputLine(error.stack, 'error');
        }
        
        const statusEl = document.getElementById('executionStatus');
        statusEl.textContent = 'Error';
        statusEl.className = 'execution-status error status-item';
    } finally {
        console.log = originalConsole.log;
        console.error = originalConsole.error;
        console.warn = originalConsole.warn;
        console.info = originalConsole.info;
    }
}

function executeHTML(code) {
    const outputContent = document.getElementById('output-content');
    const previewFrame = document.getElementById('preview-frame');

    outputContent.style.display = 'none';
    previewFrame.style.display = 'block';

    const iframe = previewFrame;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    // Limpiar el iframe antes de escribir
    iframeDoc.open();
    iframeDoc.write(code);
    iframeDoc.close();

    // Manejar errores de JavaScript en el HTML
    iframe.contentWindow.onerror = function(msg, url, lineNo, columnNo, error) {
        console.error('Error en HTML preview:', msg);
        addOutputLine(`Error: ${msg}`, 'error');
        return false;
    };

    const statusEl = document.getElementById('executionStatus');
    statusEl.textContent = 'Vista previa HTML cargada';
    statusEl.className = 'execution-status success status-item';
}

function executeCSS(code) {
    const outputContent = document.getElementById('output-content');
    const previewFrame = document.getElementById('preview-frame');
    
    outputContent.style.display = 'none';
    previewFrame.style.display = 'block';
    
    const html = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { margin: 20px; font-family: Arial, sans-serif; }
        ${code}
    </style>
</head>
<body>
    <h1>Ejemplo de Titulo</h1>
    <p>Este es un parrafo de ejemplo para visualizar tus estilos CSS.</p>
    <button>Boton de ejemplo</button>
    <div class="box" style="margin-top: 20px; padding: 20px;">Un div de ejemplo</div>
    <ul>
        <li>Elemento de lista 1</li>
        <li>Elemento de lista 2</li>
        <li>Elemento de lista 3</li>
    </ul>
</body>
</html>
    `;
    
    const iframe = previewFrame;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    
    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();
    
    const statusEl = document.getElementById('executionStatus');
    statusEl.textContent = 'Vista previa CSS';
    statusEl.className = 'execution-status success status-item';
}

function executeJSON(code) {
    const outputContent = document.getElementById('output-content');
    const previewFrame = document.getElementById('preview-frame');
    
    previewFrame.style.display = 'none';
    outputContent.style.display = 'block';
    
    try {
        const parsed = JSON.parse(code);
        addOutputLine('JSON valido:', 'success');
        addOutputLine(JSON.stringify(parsed, null, 2), 'log');
        
        const statusEl = document.getElementById('executionStatus');
        statusEl.textContent = 'JSON valido';
        statusEl.className = 'execution-status success status-item';
    } catch (error) {
        addOutputLine(`JSON invalido: ${error.message}`, 'error');
        
        const statusEl = document.getElementById('executionStatus');
        statusEl.textContent = 'Error';
        statusEl.className = 'execution-status error status-item';
    }
}

function formatValue(value) {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
        try {
            return JSON.stringify(value, null, 2);
        } catch {
            return String(value);
        }
    }
    return String(value);
}

function addOutputLine(text, type = 'log') {
    const outputContent = document.getElementById('output-content');
    const placeholder = outputContent.querySelector('.output-placeholder');
    
    if (placeholder) {
        placeholder.remove();
    }
    
    const line = document.createElement('div');
    line.className = `output-line output-${type}`;
    line.textContent = text;
    
    outputContent.appendChild(line);
    outputContent.scrollTop = outputContent.scrollHeight;
}

function clearOutputContent() {
    const outputContent = document.getElementById('output-content');
    const previewFrame = document.getElementById('preview-frame');
    
    outputContent.innerHTML = '';
    previewFrame.style.display = 'none';
    outputContent.style.display = 'block';
    
    const statusEl = document.getElementById('executionStatus');
    statusEl.textContent = 'Listo';
    statusEl.className = 'execution-status status-item';
}

function showOutput() {
    const outputPanel = document.getElementById('output-panel');
    outputPanel.classList.add('visible');
    outputVisible = true;
}

function hideOutput() {
    const outputPanel = document.getElementById('output-panel');
    outputPanel.classList.remove('visible');
    outputVisible = false;
}

function toggleOutput() {
    if (outputVisible) {
        hideOutput();
    } else {
        showOutput();
    }
}

// ===== FUNCIONES DE TEMAS =====
function applyTheme(theme) {
    currentTheme = theme;
    document.body.className = `theme-${theme}`;
    
    if (editor) {
        monaco.editor.setTheme(getMonacoTheme(theme));
    }
    
    // Actualizar selector de temas
    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.theme === theme) {
            opt.classList.add('active');
        }
    });
    
    // Guardar preferencia
    localStorage.setItem('axyoma-theme', theme);
}

// ===== BOTONES DE LA INTERFAZ =====
document.getElementById('runCode').addEventListener('click', runCode);

document.getElementById('clearOutput').addEventListener('click', clearOutputContent);

document.getElementById('toggleOutput').addEventListener('click', toggleOutput);

document.getElementById('outputClear').addEventListener('click', clearOutputContent);

document.getElementById('outputClose').addEventListener('click', hideOutput);

// Botones de edicion - CORREGIDOS
document.getElementById('undoBtn').addEventListener('click', () => {
    if (editor) {
        editor.trigger('keyboard', 'undo', null);
        editor.focus();
    }
});

document.getElementById('redoBtn').addEventListener('click', () => {
    if (editor) {
        editor.trigger('keyboard', 'redo', null);
        editor.focus();
    }
});

document.getElementById('newFile').addEventListener('click', () => {
    showNewFileModal();
});

function showNewFileModal() {
    const modal = document.getElementById('new-file-panel');
    const input = document.getElementById('newFileName');
    modal.classList.add('visible');
    input.value = '';
    setTimeout(() => input.focus(), 100);
}

function hideNewFileModal() {
    const modal = document.getElementById('new-file-panel');
    modal.classList.remove('visible');
}

function createNewFileWithName(fileName) {
    if (!fileName || fileName.trim() === '') {
        alert('Por favor ingresa un nombre de archivo válido');
        return;
    }

    // Limpiar editor
    editor.setValue('');
    currentFilePath = null;

    // Actualizar nombre de archivo
    document.getElementById('fileName').textContent = fileName;
    document.getElementById('filePath').textContent = '';

    // Detectar lenguaje por extensión
    const language = detectLanguage(fileName);
    monaco.editor.setModelLanguage(editor.getModel(), language);
    document.getElementById('language').textContent = getLanguageDisplayName(language);

    // Actualizar selector de lenguaje
    document.querySelectorAll('.language-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.lang === language) {
            opt.classList.add('active');
        }
    });

    clearOutputContent();
    hideOutput();
    hideNewFileModal();
    editor.focus();
}

// Selector de temas
document.getElementById('themeBtn').addEventListener('click', () => {
    const menu = document.getElementById('themeMenu');
    menu.classList.toggle('active');
});

// Cerrar menu de temas al hacer clic fuera
document.addEventListener('click', (e) => {
    const themeSelector = document.querySelector('.theme-selector');
    const menu = document.getElementById('themeMenu');
    
    if (!themeSelector.contains(e.target)) {
        menu.classList.remove('active');
    }
});

// Opciones de temas
document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        applyTheme(theme);
        document.getElementById('themeMenu').classList.remove('active');
    });
});

// ===== CONFIGURACION =====
document.getElementById('settingsBtn').addEventListener('click', () => {
    showSettings();
});

function showSettings() {
    const panel = document.getElementById('settings-panel');
    panel.classList.add('visible');
    
    // Cargar valores actuales
    document.getElementById('fontSizeInput').value = editorConfig.fontSize;
    document.getElementById('fontFamilyInput').value = editorConfig.fontFamily;
    document.getElementById('tabSizeInput').value = editorConfig.tabSize;
    document.getElementById('wordWrapInput').checked = editorConfig.wordWrap === 'on';
    document.getElementById('minimapInput').checked = editorConfig.minimap;
    document.getElementById('lineNumbersInput').checked = editorConfig.lineNumbers === 'on';
    document.getElementById('cursorStyleInput').value = editorConfig.cursorStyle;
    document.getElementById('bracketPairInput').checked = editorConfig.bracketPairColorization;
    document.getElementById('renderWhitespaceInput').checked = editorConfig.renderWhitespace === 'all';
}

function hideSettings() {
    const panel = document.getElementById('settings-panel');
    panel.classList.remove('visible');
}

document.getElementById('closeSettings').addEventListener('click', hideSettings);

document.getElementById('applySettings').addEventListener('click', () => {
    // Obtener valores
    editorConfig.fontSize = parseInt(document.getElementById('fontSizeInput').value);
    editorConfig.fontFamily = document.getElementById('fontFamilyInput').value;
    editorConfig.tabSize = parseInt(document.getElementById('tabSizeInput').value);
    editorConfig.wordWrap = document.getElementById('wordWrapInput').checked ? 'on' : 'off';
    editorConfig.minimap = document.getElementById('minimapInput').checked;
    editorConfig.lineNumbers = document.getElementById('lineNumbersInput').checked ? 'on' : 'off';
    editorConfig.cursorStyle = document.getElementById('cursorStyleInput').value;
    editorConfig.bracketPairColorization = document.getElementById('bracketPairInput').checked;
    editorConfig.renderWhitespace = document.getElementById('renderWhitespaceInput').checked ? 'all' : 'none';
    
    // Aplicar cambios al editor
    if (editor) {
        editor.updateOptions({
            fontSize: editorConfig.fontSize,
            fontFamily: editorConfig.fontFamily,
            tabSize: editorConfig.tabSize,
            wordWrap: editorConfig.wordWrap,
            minimap: { enabled: editorConfig.minimap },
            lineNumbers: editorConfig.lineNumbers,
            cursorStyle: editorConfig.cursorStyle,
            bracketPairColorization: { enabled: editorConfig.bracketPairColorization },
            renderWhitespace: editorConfig.renderWhitespace
        });
    }
    
    // Guardar configuracion
    saveSettings();
    
    hideSettings();
});

document.getElementById('resetSettings').addEventListener('click', () => {
    if (confirm('Restaurar todos los valores a los predeterminados?')) {
        editorConfig = {
            fontSize: 14,
            fontFamily: "'Consolas', 'Courier New', monospace",
            tabSize: 4,
            wordWrap: 'off',
            minimap: true,
            lineNumbers: 'on',
            cursorStyle: 'line',
            bracketPairColorization: true,
            renderWhitespace: 'none'
        };
        
        showSettings();
        saveSettings();
    }
});

// ===== ATAJOS DE TECLADO =====
function showShortcuts() {
    const panel = document.getElementById('shortcuts-panel');
    panel.classList.add('visible');
}

function hideShortcuts() {
    const panel = document.getElementById('shortcuts-panel');
    panel.classList.remove('visible');
}

document.getElementById('closeShortcuts').addEventListener('click', hideShortcuts);

// ===== EVENTOS DEL PROCESO PRINCIPAL (ELECTRON) =====
if (window.electronAPI) {
    // Archivo
    window.electronAPI.onMenuNewFile(showNewFileModal);

    // Edicion - CORREGIDOS
    window.electronAPI.onMenuUndo(() => {
        if (editor) {
            editor.trigger('keyboard', 'undo', null);
            editor.focus();
        }
    });

    window.electronAPI.onMenuRedo(() => {
        if (editor) {
            editor.trigger('keyboard', 'redo', null);
            editor.focus();
        }
    });

    window.electronAPI.onMenuCut(() => {
        if (editor) {
            const selection = editor.getSelection();
            const text = editor.getModel().getValueInRange(selection);
            navigator.clipboard.writeText(text);
            editor.executeEdits('', [{
                range: selection,
                text: '',
                forceMoveMarkers: true
            }]);
            editor.focus();
        }
    });

    window.electronAPI.onMenuCopy(() => {
        if (editor) {
            const selection = editor.getSelection();
            const text = editor.getModel().getValueInRange(selection);
            navigator.clipboard.writeText(text);
            editor.focus();
        }
    });

    window.electronAPI.onMenuPaste(() => {
        if (editor) {
            navigator.clipboard.readText().then(text => {
                const selection = editor.getSelection();
                editor.executeEdits('', [{
                    range: selection,
                    text: text,
                    forceMoveMarkers: true
                }]);
                editor.focus();
            });
        }
    });

    window.electronAPI.onMenuSelectAll(() => {
        if (editor) {
            const model = editor.getModel();
            const lastLine = model.getLineCount();
            const lastColumn = model.getLineMaxColumn(lastLine);
            editor.setSelection({
                startLineNumber: 1,
                startColumn: 1,
                endLineNumber: lastLine,
                endColumn: lastColumn
            });
            editor.focus();
        }
    });

    window.electronAPI.onMenuFind(() => {
        if (editor) {
            editor.trigger('keyboard', 'actions.find', null);
        }
    });

    window.electronAPI.onMenuReplace(() => {
        if (editor) {
            editor.trigger('keyboard', 'editor.action.startFindReplaceAction', null);
        }
    });

    // Temas
    window.electronAPI.onMenuThemeDark(() => applyTheme('dark'));
    window.electronAPI.onMenuThemeLight(() => applyTheme('light'));
    window.electronAPI.onMenuThemeElectric(() => applyTheme('electric'));
    window.electronAPI.onMenuThemePastel(() => applyTheme('pastel'));

    // Configuracion
    window.electronAPI.onMenuSettings(showSettings);
    window.electronAPI.onMenuToggleOutput(toggleOutput);

    // Ejecucion
    window.electronAPI.onMenuRunCode(runCode);
    window.electronAPI.onMenuClearOutput(clearOutputContent);

    // Ayuda
    window.electronAPI.onMenuShowShortcuts(showShortcuts);

    // Terminal
    window.electronAPI.onMenuToggleTerminal(toggleTerminal);
    window.electronAPI.onMenuNewTerminal(() => {
        clearTerminal();
        terminalReady = false;
        initTerminal();
    });
    window.electronAPI.onMenuClearTerminal(clearTerminal);

    // Archivos
    window.electronAPI.onFileOpened((data) => {
        editor.setValue(data.content);
        currentFilePath = data.path;
        document.getElementById('fileName').textContent = data.name;
        document.getElementById('filePath').textContent = data.path;
        
        const language = detectLanguage(data.name);
        monaco.editor.setModelLanguage(editor.getModel(), language);
        document.getElementById('language').textContent = getLanguageDisplayName(language);
        
        clearOutputContent();
        hideOutput();
        editor.focus();
    });

    window.electronAPI.onFileSaved((data) => {
        currentFilePath = data.path;
        document.getElementById('fileName').textContent = data.name;
        document.getElementById('filePath').textContent = data.path;
        
        const language = detectLanguage(data.name);
        monaco.editor.setModelLanguage(editor.getModel(), language);
        document.getElementById('language').textContent = getLanguageDisplayName(language);
    });

    window.electronAPI.onRequestFileContent(() => {
        const content = editor.getValue();
        window.electronAPI.saveFileContent(content);
    });
}

// ===== SELECTOR DE LENGUAJE =====
const languageBtn = document.getElementById('languageBtn');
const languageMenu = document.getElementById('languageMenu');

if (languageBtn && languageMenu) {
    languageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        languageMenu.classList.toggle('active');
    });

    // Cerrar menu de lenguajes al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!languageBtn.contains(e.target) && !languageMenu.contains(e.target)) {
            languageMenu.classList.remove('active');
        }
    });

    // Cambiar lenguaje
    document.querySelectorAll('.language-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (editor) {
                monaco.editor.setModelLanguage(editor.getModel(), lang);
                currentLanguage = lang;
                document.getElementById('language').textContent = getLanguageDisplayName(lang);

                // Actualizar opcion activa
                document.querySelectorAll('.language-option').forEach(opt => {
                    opt.classList.remove('active');
                });
                btn.classList.add('active');

                languageMenu.classList.remove('active');
                editor.focus();
            }
        });
    });
}

// ===== ATAJOS DE TECLADO GLOBALES =====
document.addEventListener('keydown', (e) => {
    // F5 - Ejecutar codigo
    if (e.key === 'F5') {
        e.preventDefault();
        runCode();
    }
    
    // Ctrl/Cmd + ` - Toggle salida
    if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        toggleOutput();
    }
    
    // Ctrl/Cmd + K - Limpiar salida
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearOutputContent();
    }
    
    // Ctrl/Cmd + , - Configuracion
    if ((e.ctrlKey || e.metaKey) && e.key === ',') {
        e.preventDefault();
        showSettings();
    }
    
    // Ctrl/Cmd + 1-4 - Temas
    if (e.ctrlKey || e.metaKey) {
        if (e.key === '1') {
            e.preventDefault();
            applyTheme('dark');
        } else if (e.key === '2') {
            e.preventDefault();
            applyTheme('light');
        } else if (e.key === '3') {
            e.preventDefault();
            applyTheme('electric');
        } else if (e.key === '4') {
            e.preventDefault();
            applyTheme('pastel');
        }
    }
    
    // Esc - Cerrar paneles
    if (e.key === 'Escape') {
        hideSettings();
        hideShortcuts();
        hideNewFileModal();
        document.getElementById('themeMenu').classList.remove('active');
        document.getElementById('languageMenu')?.classList.remove('active');
    }

    // Ctrl/Cmd + J - Toggle terminal
    if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        toggleTerminal();
    }
});

// ===== MODAL DE NUEVO ARCHIVO =====
document.getElementById('closeNewFile').addEventListener('click', hideNewFileModal);
document.getElementById('cancelNewFile').addEventListener('click', hideNewFileModal);

document.getElementById('createNewFile').addEventListener('click', () => {
    const fileName = document.getElementById('newFileName').value;
    createNewFileWithName(fileName);
});

// Enter para crear archivo
document.getElementById('newFileName').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const fileName = document.getElementById('newFileName').value;
        createNewFileWithName(fileName);
    }
});

// Chips de ejemplos
document.querySelectorAll('.example-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        const fileName = chip.dataset.name;
        document.getElementById('newFileName').value = fileName;
        document.getElementById('newFileName').focus();
    });
});

// Cerrar modal al hacer clic fuera
document.getElementById('new-file-panel').addEventListener('click', (e) => {
    if (e.target.id === 'new-file-panel') {
        hideNewFileModal();
    }
});

// ===== TERMINAL INTEGRADA =====
let terminalVisible = false;
let terminalReady = false;

function toggleTerminal() {
    const panel = document.getElementById('terminal-panel');
    const outputPanel = document.getElementById('output-panel');

    if (terminalVisible) {
        panel.classList.remove('visible');
        terminalVisible = false;
    } else {
        // Ocultar panel de salida si está visible
        outputPanel.classList.remove('visible');
        outputVisible = false;

        panel.classList.add('visible');
        terminalVisible = true;

        // Inicializar terminal si no está lista
        if (!terminalReady && window.electronAPI) {
            initTerminal();
        }
    }
}

function hideTerminal() {
    const panel = document.getElementById('terminal-panel');
    panel.classList.remove('visible');
    terminalVisible = false;
}

function initTerminal() {
    const terminalContent = document.getElementById('terminal-content');
    terminalContent.innerHTML = '<div class="terminal-line terminal-success">Inicializando terminal...</div>';

    if (window.electronAPI) {
        window.electronAPI.createTerminal();
        terminalReady = true;
    } else {
        terminalContent.innerHTML = `
            <div class="terminal-line terminal-error">Terminal no disponible en modo navegador.</div>
            <div class="terminal-line">Ejecuta el IDE con Electron para usar la terminal integrada.</div>
            <div class="terminal-line">Comando: npm start</div>
        `;
    }
}

function addTerminalLine(text, type = '') {
    const terminalContent = document.getElementById('terminal-content');
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.textContent = text;
    terminalContent.appendChild(line);
    terminalContent.scrollTop = terminalContent.scrollHeight;
}

function clearTerminal() {
    const terminalContent = document.getElementById('terminal-content');
    terminalContent.innerHTML = '';
}

// Botones de terminal
document.getElementById('toggleTerminal').addEventListener('click', toggleTerminal);
document.getElementById('terminalClose').addEventListener('click', hideTerminal);
document.getElementById('terminalClear').addEventListener('click', clearTerminal);

document.getElementById('terminalRestart').addEventListener('click', () => {
    clearTerminal();
    terminalReady = false;
    if (window.electronAPI) {
        window.electronAPI.killTerminal();
        setTimeout(() => {
            initTerminal();
        }, 500);
    }
});

// Input de la terminal
const terminalInput = document.getElementById('terminal-input');
if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim();
            if (command && window.electronAPI) {
                // Mostrar el comando en la terminal
                addTerminalLine(`> ${command}`, 'terminal-prompt');

                // Enviar comando
                window.electronAPI.terminalInput(command + '\n');

                // Limpiar input
                terminalInput.value = '';
            }
        }
    });
}

// Event listeners para la terminal desde Electron
if (window.electronAPI) {
    window.electronAPI.onTerminalReady(() => {
        clearTerminal();
        addTerminalLine('Terminal lista. Escribe tus comandos:', 'terminal-success');
        // Hacer foco en el input
        terminalInput?.focus();
    });

    window.electronAPI.onTerminalData((data) => {
        addTerminalLine(data);
    });

    window.electronAPI.onTerminalExit(() => {
        addTerminalLine('Terminal cerrada.', 'terminal-error');
        terminalReady = false;
    });
}
