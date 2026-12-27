const headerElem = document.getElementById('header');
const headerTargetText = 'Emil Mehri';
const modeButton = document.getElementById('modeButton');

const darkMode = {
    bgcolor: '#121113',
    bglight: 'rgba(35, 32, 37, 0.94)',
    text: '#F7F7F2',
    hover: '#413333',
    glow: '#ffffff',
    glowRgb: '255, 255, 255'
};

const lightMode = {
    bgcolor: '#e9e5ee',
    bglight: 'rgba(248, 245, 252, 0.96)',
    text: '#21192b',
    hover: '#e3d9ef',
    glow: '#352b40',
    glowRgb: '53, 43, 64'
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
    root.style.setProperty('--muted', isLightMode
        ? 'rgba(33, 25, 43, 0.65)'
        : 'rgba(247, 247, 242, 0.62)');

    if (vantaNet) {
        vantaNet.setOptions({
            color: theme.text,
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

