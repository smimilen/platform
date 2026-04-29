import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { AppLayout, StatCard } from '../components/Layout'
import { useStore } from '../store'

const chartData = [
  {name:'Янв',value:40},{name:'Фев',value:65},{name:'Мар',value:50},
  {name:'Апр',value:80},{name:'Май',value:72},{name:'Июн',value:95},
]
const TRACK_LABELS = { learning:'📚 Обучение', incubator:'💡 Инкубатор', accelerator:'🚀 Акселератор' }

export default function Dashboard() {
  const { user, getTenders, getNetworks, getProjects } = useStore()
  const tenders  = useMemo(() => getTenders().slice(0,3), [])
  const networks = useMemo(() => getNetworks().slice(0,3), [])
  const projects = useMemo(() => user ? getProjects(user.id) : [], [user])

  const name = user?.profile?.first_name || user?.email?.split('@')[0] || 'Пользователь'
  const track = user?.profile?.track
  const hour = new Date().getHours()
  const greeting = hour<12 ? 'Доброе утро' : hour<18 ? 'Добрый день' : 'Добрый вечер'

  return (
    <AppLayout title="Дашборд">
      <div style={{ background:'linear-gradient(135deg,var(--orange) 0%,#FF8C40 100%)', borderRadius:20, padding:'28px 32px', marginBottom:24, color:'white', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <p style={{ opacity:0.8, fontSize:14, marginBottom:4 }}>{greeting}! 👋</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:700, marginBottom:8 }}>{name}</h2>
          {track
            ? <div style={{ background:'rgba(255,255,255,0.2)', display:'inline-flex', alignItems:'center', gap:6, padding:'6px 14px', borderRadius:99, fontSize:13, fontWeight:600 }}>{TRACK_LABELS[track]}</div>
            : <Link to="/onboarding" style={{ background:'white', color:'var(--orange)', padding:'8px 18px', borderRadius:8, fontWeight:700, fontSize:13, display:'inline-block' }}>Пройти тест знаний →</Link>
          }
        </div>
        <div style={{ textAlign:'right', opacity:0.9 }}>
          <div style={{ fontSize:13, marginBottom:4 }}>{user?.country==='RU'?'🇷🇺 Россия':'🇧🇾 Беларусь'}</div>
          <div style={{ fontSize:32 }}>{user?.user_type==='individual'?'👤':'🏢'}</div>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom:24 }}>
        <StatCard label="Тендеров" value={getTenders().length} icon="📋" />
        <StatCard label="Курсов" value="6" icon="📚" />
        <StatCard label="Сеток" value={getNetworks().length} icon="🤝" />
        <StatCard label="Моих проектов" value={projects.length} icon="🚀" accent />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:20, marginBottom:20 }}>
        <div className="card">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <div><h3 style={{ fontWeight:700, fontSize:16 }}>Активность платформы</h3><p style={{ color:'var(--gray-500)', fontSize:13 }}>Новые регистрации за полгода</p></div>
            <span className="badge badge-green">↑ 24%</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={chartData}>
              <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF5C00" stopOpacity={0.15}/><stop offset="95%" stopColor="#FF5C00" stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="name" tick={{ fontSize:12, fill:'#6B6B80' }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ borderRadius:8, border:'none', boxShadow:'0 4px 16px rgba(0,0,0,0.1)', fontSize:13 }}/>
              <Area type="monotone" dataKey="value" stroke="var(--orange)" strokeWidth={2.5} fill="url(#grad)" dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 style={{ fontWeight:700, fontSize:16, marginBottom:16 }}>Быстрые действия</h3>
          {[['📋','Найти тендер','/tenders','#FFF0E8'],['📚','Начать курс','/learning','#EFF6FF'],['🤝','Вступить в сетку','/network','#F0FFF4'],['🚀','Создать проект','/accelerator','#F5F0FF']].map(([icon,label,to,color])=>(
            <Link key={to} to={to} style={{ display:'flex', alignItems:'center', gap:12, padding:'11px 14px', borderRadius:10, marginBottom:6, background:color, textDecoration:'none', fontSize:14, fontWeight:600, color:'var(--black)', transition:'opacity 0.15s' }}>
              <span style={{ fontSize:18 }}>{icon}</span>{label}<span style={{ marginLeft:'auto', color:'var(--gray-400)' }}>→</span>
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        <div className="card">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <h3 style={{ fontWeight:700, fontSize:16 }}>Актуальные тендеры</h3>
            <Link to="/tenders" style={{ fontSize:13, color:'var(--orange)', fontWeight:600 }}>Все →</Link>
          </div>
          {tenders.map(t=>(
            <div key={t.id} style={{ padding:'12px', borderRadius:10, background:'var(--gray-50)', marginBottom:8 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div style={{ fontWeight:600, fontSize:14, marginBottom:4, flex:1, paddingRight:8 }}>{t.title}</div>
                <span className="badge badge-orange" style={{ fontSize:11, whiteSpace:'nowrap' }}>{t.currency==='RUB'?'₽':'Br'} {t.budget.toLocaleString()}</span>
              </div>
              <div style={{ color:'var(--gray-500)', fontSize:12 }}>{t.country_from==='RU'?'🇷🇺':'🇧🇾'} {t.creator_name} · {t.applications_count} заявок</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <h3 style={{ fontWeight:700, fontSize:16 }}>Популярные сетки</h3>
            <Link to="/network" style={{ fontSize:13, color:'var(--orange)', fontWeight:600 }}>Все →</Link>
          </div>
          {networks.map(n=>(
            <div key={n.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px', borderRadius:10, marginBottom:8 }}>
              <div className="avatar avatar-md" style={{ background:'var(--orange-pale)', color:'var(--orange)', fontSize:18 }}>
                {n.type==='industry'?'🏭':n.type==='country'?'🗺️':'💡'}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14 }}>{n.name}</div>
                <div style={{ color:'var(--gray-500)', fontSize:12 }}>{n.members_count} участников</div>
              </div>
              <span className="badge badge-gray">{n.country_scope==='both'?'РФ+РБ':n.country_scope}</span>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
