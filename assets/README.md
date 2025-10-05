# Iconos para CodeEditor Lite

Esta carpeta debe contener los iconos de la aplicacion para diferentes plataformas.

## Archivos necesarios

Para que la aplicacion tenga iconos personalizados, necesitas crear:

1. **icon.ico** - Para Windows (256x256 o 512x512)
2. **icon.png** - Para Linux (512x512)
3. **icon.icns** - Para macOS

## Como crear los iconos

### Opcion 1: Herramientas online (Facil)

1. Crea o encuentra una imagen PNG de 512x512 pixeles
2. Ve a https://converticon.com/ o https://icoconvert.com/
3. Sube tu imagen
4. Descarga los formatos .ico, .png e .icns
5. Colocalos en esta carpeta

### Opcion 2: Herramientas de escritorio

#### Windows
- Usa **IcoFX** (https://icofx.ro/)
- O **GIMP** con plugin ICO

#### macOS
- Usa **Image2icon** (gratis en App Store)
- O el comando `iconutil` incluido en macOS

#### Linux
- Usa **GIMP** o **Inkscape**
- Para .icns puedes usar `png2icns` o herramientas online

## Tamanos recomendados

### Para icon.png (Linux)
- 512x512 pixeles
- Formato PNG con transparencia
- Fondo transparente recomendado

### Para icon.ico (Windows)
Debe contener multiples tamanos:
- 16x16
- 32x32
- 48x48
- 64x64
- 128x128
- 256x256

### Para icon.icns (macOS)
Debe contener multiples tamanos:
- 16x16
- 32x32
- 64x64
- 128x128
- 256x256
- 512x512
- 1024x1024

## Consejos de diseno

1. **Simplicidad:** Los iconos pequenos deben ser simples y claros
2. **Contraste:** Usa colores que contrasten bien
3. **Fondo transparente:** Mejor para integracion con el sistema
4. **Coherencia:** Usa el mismo diseno en todas las plataformas
5. **Identidad:** Que represente un editor de codigo (ej: <>, {}, etc.)

## Ejemplo de icono simple

Un icono de editor de codigo podria incluir:
- Simbolos: <> { } [] <!--  -->
- Colores: Azul/Verde (tipicos de desarrollo)
- Estilo: Minimalista, plano, moderno

## Iconos temporales

Si no tienes iconos todavia, la aplicacion funcionara de todos modos. Electron usara el icono predeterminado del sistema.

## Recursos gratuitos

- **Icones:** https://icons8.com/ (gratis con atribucion)
- **Flaticon:** https://flaticon.com/ (gratis con atribucion)
- **Material Design Icons:** https://materialdesignicons.com/ (gratis)

## Verificar que funcionan

Despues de agregar los iconos:
1. Compila la aplicacion: `npm run build:win`
2. El ejecutable deberia mostrar tu icono personalizado
3. En Windows, revisa las propiedades del .exe para ver el icono

---

**Nota:** Los iconos solo se veran en las versiones compiladas, no en modo desarrollo (`npm start`).
