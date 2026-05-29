class Calculator {
  constructor(previousOperandElement, currentOperandElement) {
    this.previousOperandElement = previousOperandElement;
    this.currentOperandElement = currentOperandElement;
    this.clear();
  }

  clear() {
    this.currentOperand = '';
    this.previousOperand = '';
    this.operation = undefined;
    this.updateDisplay();
  }

  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
    this.updateDisplay();
  }

  appendNumber(number) {
    if (number === '.' && this.currentOperand.includes('.')) return;
    this.currentOperand = this.currentOperand.toString() + number.toString();
    this.updateDisplay();
  }

  chooseOperation(operation) {
    if (this.currentOperand === '') return;
    if (this.previousOperand !== '') {
      this.compute();
    }
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '';
    this.updateDisplay();
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '−':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        if (current === 0) {
          alert('Cannot divide by zero');
          this.clear();
          return;
        }
        computation = prev / current;
        break;
      case '%':
        computation = prev % current;
        break;
      default:
        return;
    }

    this.currentOperand = computation.toString();
    this.operation = undefined;
    this.previousOperand = '';
    this.updateDisplay();
  }

  updateDisplay() {
    this.currentOperandElement.innerText = this.currentOperand || '0';
    if (this.operation != null) {
      this.previousOperandElement.innerText =
        `${this.previousOperand} ${this.operation}`;
    } else {
      this.previousOperandElement.innerText = this.previousOperand;
    }
  }
}

// DOM Elements
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');

// Create calculator instance
const calculator = new Calculator(
  previousOperandElement,
  currentOperandElement
);

// Number buttons
document.querySelectorAll('[class*="number"]').forEach((button) => {
  button.addEventListener('click', (e) => {
    if (e.target.id === 'percentage') {
      calculator.chooseOperation('%');
    } else {
      calculator.appendNumber(e.target.value);
    }
  });
});

// Operator buttons
document.getElementById('add').addEventListener('click', () => {
  calculator.chooseOperation('+');
});

document.getElementById('subtract').addEventListener('click', () => {
  calculator.chooseOperation('−');
});

document.getElementById('multiply').addEventListener('click', () => {
  calculator.chooseOperation('×');
});

document.getElementById('divide').addEventListener('click', () => {
  calculator.chooseOperation('÷');
});

// Decimal button
document.getElementById('decimal').addEventListener('click', () => {
  calculator.appendNumber('.');
});

// Equals button
document.getElementById('equals').addEventListener('click', () => {
  calculator.compute();
  // Add pulse animation
  document.getElementById('display').classList.add('result-ready');
  setTimeout(() => {
    document.getElementById('display').classList.remove('result-ready');
  }, 400);
});

// Clear button
document.getElementById('clear').addEventListener('click', () => {
  calculator.clear();
});

// Delete button
document.getElementById('delete').addEventListener('click', () => {
  calculator.delete();
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') calculator.appendNumber(e.key);
  if (e.key === '.') calculator.appendNumber(e.key);
  if (e.key === '+') calculator.chooseOperation('+');
  if (e.key === '-') calculator.chooseOperation('−');
  if (e.key === '*') {
    e.preventDefault();
    calculator.chooseOperation('×');
  }
  if (e.key === '/') {
    e.preventDefault();
    calculator.chooseOperation('÷');
  }
  if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calculator.compute();
    document.getElementById('display').classList.add('result-ready');
    setTimeout(() => {
      document.getElementById('display').classList.remove('result-ready');
    }, 400);
  }
  if (e.key === 'Backspace') {
    e.preventDefault();
    calculator.delete();
  }
  if (e.key === 'Escape') {
    calculator.clear();
  }
});