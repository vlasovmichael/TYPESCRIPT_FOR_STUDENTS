'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function NotFound() {
  const [showContent, setShowContent] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.bg}>
      <div style={styles.meteors}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            style={{ ...styles.meteor, animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </div>

      {showContent && (
        <div style={styles.center}>
          <h1 style={styles.code}>404</h1>
          <p style={styles.msg}>Page lost in the cosmos...</p>
          <Link href="/" style={styles.btn}>
            Return to Earth
          </Link>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  bg: {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    background: '#101750',
    overflow: 'hidden',
    color: '#fff',
    fontFamily: 'sans-serif',
  },
  meteors: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  meteor: {
    position: 'absolute',
    top: '-10%',
    left: `${Math.random() * 100}%`,
    width: '2px',
    height: '80px',
    background: 'linear-gradient(white, transparent)',
    opacity: 0,
    animation: 'meteor 1.2s linear infinite',
  },
  center: {
    position: 'relative',
    top: '40%',
    textAlign: 'center',
  },
  code: { fontSize: '6rem', margin: 0 },
  msg: { fontSize: '1.5rem', margin: '1rem 0' },
  btn: {
    padding: '0.75rem 1.5rem',
    background: '#fb2e86',
    color: '#fff',
    borderRadius: '0.375rem',
    textDecoration: 'none',
    transition: 'background 0.3s',
  },
};

// inject animations
if (typeof window !== 'undefined') {
  const st = document.createElement('style');
  st.innerHTML = `
    @keyframes meteor {
      0% {transform: translateY(0) rotate(45deg); opacity: 1;}
      100% {transform: translateY(110vh) rotate(45deg); opacity: 0;}
    }
    a:hover { background: #d11e70 !important; }
  `;
  document.head.appendChild(st);
}
