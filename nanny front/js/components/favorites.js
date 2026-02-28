/**
 * Favorites Component
 * Handles adding/removing nannies to favorites with localStorage persistence
 */

const FAVORITES_KEY = 'nanny-services-favorites';

class FavoritesManager {
  constructor() {
    this.favorites = this.getFavorites();
    this.init();
  }

  init() {
    // Update favorites count in header
    this.updateFavoritesLink();

    // Listen for favorite button clicks
    document.addEventListener('click', (e) => {
      const favoriteBtn = e.target.closest('.card__favorite');
      if (favoriteBtn) {
        const card = favoriteBtn.closest('.card');
        const nannyId = card.dataset.id;
        this.toggleFavorite(nannyId, favoriteBtn, card);
      }
    });

    // Listen for card renders to update favorite states
    document.addEventListener('cardsRendered', () => {
      this.updateFavoriteButtons();
    });
  }

  getFavorites() {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  saveFavorites() {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favorites));
  }

  isFavorite(nannyId) {
    return this.favorites.includes(nannyId);
  }

  addFavorite(nannyId) {
    if (!this.isFavorite(nannyId)) {
      this.favorites.push(nannyId);
      this.saveFavorites();
      this.updateFavoritesLink();

      // Dispatch custom event
      const event = new CustomEvent('favoriteAdded', {
        detail: { nannyId }
      });
      document.dispatchEvent(event);
    }
  }

  removeFavorite(nannyId) {
    const index = this.favorites.indexOf(nannyId);
    if (index > -1) {
      this.favorites.splice(index, 1);
      this.saveFavorites();
      this.updateFavoritesLink();

      // Dispatch custom event
      const event = new CustomEvent('favoriteRemoved', {
        detail: { nannyId }
      });
      document.dispatchEvent(event);
    }
  }

  toggleFavorite(nannyId, button, card) {
    if (this.isFavorite(nannyId)) {
      this.removeFavorite(nannyId);
      button.classList.remove('card__favorite--active');
      card.classList.remove('card--favorite');

      // If on favorites page, remove card
      if (window.location.pathname.includes('favorites.html')) {
        card.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
          card.remove();
          this.checkEmptyState();
        }, 300);
      }
    } else {
      this.addFavorite(nannyId);
      button.classList.add('card__favorite--active');
      card.classList.add('card--favorite');
    }
  }

  updateFavoriteButtons() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      const nannyId = card.dataset.id;
      const favoriteBtn = card.querySelector('.card__favorite');

      if (this.isFavorite(nannyId)) {
        favoriteBtn.classList.add('card__favorite--active');
        card.classList.add('card--favorite');
      } else {
        favoriteBtn.classList.remove('card__favorite--active');
        card.classList.remove('card--favorite');
      }
    });
  }

  updateFavoritesLink() {
    const favoritesLink = document.getElementById('favoritesLink');
    if (favoritesLink) {
      const count = this.favorites.length;
      const currentText = favoritesLink.textContent.split(' ')[0];

      if (count > 0) {
        favoritesLink.textContent = `${currentText} (${count})`;
      } else {
        favoritesLink.textContent = currentText;
      }
    }
  }

  checkEmptyState() {
    if (window.location.pathname.includes('favorites.html')) {
      const cards = document.querySelectorAll('.card');
      const emptyState = document.getElementById('emptyState');
      const grid = document.getElementById('nanniesGrid');
      const loadMoreBtn = document.getElementById('loadMoreBtn');

      if (cards.length === 0) {
        if (emptyState) emptyState.classList.remove('hidden');
        if (grid) grid.classList.add('hidden');
        if (loadMoreBtn) loadMoreBtn.parentElement.classList.add('hidden');
      } else {
        if (emptyState) emptyState.classList.add('hidden');
        if (grid) grid.classList.remove('hidden');
      }
    }
  }

  getFavoriteIds() {
    return this.favorites;
  }
}

// Add fadeOut animation to CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.9);
    }
  }
`;
document.head.appendChild(style);

export default FavoritesManager;
