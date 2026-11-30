// ==========================================================
// Level 2 - Task 4: Interactive Button JavaScript
// Cognifyz Front-End Development Internship Program
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const body = document.getElementById("page-body");
    const btnChange = document.getElementById("btn-change-color");
    const btnReset = document.getElementById("btn-reset-color");
    const btnCopy = document.getElementById("btn-copy");
    const colorCode = document.getElementById("color-code");
    const colorPreview = document.getElementById("color-preview");
    const copyStatus = document.getElementById("copy-status");
    const clickCounter = document.getElementById("click-counter");
    const presetChips = document.querySelectorAll(".chip");

    const DEFAULT_COLOR = "#4f46e5";
    let switchCount = 0;

    /**
     * Generates a random attractive hex color
     */
    function getRandomHexColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    /**
     * Applies a new color to the page body and updates indicators
     * @param {string} newColor 
     */
    function applyColor(newColor) {
        body.style.backgroundColor = newColor;
        colorCode.textContent = newColor.toLowerCase();
        colorPreview.style.backgroundColor = newColor;
        
        switchCount++;
        clickCounter.textContent = switchCount;
    }

    // 1. Change Background Color on Main Button Click
    btnChange.addEventListener("click", () => {
        const randomColor = getRandomHexColor();
        applyColor(randomColor);
    });

    // 2. Reset Background Color to Default
    btnReset.addEventListener("click", () => {
        body.style.backgroundColor = DEFAULT_COLOR;
        colorCode.textContent = DEFAULT_COLOR;
        colorPreview.style.backgroundColor = DEFAULT_COLOR;
    });

    // 3. Preset Theme Chips Click Handling
    presetChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const pickedColor = chip.getAttribute("data-color");
            if (pickedColor) {
                applyColor(pickedColor);
            }
        });
    });

    // 4. Copy Hex Code to Clipboard
    btnCopy.addEventListener("click", () => {
        const currentHex = colorCode.textContent;
        navigator.clipboard.writeText(currentHex).then(() => {
            copyStatus.textContent = `Copied ${currentHex} to clipboard!`;
            setTimeout(() => {
                copyStatus.textContent = "";
            }, 2500);
        }).catch(() => {
            copyStatus.textContent = "Unable to copy.";
        });
    });
});
