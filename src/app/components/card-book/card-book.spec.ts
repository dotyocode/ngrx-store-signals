import { WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CardBook } from './card-book';

describe('CardBook Component', () => {
  let fixture: ComponentFixture<CardBook>;
  let component: CardBook;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardBook],
    }).compileComponents();

    fixture = TestBed.createComponent(CardBook);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title and author', () => {
    (component.title as WritableSignal<string>).set('Meu Título');
    (component.author as WritableSignal<string>).set('Autor Exemplo');
    fixture.detectChanges();

    const titleEl = fixture.debugElement.query(By.css('p')).nativeElement;
    const authorEl = fixture.debugElement.query(By.css('small')).nativeElement;

    expect(titleEl.textContent).toContain('Meu Título');
    expect(authorEl.textContent).toContain('Autor Exemplo');
  });

  it('should apply "text-red-500" class when isFavorite is true', () => {
    (component.isFavorite as WritableSignal<boolean>).set(true);
    fixture.detectChanges();

    const iconEl = fixture.debugElement.query(By.css('i')).nativeElement;
    expect(iconEl.classList).toContain('text-red-500');
    expect(iconEl.classList).not.toContain('hover:text-red-500');
  });

  it('should apply "hover:text-red-500" class when isFavorite is false', () => {
    (component.isFavorite as WritableSignal<boolean>).set(false);
    fixture.detectChanges();

    const iconEl = fixture.debugElement.query(By.css('i')).nativeElement;
    expect(iconEl.classList).toContain('hover:text-red-500');
    expect(iconEl.classList).not.toContain('text-red-500');
  });

  it('should emit favoriteClick when icon is clicked', () => {
    spyOn(component.favoriteClick, 'emit');
    (component.isFavorite as WritableSignal<boolean>).set(false);
    fixture.detectChanges();

    const iconDebug = fixture.debugElement.query(By.css('i'));
    iconDebug.triggerEventHandler('click', null);

    expect(component.favoriteClick.emit).toHaveBeenCalledTimes(1);
  });
});
