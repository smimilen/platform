import React, { useState, useMemo } from 'react'
import { AppLayout, Modal } from '../components/Layout'
import { useStore, MOCK_COURSES } from '../store'

const LEVEL_LABELS = { beginner:'Начальный', intermediate:'Средний', advanced:'Продвинутый' }
const LEVEL_COLORS = { beginner:'badge-green', intermediate:'badge-blue', advanced:'badge-orange' }

export default function Learning() {
  const [filter, setFilter] = useState({ level:'', category:'' })
  const [selected, setSelected] = useState(null)
  const { showToast } = useStore()

  const courses = useMemo(() => {
    let list = MOCK_COURSES
    if (filter.level) list = list.filter(c => c.level===filter.level)
    if (filter.category) list = list.filter(c => c.category===filter.category)
    return list
  }, [filter])

  const categories = [...new Set(MOCK_COURSES.map(c => c.category))]

  return (
    <AppLayout title="Обучение">
      <div style={{ background:'linear-gradient(135deg,#EFF6FF 0%,var(--orange-pale) 100%)', borderRadius:20, padding:'28px 32px', marginBottom:24, border:'1px solid var(--orange-mid)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20 }}>
          <div style={{ fontSize:48 }}>📚</div>
          <div style={{ flex:1 }}>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, marginBottom:6 }}>Курсы для предпринимателей</h2>
            <p style={{ color:'var(--gray-500)', fontSize:14 }}>Пропускай то, что знаешь — учи то, что нужно. Как Duolingo, только для бизнеса.</p>
          </div>
          <div style={{ display:'flex', gap:20 }}>
            {[['6','курсов'],['45','уроков'],['∞','практики']].map(([v,l])=>(
              <div key={l} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:22, color:'var(--orange)' }}>{v}</div>
                <div style={{ fontSize:12, color:'var(--gray-500)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:'flex', gap:10, marginBottom:24, flexWrap:'wrap' }}>
        <button className={`tag ${!filter.level?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,level:''}))}>Все уровни</button>
        {['beginner','intermediate','advanced'].map(l=>(
          <button key={l} className={`tag ${filter.level===l?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,level:l}))}>{LEVEL_LABELS[l]}</button>
        ))}
        <div style={{ width:1, background:'var(--gray-200)', margin:'0 4px' }}/>
        <button className={`tag ${!filter.category?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,category:''}))}>Все темы</button>
        {categories.map(c=>(
          <button key={c} className={`tag ${filter.category===c?'tag-active':''}`} onClick={()=>setFilter(f=>({...f,category:c}))}>{c}</button>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }}>
        {courses.map((c,i)=>(
          <div key={c.id} className="card animate-fadeUp" style={{ animationDelay:`${i*0.05}s`, cursor:'pointer', transition:'transform 0.2s,box-shadow 0.2s', padding:0, overflow:'hidden' }}
            onClick={()=>setSelected(c)}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='var(--shadow-lg)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
            <div style={{ background:'linear-gradient(135deg,var(--orange-pale),#FFF)', padding:'24px 24px 16px', textAlign:'center', borderBottom:'1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize:48, marginBottom:8 }}>{c.thumbnail}</div>
              <span className={`badge ${LEVEL_COLORS[c.level]}`}>{LEVEL_LABELS[c.level]}</span>
            </div>
            <div style={{ padding:'16px 20px 20px' }}>
              <h3 style={{ fontWeight:700, fontSize:15, marginBottom:6, lineHeight:1.3 }}>{c.title}</h3>
              <p style={{ color:'var(--gray-500)', fontSize:13, marginBottom:12, lineHeight:1.5 }}>{c.description}</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:12, color:'var(--gray-500)' }}>📹 {c.lessons_count} уроков · ⏱ {c.duration}</span>
                <span className="tag">{c.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <Modal open={!!selected} onClose={()=>setSelected(null)} title={selected.title}>
          <div style={{ textAlign:'center', padding:'12px 0 20px' }}>
            <div style={{ fontSize:56, marginBottom:12 }}>{selected.thumbnail}</div>
            <span className={`badge ${LEVEL_COLORS[selected.level]}`}>{LEVEL_LABELS[selected.level]}</span>
          </div>
          <p style={{ color:'var(--gray-500)', marginBottom:20, lineHeight:1.7 }}>{selected.description}</p>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12, marginBottom:24 }}>
            {[['📹',`${selected.lessons_count} уроков`],['⏱',selected.duration],['🌍','РФ + РБ']].map(([icon,val])=>(
              <div key={val} style={{ textAlign:'center', padding:'12px', background:'var(--gray-50)', borderRadius:10 }}>
                <div style={{ fontSize:20, marginBottom:4 }}>{icon}</div>
                <div style={{ fontSize:13, fontWeight:600 }}>{val}</div>
              </div>
            ))}
          </div>
          <h4 style={{ fontWeight:700, marginBottom:12 }}>Уроки курса</h4>
          {Array.from({ length:Math.min(4,selected.lessons_count) },(_,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 12px', borderRadius:8, background:'var(--gray-50)', marginBottom:6 }}>
              <div style={{ width:28, height:28, borderRadius:50, background:i===0?'var(--orange)':'var(--gray-200)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:i===0?'white':'var(--gray-500)', flexShrink:0 }}>{i+1}</div>
              <span style={{ fontSize:14 }}>Урок {i+1} — тема модуля</span>
              {i===0 && <span className="badge badge-orange" style={{ marginLeft:'auto', fontSize:11 }}>Начать</span>}
              {i>0 && <button className="btn btn-ghost btn-sm" style={{ marginLeft:'auto', fontSize:11 }} onClick={()=>showToast('Урок засчитан как пройденный ✓','success')}>Уже знаю</button>}
            </div>
          ))}
          {selected.lessons_count>4 && <div style={{ textAlign:'center', color:'var(--gray-500)', fontSize:13, padding:'8px 0' }}>+ ещё {selected.lessons_count-4} уроков</div>}
          <div style={{ display:'flex', gap:10, marginTop:20 }}>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={()=>{showToast(`Курс "${selected.title}" начат! 🎉`,'success');setSelected(null)}}>Начать курс</button>
            <button className="btn btn-secondary" onClick={()=>setSelected(null)}>Закрыть</button>
          </div>
        </Modal>
      )}
    </AppLayout>
  )
}
