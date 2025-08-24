// this is parctice system in js 
// let n1=1;
// let n2=2;
// let n3=3;
 
// if(n1<n2 && n1<n3){
//     console.log("n1 is minimum")
// }else if(n2<n1 && n2<n3){
//     console.log(' n2 is minimum ')
// }else {
//   console.log('n3 is minimum');
// }



// let m1 = 40, m2 = 35, m3 = 50;

// if(m1 >= 33 && m2 >= 33 && m3 >= 33){
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }

// function primeCheck(n){
//     if(n < 1) {
//         console.log("Not prime number");
//         return;
//     }

//     for(let i=2; i<n; i++){
//         if(n % i == 0){
//             console.log("Not prime number"+n);
//             return;
//         }
//     }

//     console.log("Prime number"+n);
// }

// primeCheck(2);
// Dry Run for primeCheck(25)
// Function call:
// primeCheck(25) → ab execution function primeCheck ke andar chala gaya, aur n = 25 store ho gaya.

// First if(n <= 1) check:

// Condition: 25 <= 1 ❌ (false hai).

// Isliye yeh block skip ho gaya.

// Loop start:

// for(let i=2; i<n; i++) → Matlab loop i = 2 se shuru hoga aur i < 25 tak chalega.

// First iteration (i = 2):

// Check: 25 % 2 == 0 ?

// 25 % 2 = 1 (remainder 1).

// ❌ Condition false.

// Isliye kuch print nahi hua, loop next iteration par chala gaya.

// Second iteration (i = 3):

// Check: 25 % 3 == 0 ?

// 25 % 3 = 1.

// ❌ False. Loop continue.

// Third iteration (i = 4):

// 25 % 4 = 1.

// ❌ False. Loop continue.

// Fourth iteration (i = 5):

// 25 % 5 = 0.

// ✅ Condition true!

// Matlab 25 ko 5 se divide kiya to remainder 0 aaya → 25 ek divisible number hai.

// 👉 Ab console.log("Not prime number") execute hoga.
// 👉 Phir return; aayega → iska matlab function ka execution yahi ruk gaya.

// Loop aur baaki code skip ho gaya:

// Kyunki return aa chuka tha, function turant band ho gaya.

// Isliye last line "Prime number" kabhi execute nahi hui.

// Final Output:
// typescript
// Copy
// Edit
// Not prime number
// Behind the Scene Samajh lo:
// Pehle n <= 1 check hota hai.

// Fir loop start hota hai, har i ke liye n % i check hota hai.

// Jaisi hi ek divisor milta hai → Not prime print karke function exit ho jata hai.

// Agar poore loop me koi divisor nahi mila → loop complete hone ke baad "Prime number" print hota hai.




                        // this is best logic for simple prime number check


// for(let i=1;i<=50;i++){
//     console.log(primeCheck(i))
// }


// let num = 30;

// if (num % 7 == 0 && (num % 3 == 0 || num % 7 == 0)) {
//   console.log("Number 2 se divisible hai aur 3 ya 5 se bhi");
// } else {
//   console.log("Condition match nahi hui");
// }

// let num=35;
// if(num>=10 && num<=50){
//     console.log('number 10 se bada he or 50 se chhota he ')
// }else{
//     console.log('number na 10 se bada he  nahi 50 s3 chhota he condition is false ')
// }

// let marks = 40;
// if(marks>=40 && marks>=40){
//     console.log('std is pass in both subject')
// }else{
//     console.log('std is fail in both subject')
// }
// let num=15;
// if(num%2==0 && num%5==0){
//     console.log('the num is even and divisible 5')
// }

// else{
//     console.log('the number is not even and not are divisible by 5')
// }

                         // yaha se ham functions ka logic improve karna start karte he 


// function oddEvencheck(num){
//     if(num%2==0){
//         console.log('num is even')
//     }
//     else{
//         console.log('num is odd')
//     }
// }
// oddEvencheck(8);

// function numChecker(num){
//     if(num>0){
//       console.log('num is  positive')  
//     }else if(num<0){
//        console.log('num is neg')
//     }else if(num===0){
//         console.log('num is 0')
//     }
// }
// numChecker(0)

// function voter(people){
// if(people>=18){
//     console.log('p is can vote ')
// }else{
//     console.log('p is not can vote')
// }
// }
// voter(14)

// let n1=10;
// let n2=20;
// let n3=10
// function twonumbercompare(){
//    if(n1<=n2 && n1<=n3){
//     console.log('n1 and n3 num is equale')
//    }
// }
// twonumbercompare()



// function printTable(num){
//     for(let i=1; i<=10; i++){
//         console.log(`${num} x ${i} = ${num*i}`);
//     }
// }
// printTable(5);

// . Sum of Natural Numbers



// function sumNatural(n){
//     let sum = 0;
//     for(let i=1; i<=n; i++){
//         sum += i;
//     }
//     console.log("Sum =", sum);
// }
// sumNatural(10);

// . Factorial Finder


// function factorial(n){
//     let fact = 1;
//     for(let i=1; i<=n; i++){
//         fact *= i;
//     }
//     console.log(`${n}! = ${fact}`);
// }
// factorial(5);

// . Count Even and Odd Numbers



// function evenOdd(n){
//     console.log("Even numbers:");
//     for(let i=1; i<=n; i++){
//         if(i % 2 === 0) console.log(i);
//     }
//     console.log("Odd numbers:");
//     for(let i=1; i<=n; i++){
//         if(i % 2 !== 0) console.log(i);
//     }
// }
// evenOdd(10);

// . Reverse a Number



// function reverseNumber(n){
//     let rev = 0;
//     while(n > 0){
//         let digit = n % 10;
//         rev = rev * 10 + digit;
//         n = Math.floor(n / 10);
//     }
//     console.log("Reversed =", rev);
// }
// reverseNumber(1234);

// . Check Armstrong Number


// function isArmstrong(n){
//     let temp = n;
//     let sum = 0;
//     while(temp > 0){
//         let digit = temp % 10;
//         sum += digit**3;
//         temp = Math.floor(temp/10);
//     }
//     if(sum === n) console.log("Armstrong number");
//     else console.log("Not Armstrong");
// }
// isArmstrong(153);

//  Fibonacci Series

 

// function fibonacci(n){
//     let a = 0, b = 1;
//     console.log(a);
//     console.log(b);
//     for(let i=3; i<=n; i++){
//         let c = a + b;
//         console.log(c);
//         a = b;
//         b = c;
//     }
// }
// fibonacci(7);



//. Prime Numbers in Range
//function printPrimes(n){
//    for(let num=2; num<=n; num++){
//        let isPrime = true;
//        for(let i=2; i<num; i++){
//            if(num % i === 0){
//                isPrime = false;
//                break;
//            }
//        }
//        if(isPrime) console.log(num);
//    }
//}
//printPrimes(20);


if(num)