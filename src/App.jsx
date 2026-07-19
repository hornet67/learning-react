import Button from './button'
import { Card } from './button' 
import {useState} from 'react'


function App() {
  const name = "sam";
  const isLoggedIn = false;
  const [count, setCount] = useState(0);

  return (
   <div>
      <h1>Counter: {count}</h1>

      <Button 
        text="Increase" 
        color="green" 
        onClick={() => setCount(count + 1)} 
      />

      <Button 
        text="Decrease" 
        color="red" 
        onClick={() => setCount(count - 1)} 
      />

      <Button 
        text="Reset" 
        color="blue" 
        onClick={() => setCount(0)} 
      />
    </div>
 
  )
}

export default App