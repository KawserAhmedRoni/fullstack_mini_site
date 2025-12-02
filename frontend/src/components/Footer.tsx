import React from 'react';

export default function Footer({ text }: { text?: string }) {
  return (
    <footer>
      <p>{text || '© 2025 Your Name'}</p>
    </footer>
  );
}
