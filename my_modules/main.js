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