import '@fontsource-variable/dm-sans/standard.css';
import './globals.css';

export const metadata = {
  title: 'Marco Savarino | Software a medida',
  description: 'Desarrollo sitios web, tiendas online, aplicaciones, integraciones y automatizaciones a medida. Conocé mi experiencia como desarrollador de software.',
};

export default function RootLayout({ children }) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
