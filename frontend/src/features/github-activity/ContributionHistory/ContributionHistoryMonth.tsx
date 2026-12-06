import type {ContributionsHistoryCollection} from "../../../types/github.tsx";
import CommitIcon from "../../../assets/icons/commit.svg?react";
import PullRequestIcon from "../../../assets/icons/pull-request.svg?react";
import RepoIcon from "../../../assets/icons/repo.svg?react";
import {plural} from "../../../types/utility/plural.ts";
import {ContributionLine} from "./ContributionLine.tsx";
import {PullRequestLine} from "./PullRequestLine.tsx";
import {RepoLine} from "./RepoLine.tsx";
import {twMerge} from "tailwind-merge";

interface ContributionHistoryMonthProps {
    data: ContributionsHistoryCollection;
    date: Date;
}

const commitsForms = {
    one: 'коммит',
    few: 'коммита',
    many: 'коммитов',
    other: 'коммита',
    zero: 'коммитов', two: 'коммита'
};

const inReposForms = {
    one: 'репозитории',
    few: 'репозиториях',
    many: 'репозиториях',
    other: 'репозиториях',
    zero: 'репозиториев', two: 'репозиториях'
};

const reposForms = {
    one: 'репозиторий',
    few: 'репозитория',
    many: 'репозиториев',
    other: 'репозиториев',
    zero: 'репозиториев', two: 'репозитория'
}

const pullRequestsForms = {
    one: 'пул-реквест',
    few: 'пул-реквеста',
    many: 'пул-реквестов',
    other: 'пул-реквестов',
    zero: 'пул-реквестов', two: 'пул-реквеста'
}

const headerClass = 'text-sm tracking-normal text-text-primary';

const contributionsWrapperClass = 'flex flex-col gap-3 flex-1 min-w-0';

function formatDate(date: Date) {

    const month = date.toLocaleString('ru-RU', {month: 'long'});
    const year = date.getFullYear();

    return month.slice(0, 1).toUpperCase() + month.slice(1) + " " + year;
}

export function ContributionHistoryMonth({data, date}: ContributionHistoryMonthProps) {

    const totalCommits = data.totalCommitContributions;
    const totalPullRequest = data.totalPullRequestContributions;
    const totalRepos = data.totalRepositoriesWithContributedCommits;

    return (
        <div className={'flex flex-col gap-4'}>
            <h3 className={'text-sm tracking-normal text-text-secondary'}>
                {formatDate(date)}
            </h3>
            <div className={twMerge('flex flex-col max-xl:flex-row max-xl:flex-wrap gap-5',
                'border-b border-border border-border-hairline pb-4 max-xl:[&>*]:flex-1 max-xl:[&>*]:min-w-[min(240px,100%)]')}>
                <div className={'flex gap-3'}>
                    <CommitIcon/>
                    <div className={contributionsWrapperClass}>
                        <h4
                            className={headerClass}
                        >
                            {`${totalCommits} ${plural(totalCommits, commitsForms)} в ${totalRepos} ${plural(totalRepos, inReposForms)}`}
                        </h4>
                        {data.commitContributionsByRepository.map((elem, i) => {
                            return (
                                <ContributionLine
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
                        <h4 className={headerClass}>
                            {`Открыл ${totalPullRequest} ${plural(totalPullRequest, pullRequestsForms)}`}
                        </h4>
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
                    <div className={contributionsWrapperClass}>
                        <h4 className={headerClass}>
                            {`Создал ${totalRepos} ${plural(totalRepos, reposForms)}`}
                        </h4>
                        {data.repositoryContributions.nodes.map((elem, i) => {

                            const repository = elem.repository;

                            return (
                                <RepoLine
                                    key={i}
                                    nameWithOwner={repository.nameWithOwner}
                                    primaryLanguage={repository.primaryLanguage ? repository.primaryLanguage.name : ''}
                                />
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}