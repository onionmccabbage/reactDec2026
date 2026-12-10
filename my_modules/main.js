// a main app
// we can make use of ES Modules
// we used to use comonJS with 'require'
// {} lets us import anything that has been exported
import { a } from './util.js'
import { c } from './util.js'
// here there are no brackets
// then we can import
import d from './util.js'

console.log(a, c(), d())

// immutable means unchangeable: once it is set, it cannot be changed
let s = 'words' // every string in JS is an immutable object
let arr = [1, 2, 3] // every array is a mutable object (we may change it after cration)
arr[2] = 99 // arrays are zero-based
console.log(arr) // [1, 2, 99]
// we cannot do this
// s[1] = 'W' // this will fail
s = 'changed' // our identifier 's' now points to a different string elsewhere in memrory
console.log(s)

// ways to write functions
function fnA() { // old-skool way

}
const fnB = () => { // modern way

}
// variations on the modern way
// if there is precicely one argument and one line to be returned
// then we may drop the () and the {}
const fnC = x => x ** x // return the square of x
// if there are no args or several args we MUST use ()
const fnD = (a, b, c) => a * b * c
// if there is more than one line of code we MUST include {}
const fnE = x => { 
    if (x < 0) {
        return 'negative'
    }
    else {
        return 'positive'
    }
}
// we may also write anonymous function 
<select onchange={  e=>e.target.value  }></select>
<select onchange={  fnC  }></select>



// pure functions (idempotent)
const fnPure=(x)=>{
    return x*x // this is pure because the outcome is entirely driven by the input
}


// exception handling
// if there is a chance things might go wrong
try {
    // since the data is outside this app, we have no control of it
    d = await fetch(url)
}
catch {
    // if anything goes wrong, we run this block
    // strategies include:
    // try again (usually three attempts)
    // also we may log problems 
}
finally{ // always runs
    // a good place to tidy up
    // releae resources that may be left dangling by problems
}



