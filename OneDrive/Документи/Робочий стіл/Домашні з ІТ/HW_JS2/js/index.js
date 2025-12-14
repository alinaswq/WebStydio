// 1. Переведення температури з Цельсія у Фаренгейти
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);

// 2. Обчислення годин та хвилин у місяці
let daysInMonth = 30;
let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;
console.log(`У ${daysInMonth}-денному місяці: ${hoursInMonth} годин та ${minutesInMonth} хвилин`);

// 3. Зменшення рівня здоров'я та енергії гравця
let health = 100;
let energy = 80;
health -= 15;
energy -= 25;
console.log(`Рівень здоров'я: ${health}, Рівень енергії: ${energy}`);

// 4. Застосування знижки до суми покупки
let totalPrice = 500;
let discount = 0.1;
let discountedPrice = totalPrice * (1 - discount);
console.log(`Ціна зі знижкою 10%: ${discountedPrice}`);

// 5. Округлення числа з плаваючою комою до меншого
const floatNumber = 12.78;
let roundedDown = Math.floor(floatNumber);
console.log(`Округлене до меншого ${floatNumber} = ${roundedDown}`);

// 6. Перетворення рядка з плаваючою комою у число
const floatString = "45.67";
let parsedFloat = parseFloat(floatString);
console.log(`Перетворено "${floatString}" у число: ${parsedFloat}`);

// 7. Перетворення рядка з цілим числом у число
const intString = "123";
let parsedInt = parseInt(intString);
console.log(`Перетворено "${intString}" у ціле число: ${parsedInt}`);

// 8. Обчислення квадратного кореня числа
let number = 64;
let sqrtNumber = Math.sqrt(number);
console.log(`Квадратний корінь з ${number} = ${sqrtNumber}`);

// 9. Конвертація між числами та рядками
const integer = 42;
const stringNumber = "256";

// Перетворення рядка у ціле число
let convertedInt = parseInt(stringNumber);
console.log(`Рядок "${stringNumber}" перетворено у ціле число: ${convertedInt}`);

// Перетворення цілого числа у рядок
let convertedString = integer.toString();
console.log(`Число ${integer} перетворено у рядок: "${convertedString}"`);