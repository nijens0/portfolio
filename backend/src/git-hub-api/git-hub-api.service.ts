import {Inject, Injectable, Logger, OnModuleDestroy, OnModuleInit} from "@nestjs/common";
import {providersTokens} from "../constants";
import {graphql} from "@octokit/graphql"
import {ContributionQueryDto} from "./dto/ContributionQueryDto";

const CACHE_TTL_MS = 5 * 60 * 1000;

@Injectable()
export class GitHubApiService implements OnModuleInit, OnModuleDestroy {

    private readonly logger = new Logger(GitHubApiService.name);

    private calendarHalfYearCache: unknown | null = null;
    private calendarYearCache: unknown | null = null;
    private lastUpdatedAt: Date | null = null;
    private refreshTimer: ReturnType<typeof setInterval> | null = null;
    private readonly historyCache = new Map<string, { data: unknown, expiresAt: number }>();

    constructor(@Inject(providersTokens.OCTOKIT) private readonly octokit: typeof graphql) {
    }

    onModuleInit() {
        void this.refreshAllCalendars();

        this.refreshTimer = setInterval(() => {
            void this.refreshAllCalendars();
        }, CACHE_TTL_MS)
    }

    onModuleDestroy() {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
            this.refreshTimer = null;
        }
    }

    private async refreshAllCalendars() {
        const [year, halfYear] = await Promise.all([
            this.refreshContributionYearCalendar(),
            this.refreshContributionHalfYearCalendar()
        ])

        if (year !== null || halfYear !== null) {
            this.lastUpdatedAt = new Date();
        }
    }

    private async refreshContributionYearCalendar() {
        try {
            const data = await this.fetchContributionYearCalendar();
            this.calendarYearCache = data;
            return data;
        } catch (error) {
            this.logger.error('Failed to refresh contribution year calendar', error);
            return null;
        }
    }

    private async refreshContributionHalfYearCalendar() {
        try {
            const data = await this.fetchContributionHalfYearCalendar();
            this.calendarHalfYearCache = data;
            return data;
        } catch (error) {
            this.logger.error('Failed to refresh contribution half year calendar', error);
            return null;
        }
    }

    private async fetchContributionYearCalendar() {

        return await this.octokit(`
            {
                user(login: "nijens0") {
                    contributionsCollection {
                        contributionCalendar {
                            totalContributions
                            weeks {
                                contributionDays {
                                    date
                                    contributionCount
                                    contributionLevel
                                }
                            }
                        }
                    }
                }
            }
            `)
    }

    private async fetchContributionHalfYearCalendar() {

        const now = new Date();
        const fromDate = new Date(now);
        fromDate.setDate(fromDate.getDate() - 182);
        const from = fromDate.toISOString();
        const to = now.toISOString();

        const CONTRIBUTION_CALENDAR_QUERY =
            `query($from: DateTime, $to: DateTime) {
                user(login: "nijens0") {
                    contributionsCollection(from: $from, to: $to) {
                        contributionCalendar {
                            totalContributions
                            weeks {
                                contributionDays {
                                    date
                                    contributionCount
                                    contributionLevel
                                }
                            }
                        }
                    }
                }
            }`;

        return await this.octokit(CONTRIBUTION_CALENDAR_QUERY, {from, to});
    }

    getContributionYearCalendar() {
        if (this.calendarYearCache !== null) {
            return this.calendarYearCache;
        }
        return this.fetchContributionYearCalendar();
    }

    getContributionHalfYearCalendar() {
        if (this.calendarHalfYearCache !== null) {
            return this.calendarHalfYearCache;
        }
        return this.fetchContributionHalfYearCalendar();
    }

    getLastUpdatedAt() {
        const minutesAgo = this.lastUpdatedAt
            ? Math.floor((Date.now() - this.lastUpdatedAt.getTime()) / 60_000)
            : null;

        return {
            lastUpdatedAt: minutesAgo
        };
    }

    async getContributionHistory(dto: ContributionQueryDto) {
        const from = new Date(dto.from).toISOString();
        const to = new Date(dto.to).toISOString();
        const cacheKey = `${from}:${to}`;

        const cached = this.historyCache.get(cacheKey);
        if (cached && cached.expiresAt > Date.now()) {
            return cached.data;
        }

        const CONTRIBUTION_HISTORY_QUERY = `query ($from: DateTime, $to: DateTime) {
            user(login: "nijens0") {
                contributionsCollection(from: $from, to: $to) {
                    commitContributionsByRepository {
                        contributions {
                            totalCount
                        }
                        repository {
                            nameWithOwner
                        }
                    }
                    totalCommitContributions
                    totalRepositoriesWithContributedCommits
                    totalPullRequestContributions
                    pullRequestContributionsByRepository {
                        contributions(first: 10) {
                            nodes {
                                pullRequest {
                                    state
                                }
                            }
                        }
                        repository {
                            nameWithOwner
                        }
                    }
                    repositoryContributions(first: 10) {
                        totalCount
                        nodes {
                            repository {
                                nameWithOwner
                                primaryLanguage {
                                    name
                                }
                            }
                        }
                    }
                }
            }
        }`;

        try {
            const data = await this.octokit(CONTRIBUTION_HISTORY_QUERY, {from, to});
            this.historyCache.set(cacheKey, {
                data,
                expiresAt: Date.now() + CACHE_TTL_MS,
            });
            return data;
        } catch (error) {
            if (cached) {
                this.logger.warn(`Serving stale contribution history for ${cacheKey}`);
                return cached.data;
            }
            throw error;
        }
    }
}