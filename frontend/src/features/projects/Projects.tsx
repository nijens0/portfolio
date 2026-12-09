import type {NavId} from "../../constatns/navigation.ts";
import {ProjectsHeader} from "./ProjectsHeader.tsx";
import {useQuery} from "@tanstack/react-query";
import {getProjectsQuery} from "../../api/projects.ts";
import {ProjectLine} from "./ProjectLine.tsx";
import {twMerge} from "tailwind-merge";
import {Button} from "../../components/ui/Button.tsx";

const id: NavId = 'projects';

export function Projects() {

    const {data, isPending, isError, error} = useQuery({
        ...getProjectsQuery(true),
        select: (projects) =>
            projects.map((project) => ({
                ...project,
                work_started: new Date(project.work_started),
                work_ended: project.work_ended ? new Date(project.work_ended) : null,
            })),
    });

    if (isPending) {

        return (
            <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
                <ProjectsHeader count={0} className={'animate-pulse'}/>
                {Array.from({length: 3}, (_, i) => (
                    <div
                        key={i}
                        className={twMerge('grid gap-6 items-center grid-cols-[1fr_3fr_2fr] py-3',
                            'max-lg:grid-cols-[1fr_3fr] w-full')}
                    >
                        <div className={'flex gap-0.5 flex-col'}>
                        <span
                            className={'w-full h-5.5 max-lg:h-3 rounded-lg bg-background-raised animate-pulse'}></span>
                            <span
                                className={'w-full h-5.5 max-lg:h-3 rounded-lg bg-background-raised animate-pulse'}></span>
                        </div>
                        <p className={'w-full h-5.5 max-lg:h-3 rounded-lg bg-background-raised animate-pulse'}></p>
                        <div className={twMerge('flex gap-3 items-center justify-between max-lg:col-span-2')}>
                            <div className={'flex flex-col w-full gap-0.5'}>
                            <span
                                className={'w-full h-5.5 max-lg:h-3 rounded-lg bg-background-raised animate-pulse'}></span>
                                <span
                                    className={'w-full h-5.5 max-lg:h-3 rounded-lg bg-background-raised animate-pulse'}></span>
                            </div>
                            <Button className={twMerge('text-sm text-text-secondary border border-border-hairline rounded-lg px-3',
                                'py-1.25 max-[500px]:text-[12px] max-[500px]:leading-[17px] whitespace-nowrap')}>
                                Ещё нечего открывать
                            </Button>
                        </div>
                    </div>
                ))}
            </section>
        )
    }

    if (isError) {
        return (
            <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
                <ProjectsHeader count={-1} />
                <div className={twMerge('flex gap-4 items-center justify-between py-5 border-y border-border-hairline',
                    'tracking-normal max-[390px]:flex-col')}>
                    <div className={'flex flex-col gap-2'}>
                        <span
                            className={'text-[13px] leading-[20px] text-text-primary font-mono'}
                        >
                            <span className={'text-root'}>[ fail ]</span> не удалось загрузить проекты
                        </span>
                        <span
                            className={'text-sm text-text-secondary font-mono'}
                        >
                            Сервер сейчас не доступен. Список появится, как только он ответит.
                        </span>
                        <span className={'text-xs text-text-muted font-mono'}>
                            {error.message}
                        </span>
                    </div>
                    <Button
                        onClick={() => window.location.reload()}
                        className={'text-sm tracking-normal text-text-secondary border border-border-hairline rounded-lg px-3 py-1.75 max-[390px]:w-full'}
                    >
                        Повторить
                    </Button>
                </div>
            </section>
        )
    }

    return (
        <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
            <ProjectsHeader count={data.length} />
            {data.map((project, i) => {
                if (i === 0) return <ProjectLine key={i} project={project} className={'border-y border-border-hairline'}/>;
                return <ProjectLine key={i} project={project} className={'border-b border-border-hairline'}/>
            })}
        </section>
    )
}