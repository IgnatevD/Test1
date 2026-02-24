'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Link from 'next/link';

import { deleteError } from '@/components/Error/Error';
import type { INote } from '@/types/note';
import css from './NoteList.module.css';

interface INoteListProps {
    notes: INote[];
  }

export default function NoteList({ notes }: INoteListProps) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/notes?id=${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete note');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['notes'],
      });
      toast.success('Note deleted successfully!');
    },
    onError: () => {
      deleteError();
      toast.error('Failed to delete note');
    },
  });

  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li className={css.listItem} key={note.id}>
          <h2 className={css.title}>
            {' '}
            {note.title}
          </h2>
          <p className={css.content}>
            {' '}
            {note.content}
          </p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <div className={css.actions}>
              <Link href={`/notes/${note.id}`}>
                <button className={css.detailsButton}>
                  Детальніше
                </button>
              </Link>

              <button
                className={css.button}
                onClick={() => deleteMutation.mutate(note.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
