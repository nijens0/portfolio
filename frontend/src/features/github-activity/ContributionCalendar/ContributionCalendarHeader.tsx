import type {ContributionCalendar} from "../../../types/github.tsx";
import type {UseQueryResult} from "@tanstack/react-query";
import {plural} from "../../../types/utility/plural.ts";


const contributionForms = {
    one: 'вклад',
    few: 'вклада',
    many: 'вкладов',
    other: 'вклада',
    zero: 'вклад', two: 'вклада'
};

interface ContributionCalendarHeaderBaseProps {
    count: string;
    plural: string;
    className?: string;
}

function ContributionCalendarHeaderBase({className, count, plural}: ContributionCalendarHeaderBaseProps) {

    return (
        <h2 className={'tracking-normal'}>
            <span
                className={className}
            >
                {count}
            </span>
            <span
                className={'text-[15px] leading-[22px] text-text-secondary'}
            >
                {plural}
            </span>
        </h2>
    )
}

interface ContributionCalendarHeaderProps {
    query: UseQueryResult<Pick<ContributionCalendar, 'totalContributions'>, Error>;
    isYear: boolean;
}

export function ContributionCalendarHeader(
    {query, isYear}: ContributionCalendarHeaderProps
) {

    const {data, isPending, isError} = query;

    if (isPending) return <ContributionCalendarHeaderBase
                            className={'text-md text-text-primary animate-pulse mr-1'}
                            count={'Ещё не знаю'}
                            plural={isYear ? 'сколько за последний год' : 'сколько за последние полгода'}
                            />;

    if (isError) return <ContributionCalendarHeaderBase
                            className={'text-md text-root animate-pulse mr-1'}
                            count={'Уже не узнаю...'}
                            plural={isYear ? 'сколько за последний год' : 'сколько за последние полгода'}
                            />;

    return <ContributionCalendarHeaderBase
            className={'text-[32px] leading-[32px] text-text-primary mr-2'}
            count={String(data.totalContributions)}
            plural={`${plural(data.totalContributions, contributionForms)} ${isYear ? 'за последний год' : 'за последние полгода'}`}
            />
}