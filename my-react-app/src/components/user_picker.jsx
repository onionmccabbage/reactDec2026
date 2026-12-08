import { useState } from "react"

// when we receive props, they might be simple single values or else an object
function UserPicker(props) {
    // set up the initial state
    // the state may be a simple single value or an object
    const [currentUser, setCurrentUser] = useState(props.defaultUser['fn'])

    function handleChange(event){
        setCurrentUser(event.target.value)
    }
    // we must return something... wrapped in a single root tag
    return (
        <>
        <section>
            <p>Current User: {currentUser}</p>
            <select onChange={handleChange}>
                <option>Ethel</option>
                <option>Floella</option>
                <option>Gerty</option>
                <option>Hooly</option>
            </select>
            <hr/>
            <pre>{currentUser | json}</pre>
            <p>{props['fn']} age {props['age']}</p>
        </section>
        </>
    )

}
export default UserPicker