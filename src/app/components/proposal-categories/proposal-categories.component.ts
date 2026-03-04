import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposalCategory } from '../../models/election.model';

@Component({
  selector: 'app-proposal-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proposal-categories.component.html',
})
export class ProposalCategoriesComponent {
  categories: ProposalCategory[] = [
    {
      id: 1,
      title: 'Seguridad Ciudadana',
      description: 'Planes contra la inseguridad, reforma policial, lucha contra el crimen organizado y estrategias de prevención del delito.',
      icon: 'shield',
      proposalCount: 47,
      tag: 'Alta Prioridad',
    },
    {
      id: 2,
      title: 'Educación',
      description: 'Reformas al sistema educativo, acceso universitario, calidad docente, tecnología en aulas y educación rural.',
      icon: 'book',
      proposalCount: 63,
      tag: 'Crítico',
    },
    {
      id: 3,
      title: 'Salud Pública',
      description: 'Fortalecimiento del sistema de salud, acceso a medicamentos, hospitales regionales e infraestructura sanitaria.',
      icon: 'heart',
      proposalCount: 55,
      tag: 'Esencial',
    },
    {
      id: 4,
      title: 'Economía',
      description: 'Empleo formal, inversión privada, reactivación productiva, reducción de pobreza y desarrollo sostenible.',
      icon: 'chart',
      proposalCount: 71,
      tag: 'Fundamental',
    },
  ];

  activeCard: number | null = null;

  setActive(id: number | null): void {
    this.activeCard = id;
  }
}
