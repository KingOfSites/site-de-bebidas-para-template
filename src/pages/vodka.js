import Head from 'next/head';
import PropTypes from 'prop-types';
import HeaderOne from '../components/header/header-1';

function VodkaPage() {
    return (
        <>
            <Head>
                <title>Vodka - Werrt</title>
                <meta
                    name="description"
                    content="Premium Vodka - Descubra nossa linha exclusiva de vodkas artesanais"
                />
            </Head>
            <HeaderOne />

            {/* Banner personalizado para Vodka */}
            <section className="page-banner-area relative h-screen overflow-hidden z-0 bg-distillery-dark">
                <div className="banner-bg absolute inset-0">
                    <div 
                        className="w-full h-full bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: "url('/pinga.jpg')"
                        }}
                    ></div>
                    {/* Overlay sutil apenas para contraste do texto */}
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="container relative z-10 h-full flex items-center justify-center">
                    <div className="text-center text-distillery-white">
                        <div className="text-[18px] leading-8 tracking-[5px] text-distillery-white uppercase md:mb-[30px] mb-[10px] block">
                            Vodka Premium
                        </div>
                        <h1 className="md:text-[100px] md:leading-[100px] text-[50px] leading-[1.2] text-distillery-white mb-[90px]">
                            VODKA WERTT
                        </h1>
                        <div>
                            <a
                                href="https://wa.me/557799383899?text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+saber+mais+sobre+a+Vodka+Werrt."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="boxed-btn text-[18px] leading-[30px]"
                            >
                                Saiba Mais
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Produto de Vodka */}
            <section className="vodka-product-area py-20 bg-distillery-warm">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="section-title text-[42px] leading-[52px] font-bold mb-4 text-distillery-white">
                            Nossa Vodka
                        </h2>
                        <p className="section-description text-[16px] leading-[26px] text-distillery-light max-w-2xl mx-auto">
                            Cada garrafa é cuidadosamente elaborada com
                            ingredientes premium e técnicas tradicionais de
                            destilação.
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="vodka-product-card bg-distillery-medium rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 max-w-sm">
                            <div className="product-image">
                                <img
                                    src="/vodka1.jpeg"
                                    alt="Vodka Werrt"
                                    className="w-full h-64 object-cover"
                                />
                            </div>
                            <div className="product-content p-6">
                                <h3 className="product-title text-[24px] font-bold mb-2 text-distillery-white">
                                    Vodka Werrt
                                </h3>
                                <p className="product-description text-distillery-light mb-4">
                                    Nossa vodka premium, destilada com
                                    ingredientes selecionados para oferecer a
                                    mais pura experiência de sabor.
                                </p>
                                <div className="product-price text-primary text-[20px] font-bold mb-4">
                                    R$ 89,00
                                </div>
                                <a
                                    href="/checkout"
                                    className="btn-secondary bg-transparent border-2 border-primary text-primary px-6 py-3 rounded-full hover:bg-primary hover:text-distillery-dark transition-colors duration-300 w-full text-center block"
                                >
                                    Comprar
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Características da Vodka */}
            <section className="vodka-features-area py-20 bg-distillery-dark">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="section-title text-[42px] leading-[52px] font-bold mb-4 text-distillery-white">
                            Por que escolher nossa Vodka?
                        </h2>
                        <p className="section-description text-[16px] leading-[26px] text-distillery-light max-w-2xl mx-auto">
                            Descubra as características únicas que fazem da
                            nossa vodka uma escolha premium
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="feature-card text-center p-6 bg-distillery-medium rounded-lg">
                            <div className="feature-icon mb-4">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                    <span className="text-distillery-dark text-2xl">
                                        🥃
                                    </span>
                                </div>
                            </div>
                            <h3 className="feature-title text-[24px] font-bold mb-4 text-distillery-white">
                                Destilação Premium
                            </h3>
                            <p className="feature-description text-distillery-light">
                                Processo de destilação cuidadosamente controlado
                                para garantir a mais alta qualidade e pureza.
                            </p>
                        </div>

                        <div className="feature-card text-center p-6 bg-distillery-medium rounded-lg">
                            <div className="feature-icon mb-4">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                    <span className="text-distillery-dark text-2xl">
                                        🌾
                                    </span>
                                </div>
                            </div>
                            <h3 className="feature-title text-[24px] font-bold mb-4 text-distillery-white">
                                Ingredientes Selecionados
                            </h3>
                            <p className="feature-description text-distillery-light">
                                Utilizamos apenas os melhores grãos e
                                ingredientes naturais para criar um sabor único
                                e inconfundível.
                            </p>
                        </div>

                        <div className="feature-card text-center p-6 bg-distillery-medium rounded-lg">
                            <div className="feature-icon mb-4">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                                    <span className="text-distillery-dark text-2xl">
                                        ✨
                                    </span>
                                </div>
                            </div>
                            <h3 className="feature-title text-[24px] font-bold mb-4 text-distillery-white">
                                Tradição e Inovação
                            </h3>
                            <p className="feature-description text-distillery-light">
                                Combinamos técnicas tradicionais com tecnologia
                                moderna para criar uma experiência única.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Como Servir */}
            <section className="how-to-serve-area py-20 bg-distillery-warm">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="content">
                            <h2 className="section-title text-[42px] leading-[52px] font-bold mb-6 text-distillery-white">
                                Como Servir
                            </h2>
                            <p className="section-description text-[16px] leading-[26px] text-distillery-light mb-8">
                                Nossa vodka pode ser apreciada de diversas
                                formas. Descubra as melhores maneiras de servir
                                e saborear.
                            </p>

                            <div className="serving-options space-y-6">
                                <div className="serving-option flex items-start">
                                    <div className="option-icon w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                        <span className="text-distillery-dark text-lg">
                                            🧊
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="option-title text-[20px] font-bold mb-2 text-distillery-white">
                                            Gelo
                                        </h3>
                                        <p className="option-description text-distillery-light">
                                            Adicione alguns cubos de gelo para
                                            uma experiência refrescante e suave.
                                        </p>
                                    </div>
                                </div>

                                <div className="serving-option flex items-start">
                                    <div className="option-icon w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                        <span className="text-distillery-dark text-lg">
                                            🍹
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="option-title text-[20px] font-bold mb-2 text-distillery-white">
                                            Cocktails
                                        </h3>
                                        <p className="option-description text-distillery-light">
                                            Perfeita para criar drinks
                                            sofisticados como Moscow Mule e
                                            Cosmopolitan.
                                        </p>
                                    </div>
                                </div>

                                <div className="serving-option flex items-start">
                                    <div className="option-icon w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                        <span className="text-distillery-dark text-lg">
                                            🥃
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="option-title text-[20px] font-bold mb-2 text-distillery-white">
                                            Puro
                                        </h3>
                                        <p className="option-description text-distillery-light">
                                            Aprecie pura em temperatura ambiente
                                            para sentir todos os sabores.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="image">
                            <img
                                src="/vodka2.png"
                                alt="Como servir vodka"
                                className="w-full h-auto rounded-lg shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Qualidade */}
            <section className="quality-section py-20 bg-primary">
                <div className="container">
                    <div className="text-center text-distillery-dark">
                        <h2 className="section-title text-[42px] leading-[52px] font-bold mb-6">
                            Qualidade Garantida
                        </h2>
                        <p className="section-description text-[18px] leading-[28px] max-w-3xl mx-auto mb-12">
                            Nossa vodka é produzida com os mais altos padrões de
                            qualidade, passando por rigorosos controles de
                            qualidade em cada etapa do processo.
                        </p>

                        <div className="quality-stats grid md:grid-cols-4 gap-8">
                            <div className="stat-item">
                                <div className="stat-number text-[48px] font-bold mb-2">
                                    100%
                                </div>
                                <div className="stat-label text-[16px]">
                                    Natural
                                </div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number text-[48px] font-bold mb-2">
                                    5x
                                </div>
                                <div className="stat-label text-[16px]">
                                    Destilada
                                </div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number text-[48px] font-bold mb-2">
                                    42%
                                </div>
                                <div className="stat-label text-[16px]">
                                    Teor Alcoólico
                                </div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number text-[48px] font-bold mb-2">
                                    1000+
                                </div>
                                <div className="stat-label text-[16px]">
                                    Clientes Satisfeitos
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção CTA Final */}
            <section className="cta-section py-20">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title text-[42px] leading-[52px] font-bold mb-6">
                            Pronto para experimentar?
                        </h2>
                        <p className="section-description text-[18px] leading-[28px] text-[#666] max-w-2xl mx-auto mb-8">
                            Não perca a oportunidade de saborear nossa vodka
                            premium. Faça seu pedido agora e receba em casa com
                            toda comodidade.
                        </p>
                        <a
                            href="/checkout"
                            className="btn-primary bg-[#cbaf71] text-white px-12 py-4 rounded-full hover:bg-[#a8965a] transition-colors duration-300 text-[18px] font-semibold"
                        >
                            Comprar Agora
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}

export default VodkaPage;
