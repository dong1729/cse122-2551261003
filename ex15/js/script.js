// Phân tích trực tiếp theo thứ tự ưu tiên, chỉ chấp nhận số và toán tử.
function calculate(input) {
  let pos = 0;

  function factor() {
    if (input[pos] === '−') {
      pos++;
      return -factor();
    }
    let value;
    if (input[pos] === '(') {
      pos++;
      value = sum();
      if (input[pos++] !== ')') throw Error('Thiếu )');
    } else {
      const token = input.slice(pos).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
      if (!token) throw Error('Thiếu số');
      pos += token[0].length;
      value = Number(token[0]);
    }
    if (input[pos] === '%') {
      pos++;
      value /= 100;
    }
    return value;
  }

  function product() {
    let value = factor();
    while (['×', '÷'].includes(input[pos])) {
      const op = input[pos++];
      const next = factor();
      if (op === '÷' && next === 0) throw Error('Chia cho 0');
      value = op === '×' ? value * next : value / next;
    }
    return value;
  }

  function sum() {
    let value = product();
    while (['+', '−'].includes(input[pos])) {
      const op = input[pos++];
      const next = product();
      value += op === '+' ? next : -next;
    }
    return value;
  }

  const result = sum();
  if (pos !== input.length) throw Error('Sai cú pháp');
  if (!Number.isFinite(result)) throw Error('Quá lớn');
  return String(Number(result.toPrecision(14))).replace(/^-/, '−');
}

const screenLine = document.querySelector('.phep-tinh');
const output = document.querySelector('.ket-qua');
let expression = '';
let done = false;

function press(key) {
  if (key === 'C') {
    expression = '';
  } else if (key === 'Backspace') {
    expression = expression.slice(0, -1);
  } else if (key === '=') {
    if (!expression) return;
    try {
      output.value = calculate(expression);
      done = true;
    } catch (error) {
      output.value = error.message;
    }
    output.scrollLeft = output.scrollWidth;
    return;
  } else {
    if (done && key === ')') return;
    if (done) expression = '+−×÷%'.includes(key) ? output.value : '';
    done = false;
    if (expression.length >= 100) return;
    const balance = expression.split('(').length - expression.split(')').length;
    const hasOperand = /[0-9)%]$/.test(expression);
    if (key === '()') key = hasOperand && balance > 0 ? ')' : '(';
    if (key === ')' && (!hasOperand || balance <= 0)) return;
    if (key === '.' && /\.\d*$/.test(expression)) return;
    if ((key === '(' && hasOperand) || (/[)%]$/.test(expression) && /[0-9.]/.test(key))) {
      if (expression.length >= 99) return;
      expression += '×';
    }
    expression += key;
  }
  done = false;
  screenLine.textContent = expression.replace(/[+−×÷]/g, ' $& ').trim();
  screenLine.scrollLeft = screenLine.scrollWidth;
  try {
    output.value = expression ? calculate(expression) : '0';
  } catch {
    output.value = '…';
  }
  output.scrollLeft = output.scrollWidth;
}

document.querySelector('.keypad').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) press(button.textContent);
});

document.addEventListener('keydown', event => {
  if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.key === 'Enter' && event.target.matches('button:focus-visible')) return;
  const aliases = { Enter: '=', Escape: 'C', c: 'C', '*': '×', '/': '÷', '-': '−', ',': '.' };
  const key = aliases[event.key] || event.key;
  if (key === 'Backspace' || /^[0-9C().+−×÷%=]$/.test(key)) {
    event.preventDefault();
    press(key);
  }
});
