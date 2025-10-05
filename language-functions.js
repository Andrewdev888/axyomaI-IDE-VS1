// Agregar despues de la linea que dice: document.getElementById('closeShortcuts').addEventListener('click', hideShortcuts);

// ===== SELECTOR DE LENGUAJE =====
document.getElementById('languageBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('languageMenu');
    menu.classList.toggle('active');
});

// Cerrar menu de lenguaje al hacer clic fuera
document.addEventListener('click', (e) => {
    const languageSelector = document.querySelector('.language-selector');
    const menu = document.getElementById('languageMenu');
    
    if (languageSelector && !languageSelector.contains(e.target)) {
        menu.classList.remove('active');
    }
});

// Opciones de lenguaje
document.querySelectorAll('.language-option').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        changeLanguage(lang);
        document.getElementById('languageMenu').classList.remove('active');
    });
});

function changeLanguage(language) {
    currentLanguage = language;
    
    if (editor) {
        monaco.editor.setModelLanguage(editor.getModel(), language);
    }
    
    // Actualizar UI
    document.getElementById('language').textContent = getLanguageDisplayName(language);
    
    // Actualizar selector activo
    document.querySelectorAll('.language-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.lang === language) {
            opt.classList.add('active');
        }
    });
    
    editor.focus();
}
