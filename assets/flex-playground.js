/**
 * Flexbox Playground — Interactive flex container/item property editor.
 *
 * Usage in HTML:
 * <div class="flex-playground"
 *      data-items="4"
 *      data-item-labels='["1","2","3","4"]'>
 *   <!-- Optional: preset CSS for items via data-item-css='[{"flex":"1"},{"flex":"2"}]' -->
 * </div>
 *
 * The widget renders:
 *  1. A visual flex container with colored child items
 *  2. A control panel with dropdowns for container properties
 *  3. Live updates as the user changes values
 */
document.addEventListener('DOMContentLoaded', () => {
  const playgrounds = document.querySelectorAll('.flex-playground');

  const COLORS = [
    '#8b5cf6', '#f97316', '#06b6d4', '#10b981',
    '#f43f5e', '#eab308', '#6366f1', '#ec4899'
  ];

  playgrounds.forEach(pg => {
    const itemCount = parseInt(pg.getAttribute('data-items') || '4', 10);
    const labels = JSON.parse(pg.getAttribute('data-item-labels') || '[]');
    const showItemControls = pg.getAttribute('data-show-item-controls') !== 'false';

    // ── Build DOM ──────────────────────────────────────────────
    const wrapper = document.createElement('div');
    wrapper.className = 'fp-wrapper';

    // Preview area
    const previewArea = document.createElement('div');
    previewArea.className = 'fp-preview';
    const flexContainer = document.createElement('div');
    flexContainer.className = 'fp-flex-container';
    for (let i = 0; i < itemCount; i++) {
      const item = document.createElement('div');
      item.className = 'fp-flex-item';
      item.style.backgroundColor = COLORS[i % COLORS.length];
      item.textContent = labels[i] || (i + 1);
      // Make some items different sizes to show flex behavior
      if (i === 1) item.style.setProperty('--fp-item-min', '80px');
      if (i === 2) item.textContent = labels[i] || (i + 1);
      flexContainer.appendChild(item);
    }
    previewArea.appendChild(flexContainer);

    // Controls panel
    const controlsPanel = document.createElement('div');
    controlsPanel.className = 'fp-controls';

    const controlsTitle = document.createElement('div');
    controlsTitle.className = 'fp-controls-title';
    controlsTitle.textContent = '⚙ Container Properties';
    controlsPanel.appendChild(controlsTitle);

    // CSS output
    const cssOutput = document.createElement('pre');
    cssOutput.className = 'fp-css-output';

    const containerProps = [
      {
        prop: 'flex-direction',
        values: ['row', 'row-reverse', 'column', 'column-reverse'],
        default: 'row'
      },
      {
        prop: 'justify-content',
        values: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
        default: 'flex-start'
      },
      {
        prop: 'align-items',
        values: ['stretch', 'flex-start', 'flex-end', 'center', 'baseline'],
        default: 'stretch'
      },
      {
        prop: 'flex-wrap',
        values: ['nowrap', 'wrap', 'wrap-reverse'],
        default: 'nowrap'
      },
      {
        prop: 'gap',
        values: ['0px', '8px', '16px', '24px', '32px'],
        default: '0px'
      }
    ];

    const state = {};
    containerProps.forEach(({ prop, default: def }) => { state[prop] = def; });

    function updatePreview() {
      Object.entries(state).forEach(([prop, val]) => {
        flexContainer.style[toCamelCase(prop)] = val;
      });

      // Update CSS output
      let css = '.container {\n  display: flex;\n';
      Object.entries(state).forEach(([prop, val]) => {
        const defaultVal = containerProps.find(p => p.prop === prop)?.default;
        if (val !== defaultVal) {
          css += `  ${prop}: ${val};\n`;
        }
      });
      css += '}';
      cssOutput.textContent = css;
    }

    containerProps.forEach(({ prop, values, default: def }) => {
      const row = document.createElement('div');
      row.className = 'fp-control-row';

      const label = document.createElement('label');
      label.className = 'fp-control-label';
      label.textContent = prop;

      const select = document.createElement('select');
      select.className = 'fp-control-select';
      values.forEach(v => {
        const option = document.createElement('option');
        option.value = v;
        option.textContent = v;
        if (v === def) option.selected = true;
        select.appendChild(option);
      });

      select.addEventListener('change', () => {
        state[prop] = select.value;
        updatePreview();
      });

      row.appendChild(label);
      row.appendChild(select);
      controlsPanel.appendChild(row);
    });

    // Assemble
    wrapper.appendChild(previewArea);
    const bottomPanel = document.createElement('div');
    bottomPanel.className = 'fp-bottom-panel';
    bottomPanel.appendChild(controlsPanel);
    bottomPanel.appendChild(cssOutput);
    wrapper.appendChild(bottomPanel);
    pg.appendChild(wrapper);

    // Initial render
    flexContainer.style.display = 'flex';
    updatePreview();
  });

  function toCamelCase(str) {
    return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
});
