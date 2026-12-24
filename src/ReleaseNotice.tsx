import {useEffect,useState} from 'react';
import {getVersion} from '@tauri-apps/api/app';
import {invoke} from '@tauri-apps/api/core';
import {selectStableVersion} from './releaseVersion';
let once:Promise<string|null>|undefined;
async function check(){
  const ctrl=new AbortController();const timeout=setTimeout(()=>ctrl.abort(),8000);
  try {const current=await getVersion();const resp=await fetch('https://api.github.com/repos/kotpers67-spec/swarm-graph/releases/latest',{signal:ctrl.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});if(!resp.ok)return null;return selectStableVersion(await resp.json(),current);}catch{return null;}finally{clearTimeout(timeout);}
}
export function ReleaseNotice(){
 const [version,setVersion]=useState<string|null>(null);const [dismiss,setDismiss]=useState(false);
 useEffect(()=>{let active=true;once??=check();void once.then(v=>{if(active)setVersion(v)});return ()=>{active=false}},[]);
 if(!version||dismiss)return null;return <aside className="fixed top-3 right-3 z-50 border rounded-xl p-3 flex gap-2 items-center text-xs shadow-lg" style={{background:'var(--bg-panel)',borderColor:'var(--border-subtle)',color:'var(--text-primary)'}} role="status"><span>Доступно обновление {version}. Установка вручную.</span><button type="button" className="border rounded-md px-2 py-1" onClick={()=>void invoke('open_releases_page').catch(()=>undefined)}>Страница релиза</button><button type="button" className="px-2 py-1" onClick={()=>setDismiss(true)}>Закрыть</button></aside>;
}