'use client';

import { useState, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';

import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import Pagination from '@/components/Pagination/Pagination';
import SearchBox from '@/components/SearchBox/SearchBox';
import Loader from '@/components/Loader/Loader';

import { Toaster } from 'react-hot-toast';
import { loadingError, searchError, notFoundError } from '@/components/Error/Error';

import css from './NotesClient.module.css';

export default function NotesClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const [search, setSearch] = useState('');

  const [inputValue, setInputValue] = useState('');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', currentPage, search],
    queryFn: async () => {
      const res = await fetch(`/api/notes?page=${currentPage}&perPage=12&search=${search}`);

      if (!res.ok) throw new Error('Failed to fetch notes');
      return res.json();
    },
    keepPreviousData: true,
  });

  useEffect(() => {
    if (isError) loadingError();
  }, [isError]);

  const notes = useMemo(() => data?.notes ?? [], [data]);

  const totalPages = useMemo(() => data?.totalPages ?? 0, [data]);

  useEffect(() => {
    if (!isLoading && search && notes.length === 0) {
      searchError();
    }
  }, [notes, search, isLoading]);

  useEffect(() => {
    if (!isLoading && notes.length === 0 && !search) {
      notFoundError();
    }
  }, [notes, isLoading, search]);

  const openModal = () => setIsModalOpen(true);

  const closeModal = () => setIsModalOpen(false);

  const handleChange = useDebouncedCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, 1000);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>

        <SearchBox
          value={inputValue}
          onChange={(value) => {
            setInputValue(value);
            handleChange(value);
          }}
        />

        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}

        <button
          className={css.button}
          onClick={openModal}
        >
          Create note +
        </button>

      </header>

      {isLoading && <Loader />}

      {notes.length > 0 && <NoteList notes={notes} />}

      <Toaster />

      {isModalOpen && (
        <Modal onClose={closeModal}>
          <NoteForm onClose={closeModal} />
        </Modal>
      )}

    </div>
  );
}
