import Head from 'next/head';
import PropTypes from 'prop-types';
import HeaderOne from '../components/header/header-1';
import Services from '../components/home-page/services';
import About from '../components/home-page/about';
import Testimonial from '../components/home-page/testimonial';
import { getAllItems } from '../lib/items-util';
import Brand from '../components/home-page/brand';
import PageBanner from '../components/page-banner/index';
import Team from '../components/team';
import Footer from '../components/layout/footer';

function AboutPage({ services, testimonialItems, brandItems, teamItems }) {
    return (
        <>
            <Head>
                <title>Sobre Nós - Wertt</title>
                <meta name="description" content="Conheça a Wertt e nossa paixão pela produção de destilados de qualidade" />
            </Head>
            <HeaderOne />
            
            {/* Hero Section com tema da destilaria */}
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
                                SOBRE A WERTT.
                            </h1>
                            <p className="text-xl text-distillery-white/90 mb-8 leading-relaxed">
                                Conheça nossa história, nossa equipe e nossa paixão pela produção de vinhos 
                                excepcionais na Chapada Diamantina.
                            </p>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full border-2 border-distillery-white flex items-center justify-center">
                                    <div className="w-0 h-0 border-l-[8px] border-l-distillery-white border-y-[6px] border-y-transparent ml-1"></div>
                                </div>
                                <span className="text-distillery-white font-medium">CONHEÇA NOSSA HISTÓRIA</span>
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

            {/* Page Banner com tema da destilaria */}
            <div className="bg-distillery-dark py-20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-distillery-white mb-4">Sobre Nós</h2>
                    <p className="text-distillery-light text-lg">Conheça nossa história e nossa equipe</p>
                </div>
            </div>

            {/* About Section com tema da destilaria */}
            <div className="bg-distillery-warm py-20">
                <About />
            </div>

            {/* Services Section com tema da destilaria */}
            <div className="bg-distillery-dark py-20">
                <Services services={services} />
            </div>

            {/* Testimonial Section com tema da destilaria */}
            <div className="bg-distillery-warm py-20">
                <Testimonial testimonialItems={testimonialItems} />
            </div>

            {/* Brand Section com tema da destilaria */}
            <div className="bg-distillery-dark py-20">
                <Brand brandItems={brandItems} />
            </div>

            {/* Team Section com tema da destilaria */}
            <div className="bg-distillery-warm py-20">
                <Team teamItems={teamItems} />
            </div>

            {/* Footer */}
            <Footer />
        </>
    );
}

export function getStaticProps() {
    const services = getAllItems('services');
    const testimonialItems = getAllItems('testimonial');
    const brandItems = getAllItems('brands');
    const teamItems = getAllItems('teams');

    return {
        props: {
            services,
            testimonialItems,
            brandItems,
            teamItems,
        },
    };
}

AboutPage.propTypes = {
    services: PropTypes.instanceOf(Object).isRequired,
    testimonialItems: PropTypes.instanceOf(Object).isRequired,
    brandItems: PropTypes.instanceOf(Object).isRequired,
    teamItems: PropTypes.instanceOf(Object).isRequired,
};

export default AboutPage;