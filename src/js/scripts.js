// Configuración de temas
const html = document.documentElement;
const themeToggleSwitch = document.querySelector('#checkNativeSwitch');
const icon = document.querySelector('.form-check-label');

const themes = {
    dark: { icon: 'light.png', toggle: 'light' },
    light: { icon: 'dark.png', toggle: 'dark' }
};



// Función simplificada para aplicar tema
const applyTheme = (theme) => {
    localStorage.setItem('theme', theme);
    html.setAttribute('data-bs-theme', theme);
    icon.innerHTML = `<img class="theme-icon" src="src/img/${themes[theme].icon}" alt="${theme} icon"/>`;
};
// Inicializar tema (por defecto 'dark' si no existe)
const currentTheme = localStorage.getItem('theme') || 'dark';
applyTheme(currentTheme);



// Toggle del tema
themeToggleSwitch.addEventListener('click', () => {
    const currentTheme = localStorage.getItem('theme');
    applyTheme(themes[currentTheme].toggle);
});


// Footer
const year = new Date().getFullYear();
document.querySelector('span#year').innerHTML = year;
