const headerElem = document.getElementById('header');
const headerTargetText = 'Emil Mehri';
const modeButton = document.getElementById('modeButton');

const darkMode = {
    bgcolor: '#121113',
    bglight: 'rgba(35, 32, 37, 0.94)',
    text: '#F7F7F2',
    hover: '#413333',
    glow: '#ffffff',
    glowRgb: '255, 255, 255',
    cardBg: 'linear-gradient(145deg, rgba(35, 35, 38, 0.98), rgba(18, 18, 20, 0.98) 52%, rgba(29, 29, 32, 0.98))'
};

const lightMode = {
    bgcolor: '#e9e5ee',
    bglight: 'rgba(248, 245, 252, 0.96)',
    text: '#21192b',
    hover: '#e3d9ef',
    glow: '#352b40',
    glowRgb: '53, 43, 64',
    cardBg: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(238, 233, 245, 0.98) 52%, rgba(250, 247, 252, 0.98))'
};

let isLightMode = false;
let vantaNet = null;

if (window.VANTA && window.VANTA.NET) {
    vantaNet = window.VANTA.NET({
        backgroundAlpha: 0,
        el: '#net',
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: darkMode.text,
        backgroundColor: darkMode.bgcolor
    });
}

function juggleHeaderText() {
    if (!headerElem) return;

    let headerIndex = 0;
    const interval = setInterval(() => {
        headerElem.textContent = headerTargetText.substring(0, headerIndex) + '_';
        headerIndex += 1;

        if (headerIndex > headerTargetText.length) {
            clearInterval(interval);
            headerElem.textContent = headerTargetText;
        }
    }, 130);
}

function switchMode() {
    isLightMode = !isLightMode;
    const theme = isLightMode ? lightMode : darkMode;
    const root = document.documentElement;

    root.style.setProperty('--bgcolor', theme.bgcolor);
    root.style.setProperty('--bglight', theme.bglight);
    root.style.setProperty('--text', theme.text);
    root.style.setProperty('--hover', theme.hover);
    root.style.setProperty('--glow', theme.glow);
    root.style.setProperty('--glow-rgb', theme.glowRgb);
    root.style.setProperty('--card-bg', theme.cardBg);
    root.style.setProperty('--surface', isLightMode
        ? 'rgba(33, 25, 43, 0.055)'
        : 'rgba(255, 255, 255, 0.055)');
    root.style.setProperty('--avatar-border', theme.bglight);
    document.body.dataset.theme = isLightMode ? 'light' : 'dark';
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme.bgcolor);
    root.style.setProperty('--muted', isLightMode
        ? 'rgba(33, 25, 43, 0.65)'
        : 'rgba(247, 247, 242, 0.62)');

    if (vantaNet) {
        vantaNet.setOptions({
            color: theme.glow,
            backgroundColor: theme.bgcolor
        });
    }

    if (modeButton) {
        modeButton.innerHTML = isLightMode
            ? '<i class="fa fa-sun-o" aria-hidden="true"></i>'
            : '<i class="fa fa-moon-o" aria-hidden="true"></i>';
        modeButton.setAttribute(
            'aria-label',
            isLightMode ? 'Switch to dark theme' : 'Switch to light theme'
        );
    }
}

juggleHeaderText();

