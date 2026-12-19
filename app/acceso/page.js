import LoginForm from '../../components/LoginForm';
import { authenticate } from '../actions';
import { honoree } from '../../lib/profile';

export const metadata = {
  title: 'Evermore | Acceso',
  description: 'Ingresa la contrasena para compartir recuerdos en Evermore.',
};

export default function AccessPage({ searchParams }) {
  const redirectTo =
    typeof searchParams?.redirect === 'string' && searchParams.redirect.startsWith('/')
      ? searchParams.redirect
      : '/';

  return (
    <main className="access-wrapper">
      <section className="access-card">
        <header className="access-header">
          <h1>Acceso privado</h1>
          <p>
            Este espacio esta protegido para cuidar las memorias compartidas. Ingresa la
            contrasena que recibiste y continua celebrando a{' '}
            <strong>{honoree.name}</strong>.
          </p>
        </header>
        <LoginForm action={authenticate} redirectTo={redirectTo} />
      </section>
    </main>
  );
}
