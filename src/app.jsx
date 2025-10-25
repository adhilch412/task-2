
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function app() {

  const count=useSelector((state)=>state.counter.count);
  const message=useSelector((state)=>state.message.message);
  const dispatch=useDispatch();

  return (
    <div>
        <div style={{ textAlign: 'center', marginTop: '50px' }}></div>
      
    <h2>{count}</h2>
    <h1>{message}</h1>


    <button onClick={()=> dispatch({type:"INCREMENT"})}>+</button>
    <button onClick={()=> dispatch({type:"DECREMENT"})}>-</button>
 <button onClick={() => dispatch({ type: 'CHANGE_MESSAGE', payload: 'Keep going!' })}>
         Change Message
      </button>

    </div>
  )
}

export default app;
