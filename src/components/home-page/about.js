import Image from 'next/image';

function About() {
    const subTitle = `text-[18px] leading-[32px] text-white/80 uppercase`;
    const title = `lm:text-[42px] lm:leading-[50px] text-[32px] text-white mb-[35px] lg:max-w-[460px]`;
    const desc = `text-[14px] leading-[25px] text-white/70 mb-[80px] lg:max-w-[490px]`;
    const aboutImage = `flex justify-end relative sm:before:bg-pattern-1 sm:before:absolute sm:before:h-[336px] sm:before:w-[336px] sm:before:top-[75px] sm:before:left-[85px]`;

    return (
        <div id="about" className="about-area md:pt-[150px] pt-[50px]">
            <div className="container max-lg:max-w-full fixed-lg:pr-0">
                <div className="lg:grid lg:grid-cols-2 max-md:flex max-md:flex-col-reverse">
                    <div className="about-content max-md:pt-10">
                        <span className={subTitle}>Sobre Nós</span>
                        <h2 className={title}>
                            Gin Wertt <br /> Tradição e Sofisticação
                        </h2>
                        <h3 className="text-white text-2xl mb-12">
                            Mais do que um gin, <br /> uma experiência exclusiva
                        </h3>
                        <p className={desc}>
                            A Gin Wertt nasceu com o propósito de unir tradição
                            e inovação, trazendo ao Brasil um London Dry Gin de
                            padrão internacional. Produzido com botânicos
                            selecionados e um rigoroso processo artesanal, cada
                            garrafa carrega a essência da sofisticação e o
                            frescor de um destilado único. Nosso compromisso é
                            oferecer não apenas uma bebida, mas momentos
                            memoráveis em cada gole.
                        </p>

                        <a
                            href="https://wa.me/557799383899?text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+saber+mais."
                            target="_blank"
                            className="boxed-btn text-[18px] leading-[30px]"
                            rel="noreferrer"
                        >
                            Entre em contato
                        </a>
                    </div>
                    <div className={aboutImage + " bg-[#382e2b]"}>
                        <Image
                            src="/gin.jpg"
                            alt="Gin_Wertt"
                            width={390}
                            height={760}
                            quality={70}
                            objectFit="cover"
                            priority
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
