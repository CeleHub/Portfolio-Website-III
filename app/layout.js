import './globals.css';

export const metadata = {
  title: 'Portfolio | Celestine Okonkwo',
  description: 'Software Engineer Portfolio',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
