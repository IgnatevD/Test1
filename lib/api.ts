import axios from 'axios';
import type { Note, NoteListResponse } from '@/types/note';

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
): Promise<NoteListResponse> {
  const { data } = await api.get<NoteListResponse>('/notes', {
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

export const getNotes = async (tag?: string) => {
  const res = await api.get<NoteListResponse>('/notes', {
    params: {
      ...(tag && {
        tag,
      }),
    },
  });

  return res.data;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export const getCategories = (): Category[] => [
  {
    id: 'Work', name: 'Work', description: 'Work notes',
  },
  {
    id: 'Personal', name: 'Personal', description: 'Personal notes',
  },
  {
    id: 'Meeting', name: 'Meeting', description: 'Meeting notes',
  },
  {
    id: 'Shopping', name: 'Shopping', description: 'Shopping notes',
  },
  {
    id: 'Todo', name: 'Todo', description: 'Todo notes',
  },
];

export async function getSingleNote(id: string): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}`);

  return data;
}

export async function createNote(
  body: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<Note> {
  const { data } = await api.post<Note>('/notes', body);

  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);

  return data;
}
