import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CandidateDetail, CandidateProposal } from '../../models/election.model';
import { CandidateService } from '../../services/candidate.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { MaxPipe } from '../../pipes/max.pipe';


type TabKey = 'propuestas' | 'trayectoria' | 'encuestas';

interface Tab {
  key: TabKey;
  label: string;
}

@Component({
  selector: 'app-candidate-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, MaxPipe],
  templateUrl: './candidate-detail.component.html',
})

export class CandidateDetailComponent implements OnInit {
  candidate = signal<CandidateDetail | null>(null);
  activeTab = signal<'propuestas' | 'trayectoria' | 'encuestas'>('propuestas');
  animatedPoll = signal(0);
  animatedTrend = signal<number[]>([]);

  // Mueve la lógica aquí
  readonly tabs: Tab[] = [
    { key: 'propuestas', label: 'Propuestas' },
    { key: 'trayectoria', label: 'Trayectoria' },
    { key: 'encuestas', label: 'Tendencia' }
  ];

  priorityLabel: Record<string, string> = {
    alta: 'Alta Prioridad',
    media: 'Prioridad Media',
    baja: 'Menor Prioridad',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidateService: CandidateService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const found = this.candidateService.getBySlug(slug);
      if (!found) {
        this.router.navigate(['/']);
        return;
      }
      this.candidate.set(found);
      // Animate poll percentage
      setTimeout(() => this.animatedPoll.set(found.pollPercentage), 300);
      // Animate trend bars
      setTimeout(() => this.animatedTrend.set(found.pollTrend), 500);
    });
  }

  // Métodos para manejar la lógica de la pestaña y animaciones
  setTab(tab: 'propuestas' | 'trayectoria' | 'encuestas'): void {
    this.activeTab.set(tab);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getMaxTrend(): number {
    const c = this.candidate();
    if (!c) return 100;
    return Math.max(...c.pollTrend) + 5;
  }

  getTrendHeight(value: number): number {
    return (value / this.getMaxTrend()) * 100;
  }

  getAnimatedTrendHeight(index: number): number {
    const animated = this.animatedTrend();
    if (!animated.length) return 0;
    return this.getTrendHeight(animated[index]);
  }

  platformIcon(platform: string): string {
    const icons: Record<string, string> = {
      twitter: '𝕏',
      facebook: 'f',
      instagram: '◈',
      web: '⊕',
    };
    return icons[platform] ?? '◈';
  }
}
