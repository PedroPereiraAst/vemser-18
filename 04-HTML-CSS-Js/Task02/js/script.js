const form = document.getElementById('lead-form');
const successMessage = form.querySelector('.success');
const submitButton = form.querySelector('button[type="submit"]');
const fields = [
  {
    input: form.elements.nome,
    error: document.getElementById('erro-nome'),
    validate(value) {
      const name = value.trim();
      return /^[\p{L}][\p{L}\p{M}'’ -]*[\p{L}]$/u.test(name);
    },
    message: 'Informe um nome válido com pelo menos duas letras.'
  },
  {
    input: form.elements.email,
    error: document.getElementById('erro-email'),
    validate(value, input) {
      return value.trim() !== '' && input.validity.valid;
    },
    message: 'Informe um e-mail válido, como nome@exemplo.com.'
  },
  {
    input: form.elements.whatsapp,
    error: document.getElementById('erro-whatsapp'),
    validate(value) {
      const digits = value.replace(/\D/g, '');
      return digits.length === 10 || digits.length === 11;
    },
    message: 'Informe um WhatsApp válido com DDD (10 ou 11 dígitos).'
  }
];

function validateField(field) {
  const isValid = field.validate(field.input.value, field.input);
  field.input.setAttribute('aria-invalid', String(!isValid));
  field.error.textContent = isValid ? '' : field.message;
  field.error.hidden = isValid;
  return isValid;
}

fields.forEach((field) => {
  field.input.addEventListener('blur', () => {
    field.input.dataset.touched = 'true';
    validateField(field);
  });

  field.input.addEventListener('input', () => {
    if (field.input.dataset.touched === 'true') {
      validateField(field);
    }
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => {
    field.input.dataset.touched = 'true';
    return !validateField(field);
  });

  if (invalidFields.length > 0) {
    invalidFields[0].input.focus();
    return;
  }

  successMessage.style.display = 'block';
  submitButton.textContent = 'Mensagem registrada';
});

