import axios from 'axios';
import css from './NotePage.module.css';

interface INotePageProps {
  params: Promise<{ id: string }>;
}

const token = process.env.NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

async function getNote(id: string) {
  const { data } = await api.get(`/notes/${id}`);

  return data;
}

export default async function NotePage({ params }: INotePageProps) {
  const { id } = await params;

  const note = await getNote(id);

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
