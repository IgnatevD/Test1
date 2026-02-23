'use client';

import { useEffect } from 'react';
import { loadingError } from '@/components/Error/Error';

export default function NotesError() {
  useEffect(() => {
    loadingError();
  }, []);

  return (
    <div style={{
      textAlign: 'center', marginTop: '2rem',
    }}
    >
      <h1>Oops! Something went wrong.</h1>
      <p>Please try again later.</p>
    </div>
  );
}
