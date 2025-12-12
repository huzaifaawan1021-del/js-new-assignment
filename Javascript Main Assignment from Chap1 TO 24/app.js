//Chapter#1  Alerts
//1.
//alert("Welcome to javascript")
//2.
// var userName = prompt ("enter username")
// alert(userName)
// 3.
// var favColor = prompt ("enter your favourite color")
// alert(favColor)

// Chapter#2   Variables for String 
// 1.
// var firstName = "HuzaifaAwan"
// var lastName = "SajjadAwan"
// alert(firstName+ " " +lastName)
// 2.
// var cityName = "Karachi"
// alert("you live in " +  cityName)
// 3. 
// var hobby = "Marketing"
// alert(hobby)

// Chapter#3   Variables for Numbers 
// 1.
// var num1 = 12;
// var num2 = 8 ;
// alert(num1+num2)
// 2.
// var marks = prompt("enter your marks")
// if (marks>=50){
//     alert("pass")
// } else{
//     alert("fail")
// }
// 3. 
// var age = prompt("enter your age")
// if (age>18) {
//     alert("your age is above 18")
// }

// Chapter#4   Variables Names legal Illegal 
// 1.
// var user_Name = "Huzaifa"
// var $userName = "Huzaifa Awan"
// var userName123 = "Huzaifa Sajjad"
// alert(user_Name )
// alert( $userName )
// alert(userName123)
// 2.
// var 123userName = "huzaifa"
// var user-Name = "huzaifa awan"
// var user Name = "huzaifa sajjad"
// alert(123userName)
// alert(user-Name)
// alert(user Name)
// 3.
// var array = ["a" , "b" , "c"]
// alert(array)

//Chapter#5 Math Expressions: Familiar operators
// 1.
// var num1 = 9 ;
// var num2 = 8 ;
// alert(num1+num2) 
// alert(num1-num2)
// 2.
// var num = 20;
// var num1 = 20;
// alert( num*num1)
// alert( num/num1)
// alert( num%num1)
// 3.
// var a = 21;
// ++a;
// alert(a)

//Chapter#5 Math Expressions: Unfamiliar operators
// 1.
// var num = 10;
// ++num;
// alert(num)
// --num;
// alert(num)

// 2.
// var numb = 10;
// numb+=10
// alert(numb)
// numb-=5
// alert(numb)
// numb*=2
// alert(numb)
// numb/=3
// alert(numb)

// 3.
// var number = 10;
// number*=3
// alert(number)
// number/=3
// alert(number)

//Chapter#6 Math Expressions: Eliminating ambiguity
// 1.
// var num = 10;
// num=(num+20*2)
// alert(num)
// 2.
// var num = 5;
// num=(num*2+10-15)
// alert(num)
// 3.                                                          INCOMPLETE
// var numb = 10;
// var num = (numb+10) * (numb/2)
// alert(num)

// Chapter#8 - Cocatination test Strings 
// 1.
// var firstName = "huzaifa"
// var lastName = "awan"
// var fullName = firstName+ " " +lastName
// alert(fullName)
// 2.
// var greet =  "Hello!" ;
// var user = prompt("enter your city")
// alert(greet + " " + user)
// 3.
// var num = "hello" ;
// var num1 = "huzaifa" ;
// var num2 = "awan" ;
// alert(num + " " + num1+ " " + num2)

// Chapter#9 - Prompts
// 1.
// var user_Color = prompt("enter your favourite color ") 
// alert("your favourite color is" + " " + user_color)
// 2.
// var user_Age = prompt("enter your age ") 
// alert("your age is" + " " + user_Age)
// 3.
// var user_Fruit = prompt("enter your favourite fruit ") 
// alert("your favourite fruit is" + " " + user_Fruit)

// Chapter#10 - if statements
// 1.
// var num = 11;
// if (num>10){
//     alert(num + " " + "is greater than 10")
// }
// 2.
// var marks = prompt("enter your marks") ;
// if (marks>=50){
//     alert(marks + " " + " marks Pass")
// }
// 3.
// var age = prompt("enter your age") ;
// if (age<18){
//     alert(age + " " + " minor")
// }

