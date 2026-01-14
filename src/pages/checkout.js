import Head from 'next/head';
import { useEffect } from 'react';
import HeaderTwo from '../components/header/header-2';
import Breadcrumb from '../components/breadcrumb';

function CheckoutPage() {
    useEffect(() => {
        // Evita múltiplos scripts
        if (!document.querySelector('.ymp-script')) {
            const script = document.createElement('script');
            script.className = 'ymp-script';
            script.src =
                'https://api.yampi.io/v2/solid6/public/buy-button/BLV65T7D9L/js';
            script.async = true;

            // Força o append no container correto
            const container = document.getElementById(
                'yampi-checkout-container'
            );
            if (container) {
                container.appendChild(script);
            } else {
                document.body.appendChild(script);
            }
        }
    }, []);

    return (
        <>
            <Head>
                <title>Checkout - Gin Wert</title>
                <meta
                    name="description"
                    content="Finalize sua compra do Gin Wert London Dry"
                />
            </Head>

            <HeaderTwo />
            <Breadcrumb activePage="Checkout" pageTitle="Finalizar Compra" />

            <section className="flex flex-col items-center justify-center min-h-[60vh] px-4">
                <div className="max-w-lg w-full text-center">
                    <h1 className="text-3xl font-bold mb-6">
                        Finalize sua Compra
                    </h1>
                    <p className="text-gray-600 mb-8">
                        Clique no botão abaixo para prosseguir com o pagamento
                        de forma segura via Yampi.
                    </p>

                    {/* 🔹 Botão da Yampi centralizado */}
                    <div
                        id="yampi-checkout-container"
                        className="flex justify-center items-center"
                    />
                </div>
            </section>
        </>
    );
}

export default CheckoutPage;
