import type {Nullable} from "./utility/Nullable.ts";

export type Project = {
    id: number;
    name: string;
    slug: string;
    preview_url: string;
    employer: Nullable<string>;
    description: string;
    work_started: Date;
    work_ended: Nullable<Date>;
    is_featured: Nullable<boolean>;
    git: Nullable<string>;
    stack?: string[];
}