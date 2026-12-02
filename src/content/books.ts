import { BOOKS, type Book, type Locale } from '../domain/wheel';
import { BOOK_TITLES } from './data/axes';

/** The trilogy in order, titled in the Locale (Welcome, Settings, About). */
export function getBooks(locale: Locale): { book: Book; title: string }[] {
  return BOOKS.map((book) => ({ book, title: BOOK_TITLES[book][locale] }));
}
