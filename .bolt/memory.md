# Project memory

## Product intent & audience

- Multilingual website with a contact form; supports English, Russian, and Kazakh (suggests Kazakhstan / CIS-region audience).

## Brand personality & voice

- Not yet inferred from available context.

## Visual design & UX direction

- Contact form fields: name, email, message.
- All labels, placeholders, and validation messages are internationalized via keyed translations.
- Language selector buttons present; their labels are hard-coded in HTML rather than keyed.

## Decisions, constraints & rationale

- i18n uses nested JSON structures in `i18n/{en,ru,kk}.json`; keys like `contact.form.nameLabel`.
- Label keys renamed to `nameLabel` / `emailLabel` / `messageLabel` to avoid collision with nested `contact.form` objects.
- All three language files must share an identical key set; current count: 108 keys each.
- 105 keys actively used in `contact.html`; 3 unused (language-button labels, hard-coded).
- Preferred pattern: every user-facing string in HTML should reference a translation key.

## Open questions & assumptions

- Whether the 3 hard-coded language-button labels should be keyed for consistency or left as-is.
- Whether other pages exist and follow the same i18n conventions.
- Whether the 3 unused translation keys should be removed or are reserved for other use.