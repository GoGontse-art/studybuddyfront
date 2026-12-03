import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dashboard as DashboardData } from '../../models';
import { ApiService } from '../../services/api.service';
import { formatCountdown, useNow } from '../../shared/countdown';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private api = inject(ApiService);
  private now = useNow();

  data = signal<DashboardData | null>(null);

  ngOnInit() {
    this.api.getDashboard().subscribe((d) => this.data.set(d));
  }

  countdown(date: string) {
    return formatCountdown(date, this.now());
  }
}