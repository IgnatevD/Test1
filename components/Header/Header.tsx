'use client';

import Link from 'next/link';
import { FaStickyNote } from 'react-icons/fa';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.header}>
      <div className={css.inner}>
        <Link href="/" className={css.logo}>
          <FaStickyNote className={css.logoIcon} />
          <span>NoteHub</span>
        </Link>

        <nav aria-label="Main Navigation">
          <ul className={css.navigation}>
            <li>
              <Link href="/" className={css.navLink}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/notes" className={css.navLink}>
                Notes
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
