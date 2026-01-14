import Image from 'next/image';
import Link from 'next/link';
import * as AiIcons from 'react-icons/ai';
import * as FaIcons from 'react-icons/fa';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="footer-area md:pt-[120px] pt-[60px] bg-distillery-dark text-distillery-white"
            role="contentinfo"
            aria-label="Rodapé"
        >
            <div className="footer-top">
                <div className="custom-container">
                    <div className="lm:grid xl:grid-cols-5 lm:grid-cols-12 xl:gap-x-[30px] gap-[30px]">
                        {/* Logo */}
                        <div className="max-lg:col-span-12">
                            <div className="footer-logo">
                                <Image
                                    src="/images/logo/footer-logo.png"
                                    alt="Logomarca Gin_Wertt"
                                    width={120}
                                    height={120}
                                    priority
                                />
                            </div>
                        </div>

                        {/* Contato */}
                        <div className="fixed-lg:col-span-3 fixed-md:col-span-4 fixed-lm:col-span-6 max-sm:pt-[35px]">
                            <div className="footer-widget-item">
                                <h2 className="title">Contato</h2>
                                <ul className="contact-info mt-[25px]">
                                    <li>
                                        Av. Kparque imperial - Vitória da
                                        Conquista
                                    </li>
                                    <li>
                                        <a
                                            href="mailto:estilariaversalier@gmail.com"
                                            className="hover:text-distillery-white transition-all"
                                        >
                                            destilariaversalier@gmail.com
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="tel:+55-11-91234-5678"
                                            className="hover:text-distillery-white transition-all"
                                        >
                                            (+55) 77 9938-3899
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Links Rápidos */}
                        <div className="fixed-lg:col-span-3 fixed-md:col-span-3 fixed-lm:col-span-6 max-sm:pt-[30px]">
                            <div className="footer-widget-item">
                                <h2 className="title">Links Rápidos</h2>
                                <ul className="footer-list mt-[25px]">
                                    <li>
                                        <Link href="/produtos">Produtos</Link>
                                    </li>
                                    <li>
                                        <Link href="/sobre">Sobre Nós</Link>
                                    </li>
                                    <li>
                                        <Link href="/eventos">Eventos</Link>
                                    </li>
                                    <li>
                                        <Link href="/parceiros">Parceiros</Link>
                                    </li>
                                    <li>
                                        <Link href="/contato">Contato</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Instagram */}
                        <div className="fixed-lg:col-span-3 fixed-md:col-span-2 fixed-lm:col-span-6 max-sm:pt-[30px]">
                            <div className="footer-widget-item">
                                <h2 className="title">Redes Sociais</h2>
                                <ul className="footer-social-link mt-[25px] flex justify-start">
                                    <li>
                                        <a
                                            href="https://www.instagram.com/gin_wertt"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Instagram"
                                            className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white hover:scale-110 transition-transform duration-200"
                                        >
                                            <FaIcons.FaInstagram size={20} />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                <div className="custom-container">
                    <div className="inner-container border-[#dfdfdf] border-t md:mt-[95px] mt-[50px] py-9">
                        <div className="flex justify-center">
                            <div className="copyright flex-wrap items-center text-center">
                                © {currentYear}
                                <span
                                    className="flex items-center mx-1"
                                    aria-label="Feito com amor"
                                >
                                    Feito com{' '}
                                    <AiIcons.AiFillHeart className="inline-block mx-1" />
                                </span>
                                por{' '}
                                <span className="ml-1">Equipe Solid Tech</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
