# Como usar Monaco Editor sin conexion a Internet

Por defecto, el editor carga Monaco desde un CDN (requiere internet la primera vez). Si necesitas que funcione completamente offline, sigue estos pasos:

## Opcion 1: Descargar Monaco Editor

1. Ve a: https://github.com/microsoft/monaco-editor/releases
2. Descarga la ultima version (ej: `monaco-editor-0.45.0.zip`)
3. Extrae el contenido en `assets/monaco-editor/`

Tu estructura deberia verse asi:
```
code-editor-lite/
â”œâ”€â”€ assets/
â”‚   â””â”€â”€ monaco-editor/
â”‚       â”œâ”€â”€ min/
â”‚       â”‚   â””â”€â”€ vs/
â”‚       â””â”€â”€ ...
```

## Opcion 2: Modificar los archivos

### 1. Editar `index.html`

Reemplaza las lineas 8-9:
```html
<!-- Monaco Editor -->
<link rel="stylesheet" data-name="vs/editor/editor.main" href="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/editor/editor.main.min.css">
```

Por:
```html
<!-- Monaco Editor -->
<link rel="stylesheet" data-name="vs/editor/editor.main" href="assets/monaco-editor/min/vs/editor/editor.main.css">
```

Y reemplaza la linea 38:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/loader.min.js"></script>
```

Por:
```html
<script src="assets/monaco-editor/min/vs/loader.js"></script>
```

### 2. Editar `renderer.js`

Reemplaza las lineas 6-10:
```javascript
require.config({ 
    paths: { 
        'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' 
    } 
});
```

Por:
```javascript
require.config({ 
    paths: { 
        'vs': 'assets/monaco-editor/min/vs' 
    } 
});
```

## Verificar que funciona

1. Ejecuta `npm start`
2. Desconecta tu internet
3. Cierra la aplicacion y vuelve a abrirla
4. Si el editor se carga correctamente, esta funcionando offline

## Ventajas del modo offline

- No requiere internet para usar el editor
- Carga mas rapido
- Funciona en entornos sin conexion
- Mayor privacidad (no se hacen peticiones externas)

## Desventajas

- Aumenta el tamano del proyecto (~5-10 MB adicionales)
- Tienes que actualizar Monaco manualmente

## Notas

- Si usas la version online, Monaco se cachea automaticamente en el navegador despues de la primera carga
- La version portable compilada incluira Monaco en el ejecutable de todos modos
- Para la mayoria de usuarios, la version online es suficiente

---

**Recomendacion:** Usa la version online durante el desarrollo y cambia a offline solo si realmente lo necesitas.
