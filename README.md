# NGRX Signals + Facade (Study Project)

Este repositório demonstra como usar o **@ngrx/signals** em conjunto com o **padrão Facade** para gerenciar estado em uma aplicação Angular, mantendo o código organizado e testável.

## Índice

- [Visão Geral](#visão-geral)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Serviço de Desenvolvimento](#serviço-de-desenvolvimento)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [SignalStore](#signalstore)
- [Facade Pattern](#facade-pattern)
- [Uso no Componente](#uso-no-componente)
- [Testes](#testes)

---

## Visão Geral

Neste projeto você verá:

- **signalStore**: criação de stores reativos com **@ngrx/signals**
- **Computed**: seletores derivados usando `computed`
- **RX Methods**: integração RxJS com `rxMethod`
- **Hooks**: carregamento inicial com `withHooks(onInit)`
- **Facade**: encapsulamento de lógica de acesso ao store em um serviço

É ideal para estudo de arquiteturas modernas de state management em Angular.

---

## Pré-requisitos

- Node.js ≥ 18
- Angular CLI ≥ 20.1

---

## Instalação

```bash
# clone o repositório
git clone https://github.com/seu-usuario/ngrx-store-signals.git
cd ngrx-store-signals

# instale dependências
npm install
```

---

## Serviço de Desenvolvimento

```bash
# inicia o servidor de desenvolvimento
npm start    # ou ng serve
```

Abra o navegador em [http://localhost:4200](http://localhost:4200).

---

## Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   └── card-book/       # Componente de exibição de livro
│   ├── store/
│   │   ├── book/
│   │   │   ├── book.store.ts   # signalStore principal
│   │   │   └── books.facade.ts # Padrão Facade para o store
│   └── features/
│       └── favorites/      # Componente de favoritos
└── assets/
```

---

## SignalStore

O `signalStore` combina:

- **withState**: define o estado inicial
- **withComputed**: cria seletores reativos
- **withMethods**: métodos para mutações (`patchState`)
- **withHooks**: executa ações no `onInit`

Exemplo em `book.store.ts`:

```ts
export const BooksStore = signalStore(
  { providedIn: "root" },
  withState({ books: [], query: "", favorites: [] }),
  withComputed(({ query, favorites }) => ({
    booksToShow: computed(() => {
      return !query() ? favorites() : favorites().filter((b) => b.title.toLowerCase().includes(query().toLowerCase()));
    }),
  })),
  withMethods((store, booksService = inject(BooksService)) => ({
    loadBooks: rxMethod(pipe(switchMap(() => booksService.getBooks().pipe(tapResponse({ next: (b) => patchState(store, { books: b }) }))))),
    searchBook: (term: string) => patchState(store, { query: term }),
    addFavorite: (book: Book) => {
      patchState(store, (s) => ({
        favorites: [...s.favorites, { ...book, isFavorite: true }],
      }));
    },
  })),
  withHooks({ onInit: (s) => s.loadBooks() })
);
```

---

## Facade Pattern

O **BooksFacade** encapsula acesso e lógica do store:

```ts
@Injectable({ providedIn: "root" })
export class BooksFacade {
  store = inject(BooksStore);
  readonly booksToShow = this.store.booksToShow;
  readonly query = this.store.query;

  load() {
    this.store.loadBooks();
  }
  search(term: string) {
    this.store.searchBook(term);
  }
  toggleFavorite(book: Book) {
    this.store.addFavorite(book);
  }
}
```

No componente, injete apenas o Facade:

```ts
@Component({ standalone: true, imports: [FormsModule] })
export class FavoritesComponent implements OnInit {
  constructor(public books: BooksFacade) {}
  ngOnInit() {
    this.books.load();
  }
}
```

---

## Uso de DevTools

Abra o **Redux DevTools** no navegador e veja o store **BooksStore**:

- Histórico de ações
- Estado antes/depois
- Time travel debugging

---

## Uso no Componente

```html
<input [ngModel]="books.query()" (ngModelChange)="books.search($event)" />
<ul>
  <li *ngFor="let b of books.booksToShow()">
    {{ b.title }}
    <button (click)="books.toggleFavorite(b)">★</button>
  </li>
</ul>
```

---

## Testes

Adicione testes unitários para:

- Verificar computeds (`booksToShow`)
- Métodos do Facade: `search`, `toggleFavorite`
- Integração do DevTools (mockando o extension)

---

> 🎓 Projeto de estudo sobre **Angular Signals** + **Facade**
