'use client';
import { useState } from 'react';
import Icon from './Icon';
import NavLinks from './NavLinks';

export default function MobileNav({ links }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
        <Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      {open && (
        <nav className="mnav" aria-label="Mobile" onClick={() => setOpen(false)}>
          <NavLinks links={links} />
        </nav>
      )}
    </>
  );
}
