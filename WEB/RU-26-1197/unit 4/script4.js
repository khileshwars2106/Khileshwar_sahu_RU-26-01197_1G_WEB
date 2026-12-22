
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("result");

function calculate(operation) {

    let a = Number(num1.value);
    let b = Number(num2.value);
    let answer;

    if (num1.value === "" || num2.value === "") {
        result.innerHTML = "Please enter both numbers";
        return;
    }

    if (operation === "add") {
        answer = a + b;
    }

    else if (operation === "sub") {
        answer = a - b;
    }

    else if (operation === "mul") {
        answer = a * b;
    }

    else if (operation === "div") {

        if (b === 0) {
            result.innerHTML = "Cannot divide by zero";
            return;
        }

        answer = a / b;
    }

    result.innerHTML = "Result: " + answer;
}

document.getElementById("add").addEventListener("click", function() {
    calculate("add");
});

document.getElementById("sub").addEventListener("click", function() {
    calculate("sub");
});

document.getElementById("mul").addEventListener("click", function() {
    calculate("mul");
});

document.getElementById("div").addEventListener("click", function() {
    calculate("div");
});
