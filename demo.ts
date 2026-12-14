// this is a typescript
// Typescipt is ALWAYS converted to ECMAScript before being used

let a = 1 // by inference this is a number
let b:number = 4 // explicit typing

// let type v:Array<string> = []

function doStuff (x:string, y:boolean, z:Array<number> ):string{
    return 'done'
}
let values = [1,2,3,4,5]
let arr = []
for (let i in values){
    arr.push(i)
}
for (let i in arr){
    arr.pop() // removes the top-most member
    arr.unshift()// adds to the lowest member
    arr.shift()// removes from the botton
}


// a = 'hello' // wrong type