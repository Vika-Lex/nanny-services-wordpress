/**
 * Main Application Entry Point
 * Initializes all components and manages the application state
 */

import ThemeSwitcher from './components/theme-switcher.js';
import ModalManager from './components/modal.js';
import FormValidator from './components/form-validation.js';
import FavoritesManager from './components/favorites.js';
import FiltersManager from './components/filters.js';
import nanniesData from './components/nannies-data.js';

class NannyServicesApp {
  constructor() {
    this.nannies = nanniesData;
    this.displayedNannies = [];
    this.itemsPerPage = 3;
    this.currentPage = 1;

    this.init();
  }

  init() {
    // Initialize theme switcher
    this.themeSwitcher = new ThemeSwitcher();

    // Initialize modal manager
    this.modalManager = new ModalManager();

    // Initialize form validators
    this.initializeForms();

    // Initialize favorites manager
    this.favoritesManager = new FavoritesManager();

    // Initialize filters (only on nannies/favorites pages)
    if (this.isNanniesPage() || this.isFavoritesPage()) {
      this.filtersManager = new FiltersManager();
      this.setupFilters();
      this.renderNannies();
      this.setupLoadMore();
    }

    // Setup header
    this.setupHeader();

    // Setup password toggle
    this.setupPasswordToggle();

    // Setup appointment modal
    this.setupAppointmentModal();
  }

  initializeForms() {
    const forms = ['loginForm', 'registrationForm', 'appointmentForm'];
    forms.forEach(formId => {
      if (document.getElementById(formId)) {
        new FormValidator(formId);
      }
    });
  }

  setupHeader() {
    const user = this.getUser();
    const headerAuth = document.getElementById('headerAuth');

    if (user && headerAuth) {
      headerAuth.innerHTML = `
        <div class="header__user">
          <div class="header__user-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <span class="header__user-name">${user.name}</span>
        </div>
        <button class="button button--outline" id="logoutBtn">Log out</button>
      `;

      // Setup logout
      document.getElementById('logoutBtn').addEventListener('click', () => {
        this.logout();
      });
    } else if (headerAuth && !headerAuth.querySelector('.button')) {
      headerAuth.innerHTML = `
        <button class="button button--outline" id="loginBtn">Log In</button>
        <button class="button button--primary" id="registrationBtn">Registration</button>
      `;

      // Reinitialize modal triggers
      this.modalManager.setupTriggers();
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const headerNav = document.getElementById('headerNav');

    if (menuToggle && headerNav) {
      menuToggle.addEventListener('click', () => {
        headerNav.classList.toggle('header__nav--open');
      });
    }
  }

  setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('[id^="toggle"]');

    toggleButtons.forEach(button => {
      button.addEventListener('click', () => {
        const input = button.previousElementSibling;
        if (input && input.type === 'password') {
          input.type = 'text';
        } else if (input) {
          input.type = 'password';
        }
      });
    });
  }

  setupAppointmentModal() {
    // Setup time picker
    const timeList = document.getElementById('timeList');
    const selectedTime = document.getElementById('selectedTime');

    if (timeList && selectedTime) {
      timeList.addEventListener('click', (e) => {
        if (e.target.classList.contains('form__time-item')) {
          // Remove active class from all
          timeList.querySelectorAll('.form__time-item').forEach(item => {
            item.classList.remove('form__time-item--active');
          });

          // Add active class to clicked
          e.target.classList.add('form__time-item--active');

          // Update display
          selectedTime.textContent = e.target.dataset.time;
        }
      });
    }
  }

  setupFilters() {
    document.addEventListener('filterChanged', (e) => {
      this.currentPage = 1;
      this.displayedNannies = [];
      this.renderNannies();
    });
  }

  setupLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        this.currentPage++;
        this.renderNannies(true);
      });
    }
  }

  renderNannies(append = false) {
    const grid = document.getElementById('nanniesGrid');
    if (!grid) return;

    let nanniesToRender = this.nannies;

    // Filter for favorites page
    if (this.isFavoritesPage()) {
      const favoriteIds = this.favoritesManager.getFavoriteIds();
      nanniesToRender = this.nannies.filter(nanny => favoriteIds.includes(nanny.id));
    }

    // Apply filters
    if (this.filtersManager) {
      nanniesToRender = this.filtersManager.filterAndSortCards(null, nanniesToRender);
    }

    // Pagination
    const startIndex = append ? this.displayedNannies.length : 0;
    const endIndex = Math.min(startIndex + this.itemsPerPage, nanniesToRender.length);
    const newNannies = nanniesToRender.slice(startIndex, endIndex);

    if (!append) {
      grid.innerHTML = '';
      this.displayedNannies = [];
    }

    // Render cards
    newNannies.forEach(nanny => {
      const card = this.createNannyCard(nanny);
      grid.appendChild(card);
      this.displayedNannies.push(nanny);
    });

    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      if (this.displayedNannies.length >= nanniesToRender.length) {
        loadMoreBtn.parentElement.style.display = 'none';
      } else {
        loadMoreBtn.parentElement.style.display = 'flex';
      }
    }

    // Dispatch event
    const event = new CustomEvent('cardsRendered');
    document.dispatchEvent(event);

    // Check empty state
    if (this.isFavoritesPage()) {
      this.favoritesManager.checkEmptyState();
    } else {
      const emptyState = document.getElementById('emptyState');
      if (nanniesToRender.length === 0 && emptyState) {
        emptyState.classList.remove('hidden');
        grid.classList.add('hidden');
      } else if (emptyState) {
        emptyState.classList.add('hidden');
        grid.classList.remove('hidden');
      }
    }
  }

  createNannyCard(nanny) {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = nanny.id;

    const characters = nanny.characters.map(char =>
      `<span class="card__character">${char}</span>`
    ).join('');

    const statusClass = nanny.online ? 'card__avatar-status' : '';

    card.innerHTML = `
      <div class="card__actions-top">
        <div>
          <div class="card__rating">
            <svg class="card__star" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span>Rating: ${nanny.rating}</span>
          </div>
        </div>
        <div class="card__price">
          Price / 1 hour: <span class="card__price-value">${nanny.price}$</span>
        </div>
        <button class="card__favorite" aria-label="Add to favorites">
          <svg class="card__favorite-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div class="card__header">
        <div class="card__avatar">
          <img src="${nanny.avatar}" alt="${nanny.name}" class="card__avatar-img">
          ${nanny.online ? '<div class="card__avatar-status"></div>' : ''}
        </div>
        <div class="card__info">
          <p class="card__label">Nanny</p>
          <h3 class="card__title">${nanny.name}</h3>
          <div class="card__meta">
            <span class="card__meta-item">
              <svg class="card__meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              ${nanny.location}
            </span>
          </div>
        </div>
      </div>

      <div class="card__details">
        <p class="card__detail">
          <span class="card__detail-label">Age:</span>
          <span class="card__detail-value">${nanny.age}</span>
        </p>
        <p class="card__detail">
          <span class="card__detail-label">Experience:</span>
          <span class="card__detail-value">${nanny.experience} years</span>
        </p>
        <p class="card__detail">
          <span class="card__detail-label">Kids Age:</span>
          <span class="card__detail-value">${nanny.kidsAge}</span>
        </p>
        <p class="card__detail">
          <span class="card__detail-label">Characters:</span>
          <span class="card__detail-value">${nanny.characters.join(', ')}</span>
        </p>
        <p class="card__detail">
          <span class="card__detail-label">Education:</span>
          <span class="card__detail-value">${nanny.education}</span>
        </p>
      </div>

      <div class="card__description card__description--collapsed" id="description-${nanny.id}">
        ${nanny.description}
      </div>

      <button class="card__read-more" data-nanny-id="${nanny.id}">Read more</button>

      <div class="card__footer">
        <button class="button button--primary button--full" data-appointment="${nanny.id}">
          Make an appointment
        </button>
      </div>
    `;

    // Setup read more
    const readMoreBtn = card.querySelector('.card__read-more');
    const description = card.querySelector('.card__description');

    readMoreBtn.addEventListener('click', () => {
      if (description.classList.contains('card__description--collapsed')) {
        description.classList.remove('card__description--collapsed');
        readMoreBtn.textContent = 'Show less';
      } else {
        description.classList.add('card__description--collapsed');
        readMoreBtn.textContent = 'Read more';
      }
    });

    // Setup appointment button
    const appointmentBtn = card.querySelector('[data-appointment]');
    appointmentBtn.addEventListener('click', () => {
      const user = this.getUser();

      if (!user) {
        // Show login modal if not logged in
        this.modalManager.open('loginModal');
      } else {
        // Show appointment modal
        this.modalManager.open('appointmentModal');
      }
    });

    return card;
  }

  isNanniesPage() {
    return window.location.pathname.includes('nannies.html');
  }

  isFavoritesPage() {
    return window.location.pathname.includes('favorites.html');
  }

  getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  logout() {
    localStorage.removeItem('user');
    window.location.reload();
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new NannyServicesApp();
});
