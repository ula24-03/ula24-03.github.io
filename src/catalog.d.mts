export interface Repo {name:string;description:string|null;html_url:string;language:string|null;stargazers_count:number;updated_at?:string;fork?:boolean;archived?:boolean;topics?:string[];}
export const featured:string[];
export function filterRepos(repos:Repo[],query:string,language:string,order?:string):Repo[];
export function summarize(repos:Repo[]):{projects:number;stars:number;languages:string[]};
