import Link from 'next/link';
import css from './Profile.module.css';

const Profile = () => (
  <section className={css.section}>
    <h1 className={css.h1}>My Profile</h1>
    <h2 className={css.h2}>Name: User name</h2>
    <p className={css.p}>
      Some description: Lorem, ipsum dolor sit amet consectetur adipisicing
      elit. Cumque non quis, vero consectetur eum at commodi facere error,
      laborum, rerum labore corrupti neque veritatis sed minima et nam. Autem,
      cumque.
    </p>

    <Link href="/profile/edit" className={css.link}>
      Edit profile
    </Link>
  </section>
);

export default Profile;
