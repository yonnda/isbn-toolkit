import { BookFetchClient } from "./book-fetch-client.js";
import type { BookResponse } from "./types/books.js";


type GoogleBookItem = {
  id: string;
  volumeInfo?: {
    title?: string;
    imageLinks?: {
      smallThumbnail?: string;
      thumbnail?: string;
    };
    pageCount?: number;
    industryIdentifiers?: {
      type: string;
      identifier: string;
    }[];
    authors?: string[];
    description?: string;
    publishedDate?: string;
    categories?: string[];
  };
};

type GoogleBooksResponse = {
  items?: GoogleBookItem[];
};

export class GoogleBooksFetchClient extends BookFetchClient<GoogleBooksResponse> {
  /**
   * Fetch a book by ISBN
   * @param isbn 
   * @returns 
   */
  async fetchBookISBN(isbn: string): Promise<GoogleBooksResponse> {
    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&key=${this.apiKey}`);
    return response.json() as Promise<GoogleBooksResponse>;
  }

  /**
   * Fetch a book by ISBN and convert to BookResponse
   * @param isbn 
   * @returns 
   */
  async fetchBookResponseByISBN(isbn: string): Promise<BookResponse> {
    const response = await this.fetchBookISBN(isbn);
    const item = response.items?.[0];

    if (!item) {
      throw new Error(`Book not found for ISBN: ${isbn}`);
    }

    return this.toBookResponse(item, isbn);
  }

  private toBookResponse(item: GoogleBookItem, fallbackIsbn13: string): BookResponse {
    const volumeInfo = item.volumeInfo;
    const isbn13 = volumeInfo?.industryIdentifiers?.find(
      (identifier) => identifier.type === "ISBN_13",
    )?.identifier ?? fallbackIsbn13;

    return {
      title: volumeInfo?.title ?? "",
      isbn13,
      description: volumeInfo?.description ?? "",
      thumbnail: volumeInfo?.imageLinks?.thumbnail ?? volumeInfo?.imageLinks?.smallThumbnail ?? "",
      pageCount: volumeInfo?.pageCount ?? 0,
      authors: volumeInfo?.authors ?? [],
      publishedDate: volumeInfo?.publishedDate ?? "",
      categories: volumeInfo?.categories ?? [],
    };
  }
}
