// Store the current input as a string
let currentInput = '0';

// Get reference to the display element
const display = document.getElementById('display');

/**
 * Updates the display with the current input value
 */
function updateDisplay() {
    display.textContent = currentInput;
}

/**
 * Appends a value (number or operator) to the current input
 * @param {string} value - The value to append
 */
function appendToDisplay(value) {
    // If display shows 0 or Error, replace it with new value
    if (currentInput === '0' || currentInput === 'Error') {
        // If it's an operator, keep the 0
        if (['+', '-', '*', '/'].includes(value)) {
            currentInput = '0' + value;
        } else {
            currentInput = value;
        }
    } else {
        // Prevent multiple decimal points in the same number
        if (value === '.') {
            // Get the last number in the expression
            const parts = currentInput.split(/[+\-*/]/);
            const lastNumber = parts[parts.length - 1];
            
            // If last number already has a decimal, don't add another
            if (lastNumber.includes('.')) {
                return;
            }
        }
        
        // Prevent multiple operators in a row
        const lastChar = currentInput.slice(-1);
        const operators = ['+', '-', '*', '/'];
        
        if (operators.includes(value) && operators.includes(lastChar)) {
            // Replace the last operator with the new one
            currentInput = currentInput.slice(0, -1) + value;
        } else {
            // Append the value to the current input
            currentInput += value;
        }
    }
    
    updateDisplay();
}

/**
 * Clears the display and resets to 0
 */
function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

/**
 * Deletes the last character from the input
 */
function deleteLast() {
    if (currentInput.length === 1 || currentInput === 'Error') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

/**
 * Calculates the result of the expression
 * Uses eval() for simplicity (acceptable for beginner projects)
 */
function calculate() {
    try {
        // Check if input ends with an operator
        const lastChar = currentInput.slice(-1);
        if (['+', '-', '*', '/'].includes(lastChar)) {
            // Remove trailing operator before evaluation
            currentInput = currentInput.slice(0, -1);
        }
        
        // Evaluate the expression
        let result = eval(currentInput);
        
        // Handle division by zero
        if (!isFinite(result)) {
            currentInput = 'Error';
        } else {
            // Round to avoid floating point issues (max 10 decimal places)
            result = Math.round(result * 10000000000) / 10000000000;
            currentInput = result.toString();
        }
    } catch (error) {
        // Show Error for invalid expressions
        currentInput = 'Error';
    }
    
    updateDisplay();
}

/**
 * Keyboard support for the calculator
 */
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Number keys
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    }
    // Operators
    else if (key === '+') {
        appendToDisplay('+');
    }
    else if (key === '-') {
        appendToDisplay('-');
    }
    else if (key === '*') {
        appendToDisplay('*');
    }
    else if (key === '/') {
        event.preventDefault(); // Prevent quick find in Firefox
        appendToDisplay('/');
    }
    // Decimal point
    else if (key === '.') {
        appendToDisplay('.');
    }
    // Enter or equals
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    // Backspace
    else if (key === 'Backspace') {
        deleteLast();
    }
    // Escape or C for clear
    else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});
