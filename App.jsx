
import { increment,decrement,reset } from './store'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'

function App() {
 const count = useSelector((state) => state.value)
 const dispatch = useDispatch();
 return (
  <div>
    <h1>counter:{count}</h1>
    <button onClick={()=> dispatch(increment())}>+</button>
    <button onClick={()=> dispatch(decrement())}>-</button>
    <button onClick={()=> dispatch(reset())}>Reset</button>
  </div>
 )
}
export default App
