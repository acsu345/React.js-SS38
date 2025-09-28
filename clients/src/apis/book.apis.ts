import type { Book } from '../interface/book.interface';

const API_URL = 'http://localhost:8080/books';

export async function fetchBooksApi(): Promise<Book[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

export async function addBookApi(book: Book): Promise<Book> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  if (!res.ok) throw new Error('Failed to add book');
  return res.json();
}

export async function updateBookApi(book: Book): Promise<Book> {
  const res = await fetch(`${API_URL}/${book.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  if (!res.ok) throw new Error('Failed to update book');
  return res.json();
}

export async function deleteBookApi(id: string): Promise<string> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete book');
  return id;
}
