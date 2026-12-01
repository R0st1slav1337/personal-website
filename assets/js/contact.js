let messages = {};

function loadMessages() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    messages[el.dataset.i18n] = el.textContent;
  });
}

export function getErrorMessage(key) {
  return messages[key] || key;
}

export function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  loadMessages();
  // Error texts are kept in the HTML only as translation sources; hide them until validation fails.
  form.querySelectorAll('.error').forEach((el) => { el.textContent = ''; });

  const nameField = form.querySelector('#name');
  const emailField = form.querySelector('#email');
  const messageField = form.querySelector('#message');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (field, errorEl, message) => {
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      field.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    const nameError = name ? '' : getErrorMessage('contact.form.name.error');
    const emailError = EMAIL_RE.test(email) ? '' : getErrorMessage('contact.form.email.error');
    const messageError = message.length >= 10 ? '' : getErrorMessage('contact.form.message.error');

    setError(nameField, form.querySelector('#name-error'), nameError);
    setError(emailField, form.querySelector('#email-error'), emailError);
    setError(messageField, form.querySelector('#message-error'), messageError);

    if (nameError || emailError || messageError) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const subject = `Website message from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:rastik2020@mail.ru?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
