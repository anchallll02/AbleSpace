import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/components/AuthProvider';

export const metadata: Metadata = {
  title: 'Pyramid — AbleSpace Task Management',
  description: 'Task management system built for the AbleSpace assessment',
};

// Runs before React hydrates so there's no light->dark flash on refresh.
const noFlashScript = `
(function() {
  try {
    var theme = localStorage.getItem('ablespace-theme') || 'light';
    var color = localStorage.getItem('ablespace-color-mode') || 'blue';
    if (theme === 'dark') document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-color', color);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
