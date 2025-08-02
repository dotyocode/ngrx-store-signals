import { Injectable, computed, inject } from '@angular/core';
import { Book } from '../../utils/interfaces/book.interface';
import { BooksStore } from './book.store';

@Injectable({ providedIn: 'root' })
export class BooksFacade {
  store = inject(BooksStore);
  readonly books = this.store.books;
  readonly favorites = this.store.favorites;
  readonly query = this.store.query;
  readonly booksToShow = this.store.booksToShow;

  readonly hasFavorites = computed(() => this.favorites().length > 0);

  load() {
    this.store.loadBooks();
  }

  search(term: string) {
    this.store.searchBook(term);
  }

  addFavorite(book: Book) {
    this.store.addFavorite(book);
  }
}
