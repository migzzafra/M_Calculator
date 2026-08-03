const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keypad');
const screen = document.querySelector('.number-display');

const operate = (n1, operator, n2 ) => {
    n1 = parseFloat(n1);
    n2 = parseFloat(n2);
    let result = '';

    if (operator === 'addition') {
        result = n1 + n2;
    } else if (operator === 'subtraction') {
        result = n1 - n2;
    } else if (operator === 'multiplication') {
        result = n1 * n2;
    } else if (operator === 'division') {
        result = n1 / n2;
    }

    return result;
}

keys.addEventListener('click', e =>{
    if (e.target.matches('button')){
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;
        const screenNum = screen.textContent;
        const previousKeyType = calculator.dataset.previousKeyType;

        if (!action) {
            if (screenNum === '0' ||
                previousKeyType === 'operator' ||
                previousKeyType === 'calculate'
            ) {
                screen.textContent = keyContent;
            } else {
                screen.textContent = screenNum + keyContent;
            }

            calculator.dataset.previousKeyType = 'number';
        }

        if (
            action === 'addition' ||
            action === 'subtraction' ||
            action === 'multiplication' ||
            action === 'division'
        ) {
            const firstValue = calculator.dataset.firstValue;
            const operator = calculator.dataset.operator;
            const secondValue = screenNum;

            if (
            firstValue &&
            operator &&
            previousKeyType !== 'operator' &&
            previousKeyType !== 'calculate'
            ) {
                const resValue = operate(firstValue, operator, secondValue);
                screen.textContent = resValue;
                calculator.dataset.firstValue = resValue;
            } else {
                calculator.dataset.firstValue = screenNum;
            }
            
            key.classList.add('is-depressed');
            calculator.dataset.previousKeyType = 'operator';
            calculator.dataset.operator = action;
        }

        if (action === 'decimal') {
            if (previousKeyType === 'operator' ||
                screen.textContent === '' ||
                previousKeyType === 'calculate'
            ) {
                screen.textContent = '0.';
            } else if (!screenNum.includes('.')) {
                screen.textContent = screenNum + '.';
            }
            calculator.dataset.previousKeyType = 'decimal';
        }

        if (action === 'clear') {
            screen.textContent = '0';
            calculator.dataset.firstValue = '';
            calculator.dataset.operator = '';
            calculator.dataset.modValue = '';
            calculator.dataset.previousKeyType = 'clear';
            
        }

        if (action === 'calculate') {
            let firstValue = calculator.dataset.firstValue;
            const operator = calculator.dataset.operator;
            let secondValue = screenNum;

            if (firstValue) {
                if (previousKeyType === 'calculate') {
                    firstValue = screenNum;
                    secondValue = calculator.dataset.modValue;
                }
                screen.textContent = operate(firstValue, operator, secondValue);
            }

            calculator.dataset.modValue = secondValue;
            calculator.dataset.previousKeyType = 'calculate';
        }

        if (action === 'delete') {
            let num = screen.textContent;
            let newNumber = num.slice(0, -1);

            screen.textContent = newNumber === '' || newNumber === '-' ? '0' : newNumber;
            calculator.dataset.previousKeyType = 'delete';
        }

        Array.from(key.parentNode.children)
            .forEach(k => k.classList.remove('is-depressed'));

    }
})

