'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import toast from 'react-hot-toast';

import type { Note } from '@/types/note';
import { deleteError } from '@/components/Error/Error';
import css from './NoteCard.module.css';

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const queryClient = useQueryClient();

  // Мутация для удаления заметки через API
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/notes?id=${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete note');
      return res.json();
    },
    onSuccess: () => {
      // Обновляем кэш списка заметок после удаления
      queryClient.invalidateQueries({
        queryKey: ['notes'],
      });
      toast.success('Note deleted successfully!');
    },
    onError: () => {
      deleteError(); // кастомная обработка ошибки
      toast.error('Failed to delete note');
    },
  });

  return (
    <li className={css.listItem}>
      <h2 className={css.title}>{note.title}</h2>
      <p className={css.content}>{note.content}</p>

      <div className={css.footer}>
        <span className={css.tag}>{note.tag}</span>

        <div className={css.actions}>
          <Link href={`/notes/${note.id}`}>
            <button className={css.detailsButton}>Details</button>
          </Link>

          <button
            className={css.button}
            onClick={() => deleteMutation.mutate(note.id)}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </li>
  );
}
