module.exports = {
    mode: 'jit',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                // Paleta de cores da destilaria
                'distillery-dark': '#1c1614',      // Mais escuro - fundos profundos
                'distillery-brown': '#26201e',     // Marrom escuro - elementos principais
                'distillery-medium': '#2a2422',    // Marrom médio - containers
                'distillery-warm': '#322a27',      // Marrom quente - destaques
                'distillery-light': '#67544f',     // Marrom claro - textos e bordas
                'distillery-white': '#ffffff',     // Branco - contraste e clareza
                
                // Cores funcionais mantidas
                primary: '#ffe1a0',
                secondary: '#26201e',
                azure: '#eef2f2',
                sky: '#00ccff',
            },
            padding: {
                155: '155px',
                160: '160px',
            },
            backgroundImage: {
                'pattern-1': "url('/images/background/pattern-1.png')",
                'page-banner-1': "url('/images/page-banner/1.jpg')",
                'page-banner-2': "url('/images/page-banner/2.jpg')",
                'new-post': "url('/images/background/new-post.jpg')",
            },
            animation: {
                'fade-in-down': 'fadeInDown 3s linear normal',
                fadeInUp: 'fadeInUp 0.5s linear normal',
                move: 'move 3s linear 1s infinite',
                move2: 'move 3s linear 2s infinite',
                move3: 'move 3s linear 3s infinite',
                'vapor-rise': 'vaporRise 8s ease-in-out infinite',
                'vapor-rise-2': 'vaporRise 10s ease-in-out infinite 2s',
                'vapor-rise-3': 'vaporRise 12s ease-in-out infinite 4s',
                'condensation': 'condensation 6s ease-in-out infinite',
                'distillation-glow': 'distillationGlow 20s ease-in-out infinite',
                'drop-fall': 'dropFall 4s ease-in-out infinite',
                'cheers': 'cheers 3s ease-in-out infinite',
                'bottle-pour': 'bottlePour 4s ease-in-out infinite',
                'party-confetti': 'partyConfetti 6s ease-in-out infinite',
                'glass-clink': 'glassClink 2s ease-in-out infinite',
                'happy-dance': 'happyDance 5s ease-in-out infinite',
                'elegant-sway': 'elegantSway 8s ease-in-out infinite',
                'gin-pour': 'ginPour 5s ease-in-out infinite',
                'champagne-bubbles': 'champagneBubbles 4s ease-in-out infinite',
                'sophisticated-glow': 'sophisticatedGlow 6s ease-in-out infinite',
                'party-lights': 'partyLights 3s ease-in-out infinite',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: 0, transform: 'translateY(20px)' },
                    '100%': { opacity: 1, transform: 'translateY(0)' },
                },
                move: {
                    '0%': { opacity: 0 },
                    '25%': { opacity: 0 },
                    '33%': { opacity: 1, transform: 'translateY(30px)' },
                    '67%': { opacity: 1, transform: 'translateY(40px)' },
                    '100%': {
                        opacity: 0,
                        transform: 'translateY(55px)',
                    },
                },
                vaporRise: {
                    '0%': { 
                        transform: 'translateY(100px) scale(0.5)',
                        opacity: 0
                    },
                    '20%': { 
                        transform: 'translateY(80px) scale(0.7)',
                        opacity: 0.3
                    },
                    '50%': { 
                        transform: 'translateY(40px) scale(1)',
                        opacity: 0.6
                    },
                    '80%': { 
                        transform: 'translateY(10px) scale(1.2)',
                        opacity: 0.4
                    },
                    '100%': { 
                        transform: 'translateY(-20px) scale(1.5)',
                        opacity: 0
                    },
                },
                condensation: {
                    '0%': { 
                        transform: 'scale(0) rotate(0deg)',
                        opacity: 0
                    },
                    '50%': { 
                        transform: 'scale(1) rotate(180deg)',
                        opacity: 0.8
                    },
                    '100%': { 
                        transform: 'scale(0.8) rotate(360deg)',
                        opacity: 0.3
                    },
                },
                distillationGlow: {
                    '0%': { 
                        background: 'linear-gradient(135deg, #1c1614 0%, #26201e 30%, #322a27 70%, #1c1614 100%)'
                    },
                    '25%': { 
                        background: 'linear-gradient(135deg, #26201e 0%, #2a2422 30%, #67544f 70%, #26201e 100%)'
                    },
                    '50%': { 
                        background: 'linear-gradient(135deg, #1c1614 0%, #26201e 30%, #322a27 70%, #1c1614 100%)'
                    },
                    '75%': { 
                        background: 'linear-gradient(135deg, #26201e 0%, #2a2422 30%, #67544f 70%, #26201e 100%)'
                    },
                    '100%': { 
                        background: 'linear-gradient(135deg, #1c1614 0%, #26201e 30%, #322a27 70%, #1c1614 100%)'
                    },
                },
                dropFall: {
                    '0%': { 
                        transform: 'translateY(-10px)',
                        opacity: 0
                    },
                    '50%': { 
                        transform: 'translateY(20px)',
                        opacity: 0.8
                    },
                    '100%': { 
                        transform: 'translateY(40px)',
                        opacity: 0
                    },
                },
                cheers: {
                    '0%': { 
                        transform: 'rotate(0deg) scale(1)',
                        opacity: 0.7
                    },
                    '25%': { 
                        transform: 'rotate(15deg) scale(1.1)',
                        opacity: 1
                    },
                    '50%': { 
                        transform: 'rotate(-10deg) scale(1.05)',
                        opacity: 0.9
                    },
                    '75%': { 
                        transform: 'rotate(20deg) scale(1.15)',
                        opacity: 1
                    },
                    '100%': { 
                        transform: 'rotate(0deg) scale(1)',
                        opacity: 0.7
                    },
                },
                bottlePour: {
                    '0%': { 
                        transform: 'rotate(0deg) translateY(0px)',
                        opacity: 0.6
                    },
                    '30%': { 
                        transform: 'rotate(-15deg) translateY(-5px)',
                        opacity: 0.9
                    },
                    '60%': { 
                        transform: 'rotate(10deg) translateY(-10px)',
                        opacity: 1
                    },
                    '100%': { 
                        transform: 'rotate(0deg) translateY(0px)',
                        opacity: 0.6
                    },
                },
                partyConfetti: {
                    '0%': { 
                        transform: 'translateY(0px) rotate(0deg)',
                        opacity: 0
                    },
                    '20%': { 
                        transform: 'translateY(-20px) rotate(90deg)',
                        opacity: 1
                    },
                    '40%': { 
                        transform: 'translateY(-40px) rotate(180deg)',
                        opacity: 0.8
                    },
                    '60%': { 
                        transform: 'translateY(-60px) rotate(270deg)',
                        opacity: 0.6
                    },
                    '80%': { 
                        transform: 'translateY(-80px) rotate(360deg)',
                        opacity: 0.4
                    },
                    '100%': { 
                        transform: 'translateY(-100px) rotate(450deg)',
                        opacity: 0
                    },
                },
                glassClink: {
                    '0%': { 
                        transform: 'translateX(0px) rotate(0deg)',
                        opacity: 0.8
                    },
                    '25%': { 
                        transform: 'translateX(5px) rotate(5deg)',
                        opacity: 1
                    },
                    '50%': { 
                        transform: 'translateX(-3px) rotate(-3deg)',
                        opacity: 0.9
                    },
                    '75%': { 
                        transform: 'translateX(2px) rotate(2deg)',
                        opacity: 1
                    },
                    '100%': { 
                        transform: 'translateX(0px) rotate(0deg)',
                        opacity: 0.8
                    },
                },
                happyDance: {
                    '0%': { 
                        transform: 'translateY(0px) rotate(0deg)',
                        opacity: 0.7
                    },
                    '20%': { 
                        transform: 'translateY(-10px) rotate(5deg)',
                        opacity: 0.9
                    },
                    '40%': { 
                        transform: 'translateY(-5px) rotate(-3deg)',
                        opacity: 1
                    },
                    '60%': { 
                        transform: 'translateY(-15px) rotate(8deg)',
                        opacity: 0.8
                    },
                    '80%': { 
                        transform: 'translateY(-8px) rotate(-5deg)',
                        opacity: 0.9
                    },
                    '100%': { 
                        transform: 'translateY(0px) rotate(0deg)',
                        opacity: 0.7
                    },
                },
                elegantSway: {
                    '0%': { 
                        transform: 'translateX(0px) translateY(0px) rotate(0deg)',
                        opacity: 0.8
                    },
                    '25%': { 
                        transform: 'translateX(8px) translateY(-5px) rotate(2deg)',
                        opacity: 1
                    },
                    '50%': { 
                        transform: 'translateX(-5px) translateY(-10px) rotate(-1deg)',
                        opacity: 0.9
                    },
                    '75%': { 
                        transform: 'translateX(6px) translateY(-3px) rotate(3deg)',
                        opacity: 1
                    },
                    '100%': { 
                        transform: 'translateX(0px) translateY(0px) rotate(0deg)',
                        opacity: 0.8
                    },
                },
                ginPour: {
                    '0%': { 
                        transform: 'rotate(0deg) translateY(0px) scale(1)',
                        opacity: 0.6
                    },
                    '30%': { 
                        transform: 'rotate(-20deg) translateY(-8px) scale(1.05)',
                        opacity: 0.9
                    },
                    '60%': { 
                        transform: 'rotate(15deg) translateY(-12px) scale(1.1)',
                        opacity: 1
                    },
                    '100%': { 
                        transform: 'rotate(0deg) translateY(0px) scale(1)',
                        opacity: 0.6
                    },
                },
                champagneBubbles: {
                    '0%': { 
                        transform: 'translateY(0px) scale(0.5)',
                        opacity: 0
                    },
                    '20%': { 
                        transform: 'translateY(-20px) scale(0.8)',
                        opacity: 0.8
                    },
                    '50%': { 
                        transform: 'translateY(-40px) scale(1)',
                        opacity: 1
                    },
                    '80%': { 
                        transform: 'translateY(-60px) scale(1.2)',
                        opacity: 0.6
                    },
                    '100%': { 
                        transform: 'translateY(-80px) scale(1.5)',
                        opacity: 0
                    },
                },
                sophisticatedGlow: {
                    '0%': { 
                        transform: 'scale(1) rotate(0deg)',
                        opacity: 0.4
                    },
                    '50%': { 
                        transform: 'scale(1.3) rotate(180deg)',
                        opacity: 0.8
                    },
                    '100%': { 
                        transform: 'scale(1) rotate(360deg)',
                        opacity: 0.4
                    },
                },
                partyLights: {
                    '0%': { 
                        transform: 'scale(1) rotate(0deg)',
                        opacity: 0.6
                    },
                    '25%': { 
                        transform: 'scale(1.2) rotate(90deg)',
                        opacity: 1
                    },
                    '50%': { 
                        transform: 'scale(0.8) rotate(180deg)',
                        opacity: 0.7
                    },
                    '75%': { 
                        transform: 'scale(1.1) rotate(270deg)',
                        opacity: 0.9
                    },
                    '100%': { 
                        transform: 'scale(1) rotate(360deg)',
                        opacity: 0.6
                    },
                },
            },
        },

        fontFamily: {
            inter: ['Inter, sans-serif'],
            heebo: ['Heebo, sans-serif'],
        },

        container: {
            center: true,
            padding: '15px',
            screens: {
                sm: '480px',
                lm: '575px',
                md: '768px',
                lg: '992px',
                xl: '1200px',
            },
        },
        screens: {
            // Maximum Medium Query
            'max-lg': { max: '1199px' },
            'max-md': { max: '991px' },
            'max-lm': { max: '767px' },
            'max-sm': { max: '575px' },

            // Fixed Medium Query
            'fixed-xs': { max: '479px' },
            'fixed-sm': { min: '480px', max: '575px' },
            'fixed-lm': { min: '576px', max: '767px' },
            'fixed-md': { min: '768px', max: '991px' },
            'fixed-lg': { min: '992px', max: '1199px' },

            // Minimum Medium Query
            sm: '480px',
            lm: '576px',
            md: '768px',
            lg: '992px',
            xl: '1200px',
        },
    },
    variants: {
        extand: {},
    },
    plugins: [],
};
