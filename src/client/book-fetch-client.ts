export abstract class BookFetchClient<T> {
  constructor(protected readonly apiKey: string) { }

  abstract fetchBookISBN(isbn: string): Promise<T>;
}

