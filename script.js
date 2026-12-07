const checklist = document.querySelector('.checklist');
if (checklist) {
  checklist.addEventListener('change', function () {
   const count = checklist.querySelectorAll('input:checked').length;
   document.getElementById('progress').textContent =
     count + ' of 6 items ready';
  });
}
const quiz = document.getElementById('quiz');
if (quiz) {
  const answers = [0, 1, 0, 1, 0];
  quiz.addEventListener('submit', function (event) {
   event.preventDefault();
   let score = 0;
   const data = new FormData(quiz);
   answers.forEach(function (answer, index) {
     if (Number(data.get('q' + index)) === answer) score++;
   });
   document.getElementById('result').textContent =
     'Your score: ' + score + ' / ' + answers.length;
  });
  quiz.addEventListener('reset', function () {
   document.getElementById('result').textContent = '';
  });
}
