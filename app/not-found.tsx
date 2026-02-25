'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import css from './NotFound.module.css'; // создадим отдельный CSS модуль

const NotFound = () => {
  const router = useRouter();

  const [seconds, setSeconds] = useState(3);

  useEffect(() => {
    // Таймер обратного отсчета
    const countdown = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    // Редирект через 3 секунды
    const redirect = setTimeout(() => router.push('/'), 3000);

    return () => {
      clearInterval(countdown);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <div className={css.wrapper}>
      <div className={css.content}>
        <h1 className={css.title}>404 - Сторінку не знайдено</h1>
        <p className={css.text}>
          Вас буде перенаправлено на головну через
          {' '}
          {seconds}
          {' '}
          {seconds === 1 ? 'секунду' : 'секунди'}
          …
        </p>
      </div>
    </div>
  );
};

export default NotFound;
