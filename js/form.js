// ========== APPOINTMENT FORM VALIDATION ==========
const form = document.getElementById('appointmentForm');
const success = document.getElementById('formSuccess');

const fields = {
  name: {
    el: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate(val) {
      if (!val.trim()) return 'Name is required';
      if (val.trim().length < 2) return 'Name must be at least 2 characters';
      return '';
    }
  },
  email: {
    el: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate(val) {
      if (!val.trim()) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email';
      return '';
    }
  },
  phone: {
    el: document.getElementById('phone'),
    error: document.getElementById('phoneError'),
    validate(val) {
      if (!val.trim()) return 'Phone number is required';
      const digits = val.replace(/\s/g, '');
      if (!/^\d{7,8}$/.test(digits)) return 'Enter a valid Qatar phone number (7-8 digits)';
      return '';
    }
  },
  petType: {
    el: document.getElementById('petType'),
    error: document.getElementById('petTypeError'),
    validate(val) {
      if (!val) return 'Please select a pet type';
      return '';
    }
  }
};

// Validate on blur
Object.values(fields).forEach(field => {
  field.el.addEventListener('blur', () => {
    const msg = field.validate(field.el.value);
    showError(field, msg);
  });

  field.el.addEventListener('input', () => {
    if (field.el.classList.contains('input--error')) {
      const msg = field.validate(field.el.value);
      showError(field, msg);
    }
  });
});

function showError(field, msg) {
  field.error.textContent = msg;
  if (msg) {
    field.el.classList.add('input--error');
  } else {
    field.el.classList.remove('input--error');
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  let hasError = false;

  Object.values(fields).forEach(field => {
    const msg = field.validate(field.el.value);
    showError(field, msg);
    if (msg) hasError = true;
  });

  if (hasError) return;

  // Collect form data
  const data = {
    name: fields.name.el.value,
    email: fields.email.el.value,
    phone: '+974 ' + fields.phone.el.value,
    petType: fields.petType.el.value,
    date: document.getElementById('date').value,
    message: document.getElementById('message').value
  };

  console.log('Appointment request:', data);

  // Show success message
  form.hidden = true;
  success.hidden = false;
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
