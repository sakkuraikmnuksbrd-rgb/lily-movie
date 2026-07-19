import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  MOVIE_INFORMATION_LIST,
  MovieInformation,
  SLIDE_IMAGES,
} from '../movie-data';

@Component({
  selector: 'app-modern-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './modern-home.component.html',
  styleUrl: './modern-home.component.css',
})
export class ModernHomeComponent implements OnInit, OnDestroy {
  readonly movies: MovieInformation[] = MOVIE_INFORMATION_LIST;
  readonly slideImages: string[] = SLIDE_IMAGES;

  currentSlideIndex = 0;
  selectedMovie: MovieInformation | null = null;

  private intervalId: ReturnType<typeof setInterval> | undefined;

  @ViewChild('videoPlayer') videoPlayer?: ElementRef<HTMLVideoElement>;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.currentSlideIndex =
        (this.currentSlideIndex + 1) % this.slideImages.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  openMovie(movie: MovieInformation): void {
    this.selectedMovie = movie;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      this.videoPlayer?.nativeElement.play();
    }, 100);
  }

  closeMovie(): void {
    this.videoPlayer?.nativeElement.pause();
    this.selectedMovie = null;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedMovie) {
      this.closeMovie();
    }
  }

  scrollToMovies(): void {
    document
      .getElementById('movie-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  formatMessage(text: string): string {
    return text
      .split('\n')
      .map((line) => line.trim())
      .join('\n');
  }
}
