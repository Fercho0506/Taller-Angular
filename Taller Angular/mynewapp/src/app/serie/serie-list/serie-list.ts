import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieList implements OnInit {
  series: Array<Serie> = [];
  selectedSerie: Serie | null = null;
  temporadasPromedio: number = 0;

  constructor(private serieService: SerieService) {}

  getSeriesList() {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
    });
  }

  ngOnInit() {
    this.serieService.getSeries().subscribe({
      next: data => {
        this.series = data;
        this.calculateTemporadasPromedio();
      }
    });

  }

  selectSerie(serie: Serie) {
    this.selectedSerie = serie;
  }

  calculateTemporadasPromedio() {
    if (this.series.length === 0) {
      this.temporadasPromedio = 0;
      return;
    }
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    this.temporadasPromedio = Math.round(total / this.series.length);;
  }
}