'use client';

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div style={{
      padding: '40px',
    }}
    >
      <h2>Щось пішло не так 😔</h2>
      <p>{error.message}</p>

      <button onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </div>
  );
}
