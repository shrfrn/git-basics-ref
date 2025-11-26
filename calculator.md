# Finish That Calculator!

Let's add a few more features to the calculator we built in class:

## Support Decimal Numbers
- Make the `.` button work by simply treating it as any digit. 
- If the user clicks the `.` a second time inside the same number, ignore it.
<br>
<br>
    > The easiest way to manage this is by defining a global `hasDecimal` boolean variable, turning it on when the `.` is clicked and off in `onOperatorClick()` and in `onCalc()`

## Support More Unary Operations
- Use the same logic we logic we implemented for the square button to implement the `+/-` button.
- Calculating the square root of a number is the same as raising it to the power of 0.5 - can you modify the code used to calculate the square to handle the square root button as well?
- Add a button for calculating the factorial of a number - use `!`. You can use the code written in class for calculating a factorial for a number

## Support Raising a Number to Any Power
- Add a new operator button - use `^`
- Connect it to a function
- In the JavaScript code, use the `myPow()` function from exercise 22 to implement the calculation.

## Keyboard Support
Extend the basic keyboard support we started implementing in class
- Support both regular and numeric-pad operator keys
- Use `Enter` & `=` for calculating the result
- Use `Shift + *` for squaring numbers
- Use `Shift + /` for square roots
- Use `Shift + /` for square roots
- Use `Shift + -` for negation `(+/-)`
<br>
<br>
    > Remember - the event object for keyboard events has a `shiftKey` property which is set to true if the shift key is held during a keypress.

<br>
Use the html `title` attribute on the table cells to show a tool-tip with the key combination for that button, like this:
<br>
<br>

```html
<td 
    title="Divide (or press /)" 
    onclick="onOperatorClick(this)">÷</td>
```

## Styling
Add some styling to the design. Here are some ideas:
- Different colors for numbers and operators.
- Make the buttons round
- Change font style, weight, size...

<br>

<h3 style="text-align: center;">Happy Coding :)</h3>