import { useState, useEffect } from "react"
function Losses() {
    // consume data from an API with fetch
    // populate a stateful object
    // show some data in the page
    const [losses, setLosses] = useState({})
    const [trigger, setTrigger] = useState(false)
    const [url, setUrl] = useState('https://russianwarship.rip/api/v2/statistics/latest')

    useEffect(() => {
        async function getData() {
            const response = await MyAPI.getData(someId)
        }
        getData();
    }, [trigger]); // Or [] if effect doesn't need props or state

    function handleClick() {
        setTrigger = true // this causes the useEffect to respond to the trigger dependency
    }

    async function getData() {
        try {
            await fetch(url)
                .then((d) => {
                    setLosses = d.json()
                })

        }
        catch {
            return 'something went wrong'
        }
    }
    return (
        <>
            <h3>Losses</h3>
            <button onClick={handleClick}>Get Data</button>
            {losses ?
                <p>watch here...</p> :
                <p>{losses}</p>
            }
        </>
    )
}
export default Losses