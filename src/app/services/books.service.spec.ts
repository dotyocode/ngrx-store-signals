import { TestBed } from '@angular/core/testing';
import { booksMock } from '../utils/mocks/books.mock';
import { BooksService } from './books.service';

describe('BooksService', () => {
  let service: BooksService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BooksService],
    });
    service = TestBed.inject(BooksService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getBooks() should return the full list of books', (done) => {
    service.getBooks().subscribe((books) => {
      expect(books).toEqual(booksMock);
      done();
    });
  });

  it('favoritesBooks signal should initialize as an empty array', () => {
    expect(service.favoritesBooks()).toEqual([]);
  });

  it('favoritesBooks signal should update when set()', () => {
    const first = booksMock[0];
    service.favoritesBooks.set([first]);
    expect(service.favoritesBooks()).toEqual([first]);
  });
});
