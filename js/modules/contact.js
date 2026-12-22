import { PROFILE } from '../data/portfolio-data.js';
import { clearNode, el, safeUrl } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initContact() {
  const directMount = document.getElementById('contact-direct-mount');
  const form = document.getElementById('contact-form');

  if (directMount) {
    renderDirectContact(directMount);
  }

  if (form) {
    wireForm(form);
  }
}

function renderDirectContact(container) {
  clearNode(container);

  if (PROFILE.location) {
    container.appendChild(
      el('div', { className: 'contact-actions-row', attrs: { style: 'align-items:center;' } }, [
        el('span', { className: 'icon-box' }, [createIcon('mapPin')]),
        el('span', { text: PROFILE.location, attrs: { style: 'font-weight:500;' } }),
      ]),
    );
  }

  const email = PROFILE.email;
  const githubHref = safeUrl(PROFILE.githubUrl);
  const linkedinHref = safeUrl(PROFILE.linkedinUrl);

  if (email) {
    const copyBtn = el(
      'button',
      {
        className: 'btn btn--secondary btn--copy',
        attrs: { type: 'button', 'aria-live': 'polite' },
      },
      [createIcon('copy'), el('span', { text: email })],
    );

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyBtn.classList.add('is-copied');
      clearNode(copyBtn);
      copyBtn.appendChild(createIcon('check'));
      copyBtn.appendChild(el('span', { text: 'Email copied!' }));
      window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        clearNode(copyBtn);
        copyBtn.appendChild(createIcon('copy'));
        copyBtn.appendChild(el('span', { text: email }));
      }, 2200);
    });

    container.appendChild(
      el('div', { className: 'contact-actions-row' }, [
        copyBtn,
        el(
          'a',
          {
            className: 'btn btn--secondary',
            attrs: { href: `mailto:${email}` },
          },
          [createIcon('mail'), el('span', { text: 'Open Mail' })],
        ),
      ]),
    );
  } else {
    container.appendChild(
      el('div', { className: 'contact-note' }, [
        el('p', { className: 'contact-note__title', text: 'Owner Configuration Pending' }),
        el('p', {}, [
          'Add your email, GitHub, LinkedIn, and optional form endpoint inside ',
          el('code', { text: 'js/data/portfolio-data.js' }),
          ' to activate direct links and one-click email copy.',
        ]),
      ]),
    );
  }

  if (githubHref || linkedinHref) {
    const socialRow = el('div', { className: 'contact-actions-row' });
    if (githubHref) {
      socialRow.appendChild(
        el(
          'a',
          {
            className: 'btn btn--secondary',
            attrs: { href: githubHref, target: '_blank', rel: 'noopener noreferrer' },
          },
          [createIcon('github'), el('span', { text: 'GitHub' })],
        ),
      );
    }
    if (linkedinHref) {
      socialRow.appendChild(
        el(
          'a',
          {
            className: 'btn btn--secondary',
            attrs: { href: linkedinHref, target: '_blank', rel: 'noopener noreferrer' },
          },
          [createIcon('linkedin'), el('span', { text: 'LinkedIn' })],
        ),
      );
    }
    container.appendChild(socialRow);
  }
}

function wireForm(form) {
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const websiteInput = document.getElementById('contact-website');
  const nameErr = document.getElementById('contact-name-error');
  const emailErr = document.getElementById('contact-email-error');
  const messageErr = document.getElementById('contact-message-error');
  const submitBtn = document.getElementById('contact-submit');
  const statusEl = document.getElementById('contact-status');

  function setError(input, errorEl, msg) {
    if (!input || !errorEl) return;
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorEl.id);
      errorEl.textContent = msg;
      errorEl.classList.remove('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  function showStatus(type, message) {
    if (!statusEl) return;
    clearNode(statusEl);
    if (!message) return;

    if (type === 'success') {
      statusEl.appendChild(
        el('p', { className: 'form-status form-status--success' }, [
          createIcon('checkCircle'),
          el('span', { text: message }),
        ]),
      );
    } else if (type === 'error') {
      statusEl.appendChild(el('p', { className: 'form-status form-status--error', text: message }));
    } else {
      statusEl.appendChild(el('p', { className: 'form-status', text: message }));
    }
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    input?.addEventListener('input', () => {
      const errId = `${input.id}-error`;
      setError(input, document.getElementById(errId), '');
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot bot guard
    if (websiteInput && websiteInput.value.trim() !== '') {
      showStatus('success', 'Thank you! Your message has been received.');
      form.reset();
      return;
    }

    const nameVal = (nameInput?.value || '').trim();
    const emailVal = (emailInput?.value || '').trim();
    const messageVal = (messageInput?.value || '').trim();

    let hasError = false;
    if (nameVal.length < 2) {
      setError(nameInput, nameErr, 'Please enter your name (at least 2 characters).');
      hasError = true;
    }
    if (!EMAIL_PATTERN.test(emailVal)) {
      setError(emailInput, emailErr, 'Please enter a valid email address.');
      hasError = true;
    }
    if (messageVal.length < 12) {
      setError(messageInput, messageErr, 'Please include a brief message (at least 12 characters).');
      hasError = true;
    }
    if (hasError) return;

    const endpoint = safeUrl(PROFILE.contactFormEndpoint);
    if (!endpoint) {
      showStatus(
        'info',
        'Validation passed! Connect a Formspree/Web3Forms URL in js/data/portfolio-data.js to enable live delivery.',
      );
      form.reset();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    showStatus('info', 'Sending message...');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          message: messageVal,
        }),
      });
      if (!response.ok) throw new Error('Network error');
      showStatus('success', 'Message sent successfully. Thank you for reaching out!');
      form.reset();
    } catch {
      showStatus('error', 'Unable to send right now. Please try again shortly.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
