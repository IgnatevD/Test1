// types/note.ts
export interface INote {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface INotesResponse {
  notes: INote[];
  totalPages: number;
  totalCount: number;
}
