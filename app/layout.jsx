import './globals.css';

export const metadata = {
  title: 'Marco Savarino — Portfolio',
  description: 'Proyectos de Marco Savarino en una terminal interactiva',
};

export default function RootLayout({ children }) {
  return <html lang="es"><body>{children}</body></html>;
}
