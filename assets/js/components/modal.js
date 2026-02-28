/**
 * Modal Component
 * Handles opening, closing and accessibility for modal dialogs
 */

class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    if (!this.modal) return;

    this.overlay = this.modal.querySelector('.modal__overlay');
    this.closeButtons = this.modal.querySelectorAll('[data-close-modal]');
    this.isOpen = false;

    this.init();
  }

  init() {
    // Close button clicks
    this.closeButtons.forEach(button => {
      button.addEventListener('click', () => this.close());
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    // Prevent body scroll when modal is open
    this.modal.addEventListener('transitionend', () => {
      if (this.isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  open() {
    this.modal.classList.add('modal--open');
    this.modal.setAttribute('aria-hidden', 'false');
    this.isOpen = true;

    // Focus first input in modal
    const firstInput = this.modal.querySelector('input, textarea, select');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }

    // Dispatch custom event
    const event = new CustomEvent('modalOpened', {
      detail: { modalId: this.modal.id }
    });
    document.dispatchEvent(event);
  }

  close() {
    this.modal.classList.remove('modal--open');
    this.modal.setAttribute('aria-hidden', 'true');
    this.isOpen = false;

    // Clear form if exists
    const form = this.modal.querySelector('form');
    if (form) {
      form.reset();
      this.clearErrors(form);
    }

    // Dispatch custom event
    const event = new CustomEvent('modalClosed', {
      detail: { modalId: this.modal.id }
    });
    document.dispatchEvent(event);
  }

  clearErrors(form) {
    const errorElements = form.querySelectorAll('.form__error');
    const inputElements = form.querySelectorAll('.form__input--error, .form__textarea--error');

    errorElements.forEach(el => el.textContent = '');
    inputElements.forEach(el => el.classList.remove('form__input--error', 'form__textarea--error'));
  }
}

class ModalManager {
  constructor() {
    this.modals = new Map();
    this.init();
  }

  init() {
    // Initialize all modals on page
    const modalElements = document.querySelectorAll('.modal');
    modalElements.forEach(modalEl => {
      const modal = new Modal(modalEl.id);
      this.modals.set(modalEl.id, modal);
    });

    // Setup open modal triggers
    this.setupTriggers();
  }

  setupTriggers() {
    // Login button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => this.open('loginModal'));
    }

    // Registration button
    const registrationBtn = document.getElementById('registrationBtn');
    if (registrationBtn) {
      registrationBtn.addEventListener('click', () => this.open('registrationModal'));
    }
  }

  open(modalId) {
    const modal = this.modals.get(modalId);
    if (modal) {
      modal.open();
    }
  }

  close(modalId) {
    const modal = this.modals.get(modalId);
    if (modal) {
      modal.close();
    }
  }

  getModal(modalId) {
    return this.modals.get(modalId);
  }
}

export default ModalManager;
