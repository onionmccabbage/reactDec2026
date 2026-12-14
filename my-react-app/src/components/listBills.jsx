// build a component to render our list items
// NB this would usually be a separate module
import { useState } from "react"
// a new component
export default function ListBills(props) { // by convention we call this props
    function allBills (){
        return (
            props.bills.map((d)=><li key={d.slug} >{d.name} {d.networthusd}</li>)
        )
    }
    return (
        <ul>{allBills()}</ul>
    )
}