import Head from 'next/head';
import { greet } from '../src/app-client';

export default function Home() {
  return (
    <>
      <Head>
        <title>Next.js Frontend</title>
      </Head>
      <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <h1>Versão React — pages/index.js</h1>
        <p>{greet('Yasmin')}</p>
        <p>Arquivo estático disponível em <a href="/index.html">/index.html</a>.</p>
      </main>
    </>
  );
}
