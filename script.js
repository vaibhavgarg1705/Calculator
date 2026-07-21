const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (!isNaN(value) || value === ".") {
            display.value += value;
        }

        else if (["+", "-", "X", "/"].includes(value)) {
            firstNumber = display.value;
            operator = value;
            display.value = "";
        }

        else if (value === "=") {
            const secondNumber = display.value;
            let result;

            switch (operator) {
                case "+":
                    result = Number(firstNumber) + Number(secondNumber);
                    break;
                case "-":
                    result = Number(firstNumber) - Number(secondNumber);
                    break;
                case "X":
                    result = Number(firstNumber) * Number(secondNumber);
                    break;
                case "/":
                    result = Number(firstNumber) / Number(secondNumber);
                    break;
            }

            display.value = result;
            firstNumber = "";
            operator = "";
        }

        else if (value === "AC") {
            display.value = "";
            firstNumber = "";
            operator = "";
        }

        else if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        }
    });
});