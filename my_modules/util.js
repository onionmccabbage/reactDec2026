// some useful utilities

export const a = 'hello'
let b = 42 // not available elsewhere
export function c(){ // older syntax
    return 'from fn'
}

const d = ()=>{ // newer syntax for a function

}
// we may choose to export anything as default
export default d