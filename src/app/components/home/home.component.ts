import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { HeroComponent } from '../hero/hero.component';
import { ProposalCategoriesComponent } from '../proposal-categories/proposal-categories.component';
import { PollAggregatorComponent } from '../poll-aggregator/poll-aggregator.component';
import { CtaBannerComponent } from '../cta-banner/cta-banner.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    ProposalCategoriesComponent,
    PollAggregatorComponent,
    CtaBannerComponent,
  ],
  templateUrl: './home.component.html',
})
export class HomeComponent {}
