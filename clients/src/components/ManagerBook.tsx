import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '@mui/material';
import Header from './Header';
import FilterBook from './FilterBook';
import ListBook from './ListBook';
import FormBook from './FormBook';
import type { Book } from '../interface/book.interface';
import { useAppDispatch, useAppSelector } from '../redux/store';
import { fetchBooks, addBook, updateBook, deleteBook } from '../redux/slices/book.slices';

const ManagerBook: React.FC = () => {
  const dispatch = useAppDispatch();
  const { books, loading } = useAppSelector((s) => s.book);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Partial<Book> | undefined>(undefined);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'title' | 'year'>('title');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const categories = useMemo(() => Array.from(new Set(books.map((b) => b.category))).sort(), [books]);

    const handleSubmit = (data: { id?: string; title: string; author: string; year: number; category: string }) => {
    if (data.id) {
      dispatch(updateBook(data as Book));
    } else {
      const id = Date.now().toString();
      dispatch(addBook({ id, ...data }));
    }
    setOpenForm(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this book?')) return;
    dispatch(deleteBook(id));
  };


  const filteredSorted = useMemo(() => {
    let out = books.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
    }
    if (category !== 'all') out = out.filter((b) => b.category === category);

    out.sort((a, b) => {
      if (sortBy === 'title') {
        const r = a.title.localeCompare(b.title);
        return sortDir === 'asc' ? r : -r;
      } else {
        const r = a.year - b.year;
        return sortDir === 'asc' ? r : -r;
      }
    });
    return out;
  }, [books, search, category, sortBy, sortDir]);

  useEffect(() => {
  console.log("ManagerBook mounted, fetching books...");
  dispatch(fetchBooks());
}, [dispatch]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <Header />

      <div className="mb-4">
        <Button
          variant="contained"
          onClick={() => {
            setEditing(undefined);
            setOpenForm(true);
          }}
        >
          Add Book
        </Button>
      </div>

      <div className="mt-4">
        <FilterBook
          search={search}
          category={category}
          sortBy={sortBy}
          sortDir={sortDir}
          categories={categories}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={(by, dir) => {
            setSortBy(by);
            setSortDir(dir);
          }}
          onClear={() => {
            setSearch('');
            setCategory('all');
            setSortBy('title');
            setSortDir('asc');
          }}
        />
      </div>

      <div className="mt-6">
        {loading ? <div>Loading...</div> : <ListBook books={filteredSorted} onEdit={(b) => { setEditing(b); setOpenForm(true); }} onDelete={handleDelete} />}
      </div>

      <FormBook open={openForm} initial={editing} onClose={() => setOpenForm(false)} onSubmit={handleSubmit} />
    </div>
  );
};

export default ManagerBook;
