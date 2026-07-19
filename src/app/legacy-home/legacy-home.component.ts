import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TopImagesComponent } from '../top-images/top-images.component';
import { MovieCardComponent } from '../movie-card/movie-card.component';
import { MOVIE_INFORMATION_LIST, MovieInformation } from '../movie-data';

@Component({
  selector: 'app-legacy-home',
  standalone: true,
  imports: [CommonModule, RouterLink, TopImagesComponent, MovieCardComponent],
  templateUrl: './legacy-home.component.html',
  styleUrl: './legacy-home.component.css',
})
export class LegacyHomeComponent {
  messageInformationList: MovieInformation[] = MOVIE_INFORMATION_LIST;
}
