import { Injectable, signal, effect } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {

  currentLang = signal(
    localStorage.getItem('lang') || 'es'
  );

  constructor(private translate: TranslateService) {
    // Idiomas disponibles
    this.translate.addLangs(['es', 'en', 'pt', 'de']);

    // Idioma por defecto
    this.translate.setFallbackLang('es');

    // 🔥 AQUÍ se llama translate.use()
    effect(() => {
      const lang = this.currentLang();
      this.translate.use(lang);
      localStorage.setItem('lang', lang);
    });
  }

  setLanguage(lang: string) {
    this.currentLang.set(lang);
  }
}
