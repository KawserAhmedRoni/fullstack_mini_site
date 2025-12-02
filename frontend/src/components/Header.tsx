import React from 'react';

type Props = { menu: string[], logo?: string };

export default function Header({ menu, logo }: Props) {
  return (
    <header>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:700}}>{logo || 'MySite'}</div>
        <nav>{menu.map((m,i) => <a key={i} href={`#${m.toLowerCase()}`}>{m}</a>)}</nav>
      </div>
    </header>
  );
}
