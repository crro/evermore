'use client';

import { useEffect, useRef } from 'react';
import { useFormState } from 'react-dom';
import SubmitButton from './SubmitButton';

const initialState = {
  status: null,
  message: null,
};

export default function RecipeForm({ action }) {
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
        Nombre de la receta
        <input
          name="recipe-title"
          type="text"
          placeholder="Asado especial del domingo"
          maxLength={160}
          required
        />
      </label>
      <label>
        Compartido por (opcional)
        <input
          name="recipe-author"
          type="text"
          placeholder="Tu nombre"
          maxLength={120}
        />
      </label>
      <label>
        Ingredientes
        <textarea
          name="recipe-ingredients"
          placeholder={'2 tazas de harina\n1 cdta de canela\nUna pizca de amor'}
          maxLength={4000}
          required
        />
      </label>
      <label>
        Instrucciones
        <textarea
          name="recipe-instructions"
          placeholder="Describe los pasos, los recuerdos y los secretos que la hacen unica."
          maxLength={6000}
          required
        />
      </label>
      {state?.message && (
        <span className={`form-message ${state.status || ''}`.trim()}>
          {state.message}
        </span>
      )}
      <SubmitButton pendingLabel="Guardando receta...">Agregar receta</SubmitButton>
    </form>
  );
}
