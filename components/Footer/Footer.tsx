import { FaGithub, FaEnvelope } from 'react-icons/fa';
import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <div className={css.left}>
          <p className={css.copy}>
            ©
            {' '}
            {new Date().getFullYear()}
            {' '}
            <span>NoteHub</span>
            . All rights reserved.
          </p>
        </div>

        <div className={css.right}>
          <p className={css.dev}>
            Developer:
            {' '}
            <strong>Your Name</strong>
          </p>

          <div className={css.contacts}>
            <a href="mailto:student@notehub.app" className={css.contactLink}>
              <FaEnvelope />
              student@notehub.app
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={css.contactLink}
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
