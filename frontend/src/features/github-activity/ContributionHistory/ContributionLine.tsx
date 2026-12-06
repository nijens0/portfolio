import * as React from "react";
import {twMerge} from "tailwind-merge";


interface ContributionLineProps {
    repository: string;
    count: number;
    totalCount: number;
}

export function ContributionLine({repository, count, totalCount}: ContributionLineProps) {

    const fill = totalCount > 0
        ? Math.min(100, Math.max(0, Math.round((count / totalCount) * 100)))
        : 0;

    return (
        <div
            className={'grid grid-cols-[minmax(0,1fr)_auto_4ch] gap-3 items-center justify-between text-xs tracking-normal text-text-secondary font-mono'}>
            <span className={'break-words'}>{repository}</span>
            <span
                style={{'--fill': `${fill}%`} as React.CSSProperties}
                className={twMerge('relative w-16 h-1.5 bg-background-raised rounded-[3px]',
                    'before:absolute before:bg-contribution-3 before:left-0 before:h-full before:w-(--fill)',
                    'overflow-hidden shrink-0 max-[410px]:hidden'
                )}
            ></span>
            <span className={'text-right'}>{count}</span>
        </div>
    )
}