import Head from 'next/head';
import HeaderOne from '../components/header/header-1';
import Footer from '../components/layout/footer';

export default function HistoriaPage() {
    return (
        <>
            <Head>
                <title>Nossa História - Wertt</title>
                <meta name="description" content="A história da Wertt" />
            </Head>
            <HeaderOne />
            
            {/* Hero Section com imagem de vinhedo */}
            <section className="relative h-screen bg-cover bg-center bg-no-repeat" 
                     style={{
                         backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
                     }}>
                {/* Overlay escuro */}
                <div className="absolute inset-0 bg-distillery-dark/60"></div>
                
                {/* Conteúdo do hero */}
                <div className="relative z-10 h-full flex items-center">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl">
                            <h1 className="text-6xl font-bold text-distillery-white mb-6 leading-tight">
                                DESSA TERRA NASCE A WERTT.
                            </h1>
                            <p className="text-xl text-distillery-white/90 mb-8 leading-relaxed">
                                Do mesmo solo que se extraiu tanta riqueza agora nos permite produzir 
                                sustentavelmente WERTT, o novo diamante da chapada.
                            </p>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full border-2 border-distillery-white flex items-center justify-center">
                                    <div className="w-0 h-0 border-l-[8px] border-l-distillery-white border-y-[6px] border-y-transparent ml-1"></div>
                                </div>
                                <span className="text-distillery-white font-medium">ASSISTA AO VÍDEO</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Indicador de scroll */}
                <div className="absolute bottom-8 right-8">
                    <div className="w-8 h-8 border border-distillery-white flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[6px] border-t-distillery-white border-x-[4px] border-x-transparent"></div>
                    </div>
                </div>
            </section>

            {/* Seção Terroir */}
            <section className="py-20 bg-distillery-dark">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Imagem da vinícola */}
                        <div className="order-2 lg:order-1">
                            <div className="relative">
                                <img 
                                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                    alt="Wertt" 
                                    className="w-full h-96 object-cover rounded-lg"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-distillery-dark/20 to-transparent rounded-lg"></div>
                            </div>
                        </div>
                        
                        {/* Texto */}
                        <div className="order-1 lg:order-2">
                            <div className="mb-4">
                                <span className="text-distillery-light text-sm uppercase tracking-wider">CHAPADA DIAMANTINA</span>
                            </div>
                            <h2 className="text-4xl font-bold text-distillery-white mb-6 leading-tight">
                                UM TERROIR ÚNICO NO INTERIOR DA BAHIA.
                            </h2>
                            <p className="text-distillery-white/80 leading-relaxed text-lg">
                                A Wertt está localizada nas maiores altitudes do Nordeste brasileiro, 
                                em uma região conhecida por sua vegetação nativa exuberante, atrativos de 
                                ecoturismo (cachoeiras, trilhas, piscinas naturais) e rica história socioeconômica.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção Microclima */}
            <section className="py-20 bg-distillery-warm">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Texto */}
                        <div>
                            <div className="mb-4">
                                <span className="text-distillery-light text-sm uppercase tracking-wider">MICROCLIMA</span>
                            </div>
                            <h2 className="text-4xl font-bold text-distillery-white mb-4 leading-tight">
                                1.150 METROS ACIMA DO NÍVEL DO MAR.
                            </h2>
                            <div className="mb-8">
                                <span className="text-distillery-light text-sm uppercase tracking-wider">CLIMA SINGULAR</span>
                            </div>
                            
                            {/* Indicadores de paginação */}
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 rounded-full bg-distillery-light/50"></div>
                                <div className="w-2 h-2 rounded-full bg-distillery-white"></div>
                                <div className="w-2 h-2 rounded-full bg-distillery-light/50"></div>
                            </div>
                        </div>
                        
                        {/* Imagem das uvas */}
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1518843875459-f738682238a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                alt="Uvas da Wertt" 
                                className="w-full h-96 object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção História Principal */}
            <section className="py-20 bg-distillery-dark">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        {/* Imagem de fundo com homens no vinhedo */}
                        <div className="relative mb-16">
                            <img 
                                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                alt="Equipe da Vinícola UVVA" 
                                className="w-full h-96 object-cover rounded-lg"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-distillery-dark/80 to-transparent rounded-lg"></div>
                        </div>
                        
                        {/* Conteúdo de texto */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Coluna esquerda - Título */}
                            <div className="lg:col-span-1">
                                <div className="mb-4">
                                    <span className="text-distillery-light text-sm uppercase tracking-wider">WERTT / NOSSA HISTÓRIA</span>
                                </div>
                                <h2 className="text-5xl font-bold text-distillery-white mb-8 leading-tight">
                                    DI CAVALESE
                                </h2>
                                <div className="w-1 h-32 bg-distillery-white"></div>
                            </div>
                            
                            {/* Coluna direita - Texto */}
                            <div className="lg:col-span-2">
                        <div className="space-y-6 text-distillery-white/90 leading-relaxed">
                            <p>
                                Di Cavalese não é apenas uma vodka; é a celebração do refinamento e da pureza destilada no coração do Brasil. 
                                Não vendemos uma vodka, mas sim o conceito de que a verdadeira elegância é invisível e se sente.
                            </p>
                            <p>
                                Nossa história é a do silêncio da maestria. Nós nos dedicamos à discrição da excelência. Cada garrafa de Di Cavalese 
                                é o resultado de uma busca incansável pela pureza absoluta. Começamos com a água mais cristalina, selecionada de 
                                fontes secretas, para, então, destilar os melhores grãos em um processo que une a tradição com o mais avançado 
                                controle de qualidade.
                            </p>
                            <p>
                                Acreditamos que a perfeição é alcançada na destilação e pela precisão de cada filtragem. O resultado é uma vodka 
                                de suavidade inigualável, um sabor que não compete, mas complementa. Um gole de Di Cavalese é uma experiência de 
                                luxo discreto, uma nota de sofisticação que marca presença.
                            </p>
                        </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção Cepas Diamantinas */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Coluna esquerda - Título */}
                            <div>
                                <div className="mb-4">
                                    <span className="text-distillery-light text-sm uppercase tracking-wider">WERTT</span>
                                </div>
                                <h2 className="text-5xl font-bold text-distillery-dark mb-4 leading-tight">
                                    CEPAS DIAMANTINAS.
                                </h2>
                                <h3 className="text-4xl font-bold text-distillery-dark mb-8 leading-tight">
                                    ESSE É O NOSSO TERROIR.
                                </h3>
                                
                                {/* Watermark WERTT */}
                                <div className="absolute -z-10 opacity-5">
                                    <span className="text-9xl font-bold text-distillery-light">WERTT</span>
                                </div>
                            </div>
                            
                            {/* Coluna direita - Texto */}
                            <div>
                                <div className="space-y-6 text-distillery-dark/80 leading-relaxed text-lg">
                                    <p>
                                        Nossa vinícola está localizada a 1.150 metros acima do nível do mar, em um solo 
                                        Franco-Argilo-Arenoso composto por arenitos, conglomerados e calcários de depósitos 
                                        sedimentares primitivos.
                                    </p>
                                    <p>
                                        Esta composição única proporciona excelente drenagem, permitindo que as raízes das 
                                        videiras se desenvolvam profundamente em busca de nutrientes, resultando em vinhos 
                                        de complexidade excepcional.
                                    </p>
                                    <p>
                                        Nosso projeto visa trazer toda essa riqueza, beleza e história à vida através de 
                                        vinhos que refletem a essência única da Chapada Diamantina.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Imagens */}
            <section className="py-20 bg-distillery-warm">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Imagem 1 - Montanhas */}
                        <div className="lg:col-span-2">
                            <img 
                                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                alt="Paisagem da Chapada Diamantina" 
                                className="w-full h-64 object-cover rounded-lg"
                            />
                        </div>
                        
                        {/* Imagem 2 - Uvas */}
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1518843875459-f738682238a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                alt="Uvas da Wertt" 
                                className="w-full h-64 object-cover rounded-lg"
                            />
                        </div>
                        
                        {/* Imagem 3 - Vinícola */}
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                                alt="Vinícola UVVA" 
                                className="w-full h-64 object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </>
    );
}