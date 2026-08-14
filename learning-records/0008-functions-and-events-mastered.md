# Functions & Events mastered — function declarations, arrow functions, parameters, return, scope, addEventListener, event object, form handling

Altamash completed Lesson 10, the second JavaScript lesson in Phase 3. This lesson bridges the static "data → template → inject" pattern from Lesson 9 into truly interactive pages. Topics covered: function anatomy (name, parameters, body, return value), three syntaxes for creating functions (declaration with hoisting, function expression, arrow function with implicit return), the distinction between parameters and arguments, default parameter values, the `return` keyword (including the ASI newline trap), scope (global vs local, the one-way mirror rule), visual call stack execution (4-step SVG walkthrough), `addEventListener` syntax (the critical `handleClick` vs `handleClick()` mistake), the event object and its properties (`e.type`, `e.target`, `e.target.value`, `e.key`, `e.preventDefault()`), common event types (click, input, change, submit, keydown, mouseenter, mouseleave), and a complete real-world form example with live preview, submit prevention, and validation.

## Evidence

- Lesson 10 interactive quiz (6 questions: return keyword, addEventListener second argument, no-return value, implicit return, e.preventDefault purpose, handleClick() trap)
- Fill-in-the-blank retrieval exercise (arrow, callback, event, preventDefault, local, undefined)
- JS playground: live execution of call stack demonstration with console.log tracing
- 10 graded practice questions (easy → hard: square function, isEven, default params, click handler, character counter, max function, dark mode toggle, factorial, calculator, password toggle)
- Mini project: interactive profile card generator with form input, submit handler, live preview, and validation
- Coding challenge: grade calculator combining functions + events + Lesson 9 patterns
- New reference document: functions-and-events.html

## Implications

- The `addEventListener("click", handler)` vs `handler()` distinction is critical and must be reinforced — it's the most common beginner bug
- Arrow functions are now the default recommendation; function declarations only for top-level utilities needing hoisting
- The form submit pattern (e.preventDefault → read input → validate → process) is the exact mental model used in React and Next.js forms — this must be deeply practiced
- Scope and the call stack are foundational for understanding closures (future lesson) and the React hook model
- Next step: conditionals & logic (if/else, comparison operators, logical operators, ternary operator, switch) — making code that makes decisions
- After conditionals: arrays and objects, then loops, then DOM manipulation APIs in depth
