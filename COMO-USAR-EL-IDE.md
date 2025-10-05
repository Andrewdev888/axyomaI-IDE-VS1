# 🚀 Cómo Usar Axyoma IDE - Guía Completa

## 📍 Ubicación del IDE

Tu IDE está instalado en:
```
C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
```

---

## ⚡ Formas de Abrir el IDE

### Opción 1: Script de Inicio Rápido (RECOMENDADO) ⭐

1. Navega a la carpeta del IDE:
   ```
   C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
   ```

2. **Doble clic** en: `Iniciar-Axyoma.bat`

3. ¡El IDE se abre automáticamente!

### Opción 2: Crear Acceso Directo en el Escritorio

1. Navega a la carpeta del IDE

2. **Clic derecho** en: `Crear-Acceso-Directo.ps1`

3. Selecciona: **"Ejecutar con PowerShell"**

4. Se creará un acceso directo en tu **Escritorio**

5. Ahora puedes abrir el IDE con **doble clic** en el icono del escritorio

### Opción 3: Desde la Terminal

1. Abre PowerShell o CMD

2. Ejecuta:
   ```bash
   cd C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
   npm start
   ```

### Opción 4: Compilar Versión Ejecutable (Ver más abajo)

---

## 🎯 Uso Básico del IDE

### Crear un Nuevo Archivo

**Método 1: Con extensión**
1. Presiona `Ctrl+N`
2. Escribe: `index.html` (o cualquier nombre con extensión)
3. Presiona `Enter`
4. ¡El IDE detecta automáticamente HTML!

**Método 2: Desde el menú**
1. Clic en el botón 📝 (Nuevo archivo)
2. Escribe el nombre con extensión
3. Presiona `Enter`

### Ejecutar Código

**HTML/CSS/JavaScript:**
1. Escribe tu código
2. Presiona `F5` o haz clic en **▶ Ejecutar**
3. Ve la vista previa en el panel de salida

