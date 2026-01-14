import Image from 'next/image';
import Link from 'next/link';
import PropTypes from 'prop-types';
import * as AiIcons from 'react-icons/ai';

function Services({ services }) {
    return (
        <div
            id="servicos"
            className="service-area md:pt-80 pt-[40px] relative text-white before:bg-pattern-1 before:absolute before:h-[336px] before:w-[336px] before:top-[170px] before:left-[-168px]"
        >
            <div className="container max-w-full lg:pl-[70px] lg:pr-0">
                <div className="lg:grid lg:grid-cols-12 flex flex-col-reverse">
                    <div className="lg:col-span-6 xl:mr-[140px] lg:mr-[40px] max-md:pt-[50px]">
                        <div className="service-content xl:w-[490px] w-full ml-auto">
                            <span className="sub-title text-white/70 text-[14px] leading-[24px] uppercase mb-[20px] block">
                                Sobre
                            </span>
                            <h2 className="title text-white lm:text-[32px] lm:leading-[40px] text-[24px] mb-[40px]">
                                Experiências únicas <br /> com Gin Wertt
                            </h2>
                            <div className="fixed-md:grid fixed-md:grid-cols-2 grid max-md:gap-[25px]">
                                {services?.map((service) => {
                                    const Icon = AiIcons[service?.icon];
                                    return (
                                        <div
                                            className="service-box"
                                            key={service?.title}
                                        >
                                            <div className="service-box-inner">
                                                <div className="service-list">
                                                    <div className="icon">
                                                        <Icon />
                                                    </div>
                                                    <div className="content">
                                                        <h3 className="title">
                                                            <Link href="/projects">
                                                                <a className="hover:underline">
                                                                    {
                                                                        service?.title
                                                                    }
                                                                </a>
                                                            </Link>
                                                        </h3>
                                                        <p className="desc">
                                                            {service?.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-6">
                        <div className="service-image flex justify-start items-start w-full lg:h-[400px] h-[400px] relative pt-8">
                            <Image
                                src="/images/about/gin-wertt.png"
                                alt="Serviços Gin_Wertt"
                                width={900}
                                height={900}
                                quality={70}
                                objectFit="contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

Services.propTypes = {
    services: PropTypes.instanceOf(Object).isRequired,
};

export default Services;
