// Deposit Money
document.getElementById('add-money-button').addEventListener('click', function (event) {
    event.preventDefault();
    handleTransaction('add-money-input', 'add-money-input-pin', 'deposit');
});

// Withdraw Money
document.getElementById('cash-withdraw-button').addEventListener('click', function (event) {
    event.preventDefault();
    handleTransaction('cash-withdraw-input', 'cash-withdraw-pin-input', 'withdraw');
});
