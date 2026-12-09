import type {NavId} from "../../constatns/navigation.ts";
import {ProjectsHeader} from "./ProjectsHeader.tsx";
import {useQuery} from "@tanstack/react-query";
import {getProjectsQuery} from "../../api/projects.ts";
import {ProjectLine} from "./ProjectLine.tsx";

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
            <div>

            </div>
        )
    }

    if (isError) {
        return (
            <div>
                {error.message}
            </div>
        )
    }

    return (
        <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
            <ProjectsHeader count={data.length} className={'mb-4'}/>
            {data.map((project, i) => {
                if (i === 0) return <ProjectLine key={i} project={project} className={'border-y border-border-hairline'}/>;
                return <ProjectLine key={i} project={project} className={'border-b border-border-hairline'}/>
            })}
        </section>
    )
}