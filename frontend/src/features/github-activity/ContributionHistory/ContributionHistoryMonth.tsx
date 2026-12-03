import type {
    ContributionsHistoryCollection, PullRequestContributions, PullRequestState, Repository
} from "../../../types/github.tsx";
import CommitIcon from "../../../assets/icons/commit.svg?react";
import PullRequestIcon from "../../../assets/icons/pull-request.svg?react";
import RepoIcon from "../../../assets/icons/repo.svg?react";
import {plural} from "../../../types/utility/plural.ts";
import {twMerge} from "tailwind-merge";
import * as React from "react";

interface ContributionHistoryMonthProps {
    data: ContributionsHistoryCollection;
}

const commitsForms = {
    one: 'коммит',
    few: 'коммита',
    many: 'коммитов',
    other: 'коммита',
    zero: 'коммитов', two: 'коммита'
};

const reposForms = {
    one: 'репозитории',
    few: 'репозиториях',
    many: 'репозиториях',
    other: 'репозиториях',
    zero: 'репозиториев', two: 'репозиториях'
};

const pullRequestsForms = {
    one: 'пул-реквест',
    few: 'пул-реквеста',
    many: 'пул-реквестов',
    other: 'пул-реквестов',
    zero: 'пул-реквестов', two: 'пул-реквеста'
}

const mergedForms = {
    one: 'слит',
    few: 'слито',
    many: 'слито',
    other: 'слито',
    zero: 'слито', two: 'слито'
}

const openForms = {
    one: 'открыт',
    few: 'открыто',
    many: 'открыто',
    other: 'открыто',
    zero: 'открыто', two: 'открыто'
}
const closedForms = {
    one: 'закрыт',
    few: 'закрыто',
    many: 'закрыто',
    other: 'закрыто',
    zero: 'закрыто', two: 'закрыто'
}

const headerClass = 'text-sm tracking-normal text-text-primary';

const contributionsWrapperClass = 'flex flex-col gap-5 w-full';

interface ContributionLineProps {
    repository: string;
    count: number;
    totalCount: number;
}

function ContributionLine({repository, count, totalCount}: ContributionLineProps) {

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
                    'overflow-hidden shrink-0'
                )}
            ></span>
            <span className={'text-right'}>{count}</span>
        </div>
    )
}

interface PullRequestLineProps {
    repository: Repository;
    contributions: PullRequestContributions;
}

function PullRequestLine({repository, contributions}: PullRequestLineProps) {

    const pullRequestTypes = new Map<PullRequestState, number>();

    for (const contribution of contributions.nodes) {
        const state = contribution.pullRequest.state;

        pullRequestTypes.set(state, (pullRequestTypes.get(state) ?? 0) + 1);
    }

    return (
        <div className={'flex flex-wrap gap-2 text-sm tracking-normal text-mono text-text-secondary'}>
            <span>{repository.nameWithOwner}</span>
            <span>·</span>
            <span>
                {[...pullRequestTypes.entries()].map(([state, count]) => {
                    let forms;

                    switch (state) {
                        case "CLOSED":
                            forms = closedForms;
                            break;
                        case "OPEN":
                            forms = openForms;
                            break;
                        case "MERGED":
                            forms = mergedForms;
                    }

                    return `${count} ${plural(count, forms)}`;
                }).join(', ')}
            </span>
        </div>
    )
}

export function ContributionHistoryMonth({data}: ContributionHistoryMonthProps) {

    const totalCommits = data.totalCommitContributions;
    const totalPullRequest = data.totalPullRequestContributions;
    const totalRepos = data.totalRepositoriesWithContributedCommits;

    return (
        <div className={'flex flex-col gap-4'}>
            <div className={'flex flex-col gap-5 border-b border-border border-border-hairline pb-4'}>
                <div className={'flex gap-3'}>
                    <CommitIcon/>
                    <div className={contributionsWrapperClass}>
                        <h3
                            className={headerClass}
                        >
                            {`${totalCommits} ${plural(totalCommits, commitsForms)} в ${totalRepos} ${plural(totalRepos, reposForms)}`}
                        </h3>
                        {data.commitContributionsByRepository.map((elem, i) => {
                            return (<ContributionLine
                                    key={i}
                                    repository={elem.repository.nameWithOwner}
                                    count={elem.contributions.totalCount}
                                    totalCount={totalCommits}
                                />
                            )
                        })}
                    </div>
                </div>
                <div className={'flex gap-3'}>
                    <PullRequestIcon/>
                    <div className={contributionsWrapperClass}>
                        <h3 className={headerClass}>
                            {`Открыл ${totalPullRequest} ${plural(totalPullRequest, pullRequestsForms)}`}
                        </h3>
                        {data.pullRequestContributionsByRepository.map((elem, i) => {
                        return (
                            <PullRequestLine
                                key={i}
                                repository={elem.repository}
                                contributions={elem.contributions}
                            />
                        )
                    })}
                    </div>
                </div>
                <div className={'flex gap-3'}>
                    <RepoIcon/>
                    <div className={'flex flex-col gap-5 w-full'}>
                        <h3 className={headerClass}></h3>
                        <div className={''}></div>
                        <div className={''}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}