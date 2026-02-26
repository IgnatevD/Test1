// app/@modal/(.)notes/[id]/page.tsx

import { getSingleNote } from '@/lib/api';
import Modal from '@/components/Modal/Modal';
import NoteCard from '@/components/NoteCard/NoteCard';

type Props = {
  params: Promise<{ id: string }>;
};

const NotePreview = async ({ params }: Props) => {
  const { id } = await params;

  const note = await getSingleNote(id);

  console.log(note);

  return (
    <Modal>
      <NoteCard note={note} />
    </Modal>
  );
};

export default NotePreview;
