//STEP 1
// let month = prompt("Enter a month to calculate the amount of days in it:", "January - Decemeber");
// month = month.toLowerCase();
// switch (month) {
//     case "january": 
//         month = 0;
//         break;
//     case "february":
//         month = 1;
//         break;
//     case "march":
//         month = 2;
//         break;
//     case "april":
//         month = 3;
//         break;
//     case "may":
//         month = 4;
//         break;
//     case "june":
//         month = 5;
//         break;
//     case "july":
//         month = 6;
//         break;
//     case "august":
//         month = 7;
//         break;
//     case "september":
//         month = 8;
//         break;
//     case "october":
//         month = 9;
//         break;
//     case "november":
//         month = 10;
//         break;
//     case "december":
//         month = 11;
//         break;
//     default:
//         console.log('Must be a month of the year (January - December)');
//         break;
// }
// let date = new Date(2026, month + 1, 0);
// console.log(date.toDateString());
// console.log(date.getDate());

//STEP 2
// let date = new Date(2027, 7);
// console.log(date.toDateString());
// let month = date.getMonth();
// const months = [
//     "January", "February", "March", "April",
//     "May", "June", "July", "August", "September",
//     "October", "November", "December",
// ]

// console.log(months[month]);

//STEP 3
// let date = new Date();
// console.log(date.toDateString());
// let day = date.getDay();
// console.log(day);
// const days = [
//     "Sunday", "Monday", "Tuesday", "Wednseday", 
//     "Thursday", "Friday", "saturday",
// ]

// console.log(`Day of the week: ${days[day]}`);

//STEP 4
// let date = new Date();
// let day = date.getDay();
// console.log(day);
// let yesterday = day - 1;

// const days = [
//     "Sunday", "Monday", "Tuesday", "Wednesday", 
//     "Thursday", "Friday", "Saturday",
// ]
// if (yesterday == -1) {yesterday = 6}
// console.log(days[yesterday]);

//STEP 5
// let date = new Date();
// let day = date.getDay();
// console.log(day);

// const days = [
//     "Sunday", "Monday", "Tuesday", "Wednesday", 
//     "Thursday", "Friday", "Saturday",
// ]

// console.log(days[day].slice(0,1));