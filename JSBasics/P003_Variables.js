console.log("------------Redeclaration and Reinitialization-------");
//var is allowed redeclaration and Reinitialization

var id=101;
var id=201;
console.log(id); //201

var id="jay";
console.log(id);//jay

// reinitialization

id=301;
console.log(id); //301

id="Iphone";
console.log(id); //Iphone

// let - Redeclaration is not allowed but reinitialization is allowed

let toolName="Playwright";
//let toolName="Selenium"; //Cannot redeclare block-scoped variable 'toolName'
// when we want to declare changable data that is mutable date we use let
toolName="Selenium";
console.log(toolName); //Selenium

toolName="Playwright";
console.log(toolName); //Playwright

// const - Redeclation and Reinitialization not allowed

const vendorName="Microsoft";
//const vendorName="HP"; //Cannot redeclare block-scoped variable 'vendorName'.
//vendorName="HP"; //TypeError: Assignment to constant variable.


console.log("---------Global scope---------");

var fname="Himali";
let emailId="himali@gmail.com";
const location="US";

console.log("First name is: ",fname);
console.log("Email id is: "+emailId);
console.log("Location is: "+location);

console.log("-----calling globalscope data inside function-----");

function show()
{
console.log("First name is: ",fname);
console.log("Email id is: "+emailId);
console.log("Location is: "+location);
}

//call
show();


console.log("------functional Scope-----");

function showInformation()
{//local
    var browserName="Chrome";
    let browerVersion=159.56;
    const vName="Google";

    console.log("BrowserName is: "+browserName);
    console.log("BrowserVersion is: "+browerVersion);
    console.log("Vendor name is: "+vName);
    
}
showInformation();


console.log("----functional data calling outside the function----");

   // console.log("BrowserName is: "+browserName);//ReferenceError: browserName is not defined
    //console.log("BrowserVersion is: "+browerVersion);//ReferenceError: browerVersion is not defined
    //console.log("Vendor name is: "+vName);//ReferenceError: vName is not defined

    // if block

    if(true)
    {
        let tool1="Selenium";
        const tool2="Playwright";
        console.log(tool1);
        console.log(tool2);
    }

    //console.log(tool1);//ReferenceError: tool1 is not defined
    //console.log(tool2); //ReferenceError: tool2 is not defined

    let y=10;// global
    if(true)
    {
        let y=20; //block
        console.log(y); //20
        
    }
    console.log(y); //10 - outside of block

    console.log("--------------------");
    const t=10; //global
    if(true)
    {
        const t=20; //block
        console.log(t); //20-within block
        
    }
    
    console.log(t); //10 - outside block which is global


    console.log("--Scope--Global--Function--Block");
    var a=10;//Global
    console.log(a);//10

    function test1()
    {
        var a=20; //function
        console.log(a);//20
        if(true)
            {
                var a=30;//block scope not applicable to var
                console.log(a); //30 var a is reassigned to 30
               
            }
        console.log(a);     //30  reassigned value remains as block scope not applicable to var    
    }
    test1()
    console.log(a); //10
    
    console.log("----------let variable----------------")

    let b=10; //block
    console.log(b);//10
    
    function test2()
    {
        let b=20;//function
        console.log(b);//20

        if(true)
            {
                let b=30;//block
                console.log(b);      //30          
            }
        console.log(b);
    }
    test2();
    console.log(b);
    