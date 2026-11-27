export const featured = ['educore-crm-pro','devtask-manager','pc-system-monitor','electronics-lab-pro','database-studio'];
export function filterRepos(repos, query, language, order='featured') {
  const q=query.trim().toLowerCase();
  const result=repos.filter(r=>!r.fork && !r.archived && r.name!=='ula24-03' && r.name!=='ula24-03.github.io' && (language==='all'||r.language===language) && `${r.name} ${r.description||''} ${r.language||''} ${(r.topics||[]).join(' ')}`.toLowerCase().includes(q));
  return result.sort((a,b)=>{
    if(order==='stars') return (b.stargazers_count||0)-(a.stargazers_count||0)||a.name.localeCompare(b.name);
    if(order==='updated') return String(b.updated_at||'').localeCompare(String(a.updated_at||''));
    const rank=r=>{const i=featured.indexOf(r.name);return i<0?999:i;};
    return rank(a)-rank(b)||String(b.updated_at||'').localeCompare(String(a.updated_at||''));
  });
}
export function summarize(repos){
 const visible=filterRepos(repos,'','all');
 return {projects:visible.length,stars:visible.reduce((sum,r)=>sum+(r.stargazers_count||0),0),languages:[...new Set(visible.map(r=>r.language).filter(Boolean))].sort()};
}
