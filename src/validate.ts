
/**
 * Validate if a string is a valid ISBN-13 number.
 * @param isbn ISBN-13 number to validate
 * @returns 
 */
export function isIsbn13(isbn: string): boolean {
  return /^\d{13}$/.test(isbn);
}