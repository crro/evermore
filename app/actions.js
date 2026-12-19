'use server';

import { revalidatePath } from 'next/cache';
import { createRecipe, createStory } from '../lib/data';
import { cookies } from 'next/headers';
import {
  AUTH_COOKIE_NAME,
  createSessionToken,
  getConfiguredPassword,
  hasAuthenticationConfig,
  safeCompare,
} from '../lib/auth';

export async function addStory(prevState, formData) {
  const author = formData.get('story-author')?.trim();
  const title = formData.get('story-title')?.trim();
  const content = formData.get('story-content')?.trim();

  if (!content) {
    return { status: 'error', message: 'Comparte un recuerdo antes de enviar.' };
  }

  createStory({
    author: author || null,
    title: title || null,
    content,
  });

  revalidatePath('/');
  return { status: 'success', message: 'Recuerdo guardado. Gracias por compartir.' };
}

export async function addRecipe(prevState, formData) {
  const author = formData.get('recipe-author')?.trim();
  const title = formData.get('recipe-title')?.trim();
  const ingredients = formData.get('recipe-ingredients')?.trim();
  const instructions = formData.get('recipe-instructions')?.trim();

  if (!title) {
    return { status: 'error', message: 'Agrega el nombre de la receta.' };
  }
  if (!ingredients || !instructions) {
    return {
      status: 'error',
      message: 'Los ingredientes y las instrucciones ayudan a cocinar juntos.',
    };
  }

  createRecipe({
    author: author || null,
    title,
    ingredients,
    instructions,
  });

  revalidatePath('/');
  return { status: 'success', message: 'Receta guardada y lista para disfrutar.' };
}

export async function authenticate(prevState, formData) {
  const providedPassword = formData.get('password')?.toString() || '';
  const redirectPath = formData.get('redirectTo')?.toString() || '/';

  if (!hasAuthenticationConfig()) {
    return {
      status: 'error',
      message:
        'Configuracion de acceso incompleta. Contacta a quien mantiene la pagina.',
    };
  }

  if (!providedPassword) {
    return { status: 'error', message: 'Ingresa la contrasena.' };
  }

  const configuredPassword = getConfiguredPassword();

  const isValid = safeCompare(providedPassword, configuredPassword);

  if (!isValid) {
    // Breve retraso para mitigar ataques de fuerza bruta
    await new Promise((resolve) => setTimeout(resolve, 200));
    return { status: 'error', message: 'Contrasena incorrecta.' };
  }

  const sessionToken = await createSessionToken();

  if (!sessionToken) {
    return {
      status: 'error',
      message: 'No se pudo iniciar sesion. Intentalo mas tarde.',
    };
  }

  const cookieStore = cookies();
  cookieStore.set(AUTH_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 dias
  });

  return {
    status: 'success',
    message: null,
    redirectTo: redirectPath || '/',
  };
}
