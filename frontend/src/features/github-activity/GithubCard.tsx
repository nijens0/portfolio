import {ContributionCalendar} from "./ContributionCalendar/ContributionCalendar.tsx";
import {ContributionHistory} from "./ContributionHistory/ContributionHistory.tsx";
import {ContributionCalendarHeader} from "./ContributionCalendar/ContributionCalendarHeader.tsx";
import {useQuery} from "@tanstack/react-query";
import {contributionYearCalendarQuery} from "../../api/github.ts";
import {ContributionCalendarFooter} from "./ContributionCalendar/ContributionCalendarFooter.tsx";
import {twMerge} from "tailwind-merge";

export function GithubCard() {

    const query = useQuery({
        ...contributionYearCalendarQuery(),
        select: (res) => res.user.contributionsCollection.contributionCalendar,
    });

    return (
        <section className={twMerge('flex flex-col xl:flex-row w-full h-106.75 max-xl:h-auto p-6 bg-background-secondary',
            'border border-border border-border-hairline rounded-2xl gap-10')}>
            <div className={'flex flex-col gap-5 w-full grow'}>
                <ContributionCalendarHeader {...query} />
                <ContributionCalendar {...query}/>
                <ContributionCalendarFooter isError={query.isError} />
            </div>
            <ContributionHistory />
        </section>
    )
}