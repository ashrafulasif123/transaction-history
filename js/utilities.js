const depositst = []
const withdraws = []

function addTransactionRow(serial, type, amount, balance) {
    const transactionHistory = document.getElementById('transaction-history')
    const tr = document.createElement('tr')
    tr.innerHTML = `
                <td>${serial}</td>
                <td>${type}</td>
                <td>${amount}</td>
                <td>${balance}</td>
        `
    transactionHistory.appendChild(tr)
}
function handleTransaction(amountInputId, pinInputId, transactionType) {
    // Get values
    const transactionAmountInput = document.getElementById(amountInputId).value;
    const enteredPin = document.getElementById(pinInputId).value;

    // Validation: empty
    if (!transactionAmountInput || !enteredPin) {
        alert('Amount or Pin cannot be empty');
        return;
    }

    // Convert to number & validate
    const transactionAmount = Number(transactionAmountInput);
    if (isNaN(transactionAmount) || transactionAmount <= 0) {
        alert('Please enter a valid positive amount');
        return;
    }

    // Current balance
    const balanceText = document.getElementById('balance').innerText;
    const currentBalance = Number(balanceText);

    // Transaction logic
    let updatedBalance;

    if (transactionType === 'deposit') {
        if (transactionAmount < 100) {
            alert('Deposit amount must be at least 100');
            return;
        }
        if (enteredPin !== PIN_DEPOSIT) {
            alert('Deposit pin is incorrect');
            return;
        }
        depositst.push(transactionAmount)
        const totalDeposits = depositst.reduce((acc, deposit) => acc + deposit, 0)
        document.getElementById('deposit').innerText = totalDeposits
        updatedBalance = currentBalance + transactionAmount;
        const serial = document.getElementById('transaction-history').children.length + 1;
        addTransactionRow(serial, 'Add Money', transactionAmount, updatedBalance)
    }

    if (transactionType === 'withdraw') {
        if (enteredPin !== PIN_WITHDRAW) {
            alert('Withdraw pin is incorrect');
            return;
        }
        if (transactionAmount > currentBalance) {
            alert('Insufficient balance');
            return;
        }
        withdraws.push(transactionAmount)
        const totalWithdraws = withdraws.reduce((acc, withdraw) => acc + withdraw, 0)
        document.getElementById('withdraw').innerText = totalWithdraws
        updatedBalance = currentBalance - transactionAmount;
        const serial = document.getElementById('transaction-history').children.length + 1;
        addTransactionRow(serial, 'Withdraw Money', transactionAmount, updatedBalance)
    }
    // Update balance
    document.getElementById('transaction-header').classList.remove('hidden')
    document.getElementById('available-transaction').classList.add('hidden')
    document.getElementById('balance').innerText = updatedBalance;
    document.getElementById('remaining-balance').innerText = updatedBalance
}
