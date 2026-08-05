/**
 * CSS Grid Playground — Interactive grid container property editor.
 *
 * Usage in HTML:
 * <div class="grid-playground"
 *      data-items="6"
 *      data-item-labels='["1","2","3","4","5","6"]'>
 * </div>
 *
 * Optional attributes:
 *   data-cols    — default grid-template-columns value (default: "1fr 1fr 1fr")
 *   data-rows    — default grid-template-rows value (default: "auto")
 *   data-locked  — comma-separated property names to hide from controls
 *
 * The widget renders:
 *  1. A visual grid container with colored child items
 *  2. A control panel with dropdowns for container properties
 *  3. A live CSS output that updates as the user changes values
 */
document.addEventListener('DOMContentLoaded', () => {
  const playgrounds = document.querySelectorAll('.grid-playground');

  const COLORS = [
    '#8b5cf6', '#f97316', '#06b6d4', '#10b981',
    '#f43f5e', '#eab308', '#6366f1', '#ec4899'
  ];

  playgrounds.forEach(pg => {
    const itemCount = parseInt(pg.getAttribute('data-items') || '6', 10);
    const labels = JSON.parse(pg.getAttribute('data-item-labels') || '[]');
    const defaultCols = pg.getAttribute('data-cols') || '1fr 1fr 1fr';
    const defaultRows = pg.getAttribute('data-rows') || 'auto';
    const locked = (pg.getAttribute('data-locked') || '').split(',').map(s => s.trim()).filter(Boolean);

    // ── Build DOM ──────────────────────────────────────────────
    const wrapper = document.createElement('div');
    wrapper.className = 'gp-wrapper';

    // Preview area
    const previewArea = document.createElement('div');
    previewArea.className = 'gp-preview';
    const gridContainer = document.createElement('div');
    gridContainer.className = 'gp-grid-container';
    for (let i = 0; i < itemCount; i++) {
      const item = document.createElement('div');
      item.className = 'gp-grid-item';
      item.style.backgroundColor = COLORS[i % COLORS.length];
      item.textContent = labels[i] || (i + 1);
      gridContainer.appendChild(item);
    }
    previewArea.appendChild(gridContainer);

    // Controls panel
    const controlsPanel = document.createElement('div');
    controlsPanel.className = 'gp-controls';

    const controlsTitle = document.createElement('div');
    controlsTitle.className = 'gp-controls-title';
    controlsTitle.textContent = '⚙ Grid Container Properties';
    controlsPanel.appendChild(controlsTitle);

    // CSS output
    const cssOutput = document.createElement('pre');
    cssOutput.className = 'gp-css-output';

    const containerProps = [
      {
        prop: 'grid-template-columns',
        values: ['1fr 1fr 1fr', '1fr 1fr', '1fr 2fr 1fr', 'repeat(3, 1fr)', 'repeat(4, 1fr)', '200px 1fr 1fr', 'repeat(auto-fill, minmax(150px, 1fr))'],
        default: defaultCols
      },
      {
        prop: 'grid-template-rows',
        values: ['auto', '100px 100px', '1fr 1fr', '1fr 2fr', 'repeat(2, 100px)'],
        default: defaultRows
      },
      {
        prop: 'gap',
        values: ['0px', '8px', '16px', '24px', '32px'],
        default: '16px'
      },
      {
        prop: 'justify-items',
        values: ['stretch', 'start', 'end', 'center'],
        default: 'stretch'
      },
      {
        prop: 'align-items',
        values: ['stretch', 'start', 'end', 'center'],
        default: 'stretch'
      }
    ].filter(p => !locked.includes(p.prop));

    const state = {};
    containerProps.forEach(({ prop, default: def }) => { state[prop] = def; });

    function updatePreview() {
      // Apply each property
      containerProps.forEach(({ prop }) => {
        gridContainer.style[toCamelCase(prop)] = state[prop];
      });

      // Update CSS output
      let css = '.container {\n  display: grid;\n';
      containerProps.forEach(({ prop, default: def }) => {
        const val = state[prop];
        if (val !== def || prop === 'grid-template-columns') {
          css += `  ${prop}: ${val};\n`;
        }
      });
      css += '}';
      cssOutput.textContent = css;
    }

    containerProps.forEach(({ prop, values, default: def }) => {
      const row = document.createElement('div');
      row.className = 'gp-control-row';

      const label = document.createElement('label');
      label.className = 'gp-control-label';
      label.textContent = prop;

      const select = document.createElement('select');
      select.className = 'gp-control-select';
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
    bottomPanel.className = 'gp-bottom-panel';
    bottomPanel.appendChild(controlsPanel);
    bottomPanel.appendChild(cssOutput);
    wrapper.appendChild(bottomPanel);
    pg.appendChild(wrapper);

    // Initial render
    gridContainer.style.display = 'grid';
    updatePreview();
  });

  function toCamelCase(str) {
    return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
});
