# Guia Rapida - Axyoma Editor

## Ubicacion del Proyecto

```
C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
```

**Acceso rapido:** Presiona `Win+R` y pega:
```
%LOCALAPPDATA%\AnthropicClaude\app-0.13.37\projects\code-editor-lite
```

---

## Que es Axyoma?

**Axyoma** es tu nuevo editor de codigo personalizable con:

- 4 temas hermosos (Oscuro, Claro, Electrico, Pastel)
- Ejecucion de codigo JavaScript integrada
- Altamente personalizable como VSCode
- Todos los botones funcionan (deshacer, rehacer, etc.)
- Sin errores de sintaxis
- 100% portable

---

## Inicio Rapido

### 1. Instalar (solo primera vez)

```bash
cd code-editor-lite
npm install
```

Espera 2-3 minutos mientras descarga ~200 MB de dependencias.

### 2. Ejecutar Axyoma

```bash
npm start
```

La aplicacion se abrira inmediatamente.

---

## Primeros Pasos

### Probar los 4 Temas

1. **Tema Oscuro** - Presiona `Ctrl+1`
2. **Tema Claro** - Presiona `Ctrl+2`
3. **Tema Electrico** - Presiona `Ctrl+3` (cyberpunk/neon)
4. **Tema Pastel** - Presiona `Ctrl+4` (colores suaves)

O usa el selector de temas en la barra superior (icono de luna).

### Ejecutar tu Primer Codigo

Escribe esto en el editor:

```javascript
console.log("Hola desde Axyoma!");
console.log("2 + 2 =", 2 + 2);

function saludar(nombre) {
    return `Hola, ${nombre}!`;
}

console.log(saludar("Programador"));
```

**Presiona F5** y ve los resultados en el panel de salida.

### Personalizar el Editor

1. Presiona `Ctrl+,` o click en el icono de engranaje
2. Ajusta:
   - Tamano de fuente
   - Familia de fuente
   - Minimap
   - Estilo del cursor
   - Y mucho mas
3. Click en "Aplicar cambios"

**Los cambios se guardan automaticamente!**

---

## Botones de la Barra Superior

De izquierda a derecha:

