export const metadata = {
  title: 'Shubhdeep | Portfolio',
  description: 'Full-stack developer portfolio built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
