import {api} from "./client.ts";
import type {Project} from "../types/projects.ts";
import {queryOptions} from "@tanstack/react-query";

export const projects = {
    getProjects: (withStack?: boolean) =>
        api<Project[]>(`projects${withStack ? 'projects?withStack=true' : 'projects'}`),
}

export const getProjectsQuery = (withStack?: boolean) =>
    queryOptions({
        queryKey: ['projects', 'all', { withStack: Boolean(withStack) }],
        queryFn: () => projects.getProjects(withStack)
    })