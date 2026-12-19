'use client';

import { useEffect, useRef } from 'react';
import { useFormState } from 'react-dom';
import SubmitButton from './SubmitButton';

const initialState = {
  status: null,
  message: null,
};

export default function StoryForm({ action }) {
  const [state, formAction] = useFormState(action, initialState);
  const formRef = useRef(null);

  useEffect(() => {
    if (state?.status === 'success' && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction}>
      <label>
        Tu nombre (opcional)
        <input
          name="story-author"
          type="text"
          placeholder="Nombre"
          maxLength={120}
        />
      </label>
      <label>
        Titulo del recuerdo (opcional)
        <input
          name="story-title"
          type="text"
          placeholder="Cuando reimos hasta llorar..."
          maxLength={160}
        />
      </label>
      <label>
        Tu recuerdo
        <textarea
          name="story-content"
          placeholder="Comparte un recuerdo especial que capture su esencia o palabras que quieras conservar."
          maxLength={4000}
          required
        />
      </label>
      {state?.message && (
        <span className={`form-message ${state.status || ''}`.trim()}>
          {state.message}
        </span>
      )}
      <SubmitButton pendingLabel="Guardando recuerdo...">Compartir recuerdo</SubmitButton>
    </form>
  );
}
