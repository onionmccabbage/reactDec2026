import { useState } from "react";

export default function RussianLosses() {

    const [russianLosses, setRussianLosses] = useState({});
    async function getRussianLosses() {
        try {
            const response = await fetch(
                `https://russianwarship.rip/api/v2/statistics/latest`
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();

            console.log(data);
            setRussianLosses(data)
        }
        catch (err) {
            console.error(err);
        }
        finally {
            //Do nothing
        }
    }
    let statsArray = [] // start with an empty array
    function makeArrayFromObjects() {
        // make the stats objects into an array
        let id_counter = 0
        for (const [k, v] of Object.entries(russianLosses.data.stats)) {
            statsArray.push({n:`${k}: ${v}`, id:id_counter})
            console.log(`stat: ${k} is ${v}`)
            id_counter += 1
        }
        // put each stat into a list item. Also include an ID
        const listItems = statsArray.map(   stat => <li key={stat.id}>{stat.n}</li>   );
        return listItems
    }

    let rus_date
    if (russianLosses.data) { // check if we have any data available
        rus_date = russianLosses.data.date
        statsArray = makeArrayFromObjects()
    }
    else {
        rus_date = "click the button to fetch the data"
        statsArray = 'watch here...'
    }

    return (
        <span><button onClick={() => getRussianLosses()}>Tell Me How Bad</button>
            <p>Date: {rus_date}</p>
            {statsArray}
        </span>
    );
}