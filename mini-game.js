// Список вопросов
let questions = [
  "He ___ a student.",
  "She ___ a teacher.",
  "It ___ a cat."
];

// Список правильных ответов (в том же порядке!)
let answers = ["is", "is", "is"];

let score = 0;

// Проходим по всем вопросам
for (let i = 0; i < questions.length; i++) {
  console.log("\nВопрос " + (i + 1) + ": " + questions[i]);
  console.log("Правильный ответ: " + answers[i]);
  score = score + 1; // пока просто добавляем очко
}

console.log("\nИгра окончена! Очки: " + score);
