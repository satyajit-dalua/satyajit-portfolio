import { el, safeUrl } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

/**
 * Renders either the real project screenshot (when configured in portfolio-data.js)
 * or a crisp, theme-matched UI/architecture preview frame.
 */
export function buildProjectVisual(project, featured = false) {
  const wrapper = el('div', {
    className: `proj-visual${featured ? ' proj-visual--featured' : ''}`,
    attrs: { 'aria-hidden': 'true' },
  });

  const validImg = safeUrl(project.screenshotPath);
  if (validImg) {
    wrapper.appendChild(
      el('img', {
        className: 'proj-visual__img',
        attrs: {
          src: validImg,
          alt: project.screenshotAlt || `${project.title} preview`,
          loading: 'lazy',
        },
      }),
    );
    return wrapper;
  }

  // Subtle background texture + radial glow
  wrapper.appendChild(el('div', { className: 'bg-grid', attrs: { style: 'position:absolute;inset:0;opacity:0.55;pointer-events:none;' } }));
  const isViolet = project.id === 'ctcshop';
  wrapper.appendChild(
    el('div', {
      className: `proj-visual__glow${isViolet ? ' proj-visual__glow--violet' : ''}`,
    }),
  );

  if (project.id === 'drishti') {
    wrapper.appendChild(buildDrishtiPreview());
  } else if (project.id === 'ctcshop') {
    wrapper.appendChild(buildCTCShopPreview());
  } else if (project.id === 'skycast') {
    wrapper.appendChild(buildSkyCastPreview());
  } else {
    wrapper.appendChild(buildCurrencyPreview());
  }

  return wrapper;
}

function buildDrishtiPreview() {
  const icon = createIcon('volume');
  return el('div', { className: 'pv-frame' }, [
    el('div', { className: 'pv-row' }, [
      el('strong', { text: 'DRISHTI · APP + ESP32 IOT' }),
      el('span', { className: 'badge badge--success', text: 'VOICE ON' }),
    ]),
    el('div', { className: 'pv-canvas' }, [
      el('div', { className: 'pv-bbox pv-bbox--one' }, [
        el('span', { className: 'pv-bbox-tag', text: 'App · AI Vision' }),
      ]),
      el('div', { className: 'pv-bbox pv-bbox--two' }, [
        el('span', { className: 'pv-bbox-tag pv-bbox-tag--violet', text: 'Stick · ESP32' }),
      ]),
    ]),
    el('div', { className: 'pv-speech' }, [
      icon,
      el('span', { text: '"Obstacle ahead — Smart Navigation Stick + voice alert."' }),
    ]),
  ]);
}

function buildCTCShopPreview() {
  return el('div', { className: 'pv-frame pv-frame--violet' }, [
    el('div', { className: 'pv-row' }, [
      el('strong', { text: 'ctcshop / cart' }),
      createIcon('cart'),
    ]),
    el('div', { className: 'pv-shop-grid' }, [
      el('div', { className: 'pv-shop-item' }, [
        el('div', { className: 'pv-shop-thumb' }),
        el('span', { text: 'Item A' }),
      ]),
      el('div', { className: 'pv-shop-item' }, [
        el('div', { className: 'pv-shop-thumb pv-shop-thumb--alt' }),
        el('span', { text: 'Qty ×2' }),
      ]),
      el('div', { className: 'pv-shop-item' }, [
        el('div', { className: 'pv-shop-thumb pv-shop-thumb--muted' }),
        el('span', { text: 'Catalog' }),
      ]),
    ]),
    el('div', { className: 'pv-row' }, [
      el('span', { text: 'Web · C++ Backend' }),
      el('strong', { text: 'Subtotal synced' }),
    ]),
  ]);
}

function buildSkyCastPreview() {
  const rainIcon = createIcon('cloudRain');
  rainIcon.setAttribute('style', 'width:1.4rem;height:1.4rem;color:var(--color-accent-cyan);');

  return el('div', { className: 'pv-frame' }, [
    el('div', { className: 'pv-row' }, [
      el('div', {}, [
        el('div', { text: 'FORECAST VIEW' }),
        el('div', { className: 'pv-temp', text: '26°C' }),
      ]),
      rainIcon,
    ]),
    el('div', { className: 'pv-forecast' }, [
      el('div', { className: 'pv-slot pv-slot--now' }, [el('div', { text: 'Now' }), el('strong', { text: '26°' })]),
      el('div', { className: 'pv-slot' }, [el('div', { text: '+3h' }), el('strong', { text: '25°' })]),
      el('div', { className: 'pv-slot' }, [el('div', { text: '+6h' }), el('strong', { text: '23°' })]),
    ]),
  ]);
}

function buildCurrencyPreview() {
  return el('div', { className: 'pv-frame pv-frame--violet' }, [
    el('div', { className: 'pv-row' }, [
      el('strong', { text: 'EXCHANGE UTILITY' }),
      el('span', { text: 'LIVE RATES' }),
    ]),
    el('div', { className: 'pv-fx' }, [
      el('div', { className: 'pv-fx-box' }, [
        el('strong', { text: 'USD' }),
        el('span', { text: 'Base Input' }),
      ]),
      el('div', { className: 'pv-swap' }, [createIcon('swap')]),
      el('div', { className: 'pv-fx-box pv-fx-box--target' }, [
        el('strong', { text: 'INR' }),
        el('span', { text: 'Formatted Output' }),
      ]),
    ]),
  ]);
}
