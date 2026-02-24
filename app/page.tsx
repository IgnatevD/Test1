import Link from 'next/link';
import { FaStickyNote } from 'react-icons/fa';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import css from './page.module.css';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className={css.main}>
        <div className={css.container}>
          <div className={css.iconWrapper}>
            <FaStickyNote className={css.icon} />
          </div>
          <h1 className={css.title}>Welcome to NoteHub</h1>

          <p className={css.description}>
            NoteHub is a simple and efficient application designed for managing your personal notes.
          </p>

          <p className={css.description}>
            Write, edit, and browse your notes with a clean and modern interface.
          </p>

          <Link href="/notes">
            <button className={css.button}>Смотреть заметки</button>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
