import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardBook } from '../../components/card-book/card-book';
import { BooksFacade } from '../../store/book/books.facade';
import { Book } from '../../utils/interfaces/book.interface';
import { Home } from './home';

describe('Home Component', () => {
  let fixture: ComponentFixture<Home>;
  let component: Home;
  let booksFacadeSpy: jasmine.SpyObj<BooksFacade>;

  beforeEach(async () => {
    booksFacadeSpy = jasmine.createSpyObj('BooksFacade', ['addFavorite']);
    (booksFacadeSpy as any).books = signal<Book[]>([
      { id: 1, title: 'Teste', author: 'Autor de Teste' },
    ]);

    await TestBed.configureTestingModule({
      imports: [Home, CardBook],
      providers: [{ provide: BooksFacade, useValue: booksFacadeSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the Home component', () => {
    expect(component).toBeTruthy();
  });

  it('should call BooksFacade.addFavorite when favoriteBook() is called', () => {
    const mockBook: Book = { id: 42, title: 'Título', author: 'Autor' };
    component.favoriteBook(mockBook);
    expect(booksFacadeSpy.addFavorite).toHaveBeenCalledWith(mockBook);
    expect(booksFacadeSpy.addFavorite).toHaveBeenCalledTimes(1);
  });
});
