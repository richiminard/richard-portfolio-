import React, { useState } from 'react';

export default function Calculator() {
  const [calcVal, setCalcVal] = useState('0');
  const [calcFresh, setCalcFresh] = useState(true);

  function inputChar(char) {
    if (calcFresh && !isNaN(char)) { setCalcVal(char); setCalcFresh(false); return; }
    if (calcFresh && char === '.') { setCalcVal('0.'); setCalcFresh(false); return; }
    if (calcVal === '0' && char !== '.') setCalcVal(char);
    else setCalcVal(prev => prev + char);
    setCalcFresh(false);
  }

  function clear() { setCalcVal('0'); setCalcFresh(true); }
  function backspace() {
    setCalcVal(prev => {
      const v = prev.slice(0, -1) || '0';
      return v === '' || v === '-' ? '0' : v;
    });
  }
  function equals() {
    try {
      let expr = calcVal.replace(/×/g, '*').replace(/÷/g, '/');
      if (!/^[0-9+\-*/.\s]+$/.test(expr)) throw new Error('invalid');
      // eslint-disable-next-line no-new-func
      let result = Function('"use strict"; return (' + expr + ')')();
      if(!isFinite(result)) throw new Error('bad');
      setCalcVal(String(Math.round(result * 100000) / 100000));
      setCalcFresh(true);
    } catch (e) {
      setCalcVal('Error');
      setCalcFresh(true);
      setTimeout(()=> setCalcVal('0'), 1000);
    }
  }

  return (
    <div className="calc">
      <div className="calc-display">{calcVal}</div>
      <div className="calc-grid">
        <button className="calc-btn clear" onClick={clear}>C</button>
        <button className="calc-btn op" onClick={()=>inputChar('/')}>÷</button>
        <button className="calc-btn op" onClick={()=>inputChar('*')}>×</button>
        <button className="calc-btn op" onClick={backspace}>⌫</button>

        {['7','8','9','-','4','5','6','+','1','2','3','0','.'].map((c, i) => (
          <button key={i} className={'calc-btn' + (['/','*','-','+','.'].includes(c) ? ' op' : '')} onClick={()=>inputChar(c)}>{c}</button>
        ))}

        <button className="calc-btn eq" onClick={equals}>=</button>
      </div>
    </div>
  );
}
