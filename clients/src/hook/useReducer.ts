import { useReducer } from 'react';
import type { Book } from '../interface/book.interface';

type Action =
  | { type: 'SET'; payload: Book[] }
  | { type: 'ADD'; payload: Book }
  | { type: 'UPDATE'; payload: Book }
  | { type: 'DELETE'; payload: string };

function reducer(state: Book[], action: Action): Book[] {
  switch (action.type) {
    case 'SET':
      return action.payload;
    case 'ADD':
      return [action.payload, ...state];
    case 'UPDATE':
      return state.map((b) => (b.id === action.payload.id ? action.payload : b));
    case 'DELETE':
      return state.filter((b) => b.id !== action.payload);
    default:
      return state;
  }
}

export default function useListReducer(initial: Book[]) {
  return useReducer(reducer, initial);
}
