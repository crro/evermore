'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';
import SubmitButton from './SubmitButton';

const initialState = {
  status: null,
  message: null,
  redirectTo: null,
};

export default function LoginForm({ action, redirectTo }) {
  const router = useRouter();
  const [state, formAction] = useFormState(action, initialState);

  useEffect(() => {
    if (state?.status === 'success' && state.redirectTo) {
      router.replace(state.redirectTo);
    }
  }, [state, router]);

  return (
    <form className="access-form" action={formAction}>
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <label>
        Contrasena
        <input
          name="password"
          type="password"
          placeholder="Ingresa la contrasena compartida"
          minLength={4}
          required
          autoComplete="current-password"
        />
      </label>
      {state?.message && (
        <span className={`form-message ${state.status || ''}`.trim()}>
          {state.message}
        </span>
      )}
      <SubmitButton pendingLabel="Verificando acceso...">
        Entrar al espacio
      </SubmitButton>
    </form>
  );
}
