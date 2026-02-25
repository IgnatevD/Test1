// app/notes/loading.tsx
export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      color: '#fff',
      fontFamily: 'sans-serif',
      textAlign: 'center',
    }}
    >
      <span style={{
        width: '64px',
        height: '64px',
        border: '6px solid #fff',
        borderTopColor: 'transparent',
        borderRadius: '50%',
        display: 'block',
        marginBottom: '16px',
        animation: 'rotation 1s linear infinite',
      }}
      />
      <span style={{
        fontSize: '18px',
      }}
      >
        Идет загрузка…
      </span>
    </div>
  );
}
