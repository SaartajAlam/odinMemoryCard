import React from 'react'
import { useState } from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

function App() {
  const [seen, setSeen] = useState(Array(9).fill(0))
  const [currentScore, setCurrentScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [numbers, setNumbers] = useState([1,2,3,4,5,6,7,8,9])

  function randomize(nums){
    let array = [...nums]
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
  }
    setNumbers(array)
  }

  function handleClick(number){
    if (seen[number - 1] === 1){
      setCurrentScore(0)
      setSeen(Array(9).fill(0))
    }
    else {
      setCurrentScore(currentScore + 1)
      if (currentScore + 1 > highScore) {
          setHighScore(currentScore + 1);
      }
      let newArr = [...seen]
      newArr[number - 1] = 1
      setSeen(newArr)
    }
      randomize(numbers)
    }

  return (
    <div>
      <Navbar currentScore={currentScore} highScore={highScore}/>
      <div className="m-3 grid grid-cols-3 gap-4">
        {numbers.map((number) => {
          return <Card key={number} onClick={() => handleClick(number)} num={number} />
        })}
      </div>
      <div className='flex justify-center'>
         <button className="btn btn-accent" onClick={() => randomize(numbers)}>Randomize</button>
      </div>
    </div>
  )
}

export default App