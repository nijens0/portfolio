import {useQuery} from "@tanstack/react-query";
import {lastUpdatedAtQuery} from "../../api/github.ts";

export function GithubActivityHeader() {

    const {data, isPending, isError} = useQuery({
        ...lastUpdatedAtQuery(),
        refetchInterval: 30 * 1000
    });

    if (isPending) {
        return (
            <header className={'flex w-full m-auto justify-between items-center'}>
            <span
                className={'text-xl text-text-primary tracking-normal'}
            >
                Активность на GitHub
            </span>
                <span
                    className={'relative text-xs text-text-muted tracking-normal before:absolute ' +
                        'before:rounded-full before:bg-green before:size-1.5 before:top-1/2 ' +
                        'before:-translate-y-1/2 before:left-0 pl-4 font-mono'}
                >
                <span className={'animate-pulse'}>обновлено X мин назад</span>
            </span>
            </header>
        )
    }

    if (isError) {

        return (
            <header className={'flex w-full m-auto justify-between items-center'}>
            <span
                className={'text-xl text-text-primary tracking-normal'}
            >
                Активность на GitHub
            </span>
                <span
                    className={'relative text-xs text-text-muted tracking-normal before:absolute ' +
                        'before:rounded-full before:bg-green before:size-1.5 before:top-1/2 ' +
                        'before:-translate-y-1/2 before:left-0 pl-4 font-mono'}
                >
                <span className={'font-mono text-root'}>FAIL</span>
            </span>
            </header>
        )
    }

    console.log(data);

    return (
        <header className={'flex w-full m-auto justify-between items-center'}>
            <span
                className={'text-xl text-text-primary tracking-normal'}
            >
                Активность на GitHub
            </span>
            <span
                className={'relative text-xs text-text-muted tracking-normal before:absolute ' +
                    'before:rounded-full before:bg-green before:size-1.5 before:top-1/2 ' +
                    'before:-translate-y-1/2 before:left-0 pl-4 font-mono'}
            >
                <span>{`обновлено ${data.lastUpdatedAt} мин назад`}</span>
            </span>
        </header>
    )
}