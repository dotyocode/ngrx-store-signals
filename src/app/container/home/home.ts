import { Component } from '@angular/core';
import { CardBook } from '../../components/card-book/card-book';
import { BooksFacade } from '../../store/book/books.facade';
import { Book } from '../../utils/interfaces/book.interface';

@Component({
  selector: 'app-home',
  imports: [CardBook],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public books: BooksFacade) {}

  favoriteBook(book: Book) {
    this.books.addFavorite(book);
  }
}
