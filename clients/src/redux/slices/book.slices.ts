import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Book } from '../../interface/book.interface';
import {
  fetchBooksApi,
  addBookApi,
  updateBookApi,
  deleteBookApi,
} from '../../apis/book.apis';

interface BookState {
  books: Book[];
  loading: boolean;
  error?: string | null;
}

const initialState: BookState = {
  books: [],
  loading: false,
  error: null,
};

// Thunks
export const fetchBooks = createAsyncThunk('book/fetchBooks', fetchBooksApi);
export const addBook = createAsyncThunk('book/addBook', addBookApi);
export const updateBook = createAsyncThunk('book/updateBook', updateBookApi);
export const deleteBook = createAsyncThunk('book/deleteBook', deleteBookApi);

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchBooks.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchBooks.fulfilled, (s, action: PayloadAction<Book[]>) => {
        s.loading = false;
        s.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (s, action) => {
        s.loading = false;
        s.error = action.error.message ?? 'Fetch failed';
      })

      // Add
      .addCase(addBook.fulfilled, (s, action: PayloadAction<Book>) => {
        s.books.unshift(action.payload);
      })

      // Update
      .addCase(updateBook.fulfilled, (s, action: PayloadAction<Book>) => {
        s.books = s.books.map((b) =>
          b.id === action.payload.id ? action.payload : b
        );
      })

      // Delete
      .addCase(deleteBook.fulfilled, (s, action: PayloadAction<string>) => {
        s.books = s.books.filter((b) => b.id !== action.payload);
      });
  },
});

export default bookSlice.reducer;
