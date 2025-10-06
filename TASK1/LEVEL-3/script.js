// DOM Element References
const inputField = document.getElementById('temperature-input');
const errorMessage = document.getElementById('error-message');
const unitSelect = document.getElementById('unit-select');
const resultDisplay = document.getElementById('result-display');
const convertButton = document.getElementById('convert-button');

/**
 * Returns the correct symbol for a given unit.
 * @param {string} unit The temperature unit ('C', 'F', 'K').
 * @returns {string} The symbol string.
 */
function getUnitSymbol(unit) {
    switch (unit) {
        case 'C': return '°C';
        case 'F': return '°F';
        case 'K': return 'K';
        default: return '';
    }
}

/**
 * Validates the input field to ensure it contains a number.
 * Enables/disables the convert button based on validation.
 */
function validateInput() {
    const value = inputField.value.trim();
    
    const isNumber = !isNaN(parseFloat(value)) && isFinite(value); 

    if (value === '' || isNumber) {
        errorMessage.classList.add('hidden');
        convertButton.disabled = false;
        convertButton.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        errorMessage.classList.remove('hidden');
        convertButton.disabled = true;
        convertButton.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

/**

 * @param {number} value The temperature value.
 * @param {string} fromUnit The source unit ('C', 'F', 'K').
 * @param {string} toUnit The target unit ('C', 'F', 'K').
 * @returns {number} The converted temperature.
 */
function convertLogic(value, fromUnit, toUnit) {
    let kelvin;

    
    switch (fromUnit) {
        case 'C':
            // C to K: K = C + 273.15
            kelvin = value + 273.15;
            break;
        case 'F':
            // F to K: K = (F - 32) * 5/9 + 273.15
            kelvin = (value - 32) * (5 / 9) + 273.15;
            break;
        case 'K':
        default:
            kelvin = value;
            break;
    }

    
    switch (toUnit) {
        case 'C':
            
            return kelvin - 273.15;
        case 'F':
            
            return (kelvin - 273.15) * (9 / 5) + 32;
        case 'K':
        default:
            return kelvin;
    }
}


function convertTemperature() {
    
    validateInput();
    if (convertButton.disabled) {
        return;
    }

    
    const value = parseFloat(inputField.value.trim());
    const fromUnit = unitSelect.value;
    const targetUnitElement = document.querySelector('input[name="target-unit"]:checked');
    const toUnit = targetUnitElement ? targetUnitElement.value : 'C';
    
    
    if (fromUnit === toUnit) {
        const unitSymbol = getUnitSymbol(toUnit);
        resultDisplay.textContent = `${value.toFixed(2)} ${unitSymbol}`; 
        return;
    }

 
    const convertedValue = convertLogic(value, fromUnit, toUnit);
    
   
    const unitSymbol = getUnitSymbol(toUnit);
    const formattedResult = convertedValue.toFixed(2);
    
    resultDisplay.textContent = `${formattedResult} ${unitSymbol}`;
}



document.addEventListener('DOMContentLoaded', () => {
    inputField.addEventListener('input', validateInput);

    
    convertButton.addEventListener('click', convertTemperature);
    
    
    validateInput();
});