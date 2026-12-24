import { useSyncExternalStore } from 'react';
import { telemetry } from './telemetryRuntime';
import { Network } from 'lucide-react';
interface SettingsProps { enabled:boolean; configured:boolean; saved:boolean; destination:string; onChoice:(allow:boolean)=>void; }

export function TelemetrySettingsView({enabled,configured,saved,destination,onChoice}:SettingsProps) {
 return <section className="space-y-3 pt-2 border-t" style={{borderColor:'var(--border-subtle)'}} aria-labelledby="diagnostics-title">
   <div className="flex items-center gap-2.5"><span className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0" style={{backgroundColor:'var(--accent-soft)',borderColor:'var(--border-strong)',color:'var(--accent)'}}><Network className="w-4 h-4" strokeWidth={1.7} aria-hidden="true"/></span><div className="min-w-0 flex-1"><h2 id="diagnostics-title" className="text-xs font-semibold" style={{color:'var(--text-primary)'}}>Диагностика SwarmGraph</h2><p className="text-[11px]" style={{color:'var(--text-muted)'}}>Не связана с журналами агентов</p></div></div>
   <div className="rounded-xl border p-3 space-y-2" style={{backgroundColor:'var(--bg-elevated)',borderColor:'var(--border-subtle)'}}><p className="text-xs leading-relaxed" style={{color:'var(--text-secondary)'}}>Версия, Windows, случайный ID установки, запуск, активность и код сбоя. IP — только для защиты сервера. Промпты, чаты, имена агентов и их журналы не передаются.</p>{configured&&<p className="text-[11px] break-all" style={{color:'var(--text-muted)'}}><span className="font-semibold">Получатель: </span>{destination}</p>}</div>
   <label className="flex items-center justify-between gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none focus-within:outline-2 focus-within:outline-[var(--accent)]" style={{backgroundColor:enabled?'var(--bg-panel)':'var(--bg-elevated)',borderColor:enabled?'var(--accent)':'var(--border-subtle)'}}><div className="min-w-0"><span className="font-semibold text-xs block" style={{color:enabled?'var(--accent)':'var(--text-primary)'}}>Добровольная отправка</span><span className="text-[11px]" style={{color:'var(--text-muted)'}}>Отключение удаляет случайный ID.</span></div><input type="checkbox" role="switch" className="sr-only" checked={enabled} disabled={!configured} aria-label="Добровольная диагностика" onChange={e=>onChoice(e.target.checked)}/><span aria-hidden="true" className="w-11 h-6 rounded-full transition-colors relative flex items-center px-0.5 shrink-0" style={{backgroundColor:enabled?'var(--accent)':'rgba(128,128,128,.28)'}}><span className="w-5 h-5 rounded-full bg-white shadow-sm transition-transform" style={{transform:enabled?'translateX(20px)':'translateX(0)'}}/></span></label>
   {!saved&&<p role="alert" className="text-xs">Выбор не сохранён. Отправка отключена до перезапуска; устраните проблему сохранения настроек.</p>}
   {!configured&&<p role="status" className="text-xs" style={{color:'var(--text-muted)'}}>Сервер не настроен. Отправка отключена.</p>}
 </section>;
}
export function TelemetrySettings() {
  const enabled=useSyncExternalStore(telemetry.subscribe,telemetry.enabled);
  const configured=useSyncExternalStore(telemetry.subscribe,telemetry.configured);
  const saved=useSyncExternalStore(telemetry.subscribe,telemetry.preferenceSaved);
  return <TelemetrySettingsView enabled={enabled} configured={configured} saved={saved} destination={telemetry.destination()} onChoice={telemetry.setEnabled}/>;
}
