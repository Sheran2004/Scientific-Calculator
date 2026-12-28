const display = document.getElementById('display');
const historyDisplay = document.getElementById('history');
const memIndicator = document.getElementById('mem-indicator');
const modeBtn = document.getElementById('mode-btn');

let memory = 0;
let isDegree = true;

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
    historyDisplay.innerText = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function toggleDeg() {
    isDegree = !isDegree;
    modeBtn.innerText = isDegree ? "DEG" : "RAD";
}

function scientific(func) {
    let val = parseFloat(display.value);
    if (isNaN(val)) return;

    let result;
    if (func === 'sin') result = Math.sin(isDegree ? val * Math.PI / 180 : val);
    else if (func === 'cos') result = Math.cos(isDegree ? val * Math.PI / 180 : val);
    else if (func === 'tan') result = Math.tan(isDegree ? val * Math.PI / 180 : val);
    else if (func === 'log') result = Math.log10(val);
    else if (func === 'ln') result = Math.log(val);
    else if (func === 'sqrt') result = Math.sqrt(val);

    display.value = parseFloat(result.toFixed(8));
    historyDisplay.innerText = `${func}(${val})`;
}

function memAdd() { memory += parseFloat(display.value) || 0; updateMemInd(); }
function memSub() { memory -= parseFloat(display.value) || 0; updateMemInd(); }
function memRecall() { display.value = memory; }
function memClear() { memory = 0; updateMemInd(); }

function updateMemInd() {
    memIndicator.innerText = memory !== 0 ? "M: " + memory : "";
}

function calculate() {
    try {
        let expression = display.value;
        if (!expression) return;

        historyDisplay.innerText = expression + " =";

        // Final evaluation handling
        // Replace user friendly symbols with JS equivalents
        let processedExpression = expression
            .replace(/÷/g, '/')
            .replace(/×/g, '*')
            .replace(/−/g, '-')
            .replace(/π/g, 'Math.PI');

        let result = new Function('return ' + processedExpression)();

        if (result === undefined || isNaN(result)) throw new Error();

        display.value = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
    } catch (e) {
        display.value = "Error";
        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9 || e.key === '.') appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});
