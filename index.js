
function convertBinary(binary) {
    const decimal = parseInt(binary, 2);
    document.getElementById('decimal').value = isNaN(decimal) ? '' : decimal;
    document.getElementById('hexadecimal').value = isNaN(decimal) ? '' : decimal.toString(16);
    document.getElementById('octal').value = isNaN(decimal) ? '' : decimal.toString(8);
    showBinarySteps(binary);
    showDecimalSteps(decimal.toString());
    showHexadecimalSteps(decimal.toString(16));
    showOctalSteps(decimal.toString(8));
}

function convertDecimal(decimal) {
    const binary = parseInt(decimal).toString(2);
    document.getElementById('binary').value = isNaN(binary) ? '' : binary;
    document.getElementById('hexadecimal').value = isNaN(decimal) ? '' : parseInt(decimal).toString(16);
    document.getElementById('octal').value = isNaN(decimal) ? '' : parseInt(decimal).toString(8);
    showBinarySteps(binary);
    showDecimalSteps(decimal);
    showHexadecimalSteps(parseInt(decimal).toString(16));
    showOctalSteps(parseInt(decimal).toString(8));
}

function convertHexadecimal(hexadecimal) {
    const decimal = parseInt(hexadecimal, 16);
    document.getElementById('binary').value = isNaN(decimal) ? '' : decimal.toString(2);
    document.getElementById('decimal').value = isNaN(decimal) ? '' : decimal;
    document.getElementById('octal').value = isNaN(decimal) ? '' : decimal.toString(8);
    showBinarySteps(decimal.toString(2));
    showDecimalSteps(decimal.toString());
    showHexadecimalSteps(hexadecimal);
    showOctalSteps(decimal.toString(8));
}

function convertOctal(octal) {
    const decimal = parseInt(octal, 8);
    document.getElementById('binary').value = isNaN(decimal) ? '' : decimal.toString(2);
    document.getElementById('decimal').value = isNaN(decimal) ? '' : decimal;
    document.getElementById('hexadecimal').value = isNaN(decimal) ? '' : decimal.toString(16);
    showBinarySteps(decimal.toString(2));
    showDecimalSteps(decimal.toString());
    showHexadecimalSteps(decimal.toString(16));
    showOctalSteps(octal);
}

function showBinarySteps(binary) {
    const stepsDiv = document.getElementById('binary-steps');
    stepsDiv.innerHTML = '';
    if (binary === '') return;
    let html = '<h3>Conversion Steps:</h3>';
    html += '<p>Binary to Decimal:</p>';
    html += '<ul>';
    let decimal = 0;
    for (let i = binary.length - 1; i >= 0; i--) {
        html += `<li>${binary[i]} x 2^${binary.length - 1 - i} = ${binary[i] * Math.pow(2, binary.length - 1 - i)}</li>`;
        decimal += binary[i] * Math.pow(2, binary.length - 1 - i);
    }
    html += `</ul><p>Total: ${decimal}</p>`;
    stepsDiv.innerHTML = html;
}

function showDecimalSteps(decimal) {
    const stepsDiv = document.getElementById('decimal-steps');
    stepsDiv.innerHTML = '';
    if (decimal === '') return;
    let html = '<h3>Conversion Steps:</h3>';
    html += '<p>Decimal to Binary:</p>';
    html += '<ul>';
    let binary = '';
    let num = parseInt(decimal);
    while (num > 0) {
        html += `<li>${num} / 2 = ${Math.floor(num / 2)} remainder ${num % 2}</li>`;
        binary = (num % 2) + binary;
        num = Math.floor(num / 2);
    }
    html += `</ul><p>Binary: ${binary}</p>`;
    stepsDiv.innerHTML = html;
}

function showHexadecimalSteps(hexadecimal) {
    const stepsDiv = document.getElementById('hexadecimal-steps');
    stepsDiv.innerHTML = '';
    if (hexadecimal === '') return;
    let html = '<h3>Conversion Steps:</h3>';
    html += '<p>Decimal to Hexadecimal:</p>';
    html += '<ul>';
    let num = parseInt(hexadecimal, 16);
    let hex = '';
    while (num > 0) {
        html += `<li>${num} / 16 = ${Math.floor(num / 16)} remainder ${num % 16}</li>`;
        hex = num % 16 + hex;
        num = Math.floor(num / 16);
    }
    html += `</ul><p>Hexadecimal: ${hexadecimal}</p>`;
    stepsDiv.innerHTML = html;
}

function showOctalSteps(octal) {
    const stepsDiv = document.getElementById('octal-steps');
    stepsDiv.innerHTML = '';
    if (octal === '') return;
    let html = '<h3>Conversion Steps:</h3>';
    html += '<p>Decimal to Octal:</p>';
    html += '<ul>';
    let num = parseInt(octal, 8);
    let oct = '';
    while (num > 0) {
        html += `<li>${num} / 8 = ${Math.floor(num / 8)} remainder ${num % 8}</li>`;
        oct = (num % 8) + oct;
        num = Math.floor(num / 8);
    }
    html += `</ul><p>Octal: ${octal}</p>`;
    stepsDiv.innerHTML = html;
}

function convertNameToBinary() {
    const name = document.getElementById('name').value;
    let binary = '';
    let totalVoltage = 0;
    let totalBits = 0;
    for (let i = 0; i < name.length; i++) {
        const charBinary = name.charCodeAt(i).toString(2).padStart(8, '0');
        binary += charBinary + ' ';
        const voltage = calculateVoltage(charBinary);
        totalVoltage += voltage;
        totalBits += charBinary.length;
    }
    document.getElementById('name-binary').innerText = binary;
    document.getElementById('name-voltage').innerText = `${name}'s Average Voltage: ${(totalVoltage / totalBits).toFixed(2)}V`;
    document.getElementById('copy-button').style.display = 'block';
    showBinaryChart(name);
}

function calculateVoltage(binary) {
    let voltage = 0;
    for (let i = 0; i < binary.length; i++) {
        voltage += parseInt(binary[i]) * 3.3;
    }
    return voltage;
}

// Cool way to dynamically make a chart with js
function showBinaryChart(name) {
    const chartDiv = document.getElementById('binary-chart');
    chartDiv.innerHTML = '';
    let html = `<h3>${name}'s Binary Chart:</h3>`;
    html += '<table>';
    html += '<thead><tr><th>Character</th><th>ASCII</th><th>Binary</th><th>Voltage</th></tr></thead>';
    html += '<tbody>';
    for (let i = 0; i < name.length; i++) {
        const charBinary = name.charCodeAt(i).toString(2).padStart(8, '0');
        const voltage = calculateVoltage(charBinary);
        html += `<tr><td>${name[i]}</td><td>${name.charCodeAt(i)}</td><td>${charBinary}</td><td>${voltage.toFixed(2)}V</td></tr>`;
    }
    html += '</tbody></table>';
    chartDiv.innerHTML = html;
}

function copyBinary() {
    const binary = document.getElementById('name-binary').innerText;
    navigator.clipboard.writeText(binary).then(() => {
        alert('Binary copied to clipboard!');
    });
}

document.getElementById('copy-button').style.display = 'none';
