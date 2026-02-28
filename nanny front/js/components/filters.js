/**
 * Filters Component
 * Handles filtering and sorting of nanny cards
 */

class FiltersManager {
  constructor() {
    this.filterButton = document.getElementById('filterButton');
    this.filterDropdown = document.getElementById('filterDropdown');
    this.filterLabel = document.getElementById('filterLabel');
    this.filterItems = document.querySelectorAll('.filter__item');
    this.currentFilter = 'a-z';

    if (!this.filterButton) return;

    this.init();
  }

  init() {
    // Toggle dropdown
    this.filterButton.addEventListener('click', () => {
      this.toggleDropdown();
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.filter__select')) {
        this.closeDropdown();
      }
    });

    // Filter item clicks
    this.filterItems.forEach(item => {
      item.addEventListener('click', () => {
        const filter = item.dataset.filter;
        this.applyFilter(filter);
        this.updateActiveItem(item);
        this.closeDropdown();
      });
    });
  }

  toggleDropdown() {
    const isOpen = this.filterDropdown.classList.contains('filter__dropdown--open');

    if (isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  openDropdown() {
    this.filterDropdown.classList.add('filter__dropdown--open');
    this.filterButton.classList.add('filter__button--open');
    this.filterButton.setAttribute('aria-expanded', 'true');
  }

  closeDropdown() {
    this.filterDropdown.classList.remove('filter__dropdown--open');
    this.filterButton.classList.remove('filter__button--open');
    this.filterButton.setAttribute('aria-expanded', 'false');
  }

  updateActiveItem(activeItem) {
    this.filterItems.forEach(item => {
      item.classList.remove('filter__item--active');
    });
    activeItem.classList.add('filter__item--active');
    this.filterLabel.textContent = activeItem.textContent;
  }

  applyFilter(filter) {
    this.currentFilter = filter;

    // Dispatch custom event for filtering
    const event = new CustomEvent('filterChanged', {
      detail: { filter }
    });
    document.dispatchEvent(event);
  }

  filterAndSortCards(cards, nannies) {
    let filtered = [...nannies];

    switch (this.currentFilter) {
      case 'a-z':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case 'z-a':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case 'less-10':
        filtered = filtered.filter(nanny => nanny.price < 10);
        break;

      case 'greater-10':
        filtered = filtered.filter(nanny => nanny.price >= 10);
        break;

      case 'popular':
        filtered = filtered.filter(nanny => nanny.rating >= 4.5);
        break;

      case 'not-popular':
        filtered = filtered.filter(nanny => nanny.rating < 4.5);
        break;

      case 'all':
      default:
        // Show all
        break;
    }

    return filtered;
  }

  getCurrentFilter() {
    return this.currentFilter;
  }
}

export default FiltersManager;
