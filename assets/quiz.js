window.QuizWidget = class QuizWidget {
  constructor(target, questions) {
    const container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) return;

    this.container = container;
    this.questions = questions;
    this.currentStep = 0;
    this.score = 0;

    this.render();
  }

  render() {
    this.container.classList.add('quiz-container');
    
    let html = `
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: 0%"></div>
      </div>
    `;

    this.questions.forEach((q, idx) => {
      html += `
        <div class="quiz-step ${idx === 0 ? 'active' : ''}" data-step="${idx}">
          <div class="quiz-question">Question ${idx + 1} of ${this.questions.length}: ${q.question}</div>
          <div class="quiz-options">
            ${q.options.map((opt, optIdx) => `
              <button class="quiz-option" data-opt="${optIdx}" data-correct="${optIdx === q.correct}">
                ${opt}
              </button>
            `).join('')}
          </div>
          <div class="quiz-feedback"></div>
          <button class="quiz-next-btn">${idx === this.questions.length - 1 ? 'See Results' : 'Next Question →'}</button>
        </div>
      `;
    });

    html += `
      <div class="quiz-step quiz-results-card" data-step="${this.questions.length}">
        <div class="quiz-score-circle"><span class="score-num">0</span>/${this.questions.length}</div>
        <h3 class="quiz-feedback-heading">Quiz Completed!</h3>
        <button class="quiz-retry-btn">Try Again</button>
      </div>
    `;

    this.container.innerHTML = html;
    this.bindEvents();
  }

  bindEvents() {
    const steps = this.container.querySelectorAll('.quiz-step');
    const fill = this.container.querySelector('.quiz-progress-fill');
    const scoreNum = this.container.querySelector('.score-num');
    const heading = this.container.querySelector('.quiz-feedback-heading');

    const updateProgress = (stepIdx) => {
      if (fill) {
        const pct = (stepIdx / this.questions.length) * 100;
        fill.style.width = `${Math.min(pct, 100)}%`;
      }
    };

    steps.forEach((step, stepIdx) => {
      if (stepIdx === this.questions.length) {
        const retry = step.querySelector('.quiz-retry-btn');
        if (retry) {
          retry.addEventListener('click', () => {
            this.currentStep = 0;
            this.score = 0;
            this.render();
          });
        }
        return;
      }

      const options = step.querySelectorAll('.quiz-option');
      const feedback = step.querySelector('.quiz-feedback');
      const nextBtn = step.querySelector('.quiz-next-btn');
      let answered = false;

      options.forEach((opt) => {
        opt.addEventListener('click', () => {
          if (answered) return;
          answered = true;

          options.forEach(o => o.disabled = true);
          const isCorrect = opt.getAttribute('data-correct') === 'true';

          if (isCorrect) {
            opt.classList.add('correct');
            feedback.classList.add('correct');
            feedback.innerHTML = `<strong>Correct!</strong> ${this.questions[stepIdx].explanation || ''}`;
            this.score++;
          } else {
            opt.classList.add('incorrect');
            feedback.classList.add('incorrect');
            feedback.innerHTML = `<strong>Incorrect.</strong> ${this.questions[stepIdx].explanation || ''}`;
            options.forEach(o => {
              if (o.getAttribute('data-correct') === 'true') o.classList.add('correct');
            });
          }

          if (nextBtn) nextBtn.style.display = 'inline-block';
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          step.classList.remove('active');
          this.currentStep++;
          const nextStep = steps[this.currentStep];
          if (nextStep) {
            nextStep.classList.add('active');
            updateProgress(this.currentStep);

            if (this.currentStep === this.questions.length) {
              if (scoreNum) scoreNum.textContent = this.score;
              if (heading) {
                const ratio = this.score / this.questions.length;
                if (ratio === 1) heading.textContent = "🏆 Perfect Score!";
                else if (ratio >= 0.6) heading.textContent = "👍 Good Job! Keep Practicing!";
                else heading.textContent = "💪 Don't Give Up! Try Again!";
              }
            }
          }
        });
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.quiz-step');
  const progressBarFill = document.querySelector('.quiz-progress-fill');
  const scoreDisplay = document.querySelector('.quiz-score-display');
  const totalQuestionsDisplay = document.querySelector('.quiz-total-questions-display');
  const feedbackHeading = document.querySelector('.quiz-feedback-heading');
  
  if (steps.length === 0) return;

  let currentStepIndex = 0;
  let score = 0;
  
  if (totalQuestionsDisplay) {
    const totalQuestions = Array.from(steps).filter(step => !step.classList.contains('quiz-results-card')).length;
    totalQuestionsDisplay.textContent = totalQuestions;
  }

  function updateProgressBar() {
    if (!progressBarFill) return;
    const questionsCount = Array.from(steps).filter(step => !step.classList.contains('quiz-results-card')).length;
    const progress = (currentStepIndex / questionsCount) * 100;
    progressBarFill.style.width = `${Math.min(progress, 100)}%`;
  }

  function showStep(index) {
    steps.forEach((step, idx) => {
      if (idx === index) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
    updateProgressBar();
  }

  showStep(currentStepIndex);

  steps.forEach((step) => {
    if (step.classList.contains('quiz-results-card')) return;

    const options = step.querySelectorAll('.quiz-option');
    const feedback = step.querySelector('.quiz-feedback');
    const nextBtn = step.querySelector('.quiz-next-btn');
    let answered = false;

    options.forEach((option) => {
      option.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        options.forEach(opt => opt.disabled = true);

        const isCorrect = option.getAttribute('data-correct') === 'true';

        if (isCorrect) {
          option.classList.add('correct');
          feedback.classList.add('correct');
          feedback.textContent = feedback.getAttribute('data-correct-text') || 'Excellent! Correct answer.';
          score++;
        } else {
          option.classList.add('incorrect');
          feedback.classList.add('incorrect');
          feedback.textContent = feedback.getAttribute('data-incorrect-text') || 'Incorrect. Let\'s learn from this and keep going.';
          
          options.forEach(opt => {
            if (opt.getAttribute('data-correct') === 'true') {
              opt.classList.add('correct');
            }
          });
        }

        if (nextBtn) {
          nextBtn.style.display = 'inline-block';
        }
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentStepIndex++;
        if (currentStepIndex < steps.length) {
          if (steps[currentStepIndex].classList.contains('quiz-results-card')) {
            if (scoreDisplay) scoreDisplay.textContent = score;
            if (feedbackHeading) {
              const totalQuestions = Array.from(steps).filter(s => !s.classList.contains('quiz-results-card')).length;
              const ratio = score / totalQuestions;
              if (ratio === 1) {
                feedbackHeading.textContent = "🏆 Perfect Score!";
              } else if (ratio >= 0.6) {
                feedbackHeading.textContent = "👍 Good Job! Keep Practicing!";
              } else {
                feedbackHeading.textContent = "💪 Don't Give Up! Try Again!";
              }
            }
          }
          showStep(currentStepIndex);
        }
      });
    }
  });

  const retryBtn = document.querySelector('.quiz-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      location.reload();
    });
  }
});
