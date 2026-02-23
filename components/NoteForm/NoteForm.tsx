'use client';

import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useId } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Yup from 'yup';
import toast from 'react-hot-toast';

import Loader from '@/components/Loader/Loader';
import type { INote } from '@/types/note';
import css from './NoteForm.module.css';

type NoteFormProps = {
  onClose: () => void;
};

interface NoteFormValues {
  title: string;
  content: string;
  tag: string;
}

const initialValues: NoteFormValues = {
  title: '',
  content: '',
  tag: 'Todo',
};

const validationSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, 'The note title must have at least 3 characters')
    .max(50, 'The title is too long')
    .required('Title is required'),
  content: Yup.string().max(500, 'Content is too long'),
  tag: Yup.string()
    .oneOf(['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'], 'Invalid tag')
    .required('Tag is required'),
});

export default function NoteForm({ onClose }: NoteFormProps) {
  const fieldId = useId();

  const queryClient = useQueryClient();

  // Мутация через Next.js API route
  const mutation = useMutation({
    mutationFn: async (values: NoteFormValues): Promise<INote> => {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.error || 'Failed to create note');
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['notes'],
      }); // обновляем список после создания
      toast.success('Note created successfully!');
    },
    onError: (err: any) => {
      toast.error(err.message);
    },
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        mutation.mutate(values, {
          onSuccess: () => {
            resetForm();
            onClose();
          },
        });
      }}
    >
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor={`${fieldId}-title`}>Title</label>
          <Field type="text" id={`${fieldId}-title`} name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor={`${fieldId}-content`}>Content</label>
          <Field as="textarea" rows={6} id={`${fieldId}-content`} name="content" className={css.textarea} />
          <ErrorMessage name="content" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="tag">Tag</label>
          <Field as="select" id="tag" name="tag" className={css.select}>
            <option value="Todo">Todo</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Meeting">Meeting</option>
            <option value="Shopping">Shopping</option>
          </Field>
          <ErrorMessage name="tag" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button type="button" className={css.cancelButton} onClick={onClose}>
            Cancel
          </button>

          <button type="submit" className={css.submitButton} disabled={mutation.isPending}>
            Create Note
          </button>

          {mutation.isPending && (
            <div className={css.overlay}>
              <Loader />
            </div>
          )}
        </div>
      </Form>
    </Formik>
  );
}
