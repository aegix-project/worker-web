import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { ThemeProvider } from '../src/theme/ThemeContext';
import './globals.css';

const themeInitializationScript = `
  (() => {
    let theme;
    try {
      const saved = localStorage.getItem('aegix-theme');
      theme = saved === 'light' || saved === 'dark'
        ? saved
        : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  })();
`;

export const metadata: Metadata = {
  title: 'AEGIX Worker Portal',
  description: 'Personal safety alerts, Smart Safety ID, and shift guidelines.',
  icons: '/assets/aistudio/image_e70d073d.png',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider><div id="root">{children}</div></LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
