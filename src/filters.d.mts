interface Filters {query: string; language: string; order: string;}
export function readFilters(search: string): Filters;
export function filterUrl(href: string, filters: Filters): URL;
