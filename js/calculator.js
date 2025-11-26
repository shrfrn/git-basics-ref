'use strict'

var num1 = ''
var num2 = ''
var operator = ''
var result = ''
var hasDecimal = false

function onNumClick(elCell) {
	onNum(elCell.innerText)
}

function onNum(num) {
	if (num === '.') {
		if (hasDecimal) return
		hasDecimal = true
	}

	if (!num1 || (num1 && !operator)) num1 += num
	else if (operator) num2 += num
	else return

	updateDisplay()
}

function onOperatorClick(elCell) {
    onOperator(elCell.innerText)
}

function onOperator(op) {
	if (num1 && !num2) {
		operator = op
		hasDecimal = false
	}

	updateDisplay()
}

function onCalc() {
	if (num1 && num2 && operator) {
		switch (operator) {
			case '+':
				result = +num1 + +num2
				break

			case '-':
				result = num1 - num2
				break

			case 'x':
				result = num1 * num2
				break

			case '÷':
				result = num1 / num2
				break

			case '^':
				result = myPow(num1, num2)
				break
		}
		updateDisplay()
		reset()
	}
}

function updateDisplay() {
	var strDisplay = `${num1} ${operator} ${num2}`
	if (result) strDisplay += ` = ${result}`

	document.querySelector('.display').innerText = strDisplay
}

function onClear() {
	reset()
	updateDisplay()
}

function reset() {
	num1 = num2 = operator = result = ''
	hasDecimal = false
}

function onNegate() {
	if (num2) num2 = -num2
	else if (num1) num1 = -num1
	else return

	updateDisplay()
}

function onPower(exp) {
	if (num2) num2 = num2 ** exp
	else if (num1) num1 = num1 ** exp
	else return

	updateDisplay()
}

function onKey(ev) {
	if (ev.key <= 9 && ev.key >= 0) return onNum(ev.key)
	if (ev.key === '+' || ev.key === '^') return onOperator(ev.key)
	if (ev.key === '=' || ev.key === 'Enter') return onCalc()

    switch (ev.key) {
        case '/':
            if (ev.shiftKey) onPower(.5)
            else onOperator(ev.key)
            break;

        case '*':
            if (ev.shiftKey) onPower(2)
            else onOperator(ev.key)
            break;

        case '-':
            if (ev.shiftKey) onNegate()
            else onOperator(ev.key)
            break;
    
        case '!':
            onFactorial()
            break;
    
        case 'c':
        case 'C':
            onClear()
            break;
    
        default:
            break;
    }
}

function onFactorial() {
	if (num2) num2 = factorial(num2)
	else if (num1) num1 = factorial(num1)
	else return

	updateDisplay()
}

function factorial(num) {
	if (num < 0) return NaN

	var res = 1
	var i = 2

	while (i <= num) {
		res *= i
		i++
	}
	return res
}

function myPow(base, exponent) {
    var power = 1

    while (exponent > 0) {
        power *= base
        exponent--
    }
    return power
}
