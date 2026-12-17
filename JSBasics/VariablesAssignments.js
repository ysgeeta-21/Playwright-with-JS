/*
Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.
*/

//Q1.
var a = 10;
var a = 20;
console.log(a); // 20, No error, Redeclarationa and reassignment allowed

//Q2.
let a = 10;
a = 20;
console.log(a); //20, No error, for let variables reassignment allowed

//Q3.
const a = 10;
a = 20; //reassignment to constant variable not allowed
console.log(a); //TypeError: Assignment to constant variable.

//Q4.
console.log(a); //Undefinded, var datatype is fully hoisted
var a = 100;


//Q5.
console.log(a); // ReferenceError: Cannot access 'a' before initialization
let a = 100;


//Q6.
var x = 10;
if (true) {
    var x = 20; //block scope not applicable to var
}
console.log(x); //20, block scope not applicable to var hence reassignmnent to 20

//Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);//20 block scope
}
console.log(x); //10 global scope


//Q8.
const user = {
    name: "Priyanka"
    };

user.name = "Neha";
console.log(user.name);//Neha

//Part 2: Understand Variable Scope

//Q9. Identify the scope of each variable.
var a = 10; //global scope
let b = 20;  //global scope
const c = 30;  //global scope

function display() {
    var d = 40; // function scope
    let e = 50; // function scope
    const f = 60; // function scope
   /* console.log(d);
console.log(e);
console.log(f);
console.log(a);
console.log(b);
console.log(c);
*/
}
display();
/*Identify which variables are:
- Global scope variables. - a, b, c
- Function scope variables. - a, b, c, d, e, f
- Block scope variables.
*/



//Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);//200, functional scope
}
test();
console.log(a); //100, Global scope
//Explain variable shadowing.


//Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a); // 10, block scope not applicable to var
    console.log(b); //ReferenceError: b is not defined
    console.log(c);  //ReferenceError: c is not defined
}
demo();
//Identify which statements execute successfully and which produce errors.


//Q12.
var x = 10; //Global scope
function outer() {
    var y = 20; //functional scope
    function inner() {
        var z = 30;
        console.log(x); //Global and functional scope
        console.log(y); //functional scope
        console.log(z); //functional scope
    }

    inner();
}

outer(); // 10,20,30


//Part 3: Find the Error

//Q13.Identify and correct the error.

//javascript //ReferenceError: javascript is not defined
let a = 10;
//let a = 20; // SyntaxError:variable a is already declared
a = 20;
console.log(a);


//Q14. Identify and correct the error.

let word="javascript"; //ReferenceError: javascript is not defined
console.log(word);

//const name; //initialization is missing in const declaration
const name1 = "Priyanka";
console.log(name1);


//Q15. Identify and correct the error.

//javascript //ReferenceError: javascript is not defined
let age=25;
{
    console.log("------------inside block-------------");
    const age = 30;//block scope
    console.log(age);
}
console.log("------------outside block-------------");
console.log(age);//ReferenceError: age is not defined, hence need to declare age outside block scope


//Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    //var x = 30; //SyntaxError: Identifier 'x' has already been declared
    x = 30;
    console.log(x);
}

test();
console.log("---outside function----");
console.log(x);