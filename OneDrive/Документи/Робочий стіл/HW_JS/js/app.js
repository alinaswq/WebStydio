// age
const age = 15; 
console.log(typeof age);

// userName
const Name = "Alina";
//console.log(userName.toLocaleUpperCase());
console.log(typeof Name);

//isSchoolgirl
const isSchoolgirl = true;
console.log(typeof isSchoolgirl);

// myString
const myString = "Люблю життя таким, яким воно є.";
console.log(typeof myString);
console.log(myString);

// myNumber
let myNumber = 7;
myNumber = myNumber + 10;
console.log(myNumber);

// myNull
const myNull = null;
console.log(myNull);
console.log(typeof myNull);

// prompt
const userPromptMessage = "Введіть своє ім’я";
const userName = prompt(userPromptMessage);
console.log(userName);
console.log(typeof userName);
alert("Ваше ім’я: " + userName);

// confirm
const confirmMessage = "Ви дійсно хочете покинути сторінку?";
const userAnswer = confirm(confirmMessage);
console.log(userAnswer);

userAnswer 
  ? alert("Ви підтвердили вихід.")
  : alert("Ви скасували вихід.");

  // alert
alert("Увага! Дія може бути небезпечною.");

const dangerConfirm = confirm("Ви впевнені, що хочете продовжити?");
console.log(dangerConfirm);