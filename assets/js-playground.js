/**
 * JS Playground: Live JavaScript console playground.
 *
 * A reusable component that lets the user type JavaScript in an editor,
 * run it, and see the console output right in the lesson.
 *
 * Usage in HTML:
 * <div class="js-playground"
 *      data-reset='console.log("hello world");'>
 *   <div class="js-playground-console">This console output appears here…</div>
 * </div>
 *
 * The component reads the textarea content, replaces console.log with a
 * collector that appends output to the console panel, and runs the code.
 * Errors are trapped and shown in the console panel in red.
 */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.js-playground').forEach((playground) => {
    const editor = playground.querySelector('.js-playground-editor') || playground.querySelector('.jsp-editor')
    const runBtn = playground.querySelector('.js-playground-run-btn') || playground.querySelector('.jsp-run-btn')
    const resetBtn = playground.querySelector('.js-playground-reset-btn') || playground.querySelector('.jsp-reset-btn')
    const consoleEl = playground.querySelector('.js-playground-console') || playground.querySelector('.jsp-console')
    const lineNumbers = playground.querySelector('.js-playground-lines') || playground.querySelector('.jsp-line-numbers') || playground.querySelector('.jsp-line-nums')

    if (!editor || !runBtn || !consoleEl) return

    const resetCode = playground.getAttribute('data-reset') || ''

    function logToConsole(args) {
      const line = document.createElement('div')
      line.className = 'js-console-line'
      line.textContent = args.map((arg) => stringify(arg)).join(' ')
      consoleEl.appendChild(line)
    }

    function stringify(value) {
      if (typeof value === 'string') return value
      if (Array.isArray(value)) return '[' + value.join(', ') + ']'
      if (value && typeof value === 'object') return JSON.stringify(value)
      return String(value)
    }

    function runCode() {
      // Clear console
      consoleEl.innerHTML = ''

      const userCode = editor.value

      // Intercept console.log
      const originalLog = console.log
      console.log = (...args) => logToConsole(args)

      try {
        // Use indirect eval so the code runs in global scope (like DevTools)
        ;(0, eval)(userCode)
      } catch (error) {
        const line = document.createElement('div')
        line.className = 'js-console-line js-console-error'
        line.textContent =
          '❌ ' + (error.name || 'Error') + ': ' + (error.message || error)
        consoleEl.appendChild(line)
      } finally {
        console.log = originalLog
      }
    }

    function resetCodeFn() {
      editor.value = resetCode
      consoleEl.innerHTML = ''
      updateLineNumbers()
    }

    function updateLineNumbers() {
      if (!lineNumbers) return
      const lines = editor.value.split('\n').length
      let output = ''
      for (let i = 1; i <= lines; i++) {
        output += i + '\n'
      }
      lineNumbers.textContent = output
    }

    // Tab key inserts two spaces
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        const start = editor.selectionStart
        const end = editor.selectionEnd
        editor.value =
          editor.value.substring(0, start) + '  ' + editor.value.substring(end)
        editor.selectionStart = editor.selectionEnd = start + 2
        updateLineNumbers()
      }
      if (e.key === 'Enter') {
        // let updateLineNumbers run after value change
        setTimeout(updateLineNumbers, 0)
      }
    })

    editor.addEventListener('input', updateLineNumbers)

    runBtn.addEventListener('click', runCode)
    resetBtn.addEventListener('click', resetCodeFn)

    // Ctrl/Cmd + Enter to run
    editor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        runCode()
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault()
        consoleEl.innerHTML = ''
      }
    })

    // Initialize
    resetCodeFn()
  })
})
