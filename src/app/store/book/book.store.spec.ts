import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BooksService } from '../../services/books.service';
import { Book } from '../../utils/interfaces/book.interface';
import { BooksStore } from './book.store';

describe('BooksStore', () => {
  let store: any;
  let booksServiceSpy: jasmine.SpyObj<BooksService>;
  const mockBooks: Book[] = [
    { id: 1, title: 'A', author: 'Author A' },
    { id: 2, title: 'B', author: 'Author B' },
    { id: 3, title: 'C', author: 'Author C' },
  ];

  beforeEach(() => {
    booksServiceSpy = jasmine.createSpyObj('BooksService', ['getBooks']);
    booksServiceSpy.getBooks.and.returnValue(of(mockBooks));

    TestBed.configureTestingModule({
      providers: [
        BooksStore,
        { provide: BooksService, useValue: booksServiceSpy },
      ],
    });
    store = TestBed.inject(BooksStore);
  });

  it('should load books into state when loadBooks is called', () => {
    store.loadBooks();
    expect(store.books()).toEqual(mockBooks);
  });

  it('should update query when searchBook is called', () => {
    store.searchBook('test');
    expect(store.query()).toBe('test');
  });

  it('should move a book from books to favorites when addFavorite is called', () => {
    store.loadBooks();
    const book = mockBooks[0];
    store.addFavorite(book);

    expect(store.favorites()).toEqual([
      jasmine.objectContaining({ ...book, isFavorite: true }),
    ]);

    expect(store.books().some((b: any) => b.id === book.id)).toBeFalse();
  });

  it('booksToShow should reflect favorites and respect the query filter', () => {
    store.loadBooks();
    const [b1, b2] = mockBooks;
    store.addFavorite(b1);
    store.addFavorite(b2);

    expect(store.booksToShow()).toEqual(store.favorites());

    store.searchBook(b1.title);
    expect(store.booksToShow()).toEqual([
      jasmine.objectContaining({ ...b1, isFavorite: true }),
    ]);
  });
});
