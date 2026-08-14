# Conditionals & Logic mastered — control flow, comparison operators, strict equality, 8 falsy values, logical operators, short-circuiting, nullish coalescing, ternary operator, switch statements

Altamash completed Lesson 11, the third JavaScript lesson in Phase 3. This lesson introduces dynamic control flow, moving beyond sequential top-to-bottom execution to decision-making code. Topics covered: Control flow mechanics, strict equality (`===`) vs loose equality (`==`), the complete list of 8 falsy values (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`), truthy coercion, logical operators (`&&`, `||`, `!`), short-circuit evaluation, the nullish coalescing operator (`??`) vs OR fallback (`||`), ternary operators, `switch` statements with break/default, guard clauses (early return pattern), V8 engine internal evaluation steps (ToBoolean, JumpIfFalse bytecode instructions), common pitfalls (`x = 5` assignment inside `if`, fall-through in `switch`, `[] == ![]` coercion breakdown), interview traps, best practices, real-world React & Node.js patterns, 10 practice questions, interactive mini project (Smart Discount & Eligibility Calculator), and cumulative coding challenge.

## Evidence

- Lesson 11 interactive quiz (3 questions: 8 falsy values, strict equality check, nullish coalescing purpose)
- Fill-in-the-blank retrieval exercise (===, guard, short)
- JS playground: live execution of conditionals, guard clauses, and `||` vs `??` fallbacks
- 10 graded practice questions
- Mini project: Interactive E-Commerce Discount & Eligibility Calculator with age check, cart total tiers, membership tiers, promo code evaluation, and live UI summary
- Coding challenge: Automated Grade & Scholarship Evaluator combining functions + events + conditionals
- New reference document: conditionals-and-logic.html

## Implications

- Strict equality `===` must be enforced across all future lessons; loose equality `==` is disallowed except for explicit `val == null` checks
- The Guard Clause (Early Return) pattern replaces nested `if/else` ladders to maintain clean architecture
- The `??` operator is preferred over `||` when zero `0` or empty string `""` are valid input values
- Short-circuiting (`&&` and `||`) sets up the exact foundation for React JSX conditional rendering
- Next step: Arrays & Objects (Data structures, array methods, object literals, dot vs bracket notation)
