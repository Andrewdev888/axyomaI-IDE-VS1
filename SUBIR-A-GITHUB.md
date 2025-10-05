# 📤 Cómo Subir Axyoma IDE a GitHub

## 📋 Pasos para Publicar el Proyecto

### 1. Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `axyoma-ide` (o el que prefieras)
3. Descripción: `Editor de código personalizable con terminal integrada y múltiples temas`
4. **Público** (para que cualquiera lo pueda descargar)
5. **NO** marques "Add a README file" (ya lo tenemos)
6. Click en **"Create repository"**

---

### 2. Configurar Git Localmente

Abre PowerShell o CMD en la carpeta del proyecto y ejecuta:

```bash
# Ya inicializado: git init

# Configurar tu información (si no lo has hecho antes)
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

# Agregar todos los archivos
git add .

# Crear primer commit
git commit -m "Initial commit: Axyoma IDE v1.0.0"
```

---

### 3. Conectar con GitHub

Copia los comandos que GitHub te muestra y ejecuta:

```bash
# Agregar el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/axyoma-ide.git

# Cambiar a rama main
git branch -M main

# Subir el código
git push -u origin main
```

---

### 4. Verificar que Todo Esté Subido

1. Recarga la página de tu repositorio en GitHub
2. Deberías ver:
   - ✅ Logo de Axyoma en el README
   - ✅ Todos los archivos del proyecto
   - ✅ Carpeta `assets/` con los logos
   - ✅ Documentación completa

---

## 📦 Estructura del Proyecto en GitHub

```
axyoma-ide/
│
├── assets/                    # Logos e íconos
│   ├── axyoma-logo.png        # Logo principal (se ve en README)
│   ├── logo.png               # Logo para navbar del IDE
│   └── icon.ico               # Icono para ejecutable Windows
│
├── main.js                    # Proceso principal Electron
├── index.html                 # Interfaz del editor
├── renderer.js                # Lógica del editor
├── preload.js                 # Bridge de seguridad
├── styles.css                 # 4 temas + estilos
│
├── package.json               # Configuración y dependencias
├── .gitignore                 # Archivos a ignorar
│
├── Iniciar-Axyoma.bat         # Script de inicio Windows
├── Crear-Acceso-Directo.ps1   # Crear icono en escritorio
│
├── README.md                  # 📄 Página principal GitHub
├── INSTALACION.md             # 📄 Guía de instalación
├── COMO-USAR-EL-IDE.md        # 📄 Tutorial de uso
├── TERMINAL-FUNCIONAL.md      # 📄 Guía de terminal
└── SUBIR-A-GITHUB.md          # 📄 Este archivo
```

---

## 🎯 Para que Otros Descarguen tu IDE

Cuando alguien vaya a tu repositorio verá:

### En el README:
- ✅ **Logo de Axyoma** (grande y centrado)
- ✅ Badges (MIT License, Electron, Node.js)
- ✅ Características principales
- ✅ Instrucciones de instalación

### Para Descargar:
```bash
# Cualquier persona puede ejecutar:
git clone https://github.com/TU-USUARIO/axyoma-ide.git
cd axyoma-ide
npm install
npm start
```

### Para Crear Acceso Directo con Logo:
```bash
# En Windows:
1. Clic derecho en "Crear-Acceso-Directo.ps1"
2. "Ejecutar con PowerShell"
3. ¡Listo! Icono con logo en el escritorio
```

---

## 🔄 Actualizar el Repositorio

Cuando hagas cambios:

```bash
# Ver cambios
git status

# Agregar cambios
git add .

# Commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

---

## 🌟 Hacer el Proyecto Popular

### 1. Agregar Topics en GitHub

En la página del repositorio, click en ⚙️ Settings → Topics:
- `electron`
- `code-editor`
- `monaco-editor`
- `ide`
- `javascript`
- `terminal`
- `portable`

### 2. Crear Releases

Cuando compiles un `.exe`:

1. Ve a "Releases" en GitHub
2. Click en "Create a new release"
3. Tag: `v1.0.0`
4. Title: `Axyoma IDE v1.0.0`
5. Sube `Axyoma-Portable.exe`
6. Describe las características
7. Publish!

Así la gente puede descargar el `.exe` directamente sin compilar.

---

## ✅ Checklist Final

Antes de compartir el repositorio:

- [ ] Logo visible en README
- [ ] Todos los archivos subidos
- [ ] `.gitignore` configurado
- [ ] README.md completo
- [ ] INSTALACION.md con instrucciones claras
- [ ] Topics agregados
- [ ] Licencia MIT incluida
- [ ] El acceso directo funciona con el logo

---

## 📢 Compartir el Proyecto

Una vez todo esté listo:

```
¡Mira mi editor de código personalizable! 🚀

Axyoma IDE - Editor multiplataforma con:
✨ 4 temas hermosos
💻 Terminal integrada
⚡ Ejecución de código
🎨 Totalmente personalizable

GitHub: https://github.com/TU-USUARIO/axyoma-ide

#JavaScript #Electron #IDE #OpenSource
```

---

## 🎉 ¡Listo!

Tu IDE ahora está en GitHub y cualquiera puede:
1. Clonarlo
2. Instalarlo
3. Crear acceso directo con el logo
4. Usarlo completamente gratis

**¡Felicidades por tu proyecto open source! 🎊**
