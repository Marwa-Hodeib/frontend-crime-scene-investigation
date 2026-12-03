import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  constructor(@Inject(DOCUMENT) private document: Document) {
    this.applyDarkTheme();
  }

  private applyDarkTheme() {
    const html = this.document.documentElement;

    html.classList.add('dark');
    html.classList.remove('light');
  }
}
