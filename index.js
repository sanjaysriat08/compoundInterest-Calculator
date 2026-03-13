         
let totalPrice = 0;

function calculate() {

    const principleAmountInput = document.querySelector('.principleAmountInput');
    const interestRateInput = document.querySelector('.interestRateInput');
    const noOfYearsInput = document.querySelector('.noOfYearsInput');
    const totalPriceInput = document.querySelector('#totalPrice');

    const principleAmount = Number(principleAmountInput.value);
    const interestRate = Number(interestRateInput.value);
    const noOfYears = Number(noOfYearsInput.value);

    if(principleAmount > 0 && interestRate > 0 && noOfYears > 0 ) {

        totalPrice = principleAmount * Math.pow(1 + (interestRate/100),noOfYears);
        totalPriceInput.innerHTML = `${totalPrice.toFixed(2)} INR`;
    }
    else {

        window.alert('Oops ! , Please enter the Valid Numeber');
    }
}