//Chapter#11 - Comparison operators
// 1. 
// var num1 = 20;
// var num2 = 10;
// if (num1>num2){
//     alert(num1 +" "+ "is greater than" +"  " + num2 )
// }
// 2.
// var num1 = 20;
// var num2 = 10;
// if (num1==num2){
//     alert(num1 +" "+ "is equal to" +"  " + num2 )
// } else{
//     alert(num1 +" "+ "is not equal to" +"  " + num2 )
// }
// 3.
// var num1 = 2;
// var num2 = 10;
// if (num1<=num2){
//     alert(num1 +" "+ "is less than" +" " + num2 )
// }

// Chapter#12 - if else and else if statements
// 1.
// var marks = +prompt("enter your marks")
// if (marks>=90){
//     alert("B")
// } else if (marks>=70){
//     alert("C")  
// } 
// 2.
// var age = +prompt("enter your age")
// if (age<12 || age<18){
//     alert("Teen")
// } else if (age>=18){
//     alert("Adult")
// }
// 3.
// var temp = +prompt("enter today temperature")
// if (temp>=30){
//     alert("Hot")
// } else if (temp>=20){
//     alert("Warm")
// } else if(temp>=10){
//     alert("Cold")
// }

// Chapter#13 - Testing sets of Condition
// 1.
// var num = +prompt ("enter any number for cheking positive or even")
// if (num>0 || num%2===0){
//     alert("True")
// }
// 2.
// var num = +prompt ("enter your marks ")
// if (num>=50 && num<=100){
//     alert("Valid Marks")
// }
// 3.
// var num = +prompt ("enter your marks ")
// if (num%3===0 || num%5===0){
//     alert("True")
// }

// Chapter#14 - if statements nested
// 1.
// var age = 20;
// var hasId = true;
// if (age >= 18 && hasId === true) {
//     alert("Allowed")
// } else {
//     alert("Not allowed")
// }
// 2.
// var num = +prompt("enter any number")
// if (num > 0) {
//     if (num % 2 == 0) {
//         alert(`Positive Even Number`)
//     } else {
//         alert(`Odd Positive Number`)
//     }
// } else{
//     alert("negative number")
// }   if (num < 0) {
//     if (num % 2 == 0) {
//         alert(`Negative Even Number`)
//     } else {
//         alert(`Odd Negative Number`)
//     }
// } else {
//     alert("Number is Zero")
// }
// 3.
/*
var marks = +prompt("enter your marks")
var extraCredit = false ;
if (marks>=50 && extraCredit===true){
    alert("you are passed with extra credit")
}else if(marks>=50) {
    alert("Passed")
} else{
    alert("fail")
} */

// let arr = [1, 2, 3]
// let arr2 = [4, 5, 6]
// for (let i = 0; i < arr.length; i++) {
//     for (let j = i; j < arr2.length; j++) {
//         alert(arr[i] + arr2[j])
//         // break
//     }
// }

// Chapter#15 - Arrays
// 1.
// var fruits = ["apple", "banana", "grapes", "oranges"]
// alert(fruits)
// 2.
// var num = [1, 2, 3, 4]
// alert( "First"  +" "+  num.shift() )
// alert( "Last" +" "+ num.pop() )
// 3.
// var fruits = ["blue", "green", "red", "yellow"]
// alert(colors)

// Chapter#16 - Arrays: adding and removing elements 
// 1.
// var arr = ["apple" , "mango" , "banana"]
// arr.push("Watermellon")
// alert(arr)
// 2.
// var arr = ["apple" , "mango" , "banana"]
// arr.pop()
// alert(arr)
// 3.
// var array = ["apple" , "mango" , "banana"]
// array.unshift("orange")
// alert(array)
// array.shift()
// alert(array)

