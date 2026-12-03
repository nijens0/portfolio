import type { ContributionsHistoryCollection } from "../../../types/github.tsx";
import CommitIcon from "../../../assets/icons/commit.svg?react";
import PullRequestIcon from "../../../assets/icons/pull-request.svg?react";
import RepoIcon from "../../../assets/icons/repo.svg?react";
import {plural} from "../../../types/utility/plural.ts";
import {ContributionLine} from "./ContributionLine.tsx";
import {PullRequestLine} from "./PullRequestLine.tsx";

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

const headerClass = 'text-sm tracking-normal text-text-primary';

const contributionsWrapperClass = 'flex flex-col gap-5 w-full';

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