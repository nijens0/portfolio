import {api} from "./client.ts";
import type {Stack} from "../types/stack.ts";
import {queryOptions} from "@tanstack/react-query";

export const stack = {
    getStacks: () =>
        api<Stack[]>('stack')
}

export const getStacksQuery = () =>
    queryOptions({
        queryKey: ['stack', 'all'],
        queryFn: () => stack.getStacks()
    })