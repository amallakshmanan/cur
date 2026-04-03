'use client';

import Link from 'next/link';
import styles from './Header.module.css';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Sign In', path: '/login' },
  { name: 'Sign Up', path: '/signup' },
  { name: 'Play', path: '/play' },
];

export default function Header({ variant = 'top' }: { variant?: 'top' | 'side' }) {
  const pathname = usePathname();

  return (
    <header
      className={
        variant === 'side' ? styles.sidebar : styles.header
      }
    >
      <div className={styles.logo}>
        <Image src="/vercel.svg" width={40} height={40} alt="Logo" />
      </div>

      <div
        className={
          variant === 'side' ? styles.sideButtons : styles.buttons
        }
      >
        {navLinks.map((link) => (
          <Link key={link.path} href={link.path}>
            <button
              className={`${styles.button} ${
                pathname === link.path ? styles.active : ''
              }`}
            >
              {link.name}
            </button>
          </Link>
        ))}
      </div>
    </header>
  );
}