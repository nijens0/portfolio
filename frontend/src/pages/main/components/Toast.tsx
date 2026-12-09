import {twMerge} from "tailwind-merge";

interface ToastProps {
    className?: string
    message: string;
}

export function Toast({className, message}: ToastProps) {

    return (
        <div className={twMerge('flex flex-col gap-1 w-50 tracking-normal',
            'bg-background-raised rounded-lg px-3 py-2.5', className)}>
            <h2 className={'text-base text-text-primary '}>Toast</h2>
            <span className={'text-sm text-text-muted'}>{message}</span>
        </div>
    )
}