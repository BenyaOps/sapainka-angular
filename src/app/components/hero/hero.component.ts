import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
})
export class HeroComponent implements OnInit {
  daysLeft = signal(0);
  hoursLeft = signal(0);
  minutesLeft = signal(0);

  private electionDate = new Date('2026-04-05T08:00:00');

  ngOnInit(): void {
    this.updateCountdown();
    setInterval(() => this.updateCountdown(), 60000);
  }

  private updateCountdown(): void {
    const now = new Date();
    const diff = this.electionDate.getTime() - now.getTime();
    if (diff > 0) {
      this.daysLeft.set(Math.floor(diff / (1000 * 60 * 60 * 24)));
      this.hoursLeft.set(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
      this.minutesLeft.set(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
    }
  }
}
