console.log("------------Function declaration---------------------");

function test1()
{
    console.log("----Function declaration is calling---");
    
}

test1();
console.log(typeof test1);

console.log("--------Anonymous Function-------------");

let test2=function()
{
    console.log("Anonymous function is calling");
}

test2();
console.log(typeof test2);

console.log("--------Arrow Function-------------");

let test3=()=>{console.log("Arrow function is calling");};

test3();
console.log(typeof test3);


var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();

function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
       // console.log(b);
    //console.log(c);
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();

let a = 10;
let a = 20;

console.log(a);



const name;
name = "Priyanka";

console.log(name);

var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();
