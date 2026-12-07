'use client';
import { useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

export default function MobileNav({ links }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
        <Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      {open && (
        <div className="mnav" onClick={() => setOpen(false)}>
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
      )}
    </>
  );
}
