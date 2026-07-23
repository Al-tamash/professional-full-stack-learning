/**
 * Live CSS Playground widget.
 * 
 * Provides an editable <textarea> for CSS and a live preview pane.
 * Changes in the textarea are applied to the preview in real-time.
 *
 * Usage in HTML:
 * <div class="css-playground" data-html='<div class="box">Hello</div>'>
 *   <textarea class="css-playground-editor">
 * .box {
 *   color: red;
 * }
 *   </textarea>
 * </div>
 *
 * The data-html attribute contains the HTML rendered in the preview.
 * The textarea's initial value is the starter CSS.
 * A "Reset" button is automatically added.
 */
document.addEventListener('DOMContentLoaded', () => {
  const playgrounds = document.querySelectorAll('.css-playground');

  playgrounds.forEach(pg => {
    const editor = pg.querySelector('.css-playground-editor');
    if (!editor) return;

    const htmlContent = pg.getAttribute('data-html') || '<p>Preview</p>';
    const initialCSS = editor.value;

    // Build preview pane
    const previewWrapper = document.createElement('div');
    previewWrapper.className = 'css-playground-preview-wrapper';

    const previewLabel = document.createElement('div');
    previewLabel.className = 'css-playground-label';
    previewLabel.textContent = '▶ Live Preview';

    const preview = document.createElement('div');
    preview.className = 'css-playground-preview';

    const shadow = preview.attachShadow({ mode: 'open' });
    const styleEl = document.createElement('style');
    const contentEl = document.createElement('div');
    contentEl.innerHTML = htmlContent;
    shadow.appendChild(styleEl);
    shadow.appendChild(contentEl);

    previewWrapper.appendChild(previewLabel);
    previewWrapper.appendChild(preview);

    // Build reset button
    const resetBtn = document.createElement('button');
    resetBtn.className = 'css-playground-reset';
    resetBtn.textContent = 'Reset Code';
    resetBtn.addEventListener('click', () => {
      editor.value = initialCSS;
      styleEl.textContent = initialCSS;
    });

    // Insert elements after editor
    pg.appendChild(previewWrapper);
    pg.appendChild(resetBtn);

    // Apply initial CSS
    styleEl.textContent = initialCSS;

    // Live update on input
    editor.addEventListener('input', () => {
      styleEl.textContent = editor.value;
    });
  });
});
