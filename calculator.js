
// Grab elements
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operation = document.getElementById("operation");
const result = document.getElementById("result");
const computeBtn = document.getElementById("compute");

// Add event listener
computeBtn.addEventListener("click", function() {
    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);
    const op = operation.value;

    if (isNaN(a) || isNaN(b)) {
        alert("Please enter valid numbers!");
        return;
    }

    let res;

    switch(op) {
        case "add":
            res = a + b;
            break;
        case "subtract":
            res = a - b;
            break;
        case "multiply":
            res = a * b;
            break;
        case "division":
            if (b === 0) {
                alert("Cannot divide by zero!");
                return;
            }
            res = a / b;
            break;
        case "remainder":
            if (b === 0) {
                alert("Cannot divide by zero!");
                return;
            }
            res = a % b;
            break;
        default:
            res = "Error";
    }

    result.value = res;
});
