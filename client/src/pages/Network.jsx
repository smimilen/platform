import React, { useState, useMemo } from 'react'
import { AppLayout, Modal, EmptyState } from '../components/Layout'
import { useStore } from '../store'

const TYPE_ICONS = { industry:'🏭', interest:'💡', country:'🗺️', project:'🚀' }
const TYPE_LABELS = { industry:'Отрасль', interest:'Интерес', country:'Страна', project:'Проект' }

export default function Network() {
  const { getNetworks, addNetwork, getUsers, showToast } = useStore()
  const [tab, setTab] = useState('networks')
  const [createOpen, setCreateOpen] = useState(false)
  const [form, setForm] = useState({ name:'', description:'', type:'industry', country_scope:'both' })
  const [search, setSearch] = useState('')
  const [, forceUpdate] = useState(0)

  const networks = useMemo(() => getNetworks(), [forceUpdate])
  const people = useMemo(() => {
    const all = getUsers()
    if (!search) return all
    return all.filter(u => `${u.profile?.first_name} ${u.profile?.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase()))
  }, [search, forceUpdate])

  const create = () => {
    addNetwork(form)
    setCreateOpen(false); setForm({ name:'', description:'', type:'industry', country_scope:'both' })
    showToast('Сетка создана!','success'); forceUpdate(n=>n+1)
  }
  const sf = (k,v) => setForm(f=>({...f,[k]:v}))
  const initials = p => p ? `${p.first_name?.[0]||''}${p.last_name?.[0]||''}`.toUpperCase()||'?' : '?'

  return (
    <AppLayout title="Социальная сетка">
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:24 }}>
        {[['🤝','Сеток',networks.length,'var(--orange-pale)','var(--orange)'],['👥','Участников','2 400+','#EFF6FF','#3B82F6'],['🏭','Сообществ','12','#F0FFF4','#22C55E'],['🌍','Стран','2','#FFF5F5','#EF4444']].map(([icon,label,val,bg,color])=>(
          <div key={label} style={{ background:bg, borderRadius:16, padding:'20px', border:'1px solid rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize:24, marginBottom:6 }}>{icon}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:700, color }}>{val}</div>
            <div style={{ fontSize:13, color:'var(--gray-500)' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', gap:4, marginBottom:20, background:'var(--gray-100)', borderRadius:10, padding:4, width:'fit-content' }}>
        {[['networks','🤝 Сетки'],['people','👥 Люди']].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ padding:'8px 20px', borderRadius:8, border:'none', cursor:'pointer', background:tab===k?'white':'transparent', fontWeight:tab===k?700:500, fontSize:14, color:tab===k?'var(--black)':'var(--gray-500)', boxShadow:tab===k?'var(--shadow-sm)':'none', transition:'all 0.15s' }}>{l}</button>
        ))}
      </div>

      {tab==='networks' && (
        <>
          <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
            <button className="btn btn-primary" onClick={()=>setCreateOpen(true)}>+ Создать сетку</button>
          </div>
          <div className="grid-3" style={{ gap:16 }}>
            {networks.map((n,i)=>(
              <div key={n.id} className="card animate-fadeUp" style={{ animationDelay:`${i*0.05}s`, cursor:'pointer', transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='var(--shadow-lg)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                  <div className="avatar avatar-md" style={{ background:'var(--orange-pale)', color:'var(--orange)', fontSize:20 }}>{TYPE_ICONS[n.type]}</div>
                  <span className="badge badge-gray">{n.country_scope==='both'?'РФ+РБ':n.country_scope}</span>
                </div>
                <h3 style={{ fontWeight:700, fontSize:16, marginBottom:6 }}>{n.name}</h3>
                <p style={{ color:'var(--gray-500)', fontSize:13, marginBottom:14, lineHeight:1.5 }}>{n.description}</p>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div style={{ fontSize:13, color:'var(--gray-500)' }}>👥 {n.members_count} · {TYPE_LABELS[n.type]}</div>
                  <button className="btn btn-outline btn-sm" onClick={()=>showToast(`Вы вступили в "${n.name}"!`,'success')}>Вступить</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab==='people' && (
        <>
          <input className="input" style={{ maxWidth:320, marginBottom:16 }} placeholder="🔍 Поиск по имени или email..." value={search} onChange={e=>setSearch(e.target.value)}/>
          {people.length===0
            ? <EmptyState icon="👥" title="Участников пока нет" desc="Зарегистрируйте коллег или подождите первых пользователей"/>
            : <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
                {people.map((p,i)=>(
                  <div key={p.id} className="card animate-fadeUp" style={{ animationDelay:`${i*0.04}s`, display:'flex', alignItems:'center', gap:14 }}>
                    <div className="avatar avatar-lg">{initials(p.profile)}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:15 }}>{p.profile?.first_name?`${p.profile.first_name} ${p.profile.last_name}`:p.email}</div>
                      <div style={{ color:'var(--gray-500)', fontSize:13, marginBottom:6 }}>{p.country==='RU'?'🇷🇺 Россия':'🇧🇾 Беларусь'}{p.profile?.track&&` · ${p.profile.track==='accelerator'?'🚀':p.profile.track==='incubator'?'💡':'📚'}`}</div>
                    </div>
                    <button className="btn btn-outline btn-sm" onClick={()=>showToast('Запрос отправлен','success')}>+ Связь</button>
                  </div>
                ))}
              </div>
          }
        </>
      )}

      <Modal open={createOpen} onClose={()=>setCreateOpen(false)} title="Создать сетку">
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div><label className="label">Название</label><input className="input" placeholder="FinTech Беларуси..." value={form.name} onChange={e=>sf('name',e.target.value)}/></div>
          <div><label className="label">Описание</label><textarea className="input" rows={3} placeholder="О чём эта сетка..." value={form.description} onChange={e=>sf('description',e.target.value)} style={{ resize:'vertical' }}/></div>
          <div className="grid-2">
            <div><label className="label">Тип</label><select className="input" value={form.type} onChange={e=>sf('type',e.target.value)}><option value="industry">По отрасли</option><option value="interest">По интересам</option><option value="country">По стране</option><option value="project">По проекту</option></select></div>
            <div><label className="label">Охват</label><select className="input" value={form.country_scope} onChange={e=>sf('country_scope',e.target.value)}><option value="both">РФ + РБ</option><option value="RU">🇷🇺 Только РФ</option><option value="BY">🇧🇾 Только РБ</option></select></div>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={create} disabled={!form.name}>Создать</button>
            <button className="btn btn-secondary" onClick={()=>setCreateOpen(false)}>Отмена</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  )
}
