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

// Equation Solver Tabs & Logic
function switchTab(type) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('linear-box').style.display = 'none';
    document.getElementById('quad-box').style.display = 'none';
    document.getElementById('solver-result').innerText = "Result will appear here...";

    if (type === 'linear') {
        event.target.classList.add('active');
        document.getElementById('linear-box').style.display = 'block';
    } else {
        event.target.classList.add('active');
        document.getElementById('quad-box').style.display = 'block';
    }
}

function solveLinear() {
    let a = parseFloat(document.getElementById('lin-a').value);
    let b = parseFloat(document.getElementById('lin-a').value); // wait, let's fix b
    // Correction:
    // ax + b = 0 => x = -b / a
}

// Let's rewrite solveLinear properly
function solveLinear() {
    let a = parseFloat(document.getElementById('lin-a').value);
    let b = parseFloat(document.getElementById('lin-b').value);
    let resultDiv = document.getElementById('solver-result');

    if (isNaN(a) || isNaN(b)) { resultDiv.innerText = "Error: Input values"; return; }
    if (a === 0) {
        resultDiv.innerText = b === 0 ? "Infinite solutions" : "No solution";
        return;
    }

    let x = -b / a;
    resultDiv.innerText = `x = ${parseFloat(x.toFixed(4))}`;
}

function solveQuadratic() {
    let a = parseFloat(document.getElementById('quad-a').value);
    let b = parseFloat(document.getElementById('quad-b').value);
    let c = parseFloat(document.getElementById('quad-c').value);
    let resultDiv = document.getElementById('solver-result');

    if (isNaN(a) || isNaN(b) || isNaN(c)) { resultDiv.innerText = "Error: Input values"; return; }
    if (a === 0) {
        resultDiv.innerText = "Not quadratic (a=0)";
        return;
    }

    let discriminant = b * b - 4 * a * c;
    if (discriminant < 0) {
        resultDiv.innerText = "Roots are complex.";
    } else if (discriminant === 0) {
        let x = -b / (2 * a);
        resultDiv.innerText = `x = ${parseFloat(x.toFixed(4))}`;
    } else {
        let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        resultDiv.innerText = `x1 = ${parseFloat(x1.toFixed(4))}, x2 = ${parseFloat(x2.toFixed(4))}`;
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9 || e.key === '.') appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});
