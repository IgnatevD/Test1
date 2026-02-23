import axios from 'axios';
import type { INote, INotesResponse } from '@/types/note';

const token = process.env.NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export async function fetchNotes(
  page = 1,
  search = '',
  perPage = 10,
): Promise<INotesResponse> {
  const { data } = await api.get<INotesResponse>('/notes', {
    params: {
      page,
      perPage,
      ...(search && {
        search,
      }),
    },
  });

  return data;
}

export async function createNote(
  body: Omit<INote, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<INote> {
  const { data } = await api.post<INote>('/notes', body);

  return data;
}

export async function deleteNote(id: string): Promise<INote> {
  const { data } = await api.delete<INote>(`/notes/${id}`);

  return data;
}
