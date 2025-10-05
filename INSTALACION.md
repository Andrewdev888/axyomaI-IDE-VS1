# 🚀 Instalación de Axyoma IDE

## 📋 Requisitos Previos

- **Node.js** v18 o superior ([Descargar aquí](https://nodejs.org/))
- **Windows 10/11**, **macOS**, o **Linux**
- **Git** (opcional, para clonar el repositorio)

---

## 💾 Opción 1: Descargar desde GitHub

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/axyoma-ide.git
cd axyoma-ide
```

O descarga el ZIP desde GitHub y extráelo.

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Iniciar el IDE

```bash
npm start
```

---

## 🪟 Crear Acceso Directo (Windows)

### Opción A: Script automático

1. Ve a la carpeta del proyecto
2. **Clic derecho** en `Crear-Acceso-Directo.ps1`
3. Selecciona **"Ejecutar con PowerShell"**
4. Se creará un acceso directo en tu **Escritorio** con el logo de Axyoma

### Opción B: Script simple

1. **Doble clic** en `Iniciar-Axyoma.bat`
2. El IDE se abrirá automáticamente

---

## 🍎 macOS / 🐧 Linux

### Crear alias (opcional)

```bash
# Agregar al ~/.bashrc o ~/.zshrc
alias axyoma="cd /ruta/al/proyecto && npm start"
```

Luego solo escribe `axyoma` en la terminal para abrir el IDE.

---

## 🎯 Uso Rápido

Una vez instalado:

```bash
# Abrir el IDE
npm start

# Compilar ejecutable portable (Windows)
npm run build:win

# Compilar para macOS
npm run build:mac

# Compilar para Linux
npm run build:linux
```

---

## 📦 Compilar Ejecutable Portable

Si quieres crear un archivo `.exe` que no requiera instalación:

### Windows:

```bash
npm run build:win
```

El archivo estará en: `dist/Axyoma-Portable.exe`

### macOS:

```bash
npm run build:mac
```

### Linux:

```bash
npm run build:linux
```

---

## 🐛 Solución de Problemas

### Error: "npm no se reconoce como comando"

**Solución:** Instala Node.js desde https://nodejs.org/

### Error: "PowerShell no permite ejecutar scripts"

**Solución:** Abre PowerShell como Administrador y ejecuta:

```powershell
Set-ExecutionPolicy RemoteSigned
```

### El IDE no abre

**Solución:** Verifica que instalaste las dependencias:

```bash
npm install
```

### Error de compilación

**Solución:** Ejecuta el script de compilación como Administrador:

```bash
# Clic derecho en Compilar-Axyoma.bat
# Selecciona "Ejecutar como administrador"
```

---

## 📚 Documentación Adicional

- **README.md** - Características generales del IDE
- **COMO-USAR-EL-IDE.md** - Guía completa de uso
- **TERMINAL-FUNCIONAL.md** - Guía de la terminal integrada
- **NUEVAS-FUNCIONALIDADES.md** - Últimas características

---

## 🎨 Personalización

El logo del IDE se encuentra en:
- `assets/logo.png` - Logo para el navbar
- `assets/icon.ico` - Icono para ejecutables Windows
- `assets/axyoma-logo.png` - Logo original

---

## 🤝 Contribuir

1. Fork este repositorio
2. Crea una rama: `git checkout -b feature/nueva-caracteristica`
3. Commit tus cambios: `git commit -m 'Agregar nueva característica'`
4. Push a la rama: `git push origin feature/nueva-caracteristica`
5. Abre un Pull Request

---

## 📞 Soporte

Si tienes problemas:

1. Lee esta guía completa
2. Revisa la sección "Solución de Problemas"
3. Consulta los archivos de documentación
4. Abre un Issue en GitHub

---

## ✨ ¡Disfruta Axyoma IDE!

**Versión:** 1.0.0
**Desarrollado por:** Axyoma Team
**Licencia:** MIT
