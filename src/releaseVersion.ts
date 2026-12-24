export function selectStableVersion(data: unknown, current: string): string|null {
  const parse=(v:unknown)=>typeof v==='string' && /^[vV]?[0-9]+\.[0-9]+\.[0-9]+$/.test(v) ? v.replace(/^[vV]/,'').split('.').map(Number) : null;
  if (!data || typeof data!=='object') return null;
  const d=data as Record<string,unknown>; if(d.draft!==false || d.prerelease!==false) return null;
  const a=parse(d.tag_name), b=parse(current); if(!a||!b || ![...a,...b].every(Number.isSafeInteger)) return null;
  for(let i=0;i<3;i++){if(a[i]>b[i]) return a.join('.'); if(a[i]<b[i]) return null; } return null;
}