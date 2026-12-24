import { useSyncExternalStore } from 'react';
import { telemetry } from './telemetryRuntime';
import { Activity, Network } from 'lucide-react';
import type { TelemetryDecision } from './telemetry';
interface NoticeProps { decision:TelemetryDecision; configured:boolean; saved:boolean; destination:string; onChoice:(allow:boolean)=>void; }

export function TelemetryFirstRunView({decision,configured,saved,destination,onChoice}:NoticeProps) {
 if(!configured||decision!=='unknown') return null;
 const actionStyle={backgroundColor:'var(--bg-elevated)',borderColor:'var(--border-strong)',color:'var(--text-primary)'};
 const action="min-w-0 min-h-11 px-3 py-2 rounded-xl border text-xs font-semibold whitespace-normal break-words transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
 return <section role="region" aria-labelledby="diagnostic-first-run-title" data-diagnostic-first-run className="rounded-2xl border shadow-2xl p-4 space-y-3"
 style={{position:'fixed',left:16,bottom:16,zIndex:110,width:'min(440px, calc(100vw - 32px))',maxHeight:'calc(100vh - 32px)',overflowY:'auto',overflowWrap:'anywhere',backgroundColor:'var(--bg-panel)',borderColor:'var(--border-strong)',color:'var(--text-primary)'}}>
   <div className="flex items-center gap-2.5"><span className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0" style={{backgroundColor:'var(--accent-soft)',borderColor:'var(--border-strong)',color:'var(--accent)'}}><Network className="w-5 h-5" strokeWidth={1.7} aria-hidden="true"/></span><div className="min-w-0 flex-1"><h2 id="diagnostic-first-run-title" className="text-sm font-semibold tracking-tight">Диагностика SwarmGraph</h2><p className="text-[11px]" style={{color:'var(--text-muted)'}}>Помочь улучшить стабильность графа?</p></div></div>
   <div className="rounded-xl border p-3 space-y-2" style={{backgroundColor:'var(--bg-elevated)',borderColor:'var(--border-subtle)'}}>
     <div className="flex flex-wrap gap-1.5">{['Версия + ОС','Запуск','Код сбоя'].map(label=><span key={label} className="px-2 py-0.5 rounded-lg border text-[11px] flex items-center gap-1" style={{color:'var(--text-secondary)',borderColor:'var(--border-subtle)',backgroundColor:'var(--bg-panel)'}}><Activity className="w-3 h-3" strokeWidth={1.6} aria-hidden="true"/>{label}</span>)}</div>
     <p className="text-xs leading-relaxed" style={{color:'var(--text-secondary)'}}>Версия SwarmGraph, Windows, случайный ID установки, запуск, активность и код сбоя без текста ошибки. IP используется только для защиты сервера. Промпты, чаты, имена агентов и их журналы не передаются.</p>
     <p className="text-[11px] break-all" style={{color:'var(--text-muted)'}}><span className="font-semibold">Получатель: </span>{destination}</p>
   </div>
   <p className="text-xs" style={{color:'var(--text-secondary)'}}>Добровольно. Изменить выбор можно в настройках диагностики.</p>
   {!saved&&<p role="alert" className="text-xs">Не удалось сохранить выбор. Отправка не началась.</p>}
   <div className="grid grid-cols-2 gap-2"><button type="button" className={action} style={actionStyle} onClick={()=>onChoice(true)}>Разрешить диагностику</button><button type="button" className={action} style={actionStyle} onClick={()=>onChoice(false)}>Нет</button></div>
 </section>;
}
export function TelemetryFirstRunNotice() {
  const decision=useSyncExternalStore(telemetry.subscribe,telemetry.decision);
  const configured=useSyncExternalStore(telemetry.subscribe,telemetry.configured);
  const saved=useSyncExternalStore(telemetry.subscribe,telemetry.preferenceSaved);
  return <TelemetryFirstRunView decision={decision} configured={configured} saved={saved} destination={telemetry.destination()} onChoice={telemetry.setEnabled}/>;
}
