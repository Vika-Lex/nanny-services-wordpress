/**
 * Form Validation Component
 * Handles form validation with visual feedback
 */

class FormValidator {
  constructor(formId) {
    this.form = document.getElementById(formId);
    if (!this.form) return;

    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));

    // Real-time validation on blur
    const inputs = this.form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('form__input--error')) {
          this.validateField(input);
        }
      });
    });
  }

  handleSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    this.clearAllErrors();

    // Validate all fields
    const isValid = this.validateForm();

    if (isValid) {
      this.onSuccess();
    }
  }

  validateForm() {
    const inputs = this.form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const errorEl = document.getElementById(`${field.id}Error`);

    // Required validation
    if (field.hasAttribute('required') && !value) {
      this.showError(field, errorEl, 'This field is required');
      return false;
    }

    // Email validation
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        this.showError(field, errorEl, 'Please enter a valid email address');
        return false;
      }
    }

    // Password validation
    if (field.id.includes('Password') && value) {
      if (value.length < 6) {
        this.showError(field, errorEl, 'Password must be at least 6 characters');
        return false;
      }
    }

    // Phone validation
    if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value)) {
        this.showError(field, errorEl, 'Please enter a valid phone number');
        return false;
      }
    }

    // Number validation
    if (type === 'number' && value) {
      const min = field.getAttribute('min');
      const max = field.getAttribute('max');
      const num = parseInt(value);

      if (min && num < parseInt(min)) {
        this.showError(field, errorEl, `Value must be at least ${min}`);
        return false;
      }

      if (max && num > parseInt(max)) {
        this.showError(field, errorEl, `Value must be at most ${max}`);
        return false;
      }
    }

    // Clear error if valid
    this.clearError(field, errorEl);
    return true;
  }

  showError(field, errorEl, message) {
    field.classList.add('form__input--error');
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  clearError(field, errorEl) {
    field.classList.remove('form__input--error');
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  clearAllErrors() {
    const errorElements = this.form.querySelectorAll('.form__error');
    const inputElements = this.form.querySelectorAll('.form__input--error');

    errorElements.forEach(el => el.textContent = '');
    inputElements.forEach(el => el.classList.remove('form__input--error'));
  }

  onSuccess() {
    // Get form data
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());

    console.log('Form submitted:', data);

    // Handle different forms
    if (this.form.id === 'loginForm') {
      this.handleLogin(data);
    } else if (this.form.id === 'registrationForm') {
      this.handleRegistration(data);
    } else if (this.form.id === 'appointmentForm') {
      this.handleAppointment(data);
    }
  }

  handleLogin(data) {
    // Simulate login
    console.log('Logging in:', data);

    // Store user info
    localStorage.setItem('user', JSON.stringify({
      email: data.loginEmail,
      name: data.loginEmail.split('@')[0]
    }));

    // Close modal and update UI
    const event = new CustomEvent('userLoggedIn', { detail: data });
    document.dispatchEvent(event);

    // Show success message
    alert('Login successful!');

    // Reload page to update header
    setTimeout(() => window.location.reload(), 500);
  }

  handleRegistration(data) {
    // Simulate registration
    console.log('Registering:', data);

    // Store user info
    localStorage.setItem('user', JSON.stringify({
      email: data.registrationEmail,
      name: data.registrationName
    }));

    // Close modal and update UI
    const event = new CustomEvent('userRegistered', { detail: data });
    document.dispatchEvent(event);

    // Show success message
    alert('Registration successful!');

    // Reload page to update header
    setTimeout(() => window.location.reload(), 500);
  }

  handleAppointment(data) {
    // Simulate appointment booking
    console.log('Appointment booked:', data);

    // Show success message
    alert('Appointment request sent successfully!');

    // Close modal
    const event = new CustomEvent('appointmentBooked', { detail: data });
    document.dispatchEvent(event);
  }
}

export default FormValidator;
