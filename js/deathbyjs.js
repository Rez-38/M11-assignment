//STEP 1
// function aToZ(string) {
// console.log(string);
// return string.split("").sort().join("");
// }
// console.log(aToZ("webmaster"));

//STEP 2
// function firstCharToUpper(string) {
//     let toArr = string.split(" ");
//     console.log(toArr);
//     let mappedArr = toArr.map((word) => {
//         return word.charAt(0).toUpperCase().concat(word.slice(1));
//     });
//     console.log(mappedArr);
//     return mappedArr.join(" ");
// }
// console.log(firstCharToUpper('the quick brown fox'));

//STEP 3
// function countVowels(string) {
    // return string.match(/[aeiou]/gi).length;
// }
// console.log(countVowels("The quick brown fox"));

//STEP 4
// let characterPool = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
// function randomId(charLength) {
//     let stringId ='';
//     for (let i = 0; i < charLength; i++) {
//         let randomIndex = Math.floor(Math.random() * (characterPool.length - 1 - 0 + 1));
//         console.log(randomIndex);
//         console.log(characterPool[randomIndex]);
//         stringId += characterPool[randomIndex];
//     }
//     return stringId;

// }
// console.log(randomId(8));

//STEP 5
// function longestCountryName(...countries) {
//     console.log(countries);
//     let eachLength = countries.map((country) => {
//         return country.length;
//     });
//     console.log(eachLength);
//     let maxLength = Math.max(...eachLength);
//     console.log(maxLength);
//     let finalCheck = countries.find((country) => country.length == maxLength);
//     return finalCheck;
// }
// console.log(longestCountryName("Australia", "Germany", "United States of America",));