import { useState } from 'react'
import './App.css'
import UserPicker from './components/user_picker.jsx'

function App() {
  const [count, setCount] = useState(0)
  const def_user = 'Oenid'

  return (
    <>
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
