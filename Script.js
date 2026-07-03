
// 1. Odd or Even

// let number = parseInt(prompt("Enter a number:"));

// if (number % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// 2. Pass or Fail

let score = parseInt(prompt("Enter your score:"));

if (score >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// // 3. Simple Counter (1 to 10)

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // 4. Countdown Clock

// for (let i = 10; i >= 1; i--) {
//     console.log(i);
// }

// console.log("Blast off!");

// // 5. Multiplication Table

// let number = parseInt(prompt("Enter a number:"));

// for (let i = 1; i <= 10; i++) {
//     console.log(number + " x " + i + " = " + (number * i));
// }

// // 6. Username & Password Login (Nested If)

// let username = prompt("Enter username:");
// let password = prompt("Enter password:");

// if (username === "admin") {

//     if (password === "12345") {
//         console.log("Login Successful");
//     } else {
//         console.log("Incorrect Password");
//     }

// } else {
//     console.log("Username not found");
// }

// // Multiple Users Version

// let username = prompt("Enter username:");
// let password = prompt("Enter password:");

// if (username === "admin") {

//     if (password === "12345") {
//         console.log("Welcome Admin");
//     } else {
//         console.log("Wrong Password");
//     }

// } else if (username === "ali") {

//     if (password === "abc123") {
//         console.log("Welcome Ali");
//     } else {
//         console.log("Wrong Password");
//     }

// } else {
//     console.log("User not found");
// }

// 7. Shopping Discount (Nested If)

// let member = prompt("Are you a member? (yes/no)");
// let bill = parseFloat(prompt("Enter your bill amount:"));

// if (member === "yes") {

//     if (bill > 100) {
//         let discount = bill * 0.10;
//         let finalBill = bill - discount;

//         console.log("Discount Applied: $" + discount);
//         console.log("Final Bill: $" + finalBill);
//     } else {
//         console.log("No discount. Bill must be over $100.");
//     }

// } else {
//     console.log("No discount. Members only.");
// }

