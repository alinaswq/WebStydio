// 1
let a = "text";
let b = "text2";

if (a != "" && b != "") {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}


// 2
let num1 = 4;
let num2 = 5;
let sum = num1 + num2;

if (sum > 10) {
  console.log("Сума більша за 10");
} else {
  console.log("Сума менша або дорівнює 10");
}


// 3
let text = "Я вчу JavaScript";

if (text.includes("JavaScript")) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}


// 4
let n = 15;

if (n > 10 && n < 20) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}


// 5
let name = "Alina";
let email = "krasnanikalina@gmail.com";
let password = "254622";

if (name.length >= 3 && email.includes("@") && email.includes(".") && password.length >= 6) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}