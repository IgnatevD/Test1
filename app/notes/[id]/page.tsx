import { getSingleNote } from '@/lib/api';
import css from './NotePage.module.css';

interface INotePageProps {
  params: Promise<{ id: string }>;
}

export default async function NotePage({ params }: INotePageProps) {
  const { id } = await params;

  const note = await getSingleNote(id);

  return (
    <div className={css.container}>
      <h1 className={css.title}>{note.title}</h1>
      <p className={css.content}>{note.content}</p>

      <div className={css.meta}>
        <p>
          <strong>Tag:</strong>
          {' '}
          {note.tag}
        </p>
        <p>
          <strong>ID:</strong>
          {' '}
          {note.id}
        </p>
      </div>
    </div>
  );
}
