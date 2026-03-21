const screen = document.getElementById("result");

let current = "0";
let prev = null;
let op = null;
let resetNext = false;

function updateScreen() {
  screen.textContent = current;
}

function formatNumberString(s) {
  if (s === "0") return "0";
  if (s.startsWith("0") && !s.startsWith("0.")) {
    s = String(Number(s));
  }
  return s;
}

function inputDigit(d) {
  if (resetNext) {
    current = d;
    resetNext = false;
    updateScreen();
    return;
  }

  if (current === "0") current = d;
  else current += d;

  current = formatNumberString(current);
  updateScreen();
}

function inputDot() {
  if (resetNext) {
    current = "0.";
    resetNext = false;
    updateScreen();
    return;
  }
  if (!current.includes(".")) {
    current += ".";
    updateScreen();
  }
}

function clearAll() {
  current = "0";
  prev = null;
  op = null;
  resetNext = false;
  updateScreen();
}

function toggleSign() {
  if (current === "0") return;
  if (current.startsWith("-")) current = current.slice(1);
  else current = "-" + current;
  updateScreen();
}

function percent() {
  const num = parseFloat(current);
  if (Number.isNaN(num)) return;
  current = String(num / 100);
  updateScreen();
}

function compute(a, b, operation) {
  switch (operation) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? NaN : a / b;
    default: return b;
  }
}

function setOperation(operation) {
  const currNum = parseFloat(current);

  if (prev === null) {
    prev = currNum;
  } else if (op && !resetNext) {
    const res = compute(prev, currNum, op);
    prev = res;
    current = String(res);
    updateScreen();
  }

  op = operation;
  resetNext = true;
}

function equal() {
  if (op === null || prev === null) return;

  const currNum = parseFloat(current);
  const res = compute(prev, currNum, op);

  if (Number.isNaN(res)) {
    current = "Error";
    prev = null;
    op = null;
    resetNext = true;
    updateScreen();
    return;
  }

  current = String(res);
  prev = null;
  op = null;
  resetNext = true;
  updateScreen();
}

for (let d = 0; d <= 9; d++) {
  const btn = document.getElementById(`btn_digit_${d}`);
  if (btn) btn.addEventListener("click", () => inputDigit(String(d)));
}
document.getElementById("btn_digit_dot")?.addEventListener("click", inputDot);

document.getElementById("btn_op_plus")?.addEventListener("click", () => setOperation("+"));
document.getElementById("btn_op_minus")?.addEventListener("click", () => setOperation("-"));
document.getElementById("btn_op_mult")?.addEventListener("click", () => setOperation("*"));
document.getElementById("btn_op_div")?.addEventListener("click", () => setOperation("/"));

document.getElementById("btn_op_clear")?.addEventListener("click", clearAll);
document.getElementById("btn_op_sign")?.addEventListener("click", toggleSign);
document.getElementById("btn_op_percent")?.addEventListener("click", percent);
document.getElementById("btn_op_equal")?.addEventListener("click", equal);

updateScreen();
