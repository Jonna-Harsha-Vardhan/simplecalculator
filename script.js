// simple calculator

let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let output = document.getElementById("calcOutput");

document.getElementById("addBtn").addEventListener("click", function () {
  output.textContent = "Result: " + (Number(num1.value) + Number(num2.value));
});

document.getElementById("subBtn").addEventListener("click", function () {
  output.textContent = "Result: " + (Number(num1.value) - Number(num2.value));
});

document.getElementById("mulBtn").addEventListener("click", function () {
  output.textContent = "Result: " + (Number(num1.value) * Number(num2.value));
});

document.getElementById("divBtn").addEventListener("click", function () {
  if (Number(num2.value) === 0) {
    output.textContent = "Nice try. Can't divide by zero.";
  } else {
    output.textContent = "Result: " + (Number(num1.value) / Number(num2.value));
  }

});


const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("calcOutput").textContent = "";
});
