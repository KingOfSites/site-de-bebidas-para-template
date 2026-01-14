import Head from 'next/head';

export default function Shop() {
  return (
    <>
      <Head>
        <title>Produtos Premium | Gin Wertt</title>
      </Head>
      <main className="min-h-screen flex flex-col items-center justify-center bg-distillery-dark py-12">
        <h1 className="text-3xl font-bold mb-4 text-distillery-white">Produtos Premium</h1>
        <p className="text-lg text-distillery-light">Em breve você verá aqui o catálogo completo de produtos.</p>
      </main>
    </>
  );
}