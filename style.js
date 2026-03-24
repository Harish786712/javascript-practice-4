// Basic Functions (1–8)
//Create a function to print "Hello World"
/* function new1() {
    console.log("Hello world");
    
}
new1() */

/* Create a function that takes a name and prints:
Welcome <name> */
/* function new1(name) { 
    console.log("Welcome:- ", name); 
} 
new1("Harish")
 */

//Create a function to add two numbers and return the result
/* function addnums(num, num1) {
    return num + num1
    
}
console.log(addnums(2, 12)); */

//Create a function to check whether a number is even or odd
/* function checknum(num) {
    if(num%2===0) {
        console.log("Even");
        
    }else {
        console.log("Odd");
        
    }
    
}
checknum(1) */

//Create a function to find the square of a number
/* function findsquare(num) {
    console.log(num*num);
       
}
findsquare(5) */

//Create a function to return the largest of three numbers
/* function returnlargest(a, b, c) {
    if(a>=b && a>=c ) {
        return(a)
    }else if(b>a && b>c) {
        return(b)
    }else {
        return(c)
    }
    
}
console.log(returnlargest(4, 10, 50)) */

//Create a function with a default parameter (age = 18)
/* function defaultparams(name, age, gender = "Male") {
    console.log("My name is:- ", name);
    console.log("My age is:- ", age);
    console.log("My gender:- ", gender);
    
}
defaultparams("Harish", 18) */
//Create a function that returns full name (first name + last name)
/* function fullname(a, b) {
    return (`${a} ${b}`)
    
}
console.log(fullname("Spider", "Man")) */

//Return & Scope 
//Create a function that returns the multiplication of three numbers
/* function multinum(a, b, c) {
    return(a*b*c)
    
}
console.log(multinum(2, 6, 3));

 */
/* Write a function to demonstrate the difference between:
var
let
const */
/* function scopecheck() {
    if(true) {

    var a = "Black dog";
    let b = "White dog";
    const c = "orange dog";
    console.log(a); //block variable
    
    }
//console.log(a); //global variable
}
scopecheck() */

//Create a nested function (function inside another function)
/* function type1(a) {
    
    
    function type2(b) {
        console.log("Hello from :- ", b);
          
    }
    type2("Ragnar")//in nested should call 2nd function inside 1st function
    
}
type1("Harish") */

//Create a global variable and access it inside a function
/* let a = "Global variable"      //global means vealiable should be outsode the function and is accessable everywhere
function globalcall() {
    
    console.log(a);
    
}
globalcall() */

//Try accessing a block-scoped variable outside the block and observe the result
/* {
    let a = "Harish";

}
console.log(a); //ans : a is not defined */

/* Demonstrate hoisting behavior using:
var
let */
/* console.log(a);  //undefined

var a = "Harish";
console.log(b); //reference error

let b = "Harish" */

//Function Types
//Convert a normal function into an anonymous function
/* let anonymous = function(a) {
    console.log(a); //a function without name is anonymous function
}
anonymous("Hi") */

//Convert a normal function into an arrow function
/* let arrow = (a)=> {
    console.log(a);
    
}
arrow("Hi..") */

//Create an arrow function with single-line return
/* let a = (Firstname, Lastname) => `My name is ${Firstname} ${Lastname}`;

console.log(a("Iron", "man")); */ // => means return in single line

//Create a function expression and call it
/* let functionexpression = function (a) {
    console.log(a);
    
    
}
functionexpression("Hi") */

//Compare normal function vs arrow function using this
/* let a = (b)=> {
    console.log(b);
    
}
a("Hi")
 */

/* Create an IIFE (Immediately Invoked Function Expression) to print:
Executed immediately
 */
/* (function(a) {
    alert(`Executed immediatly by using ${a}`);
})("IIFE") */

//Callback & Higher Order Functions
//Create a function that accepts another function as an argument and executes it
/* function user1(add, sub, mul) { // user2, user3, mul
    console.log(mul);            //100
    add(50, 60)                  //user2- 50,60
    sub(70, 80)                  //user3-70,80
    
 }
 function user2(a, b) {          
    console.log(a+b);               //50+60=110
    
 }
 function user3(b, c) {
    console.log(b-c);               //60-70=-10
    
 }
 user1(user2, user3, 100)*/

 //Build a calculator using callback functions (add, sub, mul)

 /* function calculator(add, sub, mul) {
    add(10, 5);
    sub(10, 5);
    mul(10, 5);
}

function add(a, b) {
    console.log("Add:", a + b);  ///callback() means calling functing
}                                ///callback means passing function 

function sub(a, b) {
    console.log("Sub:", a - b);
}

function mul(a, b) {
    console.log("Mul:", a * b);
}

calculator(add, sub, mul);
  */

