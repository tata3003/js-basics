   let playerName = "Марк";
   let score = 0;
   console.log("Игрок: " + playerName);
   console.log("Очки: " + score);
// Рецепт проверки ответа
function checkAnswer(userAnswer, correctAnswer) {
  if (userAnswer === correctAnswer) {
    score = score + 1;
    console.log("Правильно! Очки: " + score);
  } else {
    console.log("Неправильно. Правильный ответ: " + correctAnswer);
  }
}

// Используем рецепт
checkAnswer("he", "he");
checkAnswer("she", "he");
checkAnswer("it", "it");
