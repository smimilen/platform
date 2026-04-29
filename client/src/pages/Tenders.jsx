import React, { useState, useMemo } from 'react'
import { AppLayout, Modal, EmptyState } from '../components/Layout'
import { useStore } from '../store'

const STATUS_LABELS = { open:'Открыт', review:'На рассмотрении', awarded:'Завершён', closed:'Закрыт', draft:'Черновик' }
const STATUS_COLORS = { open:'badge-green', review:'badge-blue', awarded:'badge-orange', closed:'badge-gray', draft:'badge-gray' }

export default function Tenders() {
  const { getTenders, addTender, applyTender, showToast, user } = useStore()
  const [filter, setFilter] = useState({ country:'', category:'' })
  const [selected, setSelected] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [applyOpen, setApplyOpen] = useState(null)
  const [, forceUpdate] = useState(0)
  const [form, setForm] = useState({ title:'', description:'', budget:'', currency:'RUB', category:'IT', country_from:'RU', country_for:'both', law_basis:'44-ФЗ', deadline:'' })
  const [applyForm, setApplyForm] = useState({ proposal:'', price:'' })

  const tenders = useMemo(() => {
    let list = getTenders()
    if (filter.country) list = list.filter(t => t.country_from===filter.country || t.country_for===filter.country || t.country_for==='both')
    if (filter.category) list = list.filter(t => t.category===filter.category)
    return list
  }, [filter, forceUpdate])

  const categories = [...new Set(getTenders().map(t => t.category))]

  const create = () => {
    addTender({ ...form, budget: parseFloat(form.budget), creator_name:`${user?.profile?.first_name||'Пользователь'} (${user?.country==='RU'?'РФ':'РБ'})` })
    setCreateOpen(false); setForm({ title:'', description:'', budget:'', currency:'RUB', category:'IT', country_from:'RU', country_for:'both', law_basis:'44-ФЗ', deadline:'' })
    showToast('Тендер опубликован!','success'); forceUpdate(n=>n+1)
  }

  const apply = () => {
    applyTender(applyOpen.id)
    setApplyOpen(null); setApplyForm({ proposal:'', price:'' })
    showToast('Заявка подана!','success'); forceUpdate(n=>n+1)
  }

  const sf = (k,v) => setForm(f=>({...f,[k]:v}))

  return (
    <AppLayout title="Тендеры">
      <div style={{ background:'linear-gradient(135deg,var(--black) 0%,#1a1a2e 100%)', borderRadius:20, padding:'28px 32px', marginBottom:24, color:'white', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <div style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontWeight:600, marginBottom:6, letterSpacing:'0.1em', textTransform:'uppercase' }}>Межгосударственная площадка</div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, marginBottom:8 }}>Тендеры РФ ↔ РБ</h2>
          <div style={{ display:'flex', gap:16, fontSize:13, color:'rgba(255,255,255,0.7)' }}>
            <span>🇷🇺 Гос. РФ → Корп. РБ</span><span>🇧🇾 Гос. РБ → Корп. РФ</span><span>🏢 Корп. РФ ↔ РБ</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={()=>setCreateOpen(true)}>+ Разместить тендер</button>
      </div>

      <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
        {[['','Все страны'],['RU','🇷🇺 Россия'],['BY','🇧🇾 Беларусь']].map(([v,l])=>(
          <button key={v} className={`tag ${filter.country===v?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,country:v}))}>{l}</button>
        ))}
        <div style={{ width:1, background:'var(--gray-200)', margin:'0 4px', height:20 }}/>
        <button className={`tag ${!filter.category?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,category:''}))}>Все категории</button>
        {categories.map(c=><button key={c} className={`tag ${filter.category===c?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,category:c}))}>{c}</button>)}
        <div style={{ marginLeft:'auto', fontSize:13, color:'var(--gray-500)' }}>{tenders.length} тендеров</div>
      </div>

      <div className="card" style={{ padding:0, overflow:'hidden' }}>
        <table className="table">
          <thead>
            <tr><th>Тендер</th><th>Бюджет</th><th>Страна</th><th>Категория</th><th>Правовая база</th><th>Заявок</th><th>Статус</th><th></th></tr>
          </thead>
          <tbody>
            {tenders.length===0
              ? <tr><td colSpan={8}><EmptyState icon="📭" title="Тендеры не найдены"/></td></tr>
              : tenders.map(t=>(
                <tr key={t.id} style={{ cursor:'pointer' }} onClick={()=>setSelected(t)}>
                  <td><div style={{ fontWeight:600, fontSize:14, maxWidth:220 }}>{t.title}</div><div style={{ fontSize:12, color:'var(--gray-500)', marginTop:2 }}>{t.creator_name}</div></td>
                  <td><span style={{ fontFamily:'var(--font-display)', fontWeight:700, color:'var(--orange)' }}>{t.currency==='RUB'?'₽':'Br'} {Number(t.budget).toLocaleString()}</span></td>
                  <td><span>{t.country_from==='RU'?'🇷🇺 РФ':'🇧🇾 РБ'}</span><span style={{ color:'var(--gray-400)', margin:'0 4px' }}>→</span><span>{t.country_for==='both'?'🌍':t.country_for==='RU'?'🇷🇺':'🇧🇾'}</span></td>
                  <td><span className="tag">{t.category}</span></td>
                  <td style={{ fontSize:12, color:'var(--gray-500)' }}>{t.law_basis}</td>
                  <td><span style={{ fontWeight:600 }}>{t.applications_count}</span></td>
                  <td><span className={`badge ${STATUS_COLORS[t.status]||'badge-gray'}`}>{STATUS_LABELS[t.status]||t.status}</span></td>
                  <td><button className="btn btn-primary btn-sm" onClick={e=>{e.stopPropagation();setApplyOpen(t)}}>Подать</button></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {selected && (
        <Modal open={!!selected} onClose={()=>setSelected(null)} title={selected.title}>
          <div style={{ display:'flex', gap:10, marginBottom:16, flexWrap:'wrap' }}>
            <span className={`badge ${STATUS_COLORS[selected.status]}`}>{STATUS_LABELS[selected.status]}</span>
            <span className="badge badge-gray">{selected.category}</span>
            <span className="badge badge-gray">{selected.law_basis}</span>
          </div>
          <p style={{ color:'var(--gray-500)', marginBottom:20, lineHeight:1.7 }}>{selected.description}</p>
          <div className="grid-2" style={{ marginBottom:20 }}>
            {[['💰','Бюджет',`${selected.currency==='RUB'?'₽':'Br'} ${Number(selected.budget).toLocaleString()}`],['📅','Дедлайн',selected.deadline||'—'],['🗺️','Направление',`${selected.country_from} → ${selected.country_for}`],['📄','Заявок',selected.applications_count]].map(([icon,label,val])=>(
              <div key={label} style={{ padding:'12px 14px', background:'var(--gray-50)', borderRadius:10 }}>
                <div style={{ fontSize:11, color:'var(--gray-500)', marginBottom:3 }}>{icon} {label}</div>
                <div style={{ fontWeight:600, fontSize:14 }}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={()=>{setSelected(null);setApplyOpen(selected)}}>Подать заявку</button>
            <button className="btn btn-secondary" onClick={()=>setSelected(null)}>Закрыть</button>
          </div>
        </Modal>
      )}

      {applyOpen && (
        <Modal open={!!applyOpen} onClose={()=>setApplyOpen(null)} title={`Заявка: ${applyOpen.title}`}>
          <div style={{ marginBottom:14 }}><label className="label">Ваше предложение</label><textarea className="input" rows={4} placeholder="Опишите как выполните задание..." value={applyForm.proposal} onChange={e=>setApplyForm(f=>({...f,proposal:e.target.value}))} style={{ resize:'vertical' }}/></div>
          <div style={{ marginBottom:20 }}><label className="label">Ваша цена ({applyOpen.currency==='RUB'?'₽':'Br'})</label><input className="input" type="number" placeholder={`до ${Number(applyOpen.budget).toLocaleString()}`} value={applyForm.price} onChange={e=>setApplyForm(f=>({...f,price:e.target.value}))}/></div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={apply} disabled={!applyForm.proposal||!applyForm.price}>Подать заявку</button>
            <button className="btn btn-secondary" onClick={()=>setApplyOpen(null)}>Отмена</button>
          </div>
        </Modal>
      )}

      <Modal open={createOpen} onClose={()=>setCreateOpen(false)} title="Новый тендер">
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div><label className="label">Название</label><input className="input" placeholder="Разработка портала..." value={form.title} onChange={e=>sf('title',e.target.value)}/></div>
          <div><label className="label">Описание</label><textarea className="input" rows={3} placeholder="Подробное описание..." value={form.description} onChange={e=>sf('description',e.target.value)} style={{ resize:'vertical' }}/></div>
          <div className="grid-2">
            <div><label className="label">Бюджет</label><input className="input" type="number" placeholder="1000000" value={form.budget} onChange={e=>sf('budget',e.target.value)}/></div>
            <div><label className="label">Валюта</label><select className="input" value={form.currency} onChange={e=>sf('currency',e.target.value)}><option value="RUB">₽ Рубль (РФ)</option><option value="BYR">Br Рубль (РБ)</option></select></div>
          </div>
          <div className="grid-2">
            <div><label className="label">Страна заказчика</label><select className="input" value={form.country_from} onChange={e=>sf('country_from',e.target.value)}><option value="RU">🇷🇺 Россия</option><option value="BY">🇧🇾 Беларусь</option></select></div>
            <div><label className="label">Для кого открыт</label><select className="input" value={form.country_for} onChange={e=>sf('country_for',e.target.value)}><option value="both">Обе страны</option><option value="RU">🇷🇺 Только РФ</option><option value="BY">🇧🇾 Только РБ</option></select></div>
          </div>
          <div className="grid-2">
            <div><label className="label">Категория</label><select className="input" value={form.category} onChange={e=>sf('category',e.target.value)}>{['IT','Производство','Маркетинг','Консалтинг','Строительство','Логистика'].map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="label">Правовая база</label><select className="input" value={form.law_basis} onChange={e=>sf('law_basis',e.target.value)}><option>44-ФЗ</option><option>223-ФЗ</option><option>Закон РБ о госзакупках</option></select></div>
          </div>
          <div><label className="label">Дедлайн</label><input className="input" type="date" value={form.deadline} onChange={e=>sf('deadline',e.target.value)}/></div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={create} disabled={!form.title||!form.budget}>Опубликовать</button>
            <button className="btn btn-secondary" onClick={()=>setCreateOpen(false)}>Отмена</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  )
}