// Chapter#17 - Arrays: removing, inserting, and extracting elements
// 1.
// var array = ["blue", "green","red","yellow"]
// array.splice(1,1,"gray")
// alert(array)
// 2.
// var array = ["blue", "green","red","yellow"]
// array.splice(2,1,"black")
// alert(array)
// 3.
// var array = ["blue", "green","red","yellow"]
// var arr = array.splice(1,4)
// alert(arr)

// Chapter#18 - for loops
// 1.
// for (i=1; i<=5; i++){
//     alert(i);
// }
// 2.
// var arr = ["blue","green","red"]
// for (let i=0; i<=arr.length; i++){
//     alert(arr[i])
// }
// 3.
// for (let i=1; i<=10; i+=2){
//     alert(i)
// }

// Chapter#19 - for loops: flags, Booleans, array length, and breaks
// 1.
// let arr = [1, 2, -3, -5, 67, 1, 2, 3, 5, 10]
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < 0) {
//         break;
//     }
//     console.log(arr[i]);
// }

// let arr = [1, 3, 2, 5]
// var fg = false
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i] %2==0){
//         fg = true
//         break
//     }
//     console.log(arr[i]);

// }


// let arr = [1,23,4,44,50,51,66,90]
// for(let i =0; i<arr.length; i++){
//     if(arr[i] >50){
//         break
//     }
//     console.log(arr[i]);

// }


// Chapter#20 - for loops nested
// 1.
// for (let i = 1; i < 4; i++) {
//     // for(let j = i ; j)
//     for (let j = 1; j < 11; j++) {
//         console.log(`${i} x ${j} = ${i * j}`);

//     }
// }


// let arr = [[12,13],[14,15],[16,17]];
// for(let i = 0 ; i<arr.length; i++){
    
//     for(let j = 0 ; j<arr[i].length; j++){
//         alert(arr[i][j])
//     }
    
// }

// let arr = [1,2,3]
// let arr2 = [1,2,3]
// for(let i = 0; i<arr.length; i++){
 
//     for(let j = 0 ; j<arr2.length; j++ ){
//         console.log(`${arr[i] + arr2[j]}`);
        
//     }
    
// }

// Chapter#21 - Changing case
// 1.
// var str = "pakistan"
// var word = str.toUpperCase()
// alert(word)
// 2.
// var str = "PAKISTANI"
// var word = str.toLowerCase()
// alert(word)
// 3.
// var str = "pakistan"
// var first = str.charAt(0).toUpperCase()
// var last = str.slice(1)
// var result = first+last
// alert(result)

// Chapter#22 - Strings: measuring length and extracting parts
// 1.
// var str = "Javascript"
// alert(str.length)
// 2.
// var string = "javascript"
// alert(string.slice(0,3))
// 3.
// var string = "javascript"
// alert(string.slice(7,10))

// Chapter#23 - Strings: finding segments
// 1.
// var string = "Javascript is aweosome"
// alert(string.indexOf("is"))
// 2.
// var string = "Javascript is aweosome"
// alert(string.lastIndexOf("s"))
// 3.
// var sen = "ali and sami are best friends and they play cricket together"
// var word = "and"
// if (sen.includes(word)){
//     alert("substring exist") 
// } else{
//     alert("substring not exist")
// }

// Chapter#24 - Strings: finding a character at a location
// 1.
// var str = "pakistaniii"
// alert(str.charAt(2))
// 2.
// var str = "pakistaniii"
// alert(str.charAt(10))
// 3.
// var str = "pakistaniii"
// alert(str.charAt(5))

// Chapter#25 - Strings: replacing characters
// 1.
// var str = "the north pole"
// alert(str.replace("north","NORTH"))
// 2.
// var str = "javascript"
// alert(str.replaceAll("a","A"))
// 3.
// var str = "the north pole"
// alert(str.replace("the","The"))

// COMPLETED ALL 25 OUT OF 25 CHAPTERS






















