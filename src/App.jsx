import React, { useState } from 'react'
import {useSelector , useDispatch} from 'react-redux'
import {increment,decrement,incrementByAmount } from './redux/slices/counterSlice'

const App = () => {
  const count = useSelector((state)=>state.counter.value)
  const [num, setNum] = useState(5)
  const dispatch = useDispatch();
  
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{
        dispatch(increment());
      }}>Increment</button>
      <button onClick={()=>{
        dispatch(decrement());
      }}>Decrement</button>

      <input type='number'
      value={num}
      onChange={(e)=>{
        setNum(e.target.value)
      }} />
      <button onClick={()=>{
        dispatch(incrementByAmount(Number(num)));
      }}>Increment by amount</button>
    </div>
  )
}

export default App
