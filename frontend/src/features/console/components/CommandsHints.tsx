import {Hint} from "./Hint.tsx";
import {useToastsStore} from "../../../stores/useToastsStore.ts";

const hints = ['projects', 'stack', 'theme light', 'export --json'];

export function CommandsHints() {

    const addToast = useToastsStore((state) => state.addToast);
    const removeToast = useToastsStore((state) => state.removeToast);

    const handleHintClick = () => {
        const id = window.setTimeout(() => {
            removeToast(id);
        }, 3500);

        addToast({ id, message: 'Консоль будет доступна в ближайшем будущем' });
    };

    return (
        <div className={'flex gap-2 items-center flex-wrap'}>
            <span
                className={'text-[13px] leading-[20px] text-sans tracking-normal text-text-muted max-sm:sr-only'}
            >
                Попробуйте
            </span>
            {hints.map((hint) => (
                <Hint key={hint} onClick={handleHintClick}>
                    {hint}
                </Hint>
            ))}
        </div>
    )
}