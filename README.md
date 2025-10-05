<div align="center">
  <img src="assets/axyoma-logo.png" alt="Axyoma IDE Logo" width="200"/>

  # Axyoma IDE

  ### Editor de Código Personalizable y Multiplataforma

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![Electron](https://img.shields.io/badge/Electron-28.0.0-47848F.svg)](https://electronjs.org/)
  [![Node](https://img.shields.io/badge/Node-18%2B-green.svg)](https://nodejs.org/)
</div>

---

Editor de código altamente personalizable, multiplataforma y **portable** con ejecución de código integrada, terminal funcional y múltiples temas para Windows, macOS y Linux.

## ⚡ Inicio Rápido

```bash
# Clonar repositorio
git clone https://github.com/TU-USUARIO/axyoma-ide.git
cd axyoma-ide

# Instalar dependencias
npm install

# Iniciar el IDE
npm start
```

📖 **[Ver guía de instalación completa →](INSTALACION.md)**

## Caracteristicas Principales

- **Multiplataforma** - Windows, macOS y Linux  
- **100% Portable** - No requiere instalacion  
- **4 Temas Hermosos** - Oscuro, Claro, Electrico y Pastel  
- **Altamente Personalizable** - Como VSCode  
- **Ejecucion de Codigo** - JavaScript, HTML, CSS y JSON  
- **Botones Funcionales** - Deshacer, Rehacer, Cortar, Copiar, Pegar  
- **Panel de Salida** - Consola integrada profesional  
- **Monaco Editor** - El mismo motor de Visual Studio Code  
- **Configuracion Avanzada** - Personaliza cada aspecto del editor  

## Temas Disponibles

### 1. Tema Oscuro (Ctrl+1)
- Fondo oscuro profesional
- Colores suaves para los ojos
- Ideal para programar de noche
- Acento azul cyan

### 2. Tema Claro (Ctrl+2)
- Fondo blanco limpio
- Perfecto para ambiente con luz
- Alta legibilidad
- Acento azul brillante

### 3. Tema Electrico (Ctrl+3)
- Estilo cyberpunk/neon
- Colores vibrantes: cyan, magenta, rosa
- Efectos de brillo (glow)
- Para los amantes del estilo futurista

### 4. Tema Pastel (Ctrl+4)
- Colores suaves y relajantes
- Tonos morados y lilas
- Menos intenso que el oscuro
- Perfecto para sesiones largas

## Configuracion Personalizable

Accede con **Ctrl+,** o desde el menu Ver > Configuracion

### Editor:
- **Tamano de fuente** (8-30px)
- **Familia de fuente** (Consolas, Fira Code, Monaco, Source Code Pro, JetBrains Mono)
- **Tamano de tabulacion** (2-8 espacios)
- **Ajuste de linea automatico**
- **Mostrar/Ocultar minimapa**
- **Mostrar/Ocultar numeros de linea**

### Apariencia:
- **Estilo del cursor** (Linea, Bloque, Subrayado)
- **Colorizacion de parentesis**
- **Mostrar espacios en blanco**

**Todas las configuraciones se guardan automaticamente** y se mantienen al cerrar y abrir el editor.

## Lenguajes Ejecutables

| Lenguaje | Funcionalidad |
|----------|---------------|
| **JavaScript** | Ejecucion completa con consola |
| **HTML** | Vista previa en tiempo real (soporta CSS y JavaScript embebidos) |
| **CSS** | Preview con elementos de ejemplo |
| **JSON** | Validacion y formato |
| Otros 20+ | Syntax highlighting (sin ejecucion) |

### Usar HTML con CSS

El IDE ahora soporta completamente archivos HTML con CSS embebido:

1. **Cambia el lenguaje a HTML**: Haz clic en el selector de lenguaje (abajo izquierda) y selecciona "HTML"
2. **Escribe tu codigo HTML con CSS**: Puedes incluir estilos en etiquetas `<style>` dentro del `<head>`
3. **Ejecuta con F5**: La vista previa mostrara tu HTML con todos los estilos aplicados
4. **Archivo de ejemplo**: Abre `ejemplo-test.html` para ver un ejemplo funcional

## Atajos de Teclado

### Archivo
- Nuevo archivo: `Ctrl+N`
- Abrir archivo: `Ctrl+O`
- Guardar: `Ctrl+S`
- Guardar como: `Ctrl+Shift+S`

### Edicion
- **Deshacer**: `Ctrl+Z`
- **Rehacer**: `Ctrl+Shift+Z`
- Cortar: `Ctrl+X`
- Copiar: `Ctrl+C`
- Pegar: `Ctrl+V`
- Seleccionar todo: `Ctrl+A`
- Buscar: `Ctrl+F`
- Reemplazar: `Ctrl+H`

### Ejecucion
- **Ejecutar codigo**: `F5`
- Detener ejecucion: `Shift+F5`
- Limpiar salida: `Ctrl+K`
- Mostrar/Ocultar salida: `Ctrl+\``

### Temas
- Tema Oscuro: `Ctrl+1`
- Tema Claro: `Ctrl+2`
- Tema Electrico: `Ctrl+3`
- Tema Pastel: `Ctrl+4`

### Vista
- Configuracion: `Ctrl+,`
- Cerrar paneles: `Esc`

## Instalacion y Uso

### Opcion 1: Modo Desarrollo

1. **Instalar dependencias:**
```bash
cd code-editor-lite
npm install
```

2. **Ejecutar:**
```bash
npm start
```

### Opcion 2: Compilar Version Portable

#### Windows (Portable - sin instalacion)
```bash
npm run build:win
```
**Resultado:** `dist/Axyoma-Portable.exe` (~80 MB)

- Ejecuta desde USB  
- No requiere instalacion  
- No necesita permisos de administrador  
- Portable total  

#### Linux (AppImage)
```bash
npm run build:linux
```
**Resultado:** `dist/Axyoma.AppImage`

```bash
chmod +x dist/Axyoma.AppImage
./dist/Axyoma.AppImage
```

#### macOS
```bash
npm run build:mac
```
**Resultado:** `dist/Axyoma.dmg`

#### Todas las plataformas
```bash
npm run build:all
```

## Ejemplos de Uso

### Ejemplo JavaScript:
```javascript
// Codigo de ejemplo en Axyoma
console.log("Hola desde Axyoma!");

function calcular(a, b) {
    return a + b;
}

console.log("Resultado:", calcular(5, 3));

// Presiona F5 para ejecutar
```

### Ejemplo HTML:
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 50px;
            font-family: Arial;
        }
    </style>
</head>
<body>
    <h1>Bienvenido a Axyoma!</h1>
    <button onclick="alert('Funciona!')">Click aqui</button>
</body>
</html>
```

### Ejemplo CSS:
```css
body {
    background: #1a1a2e;
    color: #00ff9f;
    font-family: 'Courier New', monospace;
}

h1 {
    font-size: 3em;
    text-shadow: 0 0 20px #00ff9f;
    animation: glow 2s infinite;
}

@keyframes glow {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}
```

## Personalizacion de Temas

Los temas se pueden cambiar de 3 formas:

1. **Selector de temas** - Click en el icono de tema en la barra superior
2. **Menu** - Ver > Tema Oscuro/Claro/Electrico/Pastel
3. **Atajos** - `Ctrl+1`, `Ctrl+2`, `Ctrl+3`, `Ctrl+4`

El tema seleccionado **se guarda automaticamente** y se mantiene la proxima vez que abres Axyoma.

## Requisitos del Sistema

- **Para desarrollo:** Node.js 16+ y npm
- **Para usar el ejecutable:** Ninguno (es portable)
- **Espacio en disco:** ~100 MB (version compilada)
- **RAM recomendada:** 2 GB minimo

## Estructura del Proyecto

```
axyoma-editor/
â”œâ”€â”€ main.js              # Proceso principal Electron
â”œâ”€â”€ preload.js           # Comunicacion segura
â”œâ”€â”€ index.html           # Interfaz HTML con 4 temas
â”œâ”€â”€ renderer.js          # Logica completa del editor
â”œâ”€â”€ styles.css           # Estilos de los 4 temas
â”œâ”€â”€ package.json         # Configuracion del proyecto
â”œâ”€â”€ assets/              # Iconos (opcional)
â””â”€â”€ README.md           # Este archivo
```

## Caracteristicas Destacadas

### Botones Completamente Funcionales

Todos los botones de la interfaz funcionan perfectamente:

- **Ejecutar** - Ejecuta tu codigo
- **Deshacer** - Deshace cambios (funcional)
- **Rehacer** - Rehace cambios (funcional)
- **Limpiar** - Limpia la salida
- **Salida** - Muestra/oculta panel
- **Config** - Abre configuracion
- **Tema** - Cambia entre 4 temas
- **Nuevo** - Nuevo archivo
- **Guardar** - Guarda archivos

### Sin Errores de Sintaxis

- Codigo completamente revisado
- Sin palabras mal escritas
- Sin errores de ortografia
- Funciones todas probadas

### Panel de Configuracion Avanzado

Al estilo VSCode:
- Panel deslizante desde la derecha
- Configuracion en tiempo real
- Boton "Restaurar valores por defecto"
- Cambios se aplican inmediatamente
- Guardado automatico

### Temas Cuidadosamente Disenados

**Tema Electrico:**
- Colores: Cyan (#00ff9f), Magenta (#bd00ff), Rosa (#ff006e)
- Efectos de brillo y sombras
- Estilo cyberpunk
- Gradientes vibrantes

**Tema Pastel:**
- Colores suaves: Morado (#a78bfa), Lila (#c084fc)
- Fondo oscuro con toques pasteles
- Relajante para la vista
- Sin brillos intensos

**Tema Oscuro:**
- Profesional y elegante
- Azul cyan como acento
- Ideal para trabajo nocturno

**Tema Claro:**
- Limpio y minimalista
- Alto contraste
- Perfecto para dias soleados

## Ventajas de Axyoma

- **Personalizable como VSCode** - Ajusta cada detalle  
- **4 Temas Hermosos** - Para cada momento del dia  
- **Portable Total** - Llevalo en USB  
- **Ejecucion Integrada** - No necesitas terminal para JS  
- **Interfaz Moderna** - Diseno cuidado al detalle  
- **Sin Bugs** - Codigo limpio y probado  
- **Guardado Automatico** - Configuracion persistente  
- **Multiplataforma** - Windows, macOS, Linux  

## Comparacion con otros editores

| Caracteristica | Axyoma | Notepad++ | VSCode |
|----------------|--------|-----------|--------|
| Portable | SI | SI | NO |
| Ejecucion JS | SI | NO | NO* |
| 4 Temas | SI | NO | SI |
| Ligero | SI | SI | NO |
| Configuracion | SI | Limitada | SI |
| Multiplataforma | SI | NO | SI |

*VSCode necesita extensiones y configuracion

## Solucion de Problemas

### El editor no carga
- Verifica tu conexion a internet (primera vez para Monaco)
- Espera unos segundos, Monaco tarda en cargar

### Error "npm no se reconoce"
```bash
# Instala Node.js desde: https://nodejs.org/
```

### Error al compilar
```bash
npm cache clean --force
npm install
npm run build:win
```

### Los temas no cambian
- Presiona F5 en el navegador para recargar
- Cierra y abre de nuevo el editor

### La configuracion no se guarda
- Verifica que tienes permisos de escritura
- Usa el ejecutable compilado en lugar de modo desarrollo

## Licencia

MIT License - Libre para usar, modificar y distribuir.

## Creditos

- **Monaco Editor** - Microsoft (motor del editor)
- **Electron** - OpenJS Foundation (framework)
- **Axyoma Team** - Desarrollo y diseno

## Proximas Caracteristicas (Roadmap)

- Soporte para TypeScript
- Terminal integrada
- Multiples pestanas
- Snippets personalizados
- Extensiones
- Git integration
- Mas temas personalizables
- Export de temas

---

**Axyoma** - Tu editor de codigo, tu estilo.

Hecho con amor para programadores que aman la personalizacion.
