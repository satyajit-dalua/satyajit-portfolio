import { clearNode, el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

const VIEWS = [
  { id: 'combined', label: 'Combined Vision' },
  { id: 'software', label: 'Drishti (Software)' },
  { id: 'hardware', label: 'ESP32 Stick (Hardware)' },
];

export function initEcosystem(onOpenProjectById) {
  const tabsMount = document.getElementById('ecosystem-tabs-mount');
  const stageMount = document.getElementById('ecosystem-stage-mount');
  if (!tabsMount || !stageMount) return;

  let activeView = 'combined';

  function renderTabs() {
    clearNode(tabsMount);
    VIEWS.forEach((view) => {
      const selected = view.id === activeView;
      tabsMount.appendChild(
        el('button', {
          className: 'ecosystem-tab',
          text: view.label,
          attrs: {
            type: 'button',
            role: 'tab',
            'aria-selected': selected ? 'true' : 'false',
          },
          dataset: { ecoView: view.id },
        }),
      );
    });
  }

  function buildStepCard(step, title, text, accent = 'cyan') {
    return el(
      'div',
      { className: `eco-card eco-card--${accent}` },
      [
        el('div', { className: 'eco-card__head' }, [
          el('span', { className: 'eco-card__step', text: step }),
        ]),
        el('h4', { className: 'eco-card__title', text: title }),
        el('p', { className: 'eco-card__text', text }),
      ],
    );
  }

  function renderStage() {
    clearNode(stageMount);

    if (activeView === 'combined') {
      stageMount.appendChild(
        el('div', { className: 'eco-grid eco-grid--three' }, [
          buildStepCard(
            'Layer 01 · Hardware',
            'Smart Navigation Stick',
            'Detects physical obstacles ahead using ESP32 proximity sensing and triggers immediate non-visual alerts before contact.',
            'violet',
          ),
          buildStepCard(
            'Future Bridge · BLE',
            'Unified Guidance Layer',
            'Planned Bluetooth Low Energy link lets hardware distance readings feed directly into mobile voice prompts.',
            'cyan',
          ),
          buildStepCard(
            'Layer 02 · Mobile AI',
            'Drishti App',
            'Adds semantic understanding—recognizing what objects are nearby and announcing concise voice descriptions.',
            'cyan',
          ),
        ]),
      );

      stageMount.appendChild(
        el('div', { className: 'eco-bridge-bar' }, [
          el('span', {}, [
            el('strong', { text: 'Why both matter: ' }),
            'Sensors excel at exact distance; AI vision excels at naming objects. Together they cover each other’s blind spots.',
          ]),
          el('div', { className: 'contact-actions-row' }, [
            el(
              'button',
              {
                className: 'btn btn--primary btn--sm',
                attrs: { type: 'button' },
                dataset: { ecoOpen: 'drishti' },
              },
              [createIcon('eye'), el('span', { text: 'Open Drishti Case Study' })],
            ),
          ]),
        ]),
      );
      return;
    }

    if (activeView === 'software') {
      stageMount.appendChild(
        el('div', { className: 'eco-grid eco-grid--four' }, [
          buildStepCard('01 · Capture', 'Mobile Camera', 'Streams frames for responsive obstacle perception without extra gear.'),
          buildStepCard('02 · Detect', 'Object Recognition', 'Filters predictions by confidence to reduce noisy mislabels.'),
          buildStepCard('03 · Prioritize', 'Cooldown Guard', 'Suppresses repetitive alerts so the user only hears meaningful changes.'),
          buildStepCard('04 · Speak', 'Voice Output', 'Clear spoken guidance with high-contrast, thumb-friendly controls.'),
        ]),
      );
      return;
    }

    stageMount.appendChild(
      el('div', { className: 'eco-grid eco-grid--four' }, [
        buildStepCard('01 · Sense', 'Proximity Input', 'Measures obstacle distance along the cane’s forward path.', 'violet'),
        buildStepCard('02 · Filter', 'Median Smoothing', 'Removes transient sensor spikes in C/C++ before alert checks.', 'violet'),
        buildStepCard('03 · Evaluate', 'Distance Tiers', 'Maps safe, warning, and near zones to distinct alert cadences.', 'violet'),
        buildStepCard('04 · Alert', 'Non-Visual Cue', 'Immediate tactile/audio warning keeps focus on walking safely.', 'violet'),
      ]),
    );
  }

  tabsMount.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-eco-view]');
    if (!btn) return;
    activeView = btn.dataset.ecoView;
    renderTabs();
    renderStage();
  });

  stageMount.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-eco-open]');
    if (!btn) return;
    if (typeof onOpenProjectById === 'function') {
      onOpenProjectById(btn.dataset.ecoOpen);
    }
  });

  renderTabs();
  renderStage();
}
