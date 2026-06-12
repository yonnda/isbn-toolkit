export type BookResponse = {
  title: string;
  isbn13: string;
  description: string;
  thumbnail: string;
  pageCount: number;
  authors: string[];
  publishedDate: string;
  categories: string[];
};