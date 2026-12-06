import type {PullRequestContributions, PullRequestState, Repository} from "../../../types/github.tsx";
import {plural} from "../../../types/utility/plural.ts";

interface PullRequestLineProps {
    repository: Repository;
    contributions: PullRequestContributions;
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

export function PullRequestLine({repository, contributions}: PullRequestLineProps) {

    const pullRequestTypes = new Map<PullRequestState, number>();

    for (const contribution of contributions.nodes) {
        const state = contribution.pullRequest.state;

        pullRequestTypes.set(state, (pullRequestTypes.get(state) ?? 0) + 1);
    }

    return (
        <div className={'flex flex-wrap gap-2 text-xs tracking-normal font-mono text-text-secondary'}>
            <span className={'min-w-0'}>{repository.nameWithOwner}</span>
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