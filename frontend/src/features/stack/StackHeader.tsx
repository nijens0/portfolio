import {twMerge} from "tailwind-merge";

interface StackHeaderProps {
    className?: string
}

export function StackHeader({className}: StackHeaderProps) {

    return (
        <header className={twMerge('text-xl tracking-normal text-text-primary pb-4',
            'border-b border-border-hairline', className)}>
            Стэк
        </header>
    )
}