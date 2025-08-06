import '../styles/globals.css';
import Link from 'next/link';

function MyApp({ Component, pageProps }: any) {
  return (
    <>
      <nav className="menu">
        <Link href="/" className="menu-link">Catálogo</Link>
        <Link href="/dados" className="menu-link">Novo</Link>
      </nav>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
