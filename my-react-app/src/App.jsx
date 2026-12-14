import { useState } from 'react'
import './App.css'
import UserPicker from './components/user_picker.jsx'
import RussianLosses from './components/k_russ.jsx'
import ToDos from './components/todos.jsx'
import Billionairs from './components/billionairs.jsx'
function App() {
  const [count, setCount] = useState(0)
  const def_user = {'fn':'Oenid', 'age':42}
  const def_user2 = 'Oenid'

  return (
    <>
      <header><h3>React with Vite</h3></header>
      <section>
        <Billionairs></Billionairs>
      </section>
      <section>
        <ToDos></ToDos>
      </section>
      <section>
        <RussianLosses />
      </section>
      <section>
        {/* we may choose to pass all props in a single object */}
        <UserPicker defaultUser={def_user}></UserPicker>
        {/* we may choose to pass each prop s a separate unit */}
        <UserPicker defaultUser={def_user2} otherProp = '32'></UserPicker>
        {/*this {{}} lets us write a n object literal inside the binding {} */}
        <UserPicker defaultUser={{fn:'Gerty', age:55}} ></UserPicker>
      </section>
      <aside>
        <img src='a.jpg' />
        <img src='b.jpg' />
        <img src='c.jpg' />
      </aside>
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
