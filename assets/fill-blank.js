window.FillInTheBlank = class FillInTheBlank {
  constructor(target, exercises) {
    const container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) return;

    this.container = container;
    this.exercises = exercises;

    this.render();
  }

  render() {
    let html = `<div class="fill-blank-exercise">`;

    this.exercises.forEach((item, idx) => {
      const formattedSentence = item.sentence.replace('___', `<input class="fill-blank-input" data-index="${idx}" placeholder="___">`);
      html += `
        <div class="fill-blank-line" style="margin-bottom: 1.25rem; display: block;">
          <div style="font-family: var(--font-mono); font-size: 0.95rem; line-height: 1.6; color: var(--text-main);">
            <strong>${idx + 1}.</strong> ${formattedSentence}
          </div>
          ${item.hint ? `<div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.3rem; margin-left:1.5rem;">💡 Hint: ${item.hint}</div>` : ''}
        </div>
      `;
    });

    html += `
        <button class="fill-blank-check-btn">Check Answers</button>
        <div class="fill-blank-feedback" style="margin-top:0.75rem;"></div>
      </div>
    `;

    this.container.innerHTML = html;

    const checkBtn = this.container.querySelector('.fill-blank-check-btn');
    const inputs = this.container.querySelectorAll('.fill-blank-input');
    const feedback = this.container.querySelector('.fill-blank-feedback');

    checkBtn.addEventListener('click', () => {
      let correctCount = 0;
      inputs.forEach((input) => {
        const index = parseInt(input.getAttribute('data-index'), 10);
        const expected = (this.exercises[index].answer || '').trim().toLowerCase();
        const userVal = input.value.trim().toLowerCase();

        input.classList.remove('correct', 'incorrect');
        if (userVal === expected) {
          input.classList.add('correct');
          correctCount++;
        } else {
          input.classList.add('incorrect');
        }
        input.disabled = true;
      });

      if (feedback) {
        const total = this.exercises.length;
        if (correctCount === total) {
          feedback.textContent = `✅ Perfect! All ${total} answers correct.`;
          feedback.className = 'fill-blank-feedback quiz-feedback correct';
        } else {
          feedback.textContent = `${correctCount}/${total} correct. Review the lesson material and try again.`;
          feedback.className = 'fill-blank-feedback quiz-feedback incorrect';
        }
      }

      checkBtn.disabled = true;
      checkBtn.textContent = 'Checked ✓';
    });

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
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const exercises = document.querySelectorAll('.fill-blank-exercise:not([data-dynamic])');
  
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
