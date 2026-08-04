import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { SessionProvider } from '@/components/common/SessionProvider';

export const metadata: Metadata = {
  title: 'Virentis Insight',
  description: 'deep learning plant diseasedl detection system',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
