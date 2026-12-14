// build a component to render our list items
// NB this would usually be a separate module
import { useState } from "react"
// a new component
export default function ListItems(props) { // by convention we call this props
    const [showAll, setShowAll] = useState(true)
    // filter these data to only show 'completed=true' values
    function filterTodos (){
        const done = props.todos.filter( (todo) =>(todo.completed==true) )
        return (
            done.map((d)=><li key={d.id} >{d.title} {d.completed.toString()}</li>)
        )
    }
    // show all these data
    function allTodos (){
        return (
            props.todos.map((d)=><li key={d.id} >{d.title} {d.completed.toString()}</li>)
        )
    }
    return (
        <>
        <button onClick={()=>setShowAll(!showAll)}>toggle completed</button>
        <div>{showAll.toString()}</div>
        {showAll && <ul>{allTodos()}</ul>}
        <hr/>
        {!showAll && <ul>{filterTodos()}</ul>}
        </>
    )
}