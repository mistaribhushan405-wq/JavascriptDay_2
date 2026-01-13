console.log("This is my second tutorial")


var a = 7;
var b = "yash"
var c = "u"
console.log(a+b+c);
console.log(typeof a, typeof b, typeof c)

// NOT VALID
// var 55= "oi"

const a1 = 7;
console.log(a1);

// a1 = a1+8 ; THIS IS NOT ALLOWD YOU CANNOT CHANGED CONST

var a = 6;
{
    var a=66;       // VAR IS GLOBALLY SCOPE
    console.log(a);
}
console.log(a);

let d = 78;
{
    let d= 90; // LET IS BLOCKED SCOPE
    console.log(d);
}
console.log(d);

let x = "yash";
let y = 22;
let z = 3.55;
const g = true;
let q = undefined;
let r = null;   //TYPE OF NULL IS OBJECT

console.log(x,y,z,g,q,r);
console.log(typeof x,typeof y,typeof z,typeof g,typeof q,typeof r);

//OBJECT IN JS KEY-VALUE PAIR
let obj = {
    "name": "yash",
    "job ID":6744
}
console.log(o);
o.salary="50 cores";
o.name="rahul"; //WE CAN CHANGED KEY AND VALUE
console.log(o);
o.salary = "100 cores"; //WE CAN ADD MORE OPTIONS
console.log(o);
