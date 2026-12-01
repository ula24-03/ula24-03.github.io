import test from 'node:test';import assert from 'node:assert/strict';import {filterRepos,summarize} from '../src/catalog.mjs';
const repos=[{name:'educore-crm-pro',language:'Python',description:'CRM',stargazers_count:1},{name:'alpha',language:'JavaScript',description:'Tool',stargazers_count:4,updated_at:'2026-11-01'},{name:'old',archived:true,language:'JavaScript',stargazers_count:9},{name:'fork',fork:true,language:'Python',stargazers_count:3},{name:'ula24-03',language:null}];
test('excludes archived, forks and profile',()=>assert.equal(filterRepos(repos,'','all').length,2));test('search is case insensitive',()=>assert.equal(filterRepos(repos,'crm','all')[0].name,'educore-crm-pro'));test('language filtering',()=>assert.equal(filterRepos(repos,'','JavaScript')[0].name,'alpha'));test('featured sort',()=>assert.equal(filterRepos(repos,'','all')[0].name,'educore-crm-pro'));test('stars sort',()=>assert.equal(filterRepos(repos,'','all','stars')[0].name,'alpha'));test('summary excludes hidden projects',()=>assert.deepEqual(summarize(repos),{projects:2,stars:5,languages:['JavaScript','Python']}));

import {readFilters, filterUrl} from '../src/filters.mjs';

test('search links round trip without dropping unrelated URL state', () => {
    const filters = {query: 'C++ & SQL', language: 'C++', order: 'stars'};
    const url = filterUrl('https://example.org/?ref=docs#projects', filters);
    assert.deepEqual(readFilters(url.search), filters);
    assert.equal(url.searchParams.get('ref'), 'docs');
    assert.equal(url.hash, '#projects');
});
test('reset drops default filters and unsupported sort values use featured order', () => {
    const defaults = readFilters('?order=unknown');
    assert.deepEqual(defaults, {query: '', language: 'all', order: 'featured'});
    assert.equal(filterUrl('https://example.org/?q=test&language=Python&order=updated', defaults).search, '');
});
