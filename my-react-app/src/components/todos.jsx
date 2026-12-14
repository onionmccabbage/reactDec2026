import { useState, useEffect } from "react";
import ListItems from "./listItems";

export default function ToDos() {
    // the initial state will be an empty array
    const [todos, setTodos] = useState([]) // immutable state is a pure function
    const [fetchCount, setFetchCount] = useState(0)
    // we need to respond to an effect - when the data has loaded
    // we may use any dependencies, but here 'todos' is a good choice
    // often a function literal, then an array of dependencies
    useEffect(() => {
        async function startFetching() {
            try {
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/todos`
                )
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                // grab the JSON and make an array from it
                const data = await response.json();
                setTodos(data) // call the setter for 'todos'
            }
            catch (err) {
                console.log(err)
            }
        }
        startFetching() // this is called on component load, when 'fetchCount' receives its first value
    }, [fetchCount])// call the function every time the 'fetchCount' changes
    // async function getTodos() {
    //     try {
    //         const response = await fetch(
    //             `https://jsonplaceholder.typicode.com/todos`
    //         )
    //         if (!response.ok) {
    //             throw new Error(`HTTP ${response.status}`);
    //         }
    //         // grab the JSON and make an array from it
    //         const data = await response.json();
    //         setTodos(data) // call the setter for 'todos'
    //     }
    //     catch (err) {
    //         console.log(err)
    //     }

    // }
    // design the UI
    return (
        <>
            {/* <button onClick={() => getTodos()}>Go</button> */}
            <button onClick={() => setFetchCount(fetchCount+1)}>Go</button>
            <div>{fetchCount}</div>
            {/* render the ListItems component */}
            <ListItems todos={todos}></ListItems>
            {/* <ul>    {todos.map((todo) => (<li key={todo.id}>{todo.title}</li>))}</ul> */}
        </>
    )
}