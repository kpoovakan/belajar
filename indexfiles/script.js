"use strict";

// check for dark mode
const isDarkMode = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
if (isDarkMode) {
    const root = document.documentElement;
    root.style.setProperty("--colorForeground", "var(--putih)");
    root.style.setProperty("--colorBackground", "var(--merah)");
}

function lesson(number) {
    window.location.href = `lesson/${String(number)}.html`;
}