import { Component } from '@angular/core';
import { CardBook } from '../../components/card-book/card-book';
import { BooksFacade } from '../../store/book/books.facade';

@Component({
  selector: 'app-favorites',
  imports: [CardBook],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {
  constructor(public books: BooksFacade) {}

  favoriteBook() {
    this.books.favorites();
  }

  search(book: string) {
    this.books.search(book);
  }
}
