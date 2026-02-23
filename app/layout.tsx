import './globals.css';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';

export const metadata = {
  title: 'NoteHub',
  description: 'NoteHub application',
};

export default function RootLayout({ children }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          {children}
        </TanStackProvider>
      </body>
    </html>
  );
}
