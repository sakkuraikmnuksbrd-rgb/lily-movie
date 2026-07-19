import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopImagesComponent } from './top-images/top-images.component';
import { MovieCardComponent } from './movie-card/movie-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TopImagesComponent, MovieCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  messageInformationList: {
    title: string;
    imagePath: string;
    videoPath: string;
    videoCreatorName: string;
    text: string;
  }[] = [
    {
      title: '9月動画💕',
      imagePath: 'assets/images/thumbnail_24_9.jpg',
      videoPath: 'assets/videos/movie_24_9.mp4',
      videoCreatorName: 'Amber',
      text: `行ってらっしゃい🛫
      キュンです🫶`,
    },
    {
      title: '10月動画🚲',
      imagePath: 'assets/images/thumbnail_24_10.jpg',
      videoPath: 'assets/videos/movie_24_10.mp4',
      videoCreatorName: '尚道',
      text: `転職しました。
      がんばれ！！`,
    },
    {
      title: '11月動画🏠',
      imagePath: 'assets/images/thumbnail_24_11.jpg',
      videoPath: 'assets/videos/movie_24_11.mp4',
      videoCreatorName: 'ほのか',
      text: `自宅としゅんちんを
      紹介します`,
    },
    {
      title: '12月動画①🍶',
      imagePath: 'assets/images/thumbnail_24_12.jpg',
      videoPath: 'assets/videos/movie_24_12_1.mp4',
      videoCreatorName: 'あべこた',
      text: `あいつは、、
      最高`,
    },
    {
      title: '12月動画②🍺',
      imagePath: 'assets/images/thumbnail_24_12.jpg',
      videoPath: 'assets/videos/movie_24_12_2.mp4',
      videoCreatorName: 'あべこた',
      text: `花火のように
      ぱっと🎆`,
    },
    {
      title: '1月動画🎍',
      imagePath: 'assets/images/thumbnail_25_1.jpg',
      videoPath: 'assets/videos/movie_25_1.mp4',
      videoCreatorName: '３ゴリ',
      text: `中身が薄いようで
      濃い話をします`,
    },
    {
      title: '2月動画🌞',
      imagePath: 'assets/images/thumbnail_25_2.jpg',
      videoPath: 'assets/videos/movie_25_2.mp4',
      videoCreatorName: 'みお',
      text: `照れながら
      お送りします`,
    },
    {
      title: '3月動画🎉',
      imagePath: 'assets/images/thumbnail_25_3.jpg',
      videoPath: 'assets/videos/movie_25_3.mp4',
      videoCreatorName: 'べべゆいこ',
      text: `少し早いですが...
      From 草加`,
    },
    {
      title: '4月動画🌸',
      imagePath: 'assets/images/thumbnail_25_4.jpg',
      videoPath: 'assets/videos/movie_25_4.mp4',
      videoCreatorName: 'さっくー',
      text: `社会人4年目
      がんばりましょう`,
    },
    {
      title: '5月動画💙💛',
      imagePath: 'assets/images/thumbnail_25_5.jpg',
      videoPath: 'assets/videos/movie_25_5.mp4',
      videoCreatorName: 'ちさゆい',
      text: `卒業式から
      4年だね🥹`,
    },
    {
      title: '6月動画🏫🏢',
      imagePath: 'assets/images/thumbnail_25_6.jpg',
      videoPath: 'assets/videos/movie_25_6.mp4',
      videoCreatorName: 'しおあや',
      text: `近況報告から
      いたします`,
    },
    {
      title: '7月動画',
      imagePath: 'assets/images/thumbnail_25_7.jpg',
      videoPath: 'assets/videos/movie_25_7.mp4',
      videoCreatorName: 'ゆいこななみ',
      text: `りりなと那須くん
      LOVE💙`,
    },
    {
      title: '8月動画',
      imagePath: 'assets/images/thumbnail_25_8.jpg',
      videoPath: 'assets/videos/movie_25_8.mp4',
      videoCreatorName: 'じょー',
      text: `りりなお帰りなさい🥹
      おまけのしおん`,
    },
  ];
}
