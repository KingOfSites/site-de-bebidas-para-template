import PropTypes from 'prop-types';
import ProjectSlider from '../projects/projects-slider';

function LatestProject({ projects }) {
    return (
        <div className="project-area md:pt-160 pt-[60px]">
            <div className="container">
                <div className="project-wrap flex justify-between items-center max-sm:flex-col mb-[60px]">
                    <h2 className="lm:text-[42px] lm:leading-[50px] text-[32px] text-white max-sm:mb-[15px]">
                        Nossos Produtos
                    </h2>
                    <a
                        href="https://wa.me/557799383899?text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+saber+mais."
                        target="_blank"
                        className="text-[18px] text-white/70 uppercase leading-[24px]"
                        rel="noreferrer"
                    >
                        saiba mais
                    </a>
                </div>
            </div>
            <ProjectSlider projects={projects} />
        </div>
    );
}

LatestProject.propTypes = {
    projects: PropTypes.instanceOf(Object).isRequired,
};

export default LatestProject;
