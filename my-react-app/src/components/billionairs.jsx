import { useState, useEffect } from "react";
import ListBills from './listBills'

export default function Billionairs() {
    const [numBills, setNumBills] = useState(10)
    const [bills, setBills] = useState([])
    useEffect(() => {
        async function fetchAllBillionairs() {
            try {
                const response = await fetch(
                    `https://billionairetracker.us/api/v1/rankings?limit=${numBills}`
                )
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                // grab the JSON and make an array from it
                const data = await response.json();
                setBills(data.data) // call the setter for 'todos'
                console.log(data)
            }
            catch (err) { console.log(err) }
        }
        fetchAllBillionairs()
    }, [numBills])
    function handleChange(event) {
        setNumBills(event.target.value)
    }
    return (
        <>
            How many billionairs (1-10)
            <input type="number" onChange={handleChange} value={numBills} min={1} max={10} />
            {bills && <ListBills bills={bills}></ListBills>}
            <hr />
            {/* convert any complex JavaScript structure to a simple string */}
            <pre>{JSON.stringify(bills)}</pre>
            <hr />
        </>
    )
}
