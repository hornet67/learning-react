import Button from './button'
import { Card } from './button'
import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("")

  // useEffect Example
  useEffect(() => {
    console.log("Component rendered or name changed!")
    document.title = `You clicked ${count} times`
  }, [count, name])   // ← Run when these change

  return (
    <div>
      <h1>Counter: {count}</h1>

      <Button text="Increase" color="green" onClick={() => setCount(c => c + 1)} />
      <Button text="Decrease" color="red" onClick={() => setCount(c => c - 1)} />

      <hr />

      <h2>Your Name: {name || "___"}</h2>
      <input 
        type="text" 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name..."
        style={{ padding: "10px", fontSize: "16px", marginBottom: "20px" }}
      />

      <Card title="Status" description={`You have clicked ${count} times`} />
    </div>
  )
}

export default App