**Ejemplo:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { background: linear-gradient(135deg, #667eea, #764ba2); }
        h1 { color: white; text-align: center; padding: 50px; }
    </style>
</head>
<body>
    <h1>¡Hola desde Axyoma!</h1>
</body>
</html>
```

### Usar la Terminal Integrada

1. Presiona `Ctrl+J`
2. Escribe un comando: `dir` o `git status`
3. Presiona `Enter`
4. Ve la salida

### Cambiar de Tema

**4 Temas disponibles:**
- `Ctrl+1` - Tema Oscuro
- `Ctrl+2` - Tema Claro
- `Ctrl+3` - Tema Eléctrico
- `Ctrl+4` - Tema Pastel

### Guardar Archivos

1. Presiona `Ctrl+S` (Guardar)
2. O `Ctrl+Shift+S` (Guardar como)
3. Selecciona la ubicación
4. ¡Listo!

---

## ⌨️ Atajos de Teclado Esenciales

| Atajo | Acción |
|-------|--------|
| `Ctrl+N` | Nuevo archivo |
| `Ctrl+O` | Abrir archivo |
| `Ctrl+S` | Guardar |
| `F5` | Ejecutar código |
| `Ctrl+J` | Terminal |
| `Ctrl+\`` | Panel de salida |
| `Ctrl+,` | Configuración |
| `Ctrl+Z` | Deshacer |
| `Ctrl+Shift+Z` | Rehacer |
| `Ctrl+F` | Buscar |
| `Esc` | Cerrar paneles |

---

## 🔨 Compilar Versión Ejecutable

Para crear un archivo `.exe` que no requiera terminal:

### Paso 1: Instalar dependencias (si no están instaladas)

```bash
cd C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
npm install
```

### Paso 2: Compilar para Windows

```bash
npm run build:win
```

**Tiempo estimado:** 5-10 minutos

### Paso 3: Ubicar el ejecutable

El archivo estará en:
```
C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite\dist\Axyoma-Portable.exe
```

### Paso 4: Usar el ejecutable

1. Copia `Axyoma-Portable.exe` a donde quieras
2. Doble clic para abrir
3. ¡No necesita instalación ni terminal!

---

## 📁 Estructura de Archivos del IDE

```
code-editor-lite/
│
├── Iniciar-Axyoma.bat          ⭐ Script para abrir el IDE
├── Crear-Acceso-Directo.ps1    ⭐ Crear icono en escritorio
│
├── main.js                      Proceso principal de Electron
├── index.html                   Interfaz del editor
├── renderer.js                  Lógica del editor
├── preload.js                   Bridge de seguridad
├── styles.css                   Estilos (4 temas)
├── package.json                 Configuración
│
├── ejemplo-test.html            📄 Archivo de prueba
├── README.md                    📚 Documentación general
├── NUEVAS-FUNCIONALIDADES.md    📚 Funciones recientes
├── TERMINAL-FUNCIONAL.md        📚 Guía de terminal
└── COMO-USAR-EL-IDE.md          📚 Este archivo
```

---

## 🎓 Tutoriales Paso a Paso

### Tutorial 1: Mi Primera Página Web

```
1. Abre el IDE: Doble clic en "Iniciar-Axyoma.bat"
2. Espera a que cargue (unos segundos)
3. Presiona: Ctrl+N
4. Escribe: "mi-pagina.html"
5. Presiona: Enter
6. Escribe este código:

<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background: linear-gradient(135deg, #667eea, #764ba2);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            font-family: Arial;
        }
        .card {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            text-align: center;
        }
        h1 { color: #667eea; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Mi Primera Página</h1>
        <p>Hecha con Axyoma IDE ✨</p>
    </div>
</body>
</html>

7. Presiona: F5
8. ¡Ve tu página en el panel de salida!
```

### Tutorial 2: Usar Git desde la Terminal

```
1. Abre el IDE
2. Presiona: Ctrl+J (abre terminal)
3. Escribe: git init
4. Presiona: Enter
5. Escribe: git add .
6. Presiona: Enter
7. Escribe: git commit -m "mi primer commit"
8. Presiona: Enter
9. ¡Tu código está en Git!
```

### Tutorial 3: Cambiar Temas

```
1. Presiona: Ctrl+1 (Tema Oscuro)
2. Presiona: Ctrl+2 (Tema Claro)
3. Presiona: Ctrl+3 (Tema Eléctrico - neon)
4. Presiona: Ctrl+4 (Tema Pastel)
5. O usa el botón 🌙 en la barra superior
6. ¡Elige tu favorito!
```

---

## 🐛 Solución de Problemas

### El IDE no abre

**Problema:** Doble clic en el .bat y no pasa nada

**Solución:**
1. Abre PowerShell
2. Ejecuta:
   ```bash
   cd C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite
   npm install
   npm start
   ```

### Error "npm no se reconoce"

**Problema:** No tienes Node.js instalado

**Solución:**
1. Descarga Node.js: https://nodejs.org/
2. Instala la versión LTS (recomendada)
3. Reinicia tu PC
4. Intenta de nuevo

### El acceso directo no funciona

**Problema:** PowerShell no permite ejecutar scripts

**Solución:**
1. Abre PowerShell como Administrador
2. Ejecuta:
   ```powershell
   Set-ExecutionPolicy RemoteSigned
   ```
3. Confirma con "S" (Sí)
4. Intenta crear el acceso directo nuevamente

### La terminal no funciona

**Problema:** No aparece nada al ejecutar comandos

**Solución:**
1. Verifica que estés presionando Enter después del comando
2. Intenta con comandos simples: `echo Hola`
3. Reinicia la terminal con el botón 🔄

---

## 💡 Tips y Trucos

### Tip 1: Abrir archivos de ejemplo
```
1. Presiona: Ctrl+O
2. Busca: ejemplo-test.html
3. Abre el archivo
4. Presiona: F5
5. Ve un ejemplo completo funcionando
```

### Tip 2: Usar plantillas rápidas
```
Cuando crees un archivo, haz clic en los chips:
- "index.html" → Página web
- "script.js" → JavaScript
- "styles.css" → Estilos
- "app.py" → Python
- "Main.java" → Java
```

### Tip 3: Personalizar el editor
```
1. Presiona: Ctrl+,
2. Cambia:
   - Tamaño de fuente
   - Familia de fuente
   - Tabulación
   - Minimapa
3. Haz clic en "Aplicar cambios"
4. ¡Tu configuración se guarda automáticamente!
```

### Tip 4: Navegar rápido
```
- Ctrl+N → Nuevo archivo
- Ctrl+O → Abrir
- Ctrl+S → Guardar
- F5 → Ejecutar
- Ctrl+J → Terminal
- Esc → Cerrar todo
```

---

## 🎯 Casos de Uso Comunes

### Caso 1: Desarrollo Web Frontend

```
1. Ctrl+N → "index.html"
2. Escribe tu HTML con CSS
3. F5 → Vista previa
4. Ajusta el código
5. F5 → Actualiza vista
6. Ctrl+S → Guarda
```

### Caso 2: Script Python

```
1. Ctrl+N → "script.py"
2. Escribe tu código Python
3. Ctrl+J → Abre terminal
4. Escribe: python script.py
5. Enter → Ve la salida
```

### Caso 3: Proyecto con Git

```
1. Crea tus archivos
2. Ctrl+J → Terminal
3. git init
4. git add .
5. git commit -m "inicial"
6. git remote add origin [url]
7. git push -u origin main
```

---

## 📊 Comparación de Métodos de Inicio

| Método | Ventajas | Desventajas |
|--------|----------|-------------|
| **Script .bat** | ✅ Rápido<br>✅ Fácil | ⚠️ Muestra terminal |
| **Acceso directo** | ✅ Icono en escritorio<br>✅ Un clic | ⚠️ Requiere crear primero |
| **Terminal manual** | ✅ Control total | ❌ Muchos pasos |
| **Ejecutable .exe** | ✅ No requiere nada<br>✅ Portable | ⚠️ Compilación lenta |

---

## 🎁 Recursos Adicionales

### Archivos de Documentación:

1. **README.md** - Características generales
2. **NUEVAS-FUNCIONALIDADES.md** - Qué hay de nuevo
3. **TERMINAL-FUNCIONAL.md** - Guía de la terminal
4. **CAMBIOS-REALIZADOS.md** - Historial de cambios
5. **COMO-USAR-EL-IDE.md** - Este archivo

### Comunidad:

- GitHub: [Reportar problemas o sugerencias]
- Documentación online: [Más tutoriales]

---

## ✅ Checklist de Inicio

- [ ] Node.js instalado
- [ ] Ejecutar `npm install` (primera vez)
- [ ] Probar con `Iniciar-Axyoma.bat`
- [ ] Crear acceso directo en escritorio
- [ ] Probar crear archivo HTML
- [ ] Probar ejecutar con F5
- [ ] Probar terminal con Ctrl+J
- [ ] Cambiar tema con Ctrl+1/2/3/4
- [ ] Guardar configuración personalizada

---

## 🚀 Inicio Rápido (Para Impacientes)

```bash
# 1. Navegar a la carpeta
cd C:\Users\pazed\AppData\Local\AnthropicClaude\app-0.13.37\projects\code-editor-lite

# 2. Abrir
Doble clic en: Iniciar-Axyoma.bat

# 3. Usar
Ctrl+N → "test.html" → Enter → Escribe código → F5

# ¡Listo!
```

---

## 📞 Ayuda

Si tienes problemas:

1. Lee esta guía completa
2. Revisa la sección "Solución de Problemas"
3. Consulta los otros archivos .md
4. Verifica que Node.js esté instalado
5. Intenta reinstalar dependencias: `npm install`

---

## 🎉 ¡Disfruta Axyoma IDE!

Ahora tienes todo lo necesario para:
- ✅ Abrir el IDE fácilmente
- ✅ Crear archivos con extensiones
- ✅ Ejecutar código HTML/CSS/JS
- ✅ Usar la terminal integrada
- ✅ Personalizar tu experiencia
- ✅ Trabajar con Git
- ✅ Desarrollar proyectos completos

**¡Feliz programación! 💻✨**

---

**Versión:** 1.2.0
**Fecha:** 2025-10-05
**Desarrollado por:** Axyoma Team
