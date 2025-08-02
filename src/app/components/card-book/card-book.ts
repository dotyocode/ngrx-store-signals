import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-card-book',
  imports: [CommonModule],
  templateUrl: './card-book.html',
  styleUrl: './card-book.css',
})
export class CardBook {
  title = input<string>('');
  author = input<string>('');
  isFavorite = input<boolean>(false);

  favoriteClick = output();

  onFavorite() {
    this.favoriteClick.emit();
  }
}
