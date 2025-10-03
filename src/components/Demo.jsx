import { useState, useMemo } from 'react';
import { findNthPrime } from '../utils/helper';

const Demo = () => {
  const [text, setText] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // const prime = () => {
  //   console.log('calculate prime of nth');
  //   return findNthPrime(text);
  // };
  const prime = useMemo(() => findNthPrime(text), [text]);

  return (
    <div
      className={
        'm-4 p-2 w-96 h-96 border border-black ' +
        (isDarkMode && 'bg-black text-white')
      }
    >
      <button onClick={() => setIsDarkMode(!isDarkMode)}>Toggle</button>
      <div>
        <input
          className="border border-black w-72 px-2"
          type="number"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div>
        <h1>Nth Prime :{prime}</h1>
      </div>
    </div>
  );
};

export default Demo;
