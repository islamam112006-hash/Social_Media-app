import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

/**
 * Presentation-only theme state.
 * Dark is the default; a saved choice wins, otherwise the OS preference
 * decides on the first visit. The class lives on <html> so the tokens in
 * styles.css can flip for the whole app at once.
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly theme = signal<Theme>(this.initialTheme());

  constructor() {
    this.apply(this.theme());
  }

  toggle(): void {
    this.set(this.theme() === 'light' ? 'dark' : 'light');
  }

  set(theme: Theme): void {
    this.theme.set(theme);

    if (this.canUseDom()) {
      window.localStorage.setItem(STORAGE_KEY, theme);
    }

    this.apply(theme);
  }

  private apply(theme: Theme): void {
    if (!this.canUseDom()) return;

    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.style.colorScheme = theme;
  }

  private initialTheme(): Theme {
    if (!this.canUseDom()) return 'dark';

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;

    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  private canUseDom(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
  }
}
