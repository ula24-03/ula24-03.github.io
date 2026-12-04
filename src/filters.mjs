const orders = new Set(['featured', 'updated', 'stars']);

export function readFilters(search) {
    const params = new URLSearchParams(search);
    const order = params.get('order');
    return {
        query: params.get('q') || '',
        language: params.get('language') || 'all',
        order: orders.has(order) ? order : 'featured'
    };
}

export function filterUrl(href, {query, language, order}) {
    const url = new URL(href);
    for (const [key, value] of [
        ['q', query], ['language', language === 'all' ? '' : language],
        ['order', order === 'featured' ? '' : order]
    ]) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
    }
    return url;
}
