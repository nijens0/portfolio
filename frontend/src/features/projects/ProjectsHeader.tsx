import {twMerge} from "tailwind-merge";
import {plural} from "../../types/utility/plural.ts";

const projectForms = {
    one: 'проект',
    few: 'проекта',
    many: 'проектов',
    other: 'проектов',
    zero: 'проектов', two: 'проекта'
}

interface ProjectsProps {
    count: number;
    className?: string;
}

export function ProjectsHeader({count, className}: ProjectsProps) {

    return (
        <header
            className={twMerge('flex items-center justify-between mb-4', className)}
        >
            <span className={'text-xl tracking-normal text-text-primary'}>
                Проекты
            </span>
            <span className={'text-xs tracking-normal text-text-muted font-mono'}>
                {`${count} ${plural(count, projectForms)}`}
            </span>
        </header>
    )
}