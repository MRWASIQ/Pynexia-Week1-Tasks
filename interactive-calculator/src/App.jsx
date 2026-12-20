import { useEffect, useState } from 'react';

const OPERATORS = ['+', '-', '*', '/'];

function calculate(a, op, b) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  switch (op) {
    case '+': return x + y;
    case '-': return x - y;
    case '*': return x * y;
    case '/': return y === 0 ? 'Error' : x / y;
    default: return y;
  }
}

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [flashKey, setFlashKey] = useState(null);

  const flash = (key) => {
    setFlashKey(key);
    setTimeout(() => setFlashKey(null), 120);
  };

  const inputDigit = (digit) => {
    if (waitingForNext) {
      setDisplay(digit);
      setWaitingForNext(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForNext) {
      setDisplay('0.');
      setWaitingForNext(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const chooseOperator = (op) => {
    if (operator && !waitingForNext) {
      const result = calculate(previous, operator, display);
      setDisplay(String(result));
      setPrevious(String(result));
    } else {
      setPrevious(display);
    }
    setOperator(op);
    setWaitingForNext(true);
  };

  const equals = () => {
    if (!operator) return;
    const result = calculate(previous, operator, display);
    setDisplay(String(result));
    setPrevious(null);
    setOperator(null);
    setWaitingForNext(true);
  };

  const clearAll = () => {
    setDisplay('0');
    setPrevious(null);
    setOperator(null);
    setWaitingForNext(false);
  };

  const backspace = () => {
    if (waitingForNext) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  // Keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key;
      if (/^[0-9]$/.test(key)) { inputDigit(key); flash(key); }
      else if (key === '.') { inputDecimal(); flash('.'); }
      else if (OPERATORS.includes(key)) { chooseOperator(key); flash(key); }
      else if (key === 'Enter' || key === '=') { equals(); flash('='); }
      else if (key === 'Backspace') { backspace(); flash('DEL'); }
      else if (key === 'Escape') { clearAll(); flash('AC'); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const buttons = [
    { label: 'AC', action: clearAll, type: 'util' },
    { label: 'DEL', action: backspace, type: 'util' },
    { label: '/', action: () => chooseOperator('/'), type: 'op' },
    { label: '*', action: () => chooseOperator('*'), type: 'op' },
    { label: '7', action: () => inputDigit('7') },
    { label: '8', action: () => inputDigit('8') },
    { label: '9', action: () => inputDigit('9') },
    { label: '-', action: () => chooseOperator('-'), type: 'op' },
    { label: '4', action: () => inputDigit('4') },
    { label: '5', action: () => inputDigit('5') },
    { label: '6', action: () => inputDigit('6') },
    { label: '+', action: () => chooseOperator('+'), type: 'op' },
    { label: '1', action: () => inputDigit('1') },
    { label: '2', action: () => inputDigit('2') },
    { label: '3', action: () => inputDigit('3') },
    { label: '=', action: equals, type: 'equals' },
    { label: '0', action: () => inputDigit('0'), wide: true },
    { label: '.', action: inputDecimal },
  ];

  return (
    <div className="calc-wrapper">
      <div className="calculator" role="application" aria-label="Calculator">
        <div className="display" aria-live="polite">
          <div className="expression">
            {previous !== null && operator ? `${previous} ${operator}` : '\u00A0'}
          </div>
          <div className="value">{display}</div>
        </div>

        <div className="keypad">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              className={[
                'key',
                btn.type || '',
                btn.wide ? 'wide' : '',
                flashKey === btn.label ? 'flash' : '',
              ].join(' ')}
              onClick={() => { btn.action(); }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
