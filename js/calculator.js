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

	if (!num1 || num1 && !operator) num1 += num
	else if (operator) num2 += num
    else return

	updateDisplay()
}

function onOperatorClick(elCell) {
    if (num1 && !num2) {
        operator = elCell.innerText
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
    console.log(ev)
    if (ev.key <= 9 && ev.key >= 0) return onNum(ev.key)
}