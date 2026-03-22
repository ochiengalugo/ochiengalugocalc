// Data Storage
let historyLog = [];
let selectedOp = null;
let selectedSymbol = '';

// Core Operations
const operations = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => b === 0 ? "DIV/0 ERR" : a / b
};

// UI Selection Logic
function setOp(opName, symbol) {
    selectedOp = opName;
    selectedSymbol = symbol;
    document.getElementById('op-indicator').innerText = `Mode: ${opName}`;
}

// Main Execution
function performCalc() {
    const v1 = parseFloat(document.getElementById('num1').value);
    const v2 = parseFloat(document.getElementById('num2').value);

    if (!selectedOp || isNaN(v1) || isNaN(v2)) {
        alert("Enter values and select an operation (+, -, etc.)");
        return;
    }

    const result = operations[selectedOp](v1, v2);
    document.getElementById('result-display').innerText = result;

    // Create the History Object
    const entry = {
        operands: [v1, v2],
        operator: selectedSymbol,
        result: result
    };

    historyLog.push(entry);
    updateHistoryUI();
}

function updateHistoryUI() {
    const list = document.getElementById('history-list');
    list.innerHTML = ''; // Reset view

    historyLog.forEach((item) => {
        const li = document.createElement('li');
        li.innerText = `${item.operands[0]} ${item.operator} ${item.operands[1]} = ${item.result}`;
        list.prepend(li); // Newest on top
    });
}

function resetApp() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('result-display').innerText = '0';
    document.getElementById('op-indicator').innerText = 'Select Operation';
    selectedOp = null;
}