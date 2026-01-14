import Link from 'next/link';
import Image from 'next/image';
import PropTypes from 'prop-types';
import * as FaIcons from 'react-icons/fa';
import SwiperComps, { Slide } from '../swiper';

// Tailwind Related Stuff
const heroImage = `relative w-full md:h-[980px] h-[725px] overflow-hidden bg-distillery-dark`;
const heroContent = `absolute sm:w-[calc(100%_-_100px)] left-auto top-1/2 transform translate-y-[-50%] z-[2]`;

function HeroOne({ heroItems, settings }) {
    settings = {
        autoplay: {
            delay: 12000,
            disableOnInteraction: false,
        },
        pagination: { clickable: true, type: 'bullets' },
        navigation: false,
        slidesPerView: 1,
        spaceBetween: 0,
    };

    return (
        <SwiperComps sliderCName="hero-area" settings={settings}>
            {heroItems?.map((heroItem) => {
                const TwitterIcon = FaIcons[heroItem?.twitterIcon];
                const FacebookIcon = FaIcons[heroItem?.facebookIcon];
                const GoogleIcon = FaIcons[heroItem?.googleIcon];

                return (
                    <Slide className="hero-item" key={heroItem.id}>
                        <div className={`${heroImage} elegant-bg`}>
                            {/* Imagem de fundo real de propaganda */}
                            <div 
                                className="w-full h-full bg-contain bg-center bg-no-repeat"
                                style={{
                                    backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'), url('/images/background/gin-party.jpg')"
                                }}
                            ></div>
                            
                            {/* Overlay escuro apenas na área do texto */}
                            <div className="absolute inset-0 bg-gradient-to-r from-distillery-dark/90 via-transparent to-transparent"></div>
                            
                            {/* Overlay adicional para melhor contraste do texto */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-distillery-dark/60"></div>
                        </div>

                        <div className="container custom-container">
                            <div className={heroContent}>
                                <div className="hero-inner grid grid-cols-12">
                                    {/* Coluna lateral com redes sociais */}
                                    <div className="hero-year col-span-2 text-distillery-white md:block hidden">
                                        <div className="social-holder flex flex-col justify-between h-full">
                                            <span>{heroItem?.heroYear}</span>
                                            <ul className="social-box mb-[-140px]">
                                                <li className="mb-[25px]">
                                                    <Link href="https://twitter.com/">
                                                        <a
                                                            target="_blank"
                                                            aria-label="Twitter"
                                                        >
                                                            <TwitterIcon />
                                                        </a>
                                                    </Link>
                                                </li>
                                                <li className="mb-[25px]">
                                                    <Link href="https://facebook.com/">
                                                        <a
                                                            target="_blank"
                                                            aria-label="Facebook"
                                                        >
                                                            <FacebookIcon />
                                                        </a>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="https://google.com/">
                                                        <a
                                                            target="_blank"
                                                            aria-label="Google"
                                                        >
                                                            <GoogleIcon />
                                                        </a>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Conteúdo principal */}
                                    <div className="md:col-span-10 col-span-12">
                                        <div
                                            className="text-[18px] leading-8 tracking-[5px] text-distillery-white uppercase md:mb-[30px] mb-[10px] block hero-slidedown delay-300"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    heroItem?.heroCategory ||
                                                    'Gin Premium',
                                            }}
                                        />
                                        <h2
                                            className="md:text-[100px] md:leading-[100px] text-[50px] leading-[1.2] text-distillery-white mb-[90px] hero-slidedown delay-[600ms]"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    heroItem?.heroTitle ||
                                                    'GIN_WERTT',
                                            }}
                                        />
                                        <div className="hero-slidedown delay-[1200ms]">
                                            <a
                                                href="https://wa.me/557799383899?text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+saber+mais."
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="boxed-btn text-[18px] leading-[30px]"
                                            >
                                                Saiba Mais
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contato */}
                            <div className="info text-distillery-white hover:text-primary transition-all text-[14px] uppercase absolute bottom-[100px] sm:right-[70px] right-auto z-[2]">
                                <Link href="mailto:destilariaversalier@gmail.com">
                                    {heroItem?.heroContactInfo ||
                                        'destilariaversalier@gmail.com'}
                                </Link>
                            </div>
                        </div>

                        {/* Botão para rolar para baixo */}
                        <div className="mouse-btn-wrap absolute bottom-[30px] left-1/2 -translate-x-1/2">
                            <Link href="#sobre" passHref>
                                <ul className="mouse-btn-down">
                                    <li className="chevron animate-move" />
                                    <li className="chevron animate-move2" />
                                    <li className="chevron animate-move3" />
                                </ul>
                            </Link>
                        </div>
                    </Slide>
                );
            })}
        </SwiperComps>
    );
}

HeroOne.propTypes = {
    heroItems: PropTypes.instanceOf(Object).isRequired,
    settings: PropTypes.shape({
        slidesPerView: PropTypes.number,
        spaceBetween: PropTypes.number,
        breakpoints: PropTypes.shape({}),
    }),
};

export default HeroOne;
