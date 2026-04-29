import React, { useState, useMemo } from 'react'
import { AppLayout, Modal, EmptyState } from '../components/Layout'
import { useStore } from '../store'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

const DEFAULT_TREE = [
  { id:'t1', label:'Продукт', status:'in_progress', parent_id:null },
  { id:'t1a', label:'MVP', status:'done', parent_id:'t1' },
  { id:'t1b', label:'Фичи', status:'in_progress', parent_id:'t1' },
  { id:'t1c', label:'Технология', status:'todo', parent_id:'t1' },
  { id:'t2', label:'Рынок', status:'todo', parent_id:null },
  { id:'t2a', label:'Целевая аудитория', status:'todo', parent_id:'t2' },
  { id:'t2b', label:'Конкуренты', status:'todo', parent_id:'t2' },
  { id:'t3', label:'Команда', status:'todo', parent_id:null },
  { id:'t3a', label:'Ключевые роли', status:'todo', parent_id:'t3' },
  { id:'t3b', label:'Найти через Сетку', status:'todo', parent_id:'t3' },
  { id:'t4', label:'Финансы', status:'todo', parent_id:null },
  { id:'t4a', label:'Unit-экономика', status:'todo', parent_id:'t4' },
  { id:'t4b', label:'Инвестиции', status:'todo', parent_id:'t4' },
  { id:'t5', label:'Трекшн', status:'todo', parent_id:null },
  { id:'t5a', label:'KPI', status:'todo', parent_id:'t5' },
  { id:'t5b', label:'Метрики роста', status:'todo', parent_id:'t5' },
]
const SS = { todo:{ bg:'var(--gray-100)',color:'var(--gray-500)',label:'Не начато' }, in_progress:{ bg:'#FFF0E8',color:'var(--orange)',label:'В процессе' }, done:{ bg:'#F0FFF4',color:'#22C55E',label:'Готово' } }
const metricsData = [{ m:'Янв',mau:0,mrr:0 },{ m:'Фев',mau:120,mrr:15000 },{ m:'Мар',mau:350,mrr:42000 },{ m:'Апр',mau:780,mrr:95000 },{ m:'Май',mau:1200,mrr:145000 },{ m:'Июн',mau:2100,mrr:260000 }]

function TreeNode({ node, allNodes, onStatusChange }) {
  const s = SS[node.status]
  const children = allNodes.filter(n => n.parent_id === node.id)
  const isRoot = !node.parent_id
  return (
    <div style={{ marginLeft:isRoot?0:20, marginBottom:isRoot?12:6 }}>
      <div style={{ display:'flex', alignItems:'center', gap:10, padding:isRoot?'11px 14px':'8px 12px', borderRadius:10, border:`1.5px solid ${node.status==='done'?'#A7F3D0':node.status==='in_progress'?'var(--orange-mid)':'var(--gray-200)'}`, background:s.bg, transition:'all 0.15s' }}>
        <div style={{ width:8, height:8, borderRadius:'50%', background:s.color, flexShrink:0 }}/>
        <span style={{ fontWeight:isRoot?700:500, fontSize:isRoot?14:13, flex:1 }}>{node.label}</span>
        <select value={node.status} onChange={e=>onStatusChange(node.id,e.target.value)} style={{ fontSize:11, border:'none', background:'transparent', color:s.color, fontWeight:600, cursor:'pointer' }}>
          <option value="todo">Не начато</option><option value="in_progress">В процессе</option><option value="done">Готово</option>
        </select>
      </div>
      {children.length>0 && (
        <div style={{ borderLeft:'2px dashed var(--gray-200)', marginLeft:14, paddingLeft:4, marginTop:4 }}>
          {children.map(c => <TreeNode key={c.id} node={c} allNodes={allNodes} onStatusChange={onStatusChange}/>)}
        </div>
      )}
    </div>
  )
}

