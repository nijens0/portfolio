import {ContributionCalendar} from "./ContributionCalendar/ContributionCalendar.tsx";
import {ContributionHistory} from "./ContributionHistory/ContributionHistory.tsx";
import {ContributionCalendarHeader} from "./ContributionCalendar/ContributionCalendarHeader.tsx";
import {useQuery} from "@tanstack/react-query";
import {contributionHalfYearCalendarQuery, contributionYearCalendarQuery} from "../../api/github.ts";
import {ContributionCalendarFooter} from "./ContributionCalendar/ContributionCalendarFooter.tsx";
import {twMerge} from "tailwind-merge";
import {useMediaQuery} from "../../hooks/useMediaQuery.ts";

export function GithubCard() {
    
    const isYearView = useMediaQuery('(min-width: 910px)');

    const query = useQuery({
        ...(isYearView ? contributionYearCalendarQuery() : contributionHalfYearCalendarQuery()),
        select: (res) => res.user.contributionsCollection.contributionCalendar,
    });

    return (
        <section className={twMerge('flex flex-col xl:flex-row w-full h-106.75 max-xl:h-auto',
            'bg-background-secondary border border-border border-border-hairline rounded-2xl gap-10',
            'p-6 max-[500px]:p-4')}>
            <div className={'flex flex-col gap-5 w-full grow'}>
                <ContributionCalendarHeader query={query} isYear={isYearView} />
                <ContributionCalendar query={query} isYear={isYearView} />
                <ContributionCalendarFooter isError={query.isError} />
            </div>
            <ContributionHistory />
        </section>
    )
}