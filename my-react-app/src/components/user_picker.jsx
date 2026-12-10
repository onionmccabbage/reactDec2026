import { useState } from "react"

// when we receive props, they might be simple single values or else an object
function UserPicker(props) {
    // set up the initial state
    // the state may be a simple single value or an object
    const [currentUser, setCurrentUser] = useState(props.defaultUser['fn'])
    // see what the 'props' are
    console.log(props)
    // all event handlers will automatically receive the event object
    function handleChange(event){
        setCurrentUser(event.target.value)
    }
    // we must return something... wrapped in a single root tag
    return (
        <>
        <section>
            <p>Current User: {currentUser}</p>

            <select onChange={e=> setUserCategory(e.target.value)}></select>
            <select onChange={e=> setUserCategory(e.target.value)}></select>

            {/* NB we don;t explicitly pass th evalue of 'e' (the event) */}
            <select onChange={handleChange}>
                <option>Ethel</option>
                <option>Floella</option>
                <option>Gerty</option>
                <option>Hooly</option>
            </select>
            <hr/>
            {/* we may grab object members using dot notation or [] */}
            <pre>{props.defaultUser.fn}</pre>
            <p>{props.defaultUser['fn']} age {props.defaultUser['age']}</p>
        </section>
        </>
    )

}
export default UserPicker