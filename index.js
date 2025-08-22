// console.log(this) // {}

const bla = function () {
    console.log(this) // Global object
}

// bla()


const bla1 = () => {
    console.log(this)
}



const obj = {
    name: "123",
    getName: function () {
        console.log(this)
    },

    getArrowName: () => {
        console.log(this)
    }
}

// obj.getName()
// obj.getArrowName(); // dotnotation context/this

// node js - server; {} - this module.exports

// browser - web; {} - window object





// for(let i = 1; i > 0; i++){
//     console.log(i)
// }


// 0 "" false null undefined NaN

// !!


// !== 

// typeof



// string

let str = "sdfsdfsdfasdsf" // f - l

let newStr = ""

for(let i = 0; i < str.length; i++){
    if(str[i] === "f") {
        str[i] = "fdsf"; // ar shecvlis
        newStr += "l"
    } else {
        newStr += str[i];
    }
}




// console.log(str, newStr)

// str = "asd"

// console.log(str)

// const arr = [1, 2, 3, 4]

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] % 2 !== 0){
//         arr[i] = arr[i] + 1;
//     }
// }




str[10] // str.charAt(10)


        


// NIKa    N        IKA

function capitalize(name) {
    return name.toUpperCase().slice(0,1).concat(name.slice(1).toLowerCase());
}






// splice -- array

// toUpperCase() toLowerCase() slice() charAt .at() 



console.log(str[str.length - 1], str.at(-8), str.charAt(-1))


const nums = `123\r123\r123
\n
${capitalize("LIZI")}
123`;  
console.log(nums)


// function toLower(str) {

//     let newStr = ""

//     for(let i = 0; i < str.length; i++) {
//         if(str[i] !== str[i].toLowerCase()){
//             let code = str.charCodeAt(i) + 32;
//             let lower = String.fromCharCode(code)
//             newStr += lower
//         } else {
//             newStr += str[i]
//         }
//     }
//     return newStr;
// }

// console.log(capitalize("NIkA"))



let line = str.replaceAll("f", "l")


let xazi = "    sdfsdfsdfsdf            "

console.log(xazi.trimEnd()); // trim, trimStart, trimEnd



// for(let i = 0; i < str.length; i++){
//     if(str[i] === "f") {
//         str[i] = "fdsf"; // ar shecvlis
//         newStr += "l"
//     } else {
//         newStr += str[i];
//     }
// }



const lorem = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
`
// slice

console.log(lorem.indexOf("123"))

console.log(lorem.slice(-18, -1)) // allow negatives
console.log(lorem.substring(-18, -1)) // only positive

console.log(lorem.substr(-20, 5)) // allow start negative


console.log(lorem.includes("dolor")) // includes

console.log(lorem.startsWith("\n"))
console.log(lorem.endsWith("1231432"))


// Numbers


// Int -123 123

// -12.5 Float

const num = 123.05;

console.log(num.toString(10))

console.log(Math.round(num));

console.log(Math.floor(num))

console.log(Math.ceil(num))

// console.log(Math.round(num.toFixed(2) * 10)/10)


console.log(Math.round(Math.random() * 10)); // Pseudorandom



// isNan isFinite

const zoma = "1000.5px"


console.log(parseFloat(zoma)) // parseInt

console.log(isNaN(0 / 0))

// 10 ** 2

// Math.pow(10, 2)












































