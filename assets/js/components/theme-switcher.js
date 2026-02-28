/**
 * Theme Switcher Component
 * Handles theme switching and persistence in localStorage
 */

const THEME_KEY = 'nanny-services-theme';
const DEFAULT_THEME = 'red';

class ThemeSwitcher {
  constructor() {
    this.currentTheme = this.getStoredTheme();
    this.buttons = document.querySelectorAll('.theme-switcher__button');

    this.init();
  }

  init() {
    // Apply stored theme
    this.applyTheme(this.currentTheme);

    // Add event listeners to theme buttons
    this.buttons.forEach(button => {
      button.addEventListener('click', () => {
        const theme = button.dataset.theme;
        this.switchTheme(theme);
      });
    });
  }

  getStoredTheme() {
    return localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
  }

  saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(theme) {
    // Set data-theme attribute on html element
    document.documentElement.setAttribute('data-theme', theme);

    // Update active button
    this.buttons.forEach(button => {
      if (button.dataset.theme === theme) {
        button.classList.add('theme-switcher__button--active');
      } else {
        button.classList.remove('theme-switcher__button--active');
      }
    });

    this.currentTheme = theme;
  }

  switchTheme(theme) {
    if (theme !== this.currentTheme) {
      this.applyTheme(theme);
      this.saveTheme(theme);

      // Dispatch custom event for theme change
      const event = new CustomEvent('themeChanged', {
        detail: { theme }
      });
      document.dispatchEvent(event);
    }
  }
}

export default ThemeSwitcher;
