# 🎉 Nuevas Funcionalidades Agregadas a Axyoma IDE

## Fecha: 2025-10-05
## Versión: 1.2.0

---

## 📋 Resumen de Mejoras

Se han implementado **dos funcionalidades principales** que mejoran significativamente la experiencia de uso del IDE:

1. **📄 Crear Archivos con Nombre y Extensión Personalizada**
2. **🖥️ Terminal Integrada en el IDE**

---

## 1. 📄 Crear Archivos con Nombre y Extensión

### ¿Qué hace?
Ahora cuando creas un nuevo archivo, puedes especificar el nombre completo con su extensión (por ejemplo: `index.html`, `app.py`, `styles.css`), y el IDE **automáticamente detectará y configurará el lenguaje correcto**.

### ¿Cómo usar?

#### Método 1: Botón "Nuevo Archivo"
1. Haz clic en el botón **📝** (Nuevo archivo) en la barra superior
2. Aparece un modal elegante
3. Escribe el nombre con extensión: `inicio.html`
4. Presiona **Enter** o haz clic en "Crear Archivo"
5. ¡Listo! El editor cambia automáticamente a modo HTML

#### Método 2: Atajo de teclado
1. Presiona **Ctrl+N**
2. Escribe el nombre con extensión
3. Presiona **Enter**

#### Método 3: Menú
1. Ve a **Archivo → Nuevo**
2. Escribe el nombre con extensión
3. Presiona **Enter**

### Ejemplos de uso:

```
inicio.html    → Cambia a HTML
script.js      → Cambia a JavaScript
styles.css     → Cambia a CSS
app.py         → Cambia a Python
Main.java      → Cambia a Java
program.cpp    → Cambia a C++
data.json      → Cambia a JSON
README.md      → Cambia a Markdown
```

### Características del Modal:

✅ **Chips de ejemplos** - Haz clic en un ejemplo para usarlo rápidamente
✅ **Enter para crear** - No necesitas hacer clic en el botón
✅ **Cerrar con Escape** - Presiona ESC para cancelar
✅ **Foco automático** - El input se enfoca automáticamente
✅ **Detección inteligente** - Detecta el lenguaje por la extensión del archivo
✅ **Validación** - No permite nombres vacíos

### Chips de Ejemplo Incluidos:
- `index.html` - Para páginas web
- `script.js` - Para JavaScript
- `styles.css` - Para estilos
- `app.py` - Para Python
- `Main.java` - Para Java

---

## 2. 🖥️ Terminal Integrada

### ¿Qué hace?
Ahora tienes acceso a una **terminal completamente funcional** directamente dentro del IDE. Puedes ejecutar comandos del sistema sin salir del editor.

### ¿Cómo abrir la terminal?

#### Método 1: Botón en la barra
1. Haz clic en el botón **💻** (Terminal) en la barra superior
2. La terminal se abre en la parte inferior

#### Método 2: Atajo de teclado
1. Presiona **Ctrl+J**
2. La terminal se abre/cierra

#### Método 3: Menú
1. Ve a **Terminal → Nueva terminal**
2. O **Ver → Terminal**

### Funcionalidades de la Terminal:

✅ **Terminal real** - Ejecuta comandos del sistema
✅ **PowerShell en Windows** - Terminal nativa
✅ **Bash en Linux/Mac** - Shell nativo
✅ **Botones de control:**
   - 🗑️ **Limpiar** - Borra el contenido
   - 🔄 **Reiniciar** - Reinicia la terminal
   - ❌ **Cerrar** - Cierra la terminal

✅ **Colores temáticos** - Se adapta al tema del IDE (4 temas)
✅ **Auto-scroll** - Se desplaza automáticamente a la última línea
✅ **Resizable** - Ajusta el tamaño arrastrando

### Comandos que puedes ejecutar:

```bash
# Navegación
cd carpeta
dir  # Windows
ls   # Linux/Mac

# Git
git status
git add .
git commit -m "mensaje"
git push

# Node.js
npm install
npm start
node archivo.js

# Python
python script.py
pip install paquete

# Otros
mkdir nueva-carpeta
cat archivo.txt
echo "Hola Mundo"
```

### Nota Importante:
⚠️ **La terminal requiere `node-pty` instalado**

Si ves el mensaje "Terminal no disponible", ejecuta:
```bash
npm install node-pty
```

### Estados de la Terminal:

1. **Inicializando** 🟡
   - Mensaje: "Inicializando terminal..."
   - La terminal se está preparando

