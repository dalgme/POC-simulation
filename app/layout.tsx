import './globals.css';
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="container">
          <header style={{ marginBottom: 20 }}>
            <h1 style={{ margin: 0 }}>MarketShield AI</h1>
            <p className="small">Global Market Entry Decision Engine · Mock UI</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
