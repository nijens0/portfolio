import {twMerge} from "tailwind-merge";
import {Button} from "../../../../components/ui/Button.tsx";
import type {NavId} from "../../../../constatns/navigation.ts";
import {useToastsStore} from "../../../../stores/useToastsStore.ts";

const projectsId: NavId = 'projects';

interface IntroProps {
    className?: string;
}

export function Intro({className}: IntroProps) {

    const addToast = useToastsStore((state) => state.addToast);
    const removeToast = useToastsStore((state) => state.removeToast);

    const handleExportJsonClick = () => {
        const id = window.setTimeout(() => {
            removeToast(id);
        }, 3500);

        addToast({ id, message: 'Экспорт в JSON будет реализован в скором будущем' });
    };

    return (
        <section className={twMerge('w-132 max-sm:w-full shrink-0', className)}>
            <hgroup className='pb-6 max-sm:pb-4'>
                <h1
                    className={'text-[72px] text-text-primary leading-[74px] tracking-[-0.03em] pb-6 ' +
                        'max-sm:text-[44px] max-sm:leading-[46px] max-sm:pb-4'}
                >
                    Разработчик.
                </h1>
                <p
                    className={'text-lg text-text-secondary tracking-normal ' +
                        'max-sm:text-base'}
                >
                    Студент третьего курса ТПУ, программная инженерия. Веб,
                    бэкенд и десктоп.
                </p>
            </hgroup>
            <div className={'flex gap-3 max-sm:flex-col max-sm:gap-2'}>
                <Button
                    className={'bg-background-inverse text-[15px] leading-[22px] tracking-normal ' +
                        'text-text-on-inverse px-5 py-2.75 rounded-lg'}
                    onClick={() => {
                        document.getElementById(projectsId)!.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    Смотреть проекты
                </Button>
                <Button
                    className={'bg-background-raised text-[15px] leading-[22px] tracking-normal' +
                        ' text-text-primary px-5 py-2.5 rounded-lg border-border border border-border-hairline'}
                    onClick={handleExportJsonClick}
                >
                    Экспорт в JSON
                </Button>
            </div>
        </section>
    )
}