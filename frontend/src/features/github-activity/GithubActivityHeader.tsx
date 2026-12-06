import {useQuery} from "@tanstack/react-query";
import {lastUpdatedAtQuery} from "../../api/github.ts";
import * as React from "react";
import {twMerge} from "tailwind-merge";

interface GithubActivityHeaderBaseProps {
    children: React.ReactNode;
    className?: string;
}

function GitHubActivityHeaderBase({children, className}: GithubActivityHeaderBaseProps) {

    return (
        <header className={'flex w-full m-auto justify-between items-center'}>
            <span
                className={'text-xl text-text-primary tracking-normal'}
            >
                Активность на GitHub
            </span>
            <span
                className={twMerge('relative text-xs text-text-muted tracking-normal before:absolute',
                    'before:rounded-full before:bg-green before:size-1.5 before:top-1/2',
                    'before:-translate-y-1/2 before:left-0 pl-4 font-mono')
            }>
                <span className={className}>{children}</span>
            </span>
        </header>
    )
}

export function GithubActivityHeader() {

    const {data, isPending, isError} = useQuery({
        ...lastUpdatedAtQuery(),
        refetchInterval: 30 * 1000
    });

    if (isPending) {
        return (
            <GitHubActivityHeaderBase
                className={'animate-pulse'}
            >
                обновлено X мин назад
            </GitHubActivityHeaderBase>
        )
    }

    if (isError) {

        return (
            <GitHubActivityHeaderBase
                className={'font-mono text-root'}
            >
                FAIL
            </GitHubActivityHeaderBase>
        )
    }

    return (
        <GitHubActivityHeaderBase>
            {`обновлено ${data.lastUpdatedAt} мин назад`}
        </GitHubActivityHeaderBase>
    )
}