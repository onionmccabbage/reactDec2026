import { useState } from 'react'
import './App.css'
import UserCategoryControl from '../components/UserCatControl.jsx'
import RussianLosses from '../components/RussianLosses.jsx'
 
function App() {
    const [count, setCount] = useState(0)
    const [date, setDate] = useState(new Date().toLocaleString())
    const def_user = 'T'
 
    return (
<>
<header><h3>React with Vite</h3></header>
<section>
<UserCategoryControl defaultUser={def_user} userColour='green' currentDate={date}></UserCategoryControl>
</section>
<section>
<RussianLosses></RussianLosses>
                {//RussianLosses.map(russianLosses, child =>
                 //    <div className="Row">
                 //        {child}
                 //    </div>
                 //    )
                }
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