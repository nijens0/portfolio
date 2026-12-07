import {queryOptions, infiniteQueryOptions} from '@tanstack/react-query'
import {api} from './client'
import type {ContributionCalendarResponse, ContributionHistoryResponse, LastUpdated} from "../types/github.tsx";
import {getMonthRange} from "../types/utility/getMonthRange.ts";

export const gitHubContributionYearCalendar = {
    getContributionYearCalendar: () =>
        api<ContributionCalendarResponse>('git-hub-api/contribution-year-calendar')
};

export const gitHubContributionHalfYearCalendar = {
    getContributionHalfYearCalendar: () =>
        api<ContributionCalendarResponse>('git-hub-api/contribution-half-year-calendar')
}

export const gitHubContributionHistory = {
    getContributionHistory: (from: string, to: string) =>
        api<ContributionHistoryResponse>(`git-hub-api/contribution-history?from=${from}&to=${to}`)
}

export const gitHubLastUpdatedAt = {
    getLastUpdatedAt: () =>
        api<LastUpdated>('git-hub-api/last-updated')
}

export const contributionYearCalendarQuery = () =>
    queryOptions({
        queryKey: ['github', 'contribution-year-calendar'],
        queryFn: gitHubContributionYearCalendar.getContributionYearCalendar
    });

export const contributionHalfYearCalendarQuery = () =>
    queryOptions({
        queryKey: ['github', 'contribution-half-year-calendar'],
        queryFn: gitHubContributionHalfYearCalendar.getContributionHalfYearCalendar
    })

export const contributionHistoryQuery = () =>
    infiniteQueryOptions({
        queryKey: ['github', 'contribution-history'],
        initialPageParam: 0,
        queryFn: ({pageParam}) => {
            const {from, to} = getMonthRange(pageParam);
            return gitHubContributionHistory.getContributionHistory(from, to);
        },
        getNextPageParam: (_lastPage, allPages) =>
            allPages.length <= 12 ? allPages.length : undefined
    })

export const lastUpdatedAtQuery = () =>
    queryOptions({
        queryKey: ['github', 'last-updated'],
        queryFn: () => gitHubLastUpdatedAt.getLastUpdatedAt()
    })