import React from 'react';

type Props = { title: string, text: string, button: string };

export default function About({ title, text, button }: Props) {
  return (
    <section id="about">
      <h2>{title}</h2>
      <p>{text}</p>
      <button>{button}</button>
    </section>
  );
}
