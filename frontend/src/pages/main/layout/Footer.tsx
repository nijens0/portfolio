import {twMerge} from "tailwind-merge";

export function Footer() {

    return (
        <div
            className={twMerge('flex items-center justify-center xl:gap-188.5 h-17 w-full text-text-muted',
                'border border-t border-border-primary mt-24')}
        >
            <address className={'text-[13px] leading-[20px] tracking-normal not-italic'}>
                <span>© 2026 Дмитрий Монголин · </span>
                <a
                    href={'mailto:nijens@mail.ru'}
                    className={'font-mono text-text-primary opacity-70 hover:opacity-100 duration-200'}
                >
                    nijens@mail.ru
                </a>
            </address>
            <span className={'text-[12px] leading-[20px] tracking-normal'}>собрано на React и NestJS</span>
        </div>
    )
}