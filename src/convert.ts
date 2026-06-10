/**
 * Convert an ISBN-13 number to an ISBN-10 number.
 * @param isbn13 ISBN-13 number to convert
 * @returns ISBN-10 number
 */
export function isbn13To10(isbn13: string): string {
  const body = isbn13.slice(3, 12);

  let sum = 0;

  for (let i = 0; i < body.length; i++) {
    sum += Number(body[i]) * (10 - i);
  }

  const check = 11 - (sum % 11);

  const checkDigit =
    check === 10
      ? "X"
      : check === 11
        ? "0"
        : String(check);

  return body + checkDigit;
}