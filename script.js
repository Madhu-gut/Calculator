let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function append(val) {
    display.classList.remove("answer");
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = Function('"use strict";return (' + display.value + ')')();
        addHistory(display.value + " = " + result);
        display.value = result;
        display.classList.add("answer");
    } catch {
        display.value = "Error";
    }
}

function addHistory(text) {
    let li = document.createElement("li");
    li.textContent = text;
    historyList.prepend(li);
}

function squareRoot() {
    display.value = Math.sqrt(display.value);
    display.classList.add("answer");
}

function square() {
    display.value = display.value ** 2;
    display.classList.add("answer");
}

function power() {
    let exp = prompt("Enter exponent:");
    if (exp !== null) {
        display.value = display.value ** exp;
        display.classList.add("answer");
    }
}

function factorial() {
    let n = parseInt(display.value);
    if (n < 0) return display.value = "Error";
    let f = 1;
    for (let i = 1; i <= n; i++) f *= i;
    display.value = f;
    display.classList.add("answer");
}

function reciprocal() {
    display.value = 1 / display.value;
    display.classList.add("answer");
}

function absolute() {
    display.value = Math.abs(display.value);
    display.classList.add("answer");
}

function toggleTheme() {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
}

/* Keyboard support */
document.addEventListener("keydown", (e) => {
    if ("0123456789+-*/.".includes(e.key)) append(e.key);
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
});
