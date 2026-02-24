import { NextResponse } from 'next/server';
import axios from 'axios';

const token = process.env.NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { data } = await api.get(`/notes/${params.id}`);

    console.log('notes');
    console.log('data');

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
