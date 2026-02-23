import { NextResponse } from 'next/server';
import { fetchNotes } from '@/lib/api';
import axios from 'axios';
import type { INote } from '@/types/note';

const token = process.env.NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export async function GET(req: Request) {
  const url = new URL(req.url);

  const page = Number(url.searchParams.get('page') || 1);

  const perPage = Number(url.searchParams.get('perPage') || 12);

  const search = url.searchParams.get('search') || ''; // вот здесь

  try {
    const data = await fetchNotes(page, search, perPage); // передаем search

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({
      error: err.message,
    }, {
      status: 500,
    });
  }
}

export async function POST(req: Request) {
  try {
    const body: Omit<INote, 'id' | 'createdAt' | 'updatedAt'> = await req.json();

    const { data } = await api.post<INote>('/notes', body); // відправка на NoteHub

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.response?.data?.message || err.message,
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const url = new URL(req.url);

    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({
        error: 'Note id is required',
      }, {
        status: 400,
      });
    }

    await api.delete(`/notes/${id}`);

    return NextResponse.json({
      success: true,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.response?.data?.message || err.message,
      },
      {
        status: 500,
      },
    );
  }
}
