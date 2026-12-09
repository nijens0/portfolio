interface StackColumnProps {
    groupName: string;
    technologies: string[];
}

export function StackColumn({groupName, technologies}: StackColumnProps) {

    return (
        <div className={'flex flex-col gap-3 tracking-normal '}>
            <h2 className={'text-sm text-text-secondary'}>
                {groupName}
            </h2>
            <div className={'flex flex-col gap-2 text-sm text-text-primary'}>
                {technologies.map(tech => <span>{tech}</span>)}
            </div>
        </div>
    )
}