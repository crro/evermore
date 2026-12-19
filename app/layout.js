import './globals.css';

export const metadata = {
  title: 'Evermore',
  description:
    'Un espacio compartido para celebrar una vida a traves de recuerdos, recetas y momentos llenos de carino.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="app-body">{children}</body>
    </html>
  );
}
