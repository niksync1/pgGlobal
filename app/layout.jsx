import './globals.css';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/space-grotesk';

export const metadata = {
  title: 'PG Global Communications — Make your mark',
  description: 'PG Global Communications is an independent strategy, brand development and creative agency based in Accra, Ghana.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
