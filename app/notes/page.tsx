// app/notes/page.tsx
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from '@/app/notes/Notes.client';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

export default async function NotesPage() {
  const queryClient = new QueryClient();

  // Предзагрузка первых данных на сервере
  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, ''],
    queryFn: () => fetchNotes(1, '', 12),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Header />
      <NotesClient />
      <Footer />
    </HydrationBoundary>
  );
}
