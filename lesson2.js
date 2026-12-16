// Массив — это список в одной переменной
let questions = [
  "He ___ a student.",
  "She ___ a teacher.",
  "It ___ a cat." ,
  "They ___ friends."
];

// Показываем весь список
console.log("Вопросы:");
console.log(questions);

// Показываем первый вопрос (нумерация с 0!)
console.log("\nПервый вопрос:");
console.log(questions[0]);

// Показываем второй вопрос
console.log("\nВторой вопрос:");
console.log(questions[1]);

// Сколько вопросов в списке?
console.log("\nВсего вопросов:");
console.log(questions.length);
// Цикл — способ пройти по всем элементам списка
console.log("\nВсе вопросы по очереди:");

for (let i = 0; i < questions.length; i++) {
  console.log((i + 1) + ". " + questions[i]);
}
