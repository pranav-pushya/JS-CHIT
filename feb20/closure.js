/*a closure is created when a function remembers and can access variable in its outer scope even after the outer function has finished executing .
The closures are important for data hiding ,data privacy and used in counters or callback patterns*/


function bankAccount(initialBalance) {
    let balance = initialBalance;
    return {
        deposit: function(amount) {
            balance += amount;
        },
        getBalance: function() {
            return balance
        }
    };
}

let account = bankAccount(1000);
account.deposit(500);
console.log(account.getBalance())