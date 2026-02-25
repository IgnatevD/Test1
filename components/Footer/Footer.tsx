import { FaGithub, FaEnvelope } from 'react-icons/fa';
import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.wrap}>
        <div>
          <p>
            ©
            {' '}
            {new Date().getFullYear()}
            {' '}
            <span>NoteHub</span>
            . All rights reserved.
          </p>
        </div>

        <div>
          <p>
            Developer:
            {' '}
            <strong>Your Name</strong>
          </p>

          <div className={css.wrap}>
            <a href="mailto:student@notehub.app">
              <FaEnvelope style={{
                marginRight: '5px',
              }}
              />
              student@notehub.app
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub style={{
                marginRight: '5px',
              }}
              />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
