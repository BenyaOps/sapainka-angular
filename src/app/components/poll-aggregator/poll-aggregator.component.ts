import { Component, AfterViewInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Candidate } from '../../models/election.model';
import { CandidateService } from '../../services/candidate.service';

@Component({
  selector: 'app-poll-aggregator',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './poll-aggregator.component.html',
})
export class PollAggregatorComponent implements AfterViewInit {
  candidates: Candidate[];
  animatedWidths = signal<number[]>([]);
  lastUpdated = '28 Feb 2026';
  totalPolls = 12;

  constructor(private candidateService: CandidateService) {
    this.candidates = this.candidateService.getAll();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.animatedWidths.set(this.candidates.map(c => c.pollPercentage));
    }, 400);
  }

  getMaxCandidate(): Candidate {
    return this.candidates.reduce((a, b) => a.pollPercentage > b.pollPercentage ? a : b);
  }

  getMinCandidate(): Candidate {
    return this.candidates.reduce((a, b) => a.pollPercentage < b.pollPercentage ? a : b);
  }

  getAnimatedWidth(index: number): number {
    return this.animatedWidths()[index] ?? 0;
  }

  toSlug(name: string): string {
    return this.candidateService.toSlug(name);
  }
}
