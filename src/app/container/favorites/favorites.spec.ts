import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BooksFacade } from '../../store/book/books.facade';
import { Book } from '../../utils/interfaces/book.interface';
import { Favorites } from './favorites';

@Component({
  selector: 'app-card-book',
  template: '',
})
class StubCardBookComponent {
  @Input() author!: string;
  @Input() title!: string;
  @Input() isFavorite!: boolean;
  @Output() favoriteClick = new EventEmitter<void>();
}

describe('Favorites Component', () => {
  let fixture: ComponentFixture<Favorites>;
  let component: Favorites;
  let booksFacadeSpy: jasmine.SpyObj<BooksFacade>;

  beforeEach(async () => {
    booksFacadeSpy = jasmine.createSpyObj('BooksFacade', [
      'search',
      'addFavorite',
    ]);
    (booksFacadeSpy as any).booksToShow = signal<Book[]>([
      { id: 1, title: 'Teste 1', author: 'Autor A' },
      { id: 2, title: 'Teste 2', author: 'Autor B' },
    ]);

    await TestBed.configureTestingModule({
      imports: [Favorites],
      declarations: [StubCardBookComponent],
      providers: [{ provide: BooksFacade, useValue: booksFacadeSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(Favorites);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the Favorites component', () => {
    expect(component).toBeTruthy();
  });

  it('should render one StubCardBook per book in booksToShow', () => {
    const cards = fixture.debugElement.queryAll(By.css('app-card-book'));
    expect(cards.length).toBe(2);
  });

  it('should call BooksFacade.search when typing in the input', () => {
    const input = fixture.debugElement.query(By.css('input'));
    input.nativeElement.value = 'algo';
    input.triggerEventHandler('input', { target: input.nativeElement });
    expect(booksFacadeSpy.search).toHaveBeenCalledWith('algo');
  });

  it('should call BooksFacade.addFavorite when favoriteClick é emitido pelo card', () => {
    const cardDebug = fixture.debugElement.queryAll(
      By.directive(StubCardBookComponent)
    )[0];
    const cardComp = cardDebug.componentInstance as StubCardBookComponent;
    cardComp.favoriteClick.emit();
    expect(booksFacadeSpy.addFavorite).toHaveBeenCalledWith(
      jasmine.objectContaining({ id: 1, title: 'Teste 1', author: 'Autor A' })
    );
  });
});
