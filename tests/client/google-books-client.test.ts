import { describe, expect, it } from "vitest";
import "dotenv/config";
import { GoogleBooksFetchClient } from "../../src/index.js";

describe("GoogleBooksFetchClient", () => {
  it("should fetch a book by ISBN", async () => {
    const client = new GoogleBooksFetchClient(process.env.GOOGLE_BOOKS_API_KEY!);
    const result = await client.fetchBookISBN("9784101010137");

    for (const item of result.items ?? []) {
      expect(item.volumeInfo?.title).toBeDefined();
    }
  });

  it("should fetch a book by ISBN and convert to BookResponse", async () => {
    const client = new GoogleBooksFetchClient(process.env.GOOGLE_BOOKS_API_KEY!);
    const result = await client.fetchBookResponseByISBN("9784101010137");

    expect(result.title).toBeDefined();
    expect(result.isbn13).toBeDefined();
    expect(result.description).toBeDefined();
    expect(result.thumbnail).toBeDefined();
    expect(result.pageCount).toBeDefined();
    expect(result.authors).toBeDefined();
    expect(result.publishedDate).toBeDefined();
    expect(result.categories).toBeDefined();
  });
});