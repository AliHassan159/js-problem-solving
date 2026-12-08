// Q1     Personalized Greeting
// var Name =window.prompt('Enter Your Name')

// var age  =window.prompt('Enter Your Age')




// if( age == 20 ){
// console.log('Hello '+ Name +'! You are '+ age +' years old and you were born around 2006');
// }
// else if( age ==25 ){

// console.log('Hello '+ Name +'! You are '+ age +' years old and you were born around 1999');

// }

//======================================================================================================


//Q2  Currency Converter
// var num= Number(window.prompt('Enter your number'))


// var USD =(num / 47.214);
// var EUR =(num /54.34);
// var GBP =(num /61.95);


// console.log(`${num} EGP = $${USD} USD, €${EUR} EUR, £${GBP} GBP`);

//======================================================================================================


//Q3    Even or Odd Checker
// var num =Number(window.prompt('Enter Your number'))


// if(num%2==0){
//     console.log(`${num} is an even number`);
// }

// else{
//     console.log(`${num} is an odd number`);
    
// }

//======================================================================================================



//Q4      Time of Day Greeting  
// var num = Number(window.prompt('Enter Your Houre'))


// if( num >= 0 &&  num <= 11 ){
//     console.log('Good morning!');
    
// }
// else if( num >=12 &&  num <=17  ){
// console.log('Good afternoon!');

// }
// else if(  num >=18 && num <=23 ){
//     console.log('Good evening!');
    
// }

//======================================================================================================


//Q5      Average Score Calculator

// var score_1 = Number(window.prompt('Enter Your Score 1'));
// var score_2 = Number(window.prompt('Enter Your Score 2'));
// var score_3 = Number(window.prompt('Enter Your Score 3'));


// var average= (score_1 + score_2 + score_3) / 3;


// if(  average >=50 ){
//     console.log(`Average: ${average}, Status: Pass`);
    
// }
// else{
//     console.log(`Average: ${average}, Status: Fail`);

// }

//======================================================================================================



//Q6    Simple Calculator

// var num1 = Number(window.prompt('Enter num 1'));

// var num2 = Number(window.prompt('Enter num 2'));

// var operator = window.prompt('Enter  operator');



// switch (operator) {
    
// case '+' :
// console.log(`${num1} + ${num2} = `, num1 + num2);
// break;

// case '-' :
// console.log(`${num1} - ${num2} = `, num1 - num2);
// break;


// case '*' :
// console.log(`${num1} * ${num2} = `, num1 * num2);
// break;


// case '/' :
// console.log(`${num1} / ${num2} = `, num1 / num2);
// break;


// case '%' :
// console.log(`${num1} % ${num2} = `, num1 % num2);
// break;

// }

//=====================================================================================================


//Q7    Multiplication Table


// var num=Number(window.prompt('enter a number'));


// for(var i = 1 ;i<=10 ;i++){
//     console.log(`${num} * ${i} =`, num*i);
    
// }


//=====================================================================================================



//Q8      8. Even Numbers Printer



// for(var i=2 ; i<=10; i++){
//     if(i%2==0){
//     console.log(i);
//     }
// }

// حل تاني
// for(var i=2 ; i<=10; i+=2){
   
//     console.log(i);
    
// }



//=====================================================================================================





//Q9   Factorial Calculator


// var num = Number(window.prompt('Enter the num'))


// var fac=1;

// for(var i=num ;i>=1 ; i--){
    
//     fac*=i
    
// }
// console.log(fac);




//===================================================================================================





//Q10     Smallest Integer Finder


// var n = 1; 


// while (n * n <= 50) {
//   n++; 
// }


// console.log(n);



//==================================================================================================



//Q11    Value Swapper


// var num1 = Number(window.prompt('Enter num 1'));

// var num2 = Number(window.prompt('Enter num 2'));

// var box;




// var box = num1;
// var num1 = num2;
// var num2=box;


// console.log(`After Swapping: num1=${num1},`, `num2=${num2}` );


//===================================================================================================





//Q12   Movie Access Checker


