import './globals.css';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

export const metadata = {
  title: 'NoteHub',
  description: 'NoteHub application',
};

export default function RootLayout({ children, modal }: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <div
            id="root-layout"
            style={{
              display: 'flex', flexDirection: 'column', height: '100vh',
            }}
          >
            <Header />
            <main style={{
              flex: 1, overflowY: 'auto',
            }}
            >
              {children}
            </main>
            {modal}
            <Footer />
          </div>
        </TanStackProvider>
      </body>
    </html>
  );
}
