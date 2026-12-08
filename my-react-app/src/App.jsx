import { useState } from 'react'
import './App.css'
import UserPicker from './components/user_picker.jsx'

function App() {
  const [count, setCount] = useState(0)
  const def_user = {'fn':'Oenid', 'age':42}

  return (
    <>
      <header><h3>React with Vite</h3></header>
      <section>
        <UserPicker defaultUser={def_user}></UserPicker>
      </section>
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default App
