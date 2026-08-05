/**
 * Responsive Viewer — Shows a live HTML/CSS preview at different viewport widths.
 *
 * Usage in HTML:
 * <div class="responsive-viewer"
 *      data-html='<div class="demo">Hello</div>'
 *      data-css='.demo { font-size: 2rem; } @media (max-width: 600px) { .demo { font-size: 1rem; } }'>
 * </div>
 *
 * Optional attributes:
 *   data-widths   — JSON array of widths to cycle through (default: [320, 480, 768, 1024])
 *   data-height   — height of the preview iframe (default: "200")
 *
 * The widget renders:
 *  1. A toolbar with viewport-width buttons (phone, tablet, desktop)
 *  2. An iframe that resizes to simulate different viewports
 *  3. A current-width indicator
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.responsive-viewer');

  const DEVICE_LABELS = {
    320: '📱 320px',
    375: '📱 375px',
    480: '📱 480px',
    768: '📋 768px',
    1024: '💻 1024px',
    1280: '🖥 1280px'
  };

  viewers.forEach(viewer => {
    const htmlContent = viewer.getAttribute('data-html') || '<p>Hello World</p>';
    const cssContent = viewer.getAttribute('data-css') || '';
    const widths = JSON.parse(viewer.getAttribute('data-widths') || '[320, 768, 1024]');
    const height = parseInt(viewer.getAttribute('data-height') || '200', 10);

    // ── Build DOM ──────────────────────────────────────────────
    const wrapper = document.createElement('div');
    wrapper.className = 'rv-wrapper';

    // Toolbar
    const toolbar = document.createElement('div');
    toolbar.className = 'rv-toolbar';

    const toolbarLabel = document.createElement('span');
    toolbarLabel.className = 'rv-toolbar-label';
    toolbarLabel.textContent = 'Viewport Width:';
    toolbar.appendChild(toolbarLabel);

    const btnGroup = document.createElement('div');
    btnGroup.className = 'rv-btn-group';

    widths.forEach((w, idx) => {
      const btn = document.createElement('button');
      btn.className = 'rv-btn';
      btn.textContent = DEVICE_LABELS[w] || `${w}px`;
      btn.setAttribute('data-width', w);
      if (idx === widths.length - 1) btn.classList.add('active');
      btnGroup.appendChild(btn);
    });
    toolbar.appendChild(btnGroup);

    // Width indicator
    const indicator = document.createElement('div');
    indicator.className = 'rv-indicator';
    indicator.textContent = `Current: ${widths[widths.length - 1]}px`;

    // Preview area
    const previewContainer = document.createElement('div');
    previewContainer.className = 'rv-preview-container';

    const iframe = document.createElement('iframe');
    iframe.className = 'rv-iframe';
    iframe.style.width = `${widths[widths.length - 1]}px`;
    iframe.style.height = `${height}px`;
    iframe.setAttribute('sandbox', 'allow-same-origin');
    iframe.setAttribute('title', 'Responsive preview');

    previewContainer.appendChild(iframe);

    // Assemble
    wrapper.appendChild(toolbar);
    wrapper.appendChild(previewContainer);
    wrapper.appendChild(indicator);
    viewer.appendChild(wrapper);

    // Write content into iframe
    function renderIframe() {
      const doc = iframe.contentDocument || iframe.contentWindow.document;
      doc.open();
      doc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', system-ui, sans-serif; padding: 12px; color: #1d1d1f; }
    ${cssContent}
  </style>
</head>
<body>${htmlContent}</body>
</html>`);
      doc.close();
    }
    renderIframe();

    // Button click handlers
    btnGroup.querySelectorAll('.rv-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = parseInt(btn.getAttribute('data-width'), 10);
        iframe.style.width = `${w}px`;
        indicator.textContent = `Current: ${w}px`;

        btnGroup.querySelectorAll('.rv-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });
});