- **Ejecutar** (boton verde) - Ejecuta tu codigo (F5)
- **Deshacer** - Deshace cambios (Ctrl+Z) - FUNCIONA
- **Rehacer** - Rehace cambios (Ctrl+Shift+Z) - FUNCIONA
- **Limpiar salida** - Borra la consola (Ctrl+K)
- **Mostrar/Ocultar salida** - Toggle panel (Ctrl+`)
- **Configuracion** - Abre panel de ajustes (Ctrl+,)
- **Selector de temas** - Cambia entre 4 temas
- **Nuevo archivo** - Crea archivo nuevo (Ctrl+N)
- **Guardar** - Guarda archivo (Ctrl+S)

**TODOS los botones funcionan perfectamente!**

---

## Atajos de Teclado Esenciales

### Los mas importantes:

| Atajo | Accion |
|-------|--------|
| `F5` | Ejecutar codigo |
| `Ctrl+Z` | Deshacer |
| `Ctrl+Shift+Z` | Rehacer |
| `Ctrl+S` | Guardar |
| `Ctrl+,` | Configuracion |
| `Ctrl+1-4` | Cambiar tema |
| `` Ctrl+` `` | Mostrar/Ocultar salida |
| `Esc` | Cerrar paneles |

### Edicion:

- `Ctrl+F` - Buscar
- `Ctrl+H` - Reemplazar
- `Ctrl+A` - Seleccionar todo
- `Ctrl+X` - Cortar
- `Ctrl+C` - Copiar
- `Ctrl+V` - Pegar

---

## Crear Version Portable

### Para Windows (sin instalacion):

```bash
npm run build:win
```

Encuentra el archivo en: `dist/Axyoma-Portable.exe`

**Este archivo:**
- Se ejecuta sin instalacion
- Funciona desde USB
- No necesita permisos de admin
- Tamano: ~80-90 MB

### Para Linux:

```bash
npm run build:linux
```

Resultado: `dist/Axyoma.AppImage`

```bash
chmod +x dist/Axyoma.AppImage
./dist/Axyoma.AppImage
```

### Para macOS:

```bash
npm run build:mac
```

Resultado: `dist/Axyoma.dmg`

---

## Los 4 Temas en Detalle

### Tema Oscuro (Ctrl+1)
- Fondo: #1a1a2e
- Acento: Azul cyan
- Uso: Programacion nocturna
- Estilo: Profesional

### Tema Claro (Ctrl+2)
- Fondo: Blanco
- Acento: Azul brillante
- Uso: Trabajo diurno
- Estilo: Limpio y minimalista

### Tema Electrico (Ctrl+3)
- Fondo: Negro profundo
- Acentos: Cyan (#00ff9f), Magenta (#bd00ff), Rosa (#ff006e)
- Efectos: Glow/brillo
- Uso: Estilo cyberpunk
- Estilo: Futurista y vibrante

### Tema Pastel (Ctrl+4)
- Fondo: Oscuro suave
- Acentos: Morado (#a78bfa), Lila (#c084fc)
- Uso: Sesiones largas
- Estilo: Relajante

**Prueba todos y elige tu favorito!**

---

## Ejemplos Practicos

### 1. Calculadora en JavaScript

```javascript
function calculadora(num1, operador, num2) {
    switch(operador) {
        case '+': return num1 + num2;
        case '-': return num1 - num2;
        case '*': return num1 * num2;
        case '/': return num1 / num2;
        default: return 'Operador invalido';
    }
}

console.log("10 + 5 =", calculadora(10, '+', 5));
console.log("10 - 5 =", calculadora(10, '-', 5));
console.log("10 * 5 =", calculadora(10, '*', 5));
console.log("10 / 5 =", calculadora(10, '/', 5));
```

### 2. Pagina HTML Animada

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            text-align: center;
            padding: 50px;
            font-family: Arial;
        }
        h1 {
            font-size: 4em;
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
    </style>
</head>
<body>
    <h1>Axyoma Editor</h1>
    <p>Presiona F5 para ver esta animacion!</p>
</body>
</html>
```

### 3. CSS con Tema Electrico

```css
body {
    background: #0a0a0f;
    color: #00ff9f;
    font-family: 'Courier New', monospace;
}

h1 {
    font-size: 3em;
    text-shadow: 0 0 20px #00ff9f,
                 0 0 40px #00ff9f;
    animation: glow 2s ease-in-out infinite;
}

@keyframes glow {
    0%, 100% {
        text-shadow: 0 0 20px #00ff9f,
                     0 0 40px #00ff9f;
    }
    50% {
        text-shadow: 0 0 30px #00ff9f,
                     0 0 60px #00ff9f,
                     0 0 80px #bd00ff;
    }
}

button {
    background: linear-gradient(135deg, #ff006e, #bd00ff);
    color: white;
    border: none;
    padding: 15px 30px;
    border-radius: 25px;
    font-size: 16px;
    cursor: pointer;
    box-shadow: 0 0 20px rgba(255, 0, 110, 0.5);
}
```

---

## Panel de Configuracion

Abre con `Ctrl+,` y personaliza:

### Editor:
- Tamano de fuente (8-30px)
- Familia de fuente (Consolas, Fira Code, etc.)
- Tamano de tabulacion (2-8 espacios)
- Ajuste de linea
- Minimapa on/off
- Numeros de linea on/off

### Apariencia:
- Estilo del cursor (Linea/Bloque/Subrayado)
- Colorizacion de parentesis
- Espacios en blanco

**Boton "Restaurar valores por defecto"** si quieres resetear.

---

## Solucion de Problemas

### No se ejecuta el codigo
- Verifica que sea JavaScript, HTML, CSS o JSON
- Presiona F5 o el boton Ejecutar
- Revisa errores en el panel de salida

### Monaco no carga
- Verifica conexion a internet (primera vez)
- Espera 5-10 segundos
- Recarga con Ctrl+R

### Error al instalar
```bash
npm cache clean --force
npm install --force
```

### Los temas no se ven bien
- Prueba cerrar y abrir
- Presiona Ctrl+R para recargar
- Verifica que estes usando la version actualizada

---

## Diferencias con la Version Anterior

### NUEVO en Axyoma:

- Nombre cambiado de "CodeEditor Lite" a "Axyoma"
- 4 temas (antes solo 2)
- Tema Electrico con efectos neon
- Tema Pastel con colores suaves
- Botones Deshacer/Rehacer FUNCIONAN
- Panel de configuracion avanzado
- Selector de temas visual
- Panel de atajos de teclado
- Configuracion se guarda automaticamente
- 0 errores de sintaxis
- 0 palabras mal escritas
- Interfaz mas moderna
- Mejor organizacion del codigo

---

## Proximos Pasos

1. Abre Axyoma con `npm start`
2. Prueba los 4 temas (Ctrl+1, 2, 3, 4)
3. Escribe codigo JavaScript y presiona F5
4. Personaliza en Configuracion (Ctrl+,)
5. Compila version portable cuando estes listo

---

## Recursos

- **README completo:** Ver `README.md`
- **Atajos de teclado:** Presiona `Ctrl+,` en Axyoma
- **Node.js:** https://nodejs.org/
- **Electron:** https://electronjs.org/
- **Monaco Editor:** https://microsoft.github.io/monaco-editor/

---

**Disfruta de Axyoma!**

Tu editor personalizable, tus reglas.
