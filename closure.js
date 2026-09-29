const counter = (function () {
    let count = 0
    return {
        increment () {
            return count++
        },
        decrement () {
            return count--
        },
        getCount() {
            return count
        }
    }
})()

// closure encapsulate the variable count, making it private and only accessible through the methods increment, decrement, and getCount. This prevents external code from directly modifying the count variable, ensuring that it can only be changed in controlled ways.

for(var i = 0; i < 5; i++) {
    console.log(i)
    setTimeout(function() {
        console.log(i)
    }, 1000)
}

// exercise 1
// guessing game
function guessingGame() {
    let generatedNumber = Math.floor(Math.random() * 100)
    let previousGuessedNum = null
    let attempts = 0
    return function checkGuess(guessedNumber) {
        if(previousGuessedNum !== null) {
            return "The game is over, you already won!"
        }
        attempts++
        if(guessedNumber === generatedNumber) {
            previousGuessedNum = guessedNumber
            if(attempts === 1) return `You win! You found ${guessedNumber} in ${attempts} guess.`
            return `You win! You found ${guessedNumber} in ${attempts} guesses.`
        }
        if(guessedNumber < generatedNumber) {
            return `${guessedNumber} is too low!`
        }
        if(guessedNumber > generatedNumber) {
            return `${guessedNumber} is too high!`
        }        
    }
}

const game = guessingGame()

// exercisse 2
// Bank Account Exercise
// Write a function called createAccount that accepts two arguments:
// A string for a PIN code
// A number for an initial deposit amount
// The function should return an object with four methods (make sure to name these methods exactly as specified below, including uppercase and lowercase letters):
// 1. checkBalance method (it should  take one parameter, the PIN):
// • If the provided PIN is invalid, return the string:
// "Invalid PIN."
// • If the correct PIN is provided, return the current balance as a number value directly.
// 2. deposit method (it should take two parameters, the PIN and the deposit amount):
// • If the provided PIN is invalid, return the string:
// "Invalid PIN."
// • If the correct PIN is provided, increment the account balance by the specified deposit amount and return the string:

// Here is the same line in text format, so you can easily copy it and adapt it to your code:
// "Successfully deposited $<amount>. Current balance: $<new balance>."
// Note: Replace <amount> with the actual amount and <new balance> with the new balance after the transaction (do not include the angle brackets < and > around the values in the actual string output).
// 3. withdraw method (it should take two parameters, the PIN and the withdrawal amount):
// • If the provided PIN is invalid, return the string:
// "Invalid PIN."
// • If the correct PIN is provided, but the withdrawal amount exceeds the current balance, return the string:

// Here is the same line in text format, so you can easily copy it and adapt it to your code:
// "Withdrawal amount exceeds account balance. Transaction cancelled."
// • If the correct PIN is provided and the withdrawal amount does not exceed the current balance (i.e., there are enough funds on the balance), decrement the account balance by the withdrawal amount and return the string:

// Here is the same line in text format, so you can easily copy it and adapt it to your code:
// "Successfully withdrew $<amount>. Current balance: $<new balance>."
// Note: Replace <amount> with the actual amount and <new balance> with the new balance after the transaction (do not include the angle brackets < and > around the values in the actual string output).
// 4. changePin method (it should take two parameters, the old PIN and the new PIN):
// • If the old PIN is invalid, return the string:
// "Invalid PIN."
// • If the correct old PIN is provided, change the PIN to the new PIN and return the string:
// "PIN successfully changed!"
// Important note: Ensure the returned string values match the exact structure shown in the examples below for all scenarios, including the exact content, uppercase and lowercase letters, punctuation, and spacing.
// Examples:
// let account = createAccount("1234", 100);
 
// console.log(account.checkBalance("oops")); 
// // "Invalid PIN."
 
// console.log(account.checkBalance("1234")); 
// // 100
 
// console.log(account.deposit("1234", 250)); 
// // "Successfully deposited $250. Current balance: $350."
 
// console.log(account.withdraw("1234", 300)); 
// // "Successfully withdrew $300. Current balance: $50."
 
// console.log(account.withdraw("1234", 100)); 
// // "Withdrawal amount exceeds account balance. Transaction cancelled."
 
// console.log(account.changePin("1234", "5678")); 
// // "PIN successfully changed!"
// Further instructions:
// Define the createAccount function as specified.
// Ensure the methods (checkBalance, deposit, withdraw, changePin) handle both valid and invalid PIN scenarios correctly.
// Follow the example usage to match the expected output format precisely.
// Test your function thoroughly to ensure all scenarios are covered precisely according to the instructions above.
function createAccount(initPin, initialDeposit) {

    function checkPin(pinToCheck) {
        if(pinToCheck !== initPin) return false
        return true
    }

    return {
        checkBalance(pin) {
            if(!checkPin(pin)) return "Invalid PIN."
            return initialDeposit
        },

        deposit(pin, amount) {
            if(!checkPin(pin)) return "Invalid PIN."
            initialDeposit += amount
            return `Successfully deposited $${amount}. Current balance: $${initialDeposit}.`
        },

        withdraw(pin, amount) {
            if(!checkPin(pin)) return "Invalid PIN."
            if(amount > initialDeposit) {
                return "Withdrawal amount exceeds account balance. Transaction cancelled."
            }
            initialDeposit -= amount
            return `Successfully withdrew $${amount}. Current balance: $${initialDeposit}.`
        },

        changePin(oldPin, newPin) {
            if(!checkPin(oldPin)) return "Invalid PIN."

            initPin = newPin
            return "PIN successfully changed!"
        }
    }
}

const {checkBalance, deposit, withdraw, changePin} = createAccount("1234", 100);

// exercise 3
// Special Add Exercise
// Write a function called specialAdd. If you give this function a number, it
// returns a new function to you. If you give this function no arguments, it
// returns the total of all the numbers you've passed to it so far.

// Examples:

// specialAdd(); // 0
// specialAdd(1)(2)(); // 3
// specialAdd(2)(8)(5)(1)(); // 16

function specialAdd(num) {
    let total = num || 0
    if(num === undefined) {
        return total
    }
    return function inner(nextNum) {
        if(nextNum === undefined) {
            return total
        } else {
            const sum = total += nextNum
            return specialAdd(sum)
        }
    }
}