/*
Hoisting
=============
- Javascript behaviour where declaration always processed before code execution
- Javascript processes declarection during the creation phase before excuting code line by line
- variables and function declarations are processed before any code is executed
- var type variable and function declarations are fully hoisted
- let and const type variable and function expression(Anonymous+Arrow) functions are also
hoisted but they never initializied during creation phase , they remain inside TDZ so 
before initilization if you call you will get Reference error


What is the Temporal Dead Zone (TDZ)? 
The Temporal Dead Zone (TDZ) is the time between when a variable 
is hoisted and when it is initialized (assigned a value) in the code. 
During this period, accessing the variable will throw a 
ReferenceError — even though the variable exists in memory.
*/

// var datatype is fully hoisted
console.log(x); //undefined
var x=50;
console.log(x); //50


//console.log(y);//ReferenceError: Cannot access 'y' before initialization
let y=100;
console.log(y);

//console.log(temp);//ReferenceError: Cannot access 'temp' before initialization
const temp=10.8;
console.log(temp);


// function declaration is fully hoisted but function expression are not fully hoisted

//Register();
//login(); //ReferenceError: Cannot access 'login' before initialization
//search(); //ReferenceError: Cannot access 'search' before initialization

function Register()
{
    console.log("---This is Register feature---");
    
}

let login=function()
{
    console.log("---This is login feature---");
    
}

let search=()=>
    {
        console.log("--This is search feature--");
        
    }

    Register();
    login();
    search();