// var age=Number(window.prompt('Enter Your age'));

// var hasTicket=window.prompt('Enter Your Ticket Status')



// if( age >=18 || hasTicket ==='yes' ){

// console.log('Access granted: true');

// }
// else{
//     console.log('Access granted: false');
    
// }




//====================================================================================================




//Q13     Largest Number Finder  



// var num1 = Number(window.prompt('Enter The number 1'));
// var num2 = Number(window.prompt('Enter The number 2'));
// var num3 = Number(window.prompt('Enter The number 3'));


// if( num1 > num2 && num1 > num3){

//     console.log(`Largest number is:`, num1);
// }

// else if( num2 > num1 && num2 > num3 ){

//  console.log(`Largest number is:`, num2);
// }

// else if( num3 > num1 && num3 > num2 ){

//  console.log(`Largest number is:`, num3);
// }




//====================================================================================================



//Q14     14. Salary Calculator  


// var hours = Number(window.prompt('Enter Your Hour'));

// var rate = Number(window.prompt('Enter Your rate'));


// var regular;
// var overtime;
// var total;


// var difference;
// var beating;



// if( hours > 40 ){

// //overtime
// difference = (hours-40);
// beating = rate * 1.5;
// overtime = beating * difference;


// //regular
// hours = hours - difference;
// regular = hours * rate;


// // total
// total = overtime  + regular;


// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// }

// else {
// regular =hours * rate;

// console.log(`Regular: $${regular}, Overtime: $0, Total: $${regular}`);

// }



//=====================================================================================================


//Q15  BMI Calculator


// var weight = Number(window.prompt('Enter The Weight'))

// var height=  Number(window.prompt('Enter The Height'))



// var bmi= weight / (height * height);


// if( bmi < 18.5){
//     console.log(`BMI: ${bmi} - Underweight`);
    
// }
// else if( bmi > 18.5 && bmi < 25){
//     console.log(`BMI: ${bmi} - Normal weight`);
    
// }
// else if( bmi > 25 && bmi <30){
//     console.log(`BMI: ${bmi} - Overweight`);
    
// }
// else{
//     console.log(`BMI: ${bmi} - Obese`);
    
// }



//======================================================================================================


//Q16  Shopping Cart Total


// var amount = Number(window.prompt('Enter Your amount'))


// var tax;
// var discount;
// var final;



// if( amount > 100 ){


// //tax
// tax= amount * 0.1;


// //disc
// discount= amount * 0.05

// //final
// final= amount + tax - discount;

// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);

// }

// else{

// tax= amount * 0.1;

// final=amount + tax;

// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $0, Final: $${final}`);

// }



//====================================================================================================


//Q17  ATM Simulator

// var operation = window.prompt('operation');


// var total;


// switch (operation){

// case '2':

// var amount = Number(window.prompt('amount'));
// var currentbalance = Number(window.prompt('currentbalance'));


// total = currentbalance - amount;

// console.log(`Withdrew $${amount}. New balance: $${total}`);
// break;


// case '3':

// var amount = Number(window.prompt('amount'));
// var currentbalance = Number(window.prompt('currentbalance'));

// total = currentbalance + amount;

// console.log(`Deposited $${amount}. New balance: $${total}`);
// break;


// case '1':

// var currentbalance = Number(window.prompt('currentbalance'));
// console.log(`Your balance is: $${currentbalance}`);
// break;

// }



//=====================================================================================================


//Q18     FizzBuzz



// for (var i = 1; i <= 100; i++) {

//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } 

//   else if (i % 3 === 0) {
//     console.log("Fizz");

//   } 

//   else if (i % 5 === 0) {
//     console.log("Buzz");

//   } 
//   else {
//     console.log(i);

//   }

// }



//======================================================================================================


//Q19   Star Pattern Printer

// var rows = Number(window.prompt('rows'))

// var Name =''

// for(var i = 1 ; i<=rows ; i++){

//     Name+='*'
//     console.log(Name);

// }



//======================================================================================================


//Q20  Sum of Digits

// var num = prompt("num");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);
