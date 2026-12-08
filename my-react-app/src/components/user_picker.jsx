import { useState } from "react"

function UserPicker(props) {
    // set up the initial state
    const [currentUser, setCurrentUser] = useState(props.defaultUser)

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
        </section>
        </>
    )

}
export default UserPicker