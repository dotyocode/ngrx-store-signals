import { TestBed } from '@angular/core/testing';
import { Book } from '../../utils/interfaces/book.interface';
import { BooksStore } from './book.store';
import { BooksFacade } from './books.facade';

describe('BooksFacade', () => {
  let facade: BooksFacade;
  let storeSpy: jasmine.SpyObj<any>;
  const mockBook: Book = { id: 1, title: 'Teste', author: 'Autor' };

  beforeEach(() => {
    storeSpy = jasmine.createSpyObj(
      'BooksStore',
      ['loadBooks', 'searchBook', 'addFavorite'],
      {
        books: jasmine.createSpy('books').and.returnValue([mockBook]),
        favorites: jasmine.createSpy('favorites').and.returnValue([]),
        query: jasmine.createSpy('query').and.returnValue(''),
        booksToShow: jasmine
          .createSpy('booksToShow')
          .and.returnValue([mockBook]),
      }
    );

    TestBed.configureTestingModule({
      providers: [BooksFacade, { provide: BooksStore, useValue: storeSpy }],
    });

    facade = TestBed.inject(BooksFacade);
  });

  it('should delegate load() to store.loadBooks()', () => {
    facade.load();
    expect(storeSpy.loadBooks).toHaveBeenCalled();
  });

  it('should delegate search() to store.searchBook()', () => {
    facade.search('palavra');
    expect(storeSpy.searchBook).toHaveBeenCalledWith('palavra');
  });

  it('should delegate addFavorite() to store.addFavorite()', () => {
    facade.addFavorite(mockBook);
    expect(storeSpy.addFavorite).toHaveBeenCalledWith(mockBook);
  });

  it('books signal should return store.books()', () => {
    expect(facade.books()).toEqual([mockBook]);
  });

  it('query signal should return store.query()', () => {
    expect(facade.query()).toBe('');
  });

  it('favorites signal should return store.favorites()', () => {
    expect(facade.favorites()).toEqual([]);
  });

  it('booksToShow signal should return store.booksToShow()', () => {
    expect(facade.booksToShow()).toEqual([mockBook]);
  });

  it('hasFavorites should compute correctly', () => {
    expect(facade.hasFavorites()).toBeFalse();

    (storeSpy.favorites as jasmine.Spy).and.returnValue([mockBook]);
    expect(facade.hasFavorites()).toBeTrue();
  });
});
