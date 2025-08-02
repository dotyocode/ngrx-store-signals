import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Book } from '../utils/interfaces/book.interface';
import { booksMock } from '../utils/mocks/books.mock';

const books: Book[] = booksMock;

@Injectable({ providedIn: 'root' })
export class BooksService {
  favoritesBooks = signal<Book[]>([]);

  getBooks(): Observable<Book[]> {
    return of(books);
  }
}
