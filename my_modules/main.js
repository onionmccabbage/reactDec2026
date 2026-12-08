// a main app
// we can make use of ES Modules
// we used to use comonJS with 'require'
// {} lets us import anything that has been exported
import {a} from './util.js'
import {c} from './util.js'
// here there are no brackets
// then we can import
import d from './util.js'

console.log(a, c(), d())

// immutable means unchangeable: once it is set, it cannot be changed
let s = 'words' // every string in JS is an immutable object
let arr = [1,2,3] // every array is a mutable object (we may change it after cration)
arr[2] = 99 // arrays are zero-based
console.log(arr) // [1, 2, 99]
// we cannot do this
// s[1] = 'W' // this will fail
s = 'changed' // our identifier 's' now points to a different string elsewhere in memrory
console.log(s)