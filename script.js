// // Задание 1
// const myName = "Екатерина";
// const programmingLanguage = "JavaScript";
// const courseCreatorName = "Чеботов Н.М.";
// const reasonText = "познать что-то новое и необычное";
// const numberOfMonth = "4";

// console.log(
//   `Всем привет! Меня зовут, ${myName}. Сейчас я изучаю язык программирования ${programmingLanguage} на курсе по ${programmingLanguage} у ${courseCreatorName}. Я хочу стать веб-разработчиком, потому что ${reasonText}. До этого я изучала ${programmingLanguage} ${numberOfMonth} месяцев. Я уверена, что пройду данный курс до конца!`
// );

// // Задание 2
// let myInfoText = `Всем привет! Меня зовут, ${myName}. Сейчас я изучаю язык программирования ${programmingLanguage} на курсе по ${programmingLanguage} у ${courseCreatorName}. Я хочу стать веб-разработчиком, потому что ${reasonText}. До этого я изучала ${programmingLanguage} ${numberOfMonth} месяцев. Я уверена, что пройду данный курс до конца!`;

// myInfoText = myInfoText.replaceAll("JavaScript", "JavaScript".toUpperCase());
// console.log(myInfoText);
// console.log(`Длинна строки myInfoText ${myInfoText.length}`);
// console.log(
//   `Первый символ: ${myInfoText[0]}, последний символ: ${
//     myInfoText[myInfoText.length - 1]
//   }`
// );

// // Задание 3
// let username = prompt("Как вас зовут?");
// username = username.toLocaleLowerCase().trim();
// alert(`Ваше имя ${username}`);

// // Задание 4
// let userage = prompt("Сколько вам лет?");
// let userages = Number(userage.trim());
// alert(`Вас зовут ${username} и вам ${userages} лет`);

// // Задание 5
// let userString = prompt("Введите текст для обрезки").trim();
// let startSliceIndex = Number(
//   prompt("Введите индекс, с которого нужно начать обрезку строки")
// );
// let endSliceIndex = Number(
//   prompt("Введите индекс, которым закончить обрезку строки")
// );
// userString = userString.trim();
// let string = userString.slice(startSliceIndex, endSliceIndex);
// alert(`Результат: ${string}`);

// // Задание 6
// let userText = prompt("Введите текст").trim();
// let wordFromText = prompt("Введите слово из текста").trim();
// let indexOfWord = userText.indexOf(wordFromText);
// let string = userText.slice(0, indexOfWord + wordFromText.length);
// alert(`Результат: ${string}`);

// Задание 7
const javaScriptDescription =
  "JavaScript - мультипарадигменный язык программирования. Поддерживает объектно-ориентированный, императивный и функциональный стили. Является реализацией спецификации ECMAScript. JavaScript обычно используется как встраиваемый язык для программного доступа к объектам приложений.";
let slices = javaScriptDescription.slice(
  0,
  Math.floor(javaScriptDescription.length / 2)
);
let replacement = slices.replace(/а/g, "А");
let whitespace = replacement.replace(/\s/g, "");
let duplicate = whitespace.repeat(3);
let bringOut = duplicate[Math.floor(duplicate.length / 2)];
console.log(`Символ посередине ${bringOut}`);
console.log(`Сама строка: ${duplicate}`);
