import {Hero} from "../components/Hero.tsx";
import {GithubActivity} from "../../../features/github-activity/GithubActivity.tsx";
import {Projects} from "../../../features/projects/Projects.tsx";
import {Stack} from "../../../features/stack/Stack.tsx";

export function Main() {

    return (
        <main className={'flex gap-24 flex-col px-8 items-center'}>
            <Hero />
            <GithubActivity />
            <Projects />
            <Stack />
        </main>
    )
}