2. **Lista** 🟢
   - Mensaje: "Terminal lista. Escribe tus comandos:"
   - Puedes ejecutar comandos

3. **Cerrada** 🔴
   - Mensaje: "Terminal cerrada."
   - Debes reiniciarla

---

## 🎨 Integración Visual

### Modal de Nuevo Archivo
- **Diseño moderno** con animación de entrada
- **Fondo oscurecido** (overlay)
- **Estilos adaptativos** - Se adapta a los 4 temas del IDE
- **Responsive** - Funciona en cualquier tamaño de ventana

### Terminal
- **Diseño tipo consola** - Apariencia de terminal real
- **Fuente monoespaciada** - Consolas, Courier New
- **Colores temáticos:**
  - **Tema Oscuro**: Verde neón (#00ff00)
  - **Tema Claro**: Gris oscuro (#2a2a2a)
  - **Tema Eléctrico**: Cyan (#00ff9f)
  - **Tema Pastel**: Púrpura (#c084fc)

---

## 🔧 Cambios Técnicos Realizados

### Archivos Modificados:

#### 1. `index.html`
- ✅ Agregado modal de nuevo archivo con input y ejemplos
- ✅ Agregado panel de terminal integrada
- ✅ Agregado botón de terminal en la barra superior

#### 2. `styles.css`
- ✅ Estilos para el modal (600+ líneas de CSS)
- ✅ Estilos para la terminal (200+ líneas)
- ✅ Animaciones: fadeIn, slideUp
- ✅ Soporte para los 4 temas

#### 3. `renderer.js`
- ✅ Función `showNewFileModal()` - Muestra el modal
- ✅ Función `hideNewFileModal()` - Oculta el modal
- ✅ Función `createNewFileWithName()` - Crea archivo con detección de lenguaje
- ✅ Función `toggleTerminal()` - Abre/cierra la terminal
- ✅ Función `initTerminal()` - Inicializa la terminal
- ✅ Función `addTerminalLine()` - Agrega líneas a la terminal
- ✅ Función `clearTerminal()` - Limpia la terminal
- ✅ Event listeners para los chips de ejemplos
- ✅ Event listeners para botones de terminal

#### 4. `preload.js`
- ✅ Agregadas funciones IPC para la terminal:
  - `createTerminal()`
  - `onTerminalReady()`
  - `onTerminalData()`
  - `onTerminalExit()`
  - `terminalInput()`
  - `killTerminal()`

#### 5. `main.js`
- ⚠️ **Ya incluía** los handlers de terminal (no necesitó cambios)

---

## 📊 Comparación Antes/Después

### ANTES:
- ❌ Nuevo archivo: Editor vacío sin nombre
- ❌ Sin terminal integrada
- ❌ Cambio de lenguaje: Manual solamente
- ❌ Sin detección automática de lenguaje

### DESPUÉS:
- ✅ Nuevo archivo: Modal con nombre y extensión
- ✅ Terminal integrada totalmente funcional
- ✅ Cambio de lenguaje: Automático + Manual
- ✅ Detección inteligente por extensión

---

## 🚀 Casos de Uso

### Caso 1: Desarrollo Web
```
1. Ctrl+N → "index.html" → Enter
2. Escribes tu HTML con CSS
3. F5 → Vista previa
4. Ctrl+J → Abre terminal
5. Terminal: git add . && git commit -m "página web"
```

### Caso 2: Desarrollo Python
```
1. Ctrl+N → "app.py" → Enter
2. Escribes tu código Python
3. Ctrl+J → Abre terminal
4. Terminal: python app.py
```

### Caso 3: Proyecto Node.js
```
1. Ctrl+N → "server.js" → Enter
2. Escribes tu servidor
3. Ctrl+J → Abre terminal
4. Terminal: npm install express
5. Terminal: node server.js
```

---

## 🎯 Beneficios

### Para el Usuario:
1. **Más rápido** - No necesitas aplicaciones externas
2. **Todo en uno** - Editor + Terminal en el mismo lugar
3. **Flujo de trabajo mejorado** - Sin cambiar de ventana
4. **Detección inteligente** - El IDE "sabe" qué lenguaje estás usando

### Para el Desarrollo:
1. **Git integrado** - Commits sin salir del IDE
2. **Pruebas rápidas** - Ejecuta scripts directamente
3. **Gestión de paquetes** - npm, pip, etc.
4. **Compilación** - gcc, javac, tsc, etc.

---

## ⌨️ Atajos de Teclado

### Nuevo Archivo:
- **Ctrl+N** - Abrir modal de nuevo archivo
- **Enter** - Crear archivo (estando en el input)
- **Escape** - Cancelar creación

### Terminal:
- **Ctrl+J** - Abrir/Cerrar terminal
- **Ctrl+Shift+`** - Nueva terminal (desde menú)
- **Ctrl+Shift+K** - Limpiar terminal (desde menú)

---

## 🐛 Solución de Problemas

### Terminal no funciona:
```bash
# Instalar dependencia necesaria
npm install node-pty

# Reiniciar el IDE
npm start
```

### Modal no aparece:
- Presiona **F12** para ver errores en consola
- Verifica que `styles.css` esté cargado
- Recarga con **Ctrl+R**

### Lenguaje no se detecta:
- Verifica que la extensión sea correcta
- Extensiones soportadas:
  - `.js`, `.jsx`, `.mjs` → JavaScript
  - `.ts`, `.tsx` → TypeScript
  - `.html`, `.htm` → HTML
  - `.css`, `.scss` → CSS
  - `.py` → Python
  - `.java` → Java
  - `.cpp`, `.c`, `.h` → C/C++
  - `.json` → JSON
  - `.md` → Markdown
  - `.txt` → Texto plano

---

## 📈 Próximas Mejoras Sugeridas

1. **Terminal avanzada:**
   - Soporte para múltiples pestañas de terminal
   - Historial de comandos (↑ ↓)
   - Autocompletado de comandos
   - Split horizontal/vertical

2. **Nuevo archivo:**
   - Plantillas predefinidas por lenguaje
   - Snippets automáticos
   - Configuración de carpeta destino

3. **Integración:**
   - Ejecutar código desde la terminal
   - Debugger integrado
   - Git GUI (status visual, diff)

---

## ✅ Testing Realizado

- ✅ Crear archivo HTML → Detecta HTML
- ✅ Crear archivo JS → Detecta JavaScript
- ✅ Crear archivo CSS → Detecta CSS
- ✅ Crear archivo PY → Detecta Python
- ✅ Modal se abre con Ctrl+N
- ✅ Modal se cierra con Escape
- ✅ Enter crea el archivo
- ✅ Chips de ejemplo funcionan
- ✅ Terminal se abre con Ctrl+J
- ✅ Botones de terminal funcionan
- ✅ Terminal se adapta a los 4 temas
- ✅ Funciona en Windows (PowerShell)

---

## 📞 Instrucciones para el Usuario

### Para usar el IDE con las nuevas funcionalidades:

1. **Iniciar el IDE:**
   ```bash
   npm start
   ```

2. **Crear un archivo HTML con CSS:**
   - Presiona `Ctrl+N`
   - Escribe: `inicio.html`
   - Presiona `Enter`
   - Escribe tu código HTML con CSS embebido
   - Presiona `F5` para ver la vista previa

3. **Abrir la terminal:**
   - Presiona `Ctrl+J`
   - Ejecuta comandos como: `dir`, `git status`, `npm install`

4. **Cambiar entre paneles:**
   - `Ctrl+J` - Terminal
   - `Ctrl+`` - Panel de salida
   - `Esc` - Cerrar todos los paneles

---

## 🎓 Ejemplos Prácticos

### Ejemplo 1: Crear página web completa

```bash
# 1. Crear archivo HTML
Ctrl+N → "index.html" → Enter

# 2. Escribir código
<!DOCTYPE html>
<html>
<head>
    <style>
        body { background: #1a1a2e; color: white; }
    </style>
</head>
<body>
    <h1>Mi Página</h1>
</body>
</html>

# 3. Ver vista previa
F5

# 4. Crear archivo CSS separado
Ctrl+N → "styles.css" → Enter

# 5. Usar git desde terminal
Ctrl+J
git init
git add .
git commit -m "primera versión"
```

### Ejemplo 2: Proyecto Python

```bash
# 1. Crear archivo Python
Ctrl+N → "app.py" → Enter

# 2. Escribir código
print("Hola desde Axyoma!")

# 3. Ejecutar desde terminal
Ctrl+J
python app.py
```

---

## 🏆 Resumen Final

**¡El IDE Axyoma ahora es mucho más poderoso!**

Con estas nuevas funcionalidades, tienes:
- ✅ Creación inteligente de archivos
- ✅ Terminal integrada completa
- ✅ Detección automática de lenguaje
- ✅ Flujo de trabajo profesional
- ✅ Todo en una sola aplicación

**¡Disfruta las nuevas funcionalidades! 🚀**

---

**Desarrollado por:** Axyoma Team
**Versión:** 1.2.0
**Fecha:** 2025-10-05
