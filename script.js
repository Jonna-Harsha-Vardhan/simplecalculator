
// simple calculator

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const output = document.getElementById("calcOutput");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const clearBtn = document.getElementById("clearBtn");

let lastOperation = null;

function calculate(operator) {
  const num1 = parseFloat(num1Input.value);
  const num2 = parseFloat(num2Input.value);

  if (isNaN(num1) || isNaN(num2)) {
    output.textContent = "Enter valid numbers";
    return;
  }

  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        output.textContent = "Cannot divide by zero";
        return;
      }
      result = num1 / num2;
      break;
    default:
      output.textContent = "Invalid operation";
      return;
  }

  lastOperation = operator;
  output.textContent = result;
}

function animateButton(btn) {
  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 200);
}

addBtn.addEventListener("click", () => {
  animateButton(addBtn);
  calculate("+");
});

subBtn.addEventListener("click", () => {
  animateButton(subBtn);
  calculate("-");
});

mulBtn.addEventListener("click", () => {
  animateButton(mulBtn);
  calculate("*");
});

divBtn.addEventListener("click", () => {
  animateButton(divBtn);
  calculate("/");
});

clearBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  output.textContent = "";
  lastOperation = null;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    calculate("+");
  }
});