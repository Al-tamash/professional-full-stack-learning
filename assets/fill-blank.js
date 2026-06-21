/**
 * Fill-in-the-blank exercise engine.
 * 
 * Usage in HTML:
 * <div class="fill-blank-exercise" data-answers='["html", "head", "body"]'>
 *   <div class="fill-blank-line">
 *     <span>&lt;!DOCTYPE </span>
 *     <input class="fill-blank-input" data-index="0" placeholder="???">
 *     <span>&gt;</span>
 *   </div>
 *   ...
 *   <button class="fill-blank-check-btn">Check Answers</button>
 * </div>
 */
document.addEventListener('DOMContentLoaded', () => {
  const exercises = document.querySelectorAll('.fill-blank-exercise');
  
  exercises.forEach(exercise => {
    const answers = JSON.parse(exercise.getAttribute('data-answers') || '[]');
    const checkBtn = exercise.querySelector('.fill-blank-check-btn');
    const inputs = exercise.querySelectorAll('.fill-blank-input');
    let feedbackEl = exercise.querySelector('.fill-blank-feedback');

    if (!checkBtn || inputs.length === 0) return;

    checkBtn.addEventListener('click', () => {
      let correctCount = 0;

      inputs.forEach(input => {
        const index = parseInt(input.getAttribute('data-index'), 10);
        const expected = (answers[index] || '').trim().toLowerCase();
        const userAnswer = input.value.trim().toLowerCase();

        input.classList.remove('correct', 'incorrect');

        if (userAnswer === expected) {
          input.classList.add('correct');
          correctCount++;
        } else {
          input.classList.add('incorrect');
        }
        input.disabled = true;
      });

      // Show feedback
      if (feedbackEl) {
        const total = inputs.length;
        if (correctCount === total) {
          feedbackEl.textContent = `✅ Perfect! All ${total} answers correct.`;
          feedbackEl.className = 'fill-blank-feedback quiz-feedback correct';
        } else {
          feedbackEl.textContent = `${correctCount}/${total} correct. Check the highlighted fields and try the lesson content again.`;
          feedbackEl.className = 'fill-blank-feedback quiz-feedback incorrect';
        }
      }

      checkBtn.disabled = true;
      checkBtn.textContent = 'Checked ✓';
    });

    // Allow Enter key to move to next input or check
    inputs.forEach((input, idx) => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (idx < inputs.length - 1) {
            inputs[idx + 1].focus();
          } else {
            checkBtn.click();
          }
        }
      });
    });
  });
});
