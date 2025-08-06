import React from 'react'

function Navbar({currentScore, highScore}) {
  return (
    <div className='bg-primary-content p-4'>
        <div className='flex justify-between'>
            <h1 className='text-3xl'>Memory Card Game</h1>
            <div>
                <p className='text-3xl'>Current Score: {currentScore}</p>
                <p className='text-3xl'>High Score: {highScore}</p>
            </div>
        </div>

    </div>
  )
}

export default Navbar