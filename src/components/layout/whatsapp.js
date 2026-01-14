import { useMemo } from 'react';
import { AiOutlineWhatsApp } from 'react-icons/ai';

/** Normaliza o número para o formato do wa.me (só dígitos) */
function normalizePhone(number) {
    return String(number).replace(/\D/g, '');
}
function buildWhatsAppLink(phone, message) {
    const normalized = normalizePhone(phone);
    const text = encodeURIComponent(
        message || 'Olá! Vim pelo site e gostaria de saber mais.'
    );
    return `https://wa.me/${normalized}?text=${text}`;
}

/**
 * offset: distância da borda inferior em pixels (default 48 = 3rem)
 */
export default function WhatsAppButton({
    phone = '+55 77 9938-3899',
    message = 'Olá! Vim pelo site e gostaria de saber mais.',
    ariaLabel = 'Falar no WhatsApp',
    className = '',
    offset = 64, // << mais alto (64px). Ajuste como quiser.
}) {
    const href = useMemo(
        () => buildWhatsAppLink(phone, message),
        [phone, message]
    );

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className={[
                // posição (tiramos bottom-x do Tailwind pra usar inline style)
                'fixed right-4 z-[9999]',
                // visual
                'h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl',
                'flex items-center justify-center',
                // interação
                'transition-transform duration-200 hover:scale-105 active:scale-95',
                // pulse removido
                className,
            ].join(' ')}
            style={{
                // respeita a safe area e sobe "offset" px
                bottom: `calc(env(safe-area-inset-bottom, 0px) + ${offset}px)`,
            }}
        >
            <AiOutlineWhatsApp size={28} />
        </a>
    );
}
