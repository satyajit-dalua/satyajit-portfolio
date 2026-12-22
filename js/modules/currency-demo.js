import { el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

/**
 * Interactive offline preview of the Currency Converter utility.
 * Uses clearly labeled sample reference rates so it works with zero API keys or failures.
 */
const SAMPLE_RATES_USD = {
  USD: { label: 'USD — US Dollar', rate: 1, decimals: 2 },
  INR: { label: 'INR — Indian Rupee', rate: 84.0, decimals: 2 },
  EUR: { label: 'EUR — Euro', rate: 0.92, decimals: 2 },
  GBP: { label: 'GBP — British Pound', rate: 0.79, decimals: 2 },
  JPY: { label: 'JPY — Japanese Yen', rate: 152.0, decimals: 0 },
  CAD: { label: 'CAD — Canadian Dollar', rate: 1.38, decimals: 2 },
};

export function initCurrencyDemo() {
  const mount = document.getElementById('currency-demo-mount');
  if (!mount) return;

  const amountInput = el('input', {
    className: 'form-input',
    attrs: {
      id: 'fx-amount',
      type: 'number',
      min: '0',
      step: 'any',
      value: '100',
      placeholder: 'Enter amount',
    },
  });

  const fromSelect = el(
    'select',
    { className: 'fx-select', attrs: { id: 'fx-from', 'aria-label': 'From currency' } },
    Object.entries(SAMPLE_RATES_USD).map(([code, meta]) =>
      el('option', {
        text: meta.label,
        attrs: { value: code, selected: code === 'USD' ? true : false },
      }),
    ),
  );

  const toSelect = el(
    'select',
    { className: 'fx-select', attrs: { id: 'fx-to', 'aria-label': 'To currency' } },
    Object.entries(SAMPLE_RATES_USD).map(([code, meta]) =>
      el('option', {
        text: meta.label,
        attrs: { value: code, selected: code === 'INR' ? true : false },
      }),
    ),
  );

  const swapBtn = el(
    'button',
    {
      className: 'fx-swap-btn',
      attrs: { type: 'button', 'aria-label': 'Swap currencies' },
    },
    [createIcon('swap')],
  );

  const resultValue = el('p', {
    className: 'fx-result-value',
    attrs: { 'aria-live': 'polite' },
  });
  const rateMeta = el('p', { className: 'fx-rate-meta' });

  function updateConversion() {
    const raw = parseFloat(amountInput.value);
    const fromCode = fromSelect.value;
    const toCode = toSelect.value;
    const fromInfo = SAMPLE_RATES_USD[fromCode];
    const toInfo = SAMPLE_RATES_USD[toCode];

    if (!Number.isFinite(raw) || raw < 0) {
      resultValue.textContent = 'Enter a valid non-negative amount';
      rateMeta.textContent = '';
      return;
    }

    const amountUsd = raw / fromInfo.rate;
    const converted = amountUsd * toInfo.rate;
    const unitRate = toInfo.rate / fromInfo.rate;

    const formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: toInfo.decimals,
      maximumFractionDigits: toInfo.decimals,
    });

    resultValue.textContent = `${formatter.format(converted)} ${toCode}`;
    rateMeta.textContent = `1 ${fromCode} ≈ ${unitRate.toFixed(4)} ${toCode} (illustrative sample rate)`;
  }

  swapBtn.addEventListener('click', () => {
    const prevFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = prevFrom;
    updateConversion();
  });

  amountInput.addEventListener('input', updateConversion);
  fromSelect.addEventListener('change', updateConversion);
  toSelect.addEventListener('change', updateConversion);

  mount.appendChild(
    el('div', { className: 'fx-controls' }, [
      el('div', { className: 'form-field' }, [
        el('label', { className: 'form-label', text: 'Amount', attrs: { for: 'fx-amount' } }),
        amountInput,
      ]),
      el('div', { className: 'form-field' }, [
        el('label', { className: 'form-label', text: 'From', attrs: { for: 'fx-from' } }),
        fromSelect,
      ]),
      swapBtn,
      el('div', { className: 'form-field' }, [
        el('label', { className: 'form-label', text: 'To', attrs: { for: 'fx-to' } }),
        toSelect,
      ]),
    ]),
  );

  mount.appendChild(
    el('div', { className: 'fx-result-bar' }, [resultValue, rateMeta]),
  );

  updateConversion();
}
