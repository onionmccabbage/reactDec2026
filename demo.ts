// this is a typescript
// Typescipt is ALWAYS converted to ECMAScript before being used

let a = 1 // by inference this is a number
let b:number = 4 // explicit typing

// let type v:Array<string> = []

function doStuff (x:string, y:boolean, z:Array<number> ):string{
    return 'done'
}

// a = 'hello' // wrong type