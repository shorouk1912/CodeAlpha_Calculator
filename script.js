document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }
    }
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
    });
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    //Calculator Logic
    const previousOperationDisplay = document.getElementById('previous-operation');
    const currentOperationDisplay = document.getElementById('current-operation');
    const keys = document.querySelector('.calculator-keys');
    let expression = '';
    function updateDisplay(result = null) {
        if (result !== null) {
            previousOperationDisplay.value = expression;
            currentOperationDisplay.value = result;
        } else {
            currentOperationDisplay.value = expression.replace(/ /g, '') || '0';
            previousOperationDisplay.value = '';
        }
    }

    function appendToExpression(value) {
        const operators = ['+', '-', '*', '÷', '%'];
        if (operators.includes(value)) {
            expression += ` ${value} `;
        } else {
            expression += value;
        }
        updateDisplay();
    }

    function calculate() {
        if (expression.trim() === '') return;
        try {
            let evalExpression = expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/%/g, '/100*');
            const result = new Function('return ' + evalExpression)();
            updateDisplay(parseFloat(result.toFixed(7)));
            expression = result.toString();
        } catch (error) {
            updateDisplay("Error");
            expression = '';
        }
    }
    function clearAll() {
        expression = '';
        updateDisplay();
    }

    function clearEntry() {
        expression = expression.trim().slice(0, -1).trim();
        updateDisplay();
    }
    keys.addEventListener('click', (e) => {
        const key = e.target;
        if (!key.matches('button')) return;

        const value = key.textContent.trim();

        if (key.id === 'equal-btn') {
            calculate();
        } else if (key.id === 'clear-all-btn') {
            clearAll();
        } else if (key.id === 'clear-entry-btn') {
            clearEntry();
        } else {
            appendToExpression(value);
        }
    });
});
