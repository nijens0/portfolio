import {queryOptions} from '@tanstack/react-query'
import {api} from './client'
import type {ContributionCalendarResponse, ContributionHistoryResponse, LastUpdated} from "../types/github.tsx";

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

export const contributionHistoryQuery = (from: string, to: string) =>
    queryOptions({
        queryKey: ['github', 'contribution-history', from, to],
        queryFn: () => gitHubContributionHistory.getContributionHistory(from, to)
    })

export const lastUpdatedAtQuery = () =>
    queryOptions({
        queryKey: ['github', 'last-updated'],
        queryFn: () => gitHubLastUpdatedAt.getLastUpdatedAt()
    })