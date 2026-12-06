import CommitIcon from "../assets/icons/commit.svg?react";
import PullRequestIcon from "../assets/icons/pull-request.svg?react";
import RepoIcon from "../assets/icons/repo.svg?react";

export type LastUpdated = {
    lastUpdatedAt: number | null
};

export type ContributionDay = {
    date: string
    contributionCount: number
    contributionLevel: ContributionLevel
}

export type PrimaryLanguage = {
    name: string
}

export type Repository = {
    nameWithOwner: string
    primaryLanguage?: PrimaryLanguage | null
}

export type PullRequest = {
    state: PullRequestState
}

export type PullRequestNode = {
    pullRequest: PullRequest
}

export type RepositoryNode = {
    repository: Repository
}

export type CommitContributions = {
    totalCount: number
}

export type PullRequestContributions = {
    nodes: PullRequestNode[]
}

export type CommitContributionByRepository = {
    contributions: CommitContributions
    repository: Repository
}

export type PullRequestContributionsByRepository = {
    contributions: PullRequestContributions
    repository: Repository
}

export type RepositoryContributions = {
    totalCount: number
    nodes: RepositoryNode[]
}

export type ContributionDays = {
    contributionDays: ContributionDay[]
}

export type ContributionCalendar = {
    totalContributions: number
    weeks: ContributionDays[]
}

export type ContributionsCalendarCollection = {
    contributionCalendar: ContributionCalendar
}

export type ContributionsHistoryCollection = {
    commitContributionsByRepository: CommitContributionByRepository[]
    totalCommitContributions: number
    totalPullRequestContributions: number
    totalRepositoriesWithContributedCommits: number
    pullRequestContributionsByRepository: PullRequestContributionsByRepository[]
    repositoryContributions: RepositoryContributions
}

export type UserCalendar = {
    contributionsCollection: ContributionsCalendarCollection
}

export type UserHistory = {
    contributionsCollection: ContributionsHistoryCollection
}

export type ContributionCalendarResponse = {
    user: UserCalendar
}

export type ContributionHistoryResponse = {
    user: UserHistory
}

export type ContributionLevel = 'NONE' | 'FIRST_QUARTILE' | 'SECOND_QUARTILE' | 'THIRD_QUARTILE' | 'FOURTH_QUARTILE';

export type PullRequestState = 'OPEN' | 'MERGED' | 'CLOSED';

export const contributionHistorySvgs = [<CommitIcon/>, <PullRequestIcon/>, <RepoIcon/>];