interface RepoLine {
    nameWithOwner: string;
    primaryLanguage: string;
}

export function RepoLine({nameWithOwner, primaryLanguage}: RepoLine) {

    return (
        <div className={'flex flex-wrap gap-1 text-xs tracking-normal text-text-secondary font-mono'}>
            <span>{nameWithOwner}</span>
            <span>·</span>
            <span className={'font-sans'}>{primaryLanguage}</span>
        </div>
    )
}