export default function Accelerator() {
  const { user, getProjects, addProject, showToast } = useStore()
  const [, forceUpdate] = useState(0)
  const projects = useMemo(() => user ? getProjects(user.id) : [], [user, forceUpdate])
  const [active, setActive] = useState(null)
  const [tree, setTree] = useState(DEFAULT_TREE)
  const [tab, setTab] = useState('tree')
  const [createOpen, setCreateOpen] = useState(false)
  const [form, setForm] = useState({ title:'', description:'', industry:'', stage:'idea', country:'both' })
  const sf = (k,v) => setForm(f=>({...f,[k]:v}))

  const create = () => {
    const p = addProject(form, user.id)
    setActive(p); setCreateOpen(false); setForm({ title:'', description:'', industry:'', stage:'idea', country:'both' })
    showToast('Проект создан!','success'); forceUpdate(n=>n+1)
  }
  const statusChange = (nodeId, status) => { setTree(t=>t.map(n=>n.id===nodeId?{...n,status}:n)); showToast('Статус обновлён','success') }

  const done = tree.filter(n=>n.status==='done').length
  const inProg = tree.filter(n=>n.status==='in_progress').length
  const progress = Math.round((done/tree.length)*100)
  const roots = tree.filter(n=>!n.parent_id)

  return (
    <AppLayout title="Акселератор">
      <div style={{ background:'linear-gradient(135deg,var(--black) 0%,#1a1a2e 100%)', borderRadius:20, padding:'28px 32px', marginBottom:24, color:'white', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, marginBottom:8 }}>🚀 Ваши проекты</h2>
          <p style={{ color:'rgba(255,255,255,0.6)', fontSize:14 }}>Декомпозируйте проект, трекайте метрики, привлекайте менторов</p>
        </div>
        <button className="btn btn-primary" onClick={()=>setCreateOpen(true)}>+ Новый проект</button>
      </div>

      {projects.length===0
        ? <EmptyState icon="🚀" title="Нет проектов" desc="Создайте первый проект и начните строить дерево задач" action={<button className="btn btn-primary" onClick={()=>setCreateOpen(true)}>Создать проект</button>}/>
        : (
          <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:20 }}>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:'var(--gray-500)', marginBottom:10, textTransform:'uppercase', letterSpacing:'0.08em' }}>Проекты</div>
              {projects.map(p=>(
                <div key={p.id} onClick={()=>setActive(p)} style={{ padding:'12px 14px', borderRadius:10, marginBottom:6, cursor:'pointer', background:active?.id===p.id?'var(--orange-pale)':'white', border:`1.5px solid ${active?.id===p.id?'var(--orange)':'rgba(0,0,0,0.06)'}`, transition:'all 0.15s' }}>
                  <div style={{ fontWeight:600, fontSize:14, color:active?.id===p.id?'var(--orange)':'var(--black)' }}>{p.title}</div>
                  <div style={{ fontSize:12, color:'var(--gray-500)', marginTop:2 }}>{p.industry||'Без категории'}</div>
                </div>
              ))}
            </div>

            {active && (
              <div>
                <div className="card" style={{ marginBottom:16 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div><h2 style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:700, marginBottom:4 }}>{active.title}</h2><p style={{ color:'var(--gray-500)', fontSize:14 }}>{active.description}</p></div>
                    <div style={{ display:'flex', gap:8, flexShrink:0 }}><span className="badge badge-orange">{active.stage||'idea'}</span><span className="badge badge-gray">{active.country==='both'?'РФ+РБ':active.country}</span></div>
                  </div>
                  <div style={{ marginTop:16 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--gray-500)', marginBottom:6 }}><span>Прогресс: {done} из {tree.length} задач</span><span style={{ fontWeight:700, color:'var(--orange)' }}>{progress}%</span></div>
                    <div style={{ height:8, background:'var(--gray-100)', borderRadius:99, overflow:'hidden' }}><div style={{ height:'100%', width:`${progress}%`, background:'linear-gradient(90deg,var(--orange),var(--orange-light))', borderRadius:99, transition:'width 0.4s' }}/></div>
                    <div style={{ display:'flex', gap:16, marginTop:8, fontSize:12 }}>
                      <span style={{ color:'#22C55E' }}>✓ {done} готово</span>
                      <span style={{ color:'var(--orange)' }}>◉ {inProg} в процессе</span>
                      <span style={{ color:'var(--gray-400)' }}>○ {tree.length-done-inProg} не начато</span>
                    </div>
                  </div>
                </div>

                <div style={{ display:'flex', gap:4, marginBottom:16, background:'var(--gray-100)', borderRadius:10, padding:4, width:'fit-content' }}>
                  {[['tree','🌳 Дерево'],['metrics','📊 Метрики']].map(([k,l])=>(
                    <button key={k} onClick={()=>setTab(k)} style={{ padding:'7px 18px', borderRadius:7, border:'none', cursor:'pointer', background:tab===k?'white':'transparent', fontWeight:tab===k?700:500, fontSize:13, color:tab===k?'var(--black)':'var(--gray-500)', boxShadow:tab===k?'var(--shadow-sm)':'none', transition:'all 0.15s' }}>{l}</button>
                  ))}
                </div>

                {tab==='tree' && (
                  <div className="card">
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
                      <h3 style={{ fontWeight:700, fontSize:16 }}>Дерево представлений</h3>
                      <div style={{ display:'flex', gap:12 }}>{Object.entries(SS).map(([k,v])=><span key={k} style={{ display:'flex', alignItems:'center', gap:4, fontSize:12, color:v.color }}><span style={{ width:8, height:8, borderRadius:'50%', background:v.color, display:'inline-block' }}/>{v.label}</span>)}</div>
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                      {roots.map(root=><div key={root.id}><TreeNode node={root} allNodes={tree} onStatusChange={statusChange}/></div>)}
                    </div>
                  </div>
                )}

                {tab==='metrics' && (
                  <div className="card">
                    <h3 style={{ fontWeight:700, fontSize:16, marginBottom:16 }}>Метрики проекта</h3>
                    <div className="grid-2" style={{ marginBottom:20 }}>
                      {[['MAU','2 100','+75%'],['MRR','260 000 ₽','+79%'],['CAC','1 200 ₽','-12%'],['LTV','15 600 ₽','+18%']].map(([l,v,c])=>(
                        <div key={l} style={{ padding:'16px', background:'var(--gray-50)', borderRadius:12 }}>
                          <div style={{ fontSize:12, color:'var(--gray-500)', marginBottom:4 }}>{l}</div>
                          <div style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700 }}>{v}</div>
                          <div style={{ fontSize:12, color:c.startsWith('+')?'var(--green)':'var(--red)', marginTop:2 }}>{c} за 6 мес</div>
                        </div>
                      ))}
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={metricsData}>
                        <XAxis dataKey="m" tick={{ fontSize:12 }} axisLine={false} tickLine={false}/>
                        <YAxis tick={{ fontSize:12 }} axisLine={false} tickLine={false}/>
                        <Tooltip contentStyle={{ borderRadius:8, border:'none', boxShadow:'0 4px 16px rgba(0,0,0,0.1)' }}/>
                        <Line type="monotone" dataKey="mau" stroke="var(--orange)" strokeWidth={2.5} dot={false} name="MAU"/>
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            )}
          </div>
        )
      }

      <Modal open={createOpen} onClose={()=>setCreateOpen(false)} title="Новый проект">
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div><label className="label">Название</label><input className="input" placeholder="Мой стартап..." value={form.title} onChange={e=>sf('title',e.target.value)}/></div>
          <div><label className="label">Описание</label><textarea className="input" rows={3} placeholder="Что вы строите..." value={form.description} onChange={e=>sf('description',e.target.value)} style={{ resize:'vertical' }}/></div>
          <div className="grid-2">
            <div><label className="label">Отрасль</label><select className="input" value={form.industry} onChange={e=>sf('industry',e.target.value)}><option value="">Выберите...</option>{['FinTech','EdTech','MedTech','AgriTech','LogTech','GovTech','Другое'].map(i=><option key={i} value={i}>{i}</option>)}</select></div>
            <div><label className="label">Стадия</label><select className="input" value={form.stage} onChange={e=>sf('stage',e.target.value)}><option value="idea">💡 Идея</option><option value="mvp">🔨 MVP</option><option value="growth">📈 Рост</option><option value="scale">🚀 Масштаб</option></select></div>
          </div>
          <div><label className="label">Рынок</label><select className="input" value={form.country} onChange={e=>sf('country',e.target.value)}><option value="both">🌍 РФ + РБ</option><option value="RU">🇷🇺 Россия</option><option value="BY">🇧🇾 Беларусь</option></select></div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={create} disabled={!form.title}>Создать проект</button>
            <button className="btn btn-secondary" onClick={()=>setCreateOpen(false)}>Отмена</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  )
}
