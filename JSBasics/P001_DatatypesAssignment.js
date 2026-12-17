/* 1. Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.
*/

let age=25;
console.log("Age is:",age);
console.log("Type of age:",typeof(age));

let language="JavaScript";
console.log("Programming Language is:",language);
console.log("Type of Programming Language is:",typeof(language));

let apply=true;
console.log("Application is:",apply);
console.log("Type of Application is:",typeof(apply));

let balance;
console.log("Balance is: ",balance);
console.log("Tyoe of balance is:",typeof(balance));

let adharNum=null;
console.log("Adhar Number is: ",adharNum);
console.log("Tyoe of Adhar Number is:",typeof(adharNum));

let num=123.45;
console.log("Number is: ",num);
console.log("Tyoe of Number is:",typeof(num));

let bigNum=12345678901234567890n;
console.log("Big Number is: ",bigNum);
console.log("Tyoe of Big Number is:",typeof(bigNum));


/* 2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables
*/

let empName="Jhon";
console.log("Employee Name is:",empName);

let empId=1001;
console.log("Employee Id is:",empId);

let empStatus=false;
console.log("Employee Status is:",empStatus);

let empSal;
console.log("Employee Salary is:",empSal);

let empEmail = null;
console.log("Employee Email is:",empEmail);

let empBonus = 12345678901234n;
console.log("Employee Bonus is:",empBonus);


/*3. Predict the Output
Without running the code, predict the output:
*/
console.log(typeof 100); // number
console.log(typeof "100"); // string
console.log(typeof true); //boolean
console.log(typeof undefined);//undefined
console.log(typeof null);//object
console.log(typeof 100n);//bigint

/* 4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.
*/
let student={
    studName:"Gagan",
    studAge:20,
    studPercentage:90,
    courseCom:true,
    studGrade:'A'
}
console.log("Student Information:",student);

let userName;
let userEmail = null;

console.log("User name is: ",userName);
console.log("Tyoe of User name is:",typeof(userName));

console.log("User Email is: ",userEmail);
console.log("Tyoe of User Email is:",typeof(userEmail));

/*
1.	What is the difference between undefined and null?
Undefined is generally no value is assigned; null is intentional absence of value.

2.	What does typeof userName return?
Undefined

3.	What does typeof userEmail return?
Object

4.	Why is typeof null considered unusual in JavaScript?
“null” is primitive data type, but typeof null returns “object” because of historical legacy behaviour.
typeof null returns “object” because of historical bug in JavaScript’s original implementation. Although null is primitive value, this behaviour was retained for backword compatibility, so it is now considered a legacy behaviour of language.
*/