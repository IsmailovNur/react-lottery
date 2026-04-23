import './App.css'
import Circle from './Circle.tsx';
import {useState} from 'react';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>([5, 11, 16, 23, 32]);

  const generateNumbers = () => {
    const newNumbers: number[] = [];

    while (newNumbers.length < 5) {
      const randomNum = Math.floor(Math.random() * (36 - 5 + 1)) + 5;

      if (!newNumbers.includes(randomNum)) newNumbers.push(randomNum);
    }

    newNumbers.sort((a, b) => a - b);
    setNumbers(newNumbers);
  };

  return (
    <div className='app'>
      <div className='lottery-card'>
        <h1 className='main-title'>Lottery "5" of 36</h1>
        <button className='btn-generate' onClick={generateNumbers}>
          New numbers
        </button>
        <div className='circles-container'>
          {numbers.map((num, index) => (
            <Circle key={index} cirleNum={num} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
