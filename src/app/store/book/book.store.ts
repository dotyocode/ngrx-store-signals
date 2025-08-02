import { computed, inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap } from 'rxjs';

import { BooksService } from '../../services/books.service';
import { Book } from '../../utils/interfaces/book.interface';

type BooksState = {
  books: Book[];
  query: string;
  favorites: Book[];
};

const intialState: BooksState = {
  books: [],
  query: '',
  favorites: [],
};

export const BooksStore = signalStore(
  { providedIn: 'root' },
  withState(intialState),
  withComputed(({ query, books, favorites }) => ({
    booksToShow: computed(() => {
      const filter = query();
      const books = favorites();

      if (!filter) {
        return books;
      }

      return books.filter((book) =>
        book.title.toLowerCase().includes(filter.toLowerCase())
      );
    }),
  })),
  withMethods((store, booksService = inject(BooksService)) => ({
    loadBooks: rxMethod<void>(
      pipe(
        switchMap(() =>
          booksService.getBooks().pipe(
            tapResponse({
              next: (books: Book[]) => {
                patchState(store, { books: books });
              },
              error: () => {},
            })
          )
        )
      )
    ),
    addFavorite: (book: Book) => {
      const newBooks = store.books().filter((b) => b.id !== book.id);

      patchState(store, { books: newBooks });

      patchState(store, (state) => ({
        favorites: [...state.favorites, { ...book, isFavorite: true }],
      }));
    },

    searchBook: (bookTitle: string) => {
      patchState(store, { query: bookTitle });
    },
  })),

  withHooks({
    onInit: (store) => {
      store.loadBooks();
    },
  })
);
