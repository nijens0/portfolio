import {Day} from "./Day.tsx";
import {twMerge} from "tailwind-merge";

interface ContributionCalendarFooterProps {
    isError?: boolean;
}

export function ContributionCalendarFooter({isError}: ContributionCalendarFooterProps) {

    const colors: string[] = [
        'bg-contribution-0',
        'bg-contribution-1',
        'bg-contribution-2',
        'bg-contribution-3',
        'bg-contribution-4'
    ];

    return !isError && (
        <footer
            className={twMerge('flex max-[420px]:flex-col max-[420px]:gap-2 max-[420px]:items-start',
                'items-center justify-between w-full text-xs tracking-normal font-mono text-text-muted')}
        >
            <a
                href={'https://github.com/nijens0'}
                target="_blank"
                rel="noopener noreferrer"
            >
                github.com/nijens0
            </a>
            <div
                className={'flex items-center gap-0.75'}
            >
                <span>меньше</span>
                {Array.from({length: colors.length}).map((_, i) => (
                    <Day key={i} className={colors[i]}/>
                ))}
                <span>больше</span>
            </div>
        </footer>
    )
}