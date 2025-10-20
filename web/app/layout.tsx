import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Todo Manager - Stay Organized',
  description: 'A modern, real-time todo management application with dark mode support',
  keywords: ['todo', 'task manager', 'productivity', 'real-time'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${jetbrainsMono.variable} font-mono antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
