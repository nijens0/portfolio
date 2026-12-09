import {twMerge} from "tailwind-merge";
import type {NavId} from "../../constatns/navigation.ts";
import {useQuery} from "@tanstack/react-query";
import {getStacksQuery} from "../../api/stack.ts";
import {StackHeader} from "./StackHeader.tsx";
import {StackColumn} from "./StackColumn.tsx";
import {Button} from "../../components/ui/Button.tsx";

const id: NavId = 'stack';

interface StackProps {
    className?: string
}

export function Stack({className}: StackProps) {

    const {data, isPending, isError, error} = useQuery(getStacksQuery());

    if (isPending) {

        return (
            <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
                <StackHeader/>
                <div className={'flex flex-wrap justify-start gap-30 mt-4'}>
                    {Array.from({length: 3}, (_, i) => (
                        <div key={i} className={'flex flex-col gap-3 tracking-normal w-40'}>
                            <h2 className={'text-sm text-text-secondary animate-pulse'}>
                                Группа
                            </h2>
                            <div className={'flex flex-col gap-2 text-sm text-text-primary'}>
                                {Array.from({length: 5}, (_, j) => (
                                    <span
                                        key={j}
                                        className={'w-full h-4.5 animate-pulse bg-background-raised rounded-lg'}>
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    if (isError) {

        return (
            <section className={'flex flex-col w-304 max-xl:w-full'} id={id}>
                <StackHeader />
                <div className={twMerge('flex gap-4 items-center justify-between py-5 border-y border-border-hairline',
                    'tracking-normal max-[390px]:flex-col')}>
                    <div className={'flex gap-4 items-center'}>
                        <span
                            className={'text-[13px] leading-[20px] text-text-primary font-mono'}
                        >
                            <span className={'text-root'}>[ fail ]</span> не удалось загрузить стэк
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

    const groups: Record<string, string[]> = {};
    data.forEach((e) => {
        (groups[e.group_name] ??= []).push(e.technology);
    });


    return (
        <section className={twMerge('flex flex-col w-304 max-xl:w-full', className)} id={id}>
            <StackHeader/>
            <div className={'flex flex-wrap justify-start gap-30 mt-4'}>
                {Object.entries(groups).map(([name, techs]) =>
                    (<StackColumn groupName={name} technologies={techs}/>))}
            </div>
        </section>
    )
}