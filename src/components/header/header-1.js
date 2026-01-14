import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { FaBars } from 'react-icons/fa';
import { OffcanvasData } from './offcanvas-data';
import WhiteLogo from './white-logo';

function HeaderOne() {
    const [offcanvas, setOffcanvas] = useState(false);
    const showOffcanvas = () => setOffcanvas(!offcanvas);

    const header = useRef();
    useEffect(() => {
        window.addEventListener('scroll', isSticky);

        return () => {
            window.removeEventListener('scroll', isSticky);
        };
    }, []);

    const isSticky = () => {
        const scrollTop = window.scrollY;

        scrollTop >= 90
            ? header.current?.classList.add('is-sticky')
            : header.current?.classList.remove('is-sticky');
    };

    const router = useRouter();

    const gotoServicos = useCallback(
        (e) => {
            e.preventDefault();
            const hash = '/#servicos';

            if (router.pathname !== '/') {
                // Navega para home com hash; depois o browser ancora
                router.push(hash);
                return;
            }

            // Já na home: rola suave
            const el = document.getElementById('servicos');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
        [router?.pathname]
    );
    const headerCss = `flex lg:justify-between justify-end items-center`;

    return (
        <>
            <header className="absolute w-full z-50">
                <div
                    className="sticky-holder header-section sticky-style-1 relative z-50"
                    ref={header}
                >
                    <div className="custom-container container">
                        <div className="grid grid-cols-12 items-center leading-[120px]">
                            <div className="lg:col-span-2 col-span-6">
                                <WhiteLogo />
                            </div>
                            <div className="lg:col-span-7 lg:block hidden">
                                <nav>
                                    <ul className="main-menu text-distillery-white">
                                        <li
                                            className={
                                                router.pathname === '/historia'
                                                    ? 'active'
                                                    : ''
                                            }
                                        >
                                            <Link href="/historia">
                                                <a>
                                                    <span>História</span>
                                                </a>
                                            </Link>
                                        </li>
                                        <li
                                            className={
                                                router.pathname === '/about'
                                                    ? 'active'
                                                    : ''
                                            }
                                        >
                                            <Link href="/about">
                                                <a>
                                                    <span>Sobre</span>
                                                </a>
                                            </Link>
                                        </li>
                                        <li
                                            className={
                                                router.pathname === '/gin'
                                                    ? 'active'
                                                    : ''
                                            }
                                        >
                                            <Link href="/gin">
                                                <a>
                                                    <span>Gin</span>
                                                </a>
                                            </Link>
                                        </li>
                                        <li
                                            className={
                                                router.pathname === '/vodka'
                                                    ? 'active'
                                                    : ''
                                            }
                                        >
                                            <Link href="/vodka">
                                                <a>
                                                    <span>Vodka</span>
                                                </a>
                                            </Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="lg:col-span-3 col-span-6">
                                <div className={`outer-box ${headerCss}`}>
                                    <ul className="language-list text-white" />
                                    <div className="offcanvas-area">
                                        <div className="offcanvas">
                                            <button
                                                type="button"
                                                className="menu-bars flex text-white text-[24px]"
                                                aria-label="Abrir Menu"
                                            >
                                                <FaBars
                                                    onClick={showOffcanvas}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <div className="offcanvas-menu-holder" onClick={showOffcanvas}>
                <div
                    className={
                        offcanvas
                            ? 'offcanvas-menu-wrap active'
                            : 'offcanvas-menu-wrap'
                    }
                >
                    <nav
                        className="offcanvas-menu"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ul className="offcanvas-menu-items">
                            <li className="navbar-toggle flex justify-between items-center pb-[15px]">
                                <div className="logo" onClick={showOffcanvas}>
                                    <Link href="/">
                                        <a>
                                            <Image
                                                src="/images/logo/logo-2.png"
                                                alt="Logo Gin_Wertt"
                                                width={70}
                                                height={70}
                                            />
                                        </a>
                                    </Link>
                                </div>
                                <button
                                    type="button"
                                    className="menu-bars text-[24px] opacity-80 hover:opacity-50 transition-all"
                                    aria-label="Fechar Menu"
                                >
                                    <AiOutlineClose onClick={showOffcanvas} />
                                </button>
                            </li>
                            {OffcanvasData.map((item) => (
                                <li key={item.id} className={item.cName}>
                                    <Link href={item.path}>
                                        <a>
                                            <span onClick={showOffcanvas}>
                                                {item.title}
                                            </span>
                                        </a>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    );
}

export default HeaderOne;
