import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cta-banner.component.html',
})
export class CtaBannerComponent {
  shareMessage = '¡Conoce a tus candidatos para las Elecciones 2026 en El Chasqui! 🇵🇪 Infórmate y vota con conciencia.';

  onShare(): void {
    if (navigator.share) {
      navigator.share({
        title: 'El Chasqui — Elecciones 2026',
        text: this.shareMessage,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace copiado al portapapeles!');
    }
  }
}
