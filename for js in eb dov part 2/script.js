/*console.log(" hello everyone ")
console.warn('this is warning')
console.error('this is error')*/


/*var a = 10
var b = 20
console.log(a + b)
 alert('wrong')
 alert("this is alert")

var ans = confirm(' Are you 18+ ')

console.log(ans)

var naam = prompt(' Enter your name ')

console.log( 'username is',naam) */


/*JS Datatypes 

- premetive
  - Number (1,2,3,20.5,6.666666)
  - String ('a','muskan')
  - Boolean (true, false)
  - undefined 
  - Null 
  - Symbol
  - NaN

- Reference
 - Array
 - Objects
 - Functions 
 */
/*
 var b = 1

 if(b>5){
    console.log("correct")
 }
 else{
    console.log("not correct")
 }

 var age = prompt(' Enter your age ')

 if(age>18){
    console.log("You can vote")
 }
 else{
    console.log("You can't vote")
 }

 var a = 1 

 while(a <= 5){
    console.log(a)
    a++ 
 }

 for(var a = 0; a<5; a++)
{
    console.log("hello")
}

var a = 10
var b = '10'
if( a===b){
    console.log("shi hai ")
}
else{
    console.log("galat hai")
}

function walk(){
    console.log("I am okkk")
}

walk()

function sing(){
    console.log("I can't sing 🎤")
}

walk()
sing()
walk()
function dance(){
    console.log("I don't like dance 💃")
}

sing()
walk()
dance()

function greet(a){
    console.log("good morning",a)
}

greet(10)
greet(50)
greet("muskan")
greet("#") 

function abc(){
    console.log("hello")

    return 20
}

var a = abc()
console.log(a)

var abc = function(){
    console.log("hello jii")
}
abc()


var abc = ()=>{
    console.log("how are you madam")
}
abc()


const groom= "salmon"
const bride= "kat"

console.log(groom,"weds",bride)

var arr = [10,'muskan',20.22,'class','#']

console.log(arr) 

var arr = [10,20,30,40,50]
console.log(arr)

arr.push(70)
console.log(arr)

arr.pop()
console.log(arr)

var obj1 = {
    user: 'priya',
    age: 19,
    branch: 'science',
}

var obj2 ={
    user: 'komal',
    age: 20,
    branch: 'b-tech',
}

var obj3 ={
    user: 'nidhi',
    age: 19,
    branch: 'b-com',
}

console.log(obj1)
console.log(obj3)
console.log(obj2)
console.log(obj1)
console.log(obj3)

var user = {
    userName: 'muskan',
    age: 19,

    greet:function(){
        console.log("good morning")
        return 10
    }
}
console.log(user)
console.log(user.greet())

var arr = [
    {name:'muskan', age: 19},
    {name:'komal', age: 19},
    {name:'nidhi', age: 20}
]

console.log(arr)
console.log(arr[1])
console.log(arr[1].name)
*/

var a = document.querySelector('h1')
 a.innerHTML = "hello guysss"

 a.style.color = 'red'
 a.style.backgroundColor = "white"

 var a = document.querySelector("h1")

 a.addEventListener("dblclick",function(){
     a.innerHTML = "Good Morning"
     a.style.color = "green"
 })