//Pass a function as an argument and print a custom message
/* function mainmessage(callback) {
    callback()
    //console.log("Main message") //just for understanding
}
function customessage() {
    console.log("Custom Message");
    
}
mainmessage(customessage) */

//Create a function that delays execution using a callback (simulate setTimeout)
/* let name1 = "Harish";
setTimeout(() => {     //set time out is mostly used in arrow function
    console.log("Today late by 10 sec and his name is:- ", name1);
    
}, 10000); */

//Create a custom map function using callback

//Currying
/* Convert a function:
add(a, b, c)
into currying format:
add(a)(b)(c)
 */
/* function curryingtype(a) {
    return function (b) {
        return function (c) {
            return (a+b+c)
            
        }
        
    }
}

console.log(curryingtype(10)(20)(30));

 */
//Create a multiply function using currying
/* function curryingtype(a) {
    return function type2(b) {
        return function type3(c) {
            return (a*b*c)
            
        }
        
    }
}
console.log(curryingtype(2)(3)(4));
 */

/* Create a greeting function using currying
greet("Hello")("John")("Good Morning" */

/* function greeting(a) {
    return function greeting1(b) {
        return function greeting2(c) {
            return (`${a} ${b} ${c}`)
            
        }
        
    }
}
console.log(greeting("Hello")("Harish")("Good morning")); */

//Create a generator function that yields 3 messages
/* function* messageGenerator() {
    yield "First message";
    yield "Second message";
    yield "Third message";
}
const gen = messageGenerator();

console.log(gen.next().value); // First message
console.log(gen.next().value); // Second message
console.log(gen.next().value); // Third message */

//Iterate a generator using for...of
/* function* messageGenerator() {
    yield "First message";
    yield "Second message";
    yield "Third message";
}
const gen = messageGenerator();

for (const message of gen) {
    console.log(message);
} */

//Create an infinite generator that produces numbers (1, 2, 3...)
/* function* numberGenerator() {
    let i = 1;

    while (true) {
        yield i;
        i++;
    }
}
const gen = numberGenerator();

console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3
console.log(gen.next().value); // 4
 */

//Spread Operator
//Merge two arrays using spread operator
/* let a = [1,2,3,4]
let b = [5,6,7,8]

let spreatop = [...a,...b]
console.log(spreatop);
 */

//Clone an object and modify one property
/* let obj = {
    username : "Harish",
    age : 20,
    Roll : "Software engineer"
}
let obj1 = {
    username : "Harish",
    age : 30,
    Roll : "Software engineer"
}
let updateobj = {...obj,...obj1}///this methoda updates value of secont obj if want both values give diff key values
console.log(updateobj);
 */

//Merge multiple arrays and add extra values using spread
/* let a = [1,2];
let b = [6,7];
let c = [3,9];
let merge = [...a,...b,1,2,2,...c]
console.log(merge);
 */

//Rest Operator
//Create a function that accepts unlimited arguments and returns the sum
/* function restuse(a,b,...c) {
    let sumof = c.reduce((sum, value)=> sum+value, 0)
    console.log(a+sumof);
    
    
}restuse(2,3,5,6,7,8) */

//Store extra arguments using rest operator and print them
/* function showExtra(a, b, ...rest) {
    console.log("Extra arguments:", rest);
}

showExtra(1, 2, 3, 4, 5, 6);
 */

//Create a function to find the maximum value using rest operator
/* function findMax(...nums) {
    return nums.reduce((max, val) => val > max ? val : max);
}

console.log(findMax(10, 5, 20, 8)); // 20 */

//Switch Case
//Create a switch case to print day name (1–7)

/* let getday = Number(prompt("Enter day in numbers"))
    switch(getday) {
        case 1:
            console.log("Sunday");
            break;
        case 2:
            console.log("Monday");
            break;
        case 3:
            console.log("Tuesday");
            break;
        case 4:
            console.log("Wednesday");
            break;
        case 5:
            console.log("Thursday");
            break;
        case 6:
            console.log("Friday");
            break;
        case 7:
            console.log("Saturday");
            break;
        default:
            console.log("Invalid day");
    } */

//Create a calculator using switch case (+, -, *, /)
/* function calculator(a, b, operator) {
    switch(operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            return b !== 0 ? a / b : "Cannot divide by zero";

        default:
            return "Invalid operator";
    }
}

console.log(calculator(10, 5, "+")); // 15
console.log(calculator(10, 5, "-")); // 5
console.log(calculator(10, 5, "*")); // 50
console.log(calculator(10, 5, "/")); // 2 */

/* Create a grade system using switch or conditions:
90+ → A
75+ → B
50+ → C
Below 50 → Fail */
/* function getGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 75) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}

console.log(getGrade(92)); // A
console.log(getGrade(80)); // B
console.log(getGrade(60)); // C
console.log(getGrade(40)); // Fail */

