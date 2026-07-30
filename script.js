const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keypad');

keys.addEventListener('click', e =>{
    if (e.target.matches('button')){
        console.log('Working');
    }

    const key = e.target;
    const action = key.dataset.action;

    if (!action) {
        console.log('numkey');
    }

    if (
        action === 'addition' ||
        action === 'subtraction' ||
        action === 'multiplication' ||
        action === 'division'
    ) {
        console.log('operator');
    }


})

