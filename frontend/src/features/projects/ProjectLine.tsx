import type {Project} from "../../types/projects.ts";
import {twMerge} from "tailwind-merge";
import {Button} from "../../components/ui/Button.tsx";
import type {Nullable} from "../../types/utility/Nullable.ts";
import {useToastsStore} from "../../stores/useToastsStore.ts";

function formatDate(date: Date) {
    return date
        .toLocaleDateString('ru-RU', {month: 'short', year: 'numeric'})
        .replace('.', '')
        .replace(/\s*г\.?$/, '');
}

function formatDatePeriod(from: Date, to: Nullable<Date>) {

    if (!to) return `${formatDate(from)} – н.в.`;

    if (from.getFullYear() === to.getFullYear()) {
        const fromMonth = from.toLocaleDateString('ru-RU', {month: 'short'}).replace('.', '');
        const toMonth = to.toLocaleDateString('ru-RU', {month: 'short'}).replace('.', '');

        return `${fromMonth} – ${toMonth} ${from.getFullYear()}`;
    }

    return `${formatDate(from)} – ${formatDate(to)}`;
}

interface ProjectLineProps {
    project: Project;
    className?: string;
}

export function ProjectLine({project, className}: ProjectLineProps) {

    const addToast = useToastsStore((state) => state.addToast);
    const removeToast = useToastsStore((state) => state.removeToast);

    const handleOpenProjectClick = () => {
        const id = window.setTimeout(() => {
            removeToast(id);
        }, 3500);

        addToast({ id, message: 'Окно проекта будет в скором будущем' });
    };

    return (
        <div
            className={twMerge('grid gap-6 items-center grid-cols-[1fr_3fr_2fr] tracking-normal py-3',
                'max-lg:grid-cols-[1fr_3fr]', className)}
        >
            <div className={'flex gap-0.5 flex-col'}>
                <span className={'text-[15px] leading-[22px] text-text-primary max-[500px]:text-[12px] max-[500px]:leading-[17px]'}>
                    {`[${project.name}]`}
                </span>
                <span className={'text-xs text-text-muted font-mono max-[500px]:text-[10px] max-[500px]:leading-[15px]'}>
                    {project.slug}
                </span>
            </div>
            <p className={'text-[15px] leading-[22px] text-text-secondary max-[500px]:text-[12px] max-[500px]:leading-[17px]'}>
                {`[${project.description}]`}
            </p>
            <div className={twMerge('flex gap-3 items-center justify-between text-xs text-text-muted font-mono',
                'max-lg:col-span-2 max-[500px]:text-[12px] max-[500px]:leading-[17px]')}>
                <div className={'flex flex-col gap-0.5'}>
                    <span>
                        {`${project.employer ?? 'личный проект'} · ${formatDatePeriod(project.work_started, project.work_ended)}`}
                    </span>
                    <span>
                        {project.stack!.join(' · ')}
                    </span>
                </div>
                <Button
                    onClick={handleOpenProjectClick}
                    className={twMerge('text-sm text-text-secondary border border-border-hairline rounded-lg px-3',
                        'py-1.25 max-[500px]:text-[12px] max-[500px]:leading-[17px]')}
                >
                    Открыть
                </Button>
            </div>
        </div>
    )
}