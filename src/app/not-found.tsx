'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function NotFound() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.errorCode}>
        <span style={{ ...styles.digit, animationDelay: '0s' }}>4</span>
        <span style={{ ...styles.digit, animationDelay: '0.2s' }}>0</span>
        <span style={{ ...styles.digit, animationDelay: '0.4s' }}>4</span>
      </div>

      {showText && (
        <div style={styles.message}>
          <h1 style={styles.title}>Oops! Page not found</h1>
          <p style={styles.subtitle}>
            We can`&apos;`t find what you`&apos;`re looking for.
          </p>
          <Link href="/" style={styles.button}>
            ← Go Home
          </Link>
        </div>
      )}
    </div>
  );
}

const bounce = {
  animation: 'bounce 0.6s ease forwards',
  opacity: 0,
  transform: 'translateY(-50px)',
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: 'var(--color-tertiary)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--color-white)',
    fontFamily: 'var(--font-josefin), sans-serif',
    textAlign: 'center',
    padding: '2rem',
  },
  errorCode: {
    display: 'flex',
    fontSize: '8rem',
    fontWeight: 'bold',
    gap: '1rem',
  },
  digit: {
    color: 'var(--color-grey-2)',
    ...bounce,
    animationName: 'bounce',
  },
  message: {
    marginTop: '2rem',
    animation: 'fadeIn 1s ease forwards',
    opacity: 0,
  },
  title: {
    fontSize: '2.5rem',
    margin: 0,
    color: 'var(--color-white)',
  },
  subtitle: {
    marginTop: '0.5rem',
    fontSize: '1.2rem',
    color: 'var(--color-white)',
  },
  button: {
    display: 'inline-block',
    marginTop: '1.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    textDecoration: 'none',
    borderRadius: '0.5rem',
    fontWeight: 600,
    transition: 'background-color 0.3s ease',
  },
};

// Add global animation styles (can be moved to globals.css)
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes bounce {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      to {
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
}
