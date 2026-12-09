import {twMerge} from "tailwind-merge";

interface ToastProps {
    className?: string
    message: string;
}

export function Toast({className, message}: ToastProps) {

    return (
        <div className={twMerge('flex gap-3 w-40 text-base tracking-normal text-text-primary px-3 py-1.5',
            'bg-background-raised rounded-lg', className)}>
            <h2>Toast</h2>
            <span>{message}</span>
        </div>
    )
}