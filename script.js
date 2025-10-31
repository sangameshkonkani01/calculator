class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    // Reset all values
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    // Remove the last digit
    delete() {
        if (this.currentOperand === 'Error' || this.currentOperand === 'NaN') {
            this.currentOperand = '0';
            return;
        }
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
    }

    // Append a number or a decimal point
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    // Choose an operation (+, -, *, /)
    chooseOperation(operation) {
        if (this.currentOperand === '0' && this.previousOperand === '') {
            // Allow changing the operation before a number is entered (e.g., in advanced calculators)
            this.operation = operation;
            this.previousOperand = this.currentOperand;
            this.currentOperand = '';
            return;
        }

        if (this.currentOperand === '' && this.previousOperand !== '') {
            // Allow changing the operation before a second number
            this.operation = operation;
            this.updateDisplay();
            return;
        }
        
        if (this.previousOperand !== '') {
            this.calculate();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // Perform the calculation
    calculate() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        // Check for invalid input
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    computation = 'Error'; // Division by zero
                } else {
                    computation = prev / current;
                }
                break;
            default:
                return;
        }
        
        if (computation !== 'Error') {
             // Limit decimals for cleaner display
            this.currentOperand = parseFloat(computation.toFixed(10)); 
        } else {
            this.currentOperand = computation;
        }
       
        this.operation = undefined;
        this.previousOperand = '';
    }
    
    // Format number for display with commas
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    // Update the HTML display elements
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// --- DOM Element Selection and Event Listeners ---

const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// Number Button Logic
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

// Operator Button Logic
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

// Equals Button Logic
equalsButton.addEventListener('click', button => {
    calculator.calculate();
    calculator.updateDisplay();
});

// Clear Button Logic
allClearButton.addEventListener('click', button => {
    calculator.clear();
    calculator.updateDisplay();
});

// Delete Button Logic
deleteButton.addEventListener('click', button => {
    calculator.delete();
    calculator.updateDisplay();
});

// Optional: Keyboard Support (a truly extraordinary feature)
document.addEventListener('keydown', e => {
    const key = e.key;
    if (key >= '0' && key <= '9' || key === '.') {
        calculator.appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        calculator.chooseOperation(key);
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault(); // Prevent default 'Enter' behavior
        calculator.calculate();
    } else if (key === 'Backspace') {
        calculator.delete();
    } else if (key === 'c' || key === 'C') {
        calculator.clear();
    } else {
        return;
    }
    calculator.updateDisplay();
});