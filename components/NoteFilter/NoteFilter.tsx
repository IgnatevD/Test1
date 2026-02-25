'use client';

import Link from 'next/link';
import type { Note } from '@/types/note';
import css from './NoteFilter.module.css';

interface INoteListProps {
  notes: Note[];
}

export default function NoteFilter({ notes }: INoteListProps) {
  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li key={note.id} className={css.listItem}>
          <Link href={`/notes/${note.id}`} className={css.link}>
            <h2 className={css.title}>{note.title}</h2>
          </Link>
        </li>
      ))}
    </ul>
  );
}
