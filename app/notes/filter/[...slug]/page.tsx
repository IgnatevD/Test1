// app/notes/filter/[...slug]/page.tsx

import { getNotes } from '@/lib/api';
import NoteFilter from '@/components/NoteFilter/NoteFilter';
import css from './NotesByCategory.module.css';

type Props = {
  params: Promise<{ slug: string[] }>;
};

const NotesByCategory = async ({ params }: Props) => {
  const { slug } = await params;

  const category = slug[0] === 'all' ? undefined : slug[0];

  const response = await getNotes(category);

  console.log(response);

  return (
    <div className={css.container}>
      <h1 className={css.title}>Notes List</h1>
      {response?.notes?.length > 0 && <NoteFilter notes={response.notes} />}
    </div>
  );
};

export default NotesByCategory;
