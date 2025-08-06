import React from 'react'

function Card({num, onClick}) {
  return (
    <button onClick={() => onClick(num)} className='btn btn-secondary'>
        {num}
    </button>
  )
}

export default Card