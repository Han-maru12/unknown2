<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Simple Calculator</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f6f6f6;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    .calculator {
      background: #fff;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      width: 320px;
    }
    .display {
      width: 100%;
      height: 48px;
      font-size: 1.5em;
      text-align: right;
      margin-bottom: 16px;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      box-sizing: border-box;
      background: #f8f8f8;
    }
    .buttons {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .btn {
      padding: 18px 0;
      font-size: 1.1em;
      border: none;
      border-radius: 4px;
      background: #ececec;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn.operator {
      background: #f9d76c;
    }
    .btn.equals {
      background: #68d99c;
      color: #fff;
      grid-column: span 2;
    }
    .btn.clear {
      background: #ff8989;
      color: #fff;
    }
    .btn:active {
      background: #d4d4d4;
    }
  </style>
</head>
<body>
  <div class="calculator">
    <input type="text" class="display" id="display" disabled>
    <div class="buttons">
      <button class="btn clear" onclick="clearDisplay()">C</button>
      <button class="btn" onclick="appendValue('(')">(</button>
      <button class="btn" onclick="appendValue(')')">)</button>
      <button class="btn operator" onclick="appendValue('/')">÷</button>
      <button class="btn" onclick="appendValue('7')">7</button>
      <button class="btn" onclick="appendValue('8')">8</button>
      <button class="btn" onclick="appendValue('9')">9</button>
      <button class="btn operator" onclick="appendValue('*')">×</button>
      <button class="btn" onclick="appendValue('4')">4</button>
      <button class="btn" onclick="appendValue('5')">5</button>
      <button class="btn" onclick="appendValue('6')">6</button>
      <button class="btn operator" onclick="appendValue('-')">−</button>
      <button class="btn" onclick="appendValue('1')">1</button>
      <button class="btn" onclick="appendValue('2')">2</button>
      <button class="btn" onclick="appendValue('3')">3</button>
      <button class="btn operator" onclick="appendValue('+')">+</button>
      <button class="btn" onclick="appendValue('0')">0</button>
      <button class="btn" onclick="appendValue('.')">.</button>
      <button class="btn equals" onclick="calculateResult()">=</button>
    </div>
  </div>
  <script>
    const display = document.getElementById('display');

    function appendValue(val) {
      display.value += val;
    }

    function clearDisplay() {
      display.value = '';
    }

    function calculateResult() {
      try {
        // Use eval for simplicity; in production, use a safe parser!
        display.value = eval(display.value.replace(/÷/g, '/').replace(/×/g, '*'));
      } catch {
        display.value = 'Error';
      }
    }

    // Optional: Allow pressing keys for input
    document.addEventListener('keydown', function(event) {
      if ("0123456789/*-+.()".includes(event.key)) {
        appendValue(event.key);
      } else if (event.key === 'Enter') {
        calculateResult();
      } else if (event.key === 'Escape') {
        clearDisplay();
      }
    });
  </script>
</body>
</html>
