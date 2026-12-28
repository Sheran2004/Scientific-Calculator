const display = document.getElementById('display');
const historyDisplay = document.getElementById('history');
const memIndicator = document.getElementById('mem-indicator');
const modeBtn = document.getElementById('mode-btn');

let memory = 0;
let isDegree = true;

function appendToDisplay(input) { display.value += input; }
function clearDisplay() { display.value = ""; historyDisplay.innerText = ""; }
function deleteLast() { display.value = display.value.slice(0, -1); }
function toggleDeg() { isDegree = !isDegree; modeBtn.innerText = isDegree ? "DEG" : "RAD"; }

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

function scientific(func) {
    let val = parseFloat(display.value);
    if (isNaN(val)) return;

    let res;
    switch(func) {
        case 'sin': res = Math.sin(isDegree ? val * Math.PI / 180 : val); break;
        case 'cos': res = Math.cos(isDegree ? val * Math.PI / 180 : val); break;
        case 'tan': res = Math.tan(isDegree ? val * Math.PI / 180 : val); break;
        case 'log': res = Math.log10(val); break;
        case 'ln': res = Math.log(val); break;
        case 'sqrt': res = Math.sqrt(val); break;
        case 'fact': res = factorial(val); break;
        case 'exp': res = Math.exp(val); break;
        case 'pow': appendToDisplay('**'); return;
    }
    display.value = Number.isInteger(res) ? res : parseFloat(res.toFixed(8));
    historyDisplay.innerText = `${func}(${val})`;
}

function convert(type) {
    let val = parseFloat(display.value);
    if (isNaN(val)) return;
    let res = (type === 'deg2rad') ? val * (Math.PI / 180) : val * (180 / Math.PI);
    display.value = parseFloat(res.toFixed(8));
}

function memAdd() { memory += parseFloat(display.value) || 0; updateMemInd(); }
function memSub() { memory -= parseFloat(display.value) || 0; updateMemInd(); }
function memRecall() { display.value = memory; }
function memClear() { memory = 0; updateMemInd(); }
function updateMemInd() { memIndicator.innerText = memory !== 0 ? "M: " + memory : ""; }

function calculate() {
    try {
        let exp = display.value.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-').replace(/π/g, 'Math.PI');
        let res = new Function('return ' + exp)();
        display.value = Number.isInteger(res) ? res : parseFloat(res.toFixed(8));
        historyDisplay.innerText = exp + " =";
    } catch (e) { display.value = "Error"; setTimeout(clearDisplay, 1500); }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9 || e.key === '.') appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});
