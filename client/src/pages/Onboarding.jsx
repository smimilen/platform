import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore, TEST_QUESTIONS } from '../store'

const TRACK_INFO = {
  learning:     { icon:'📚', label:'Обучение',     color:'#3B82F6', desc:'Начните с базовых курсов и освойте основы предпринимательства' },
  incubator:    { icon:'💡', label:'Инкубатор',    color:'#22C55E', desc:'У вас есть знания — поможем найти и оформить идею' },
  accelerator:  { icon:'🚀', label:'Акселератор',  color:'var(--orange)', desc:'Отличный старт! Развивайте идею с экспертами' },
}

export default function Onboarding() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const { saveTestResult } = useStore()
  const navigate = useNavigate()

  const answer = (questionId, answerId) => {
    setAnswers(a => ({ ...a, [questionId]: answerId }))
    setTimeout(() => { if (current < TEST_QUESTIONS.length - 1) setCurrent(c => c + 1) }, 280)
  }

  const submit = () => {
    let correct = 0, total = 0, hasIdea = false
    TEST_QUESTIONS.forEach(q => {
      const ans = answers[q.id]
      if (q.type === 'single') { total++; const opt = q.options.find(o => o.id === ans); if (opt?.is_correct) correct++ }
      if (q.type === 'idea') hasIdea = ans === 'yes' || ans === 'partial'
    })
    const score = total > 0 ? Math.round((correct / total) * 100) : 0
    let track = 'learning'
    if (score >= 70 && hasIdea) track = 'accelerator'
    else if (score >= 30 || hasIdea) track = 'incubator'
    saveTestResult(score, track)
    setResult({ score, track, correct, total })
  }

  if (result) {
    const track = TRACK_INFO[result.track]
    return (
      <div style={{ minHeight:'100vh', background:'var(--gray-50)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
        <div className="card animate-fadeUp" style={{ maxWidth:520, width:'100%', textAlign:'center', padding:40 }}>
          <div style={{ fontSize:64, marginBottom:16 }}>{track.icon}</div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:700, marginBottom:8 }}>Ваш результат</h2>
          <div style={{ width:120, height:120, borderRadius:'50%', background:`conic-gradient(${track.color} ${result.score*3.6}deg, var(--gray-100) 0deg)`, margin:'20px auto', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'inset 0 0 0 12px white' }}>
            <div><div style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:700 }}>{result.score}%</div><div style={{ fontSize:11, color:'var(--gray-500)' }}>верно</div></div>
          </div>
          <div style={{ background:track.color+'15', borderRadius:12, padding:'16px 20px', marginBottom:20, border:`1px solid ${track.color}30` }}>
            <div style={{ fontWeight:700, color:track.color, fontSize:18, marginBottom:4 }}>{track.label}</div>
            <div style={{ color:'var(--gray-500)', fontSize:14 }}>{track.desc}</div>
          </div>
          <p style={{ color:'var(--gray-500)', fontSize:14, marginBottom:24 }}>Правильных ответов: {result.correct} из {result.total}. Трек можно изменить в настройках.</p>
          <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', padding:14 }} onClick={() => navigate('/dashboard')}>Перейти на дашборд →</button>
        </div>
      </div>
    )
  }

  const q = TEST_QUESTIONS[current]
  const progress = ((current + 1) / TEST_QUESTIONS.length) * 100

  return (
    <div style={{ minHeight:'100vh', background:'var(--gray-50)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:560 }}>
        <div style={{ textAlign:'center', marginBottom:20 }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:14, fontWeight:700, color:'var(--orange)', marginBottom:4 }}>Тест знаний</div>
          <p style={{ color:'var(--gray-500)', fontSize:13 }}>Вопрос {current+1} из {TEST_QUESTIONS.length}</p>
        </div>
        <div style={{ height:6, background:'var(--gray-200)', borderRadius:99, marginBottom:24, overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${progress}%`, background:'var(--orange)', borderRadius:99, transition:'width 0.4s ease' }} />
        </div>
        <div className="card animate-fadeUp" key={current} style={{ padding:32 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:700, marginBottom:24, lineHeight:1.4 }}>{q.text}</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {q.options.map(opt => (
              <button key={opt.id} onClick={() => answer(q.id, opt.id)} style={{ padding:'14px 18px', borderRadius:10, textAlign:'left', border:`2px solid ${answers[q.id]===opt.id?'var(--orange)':'var(--gray-200)'}`, background:answers[q.id]===opt.id?'var(--orange-pale)':'white', color:answers[q.id]===opt.id?'var(--orange)':'var(--black)', fontWeight:answers[q.id]===opt.id?600:400, fontSize:14, cursor:'pointer', transition:'all 0.15s' }}>
                {opt.text}
              </button>
            ))}
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:24 }}>
            <button className="btn btn-ghost btn-sm" onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0}>← Назад</button>
            {current < TEST_QUESTIONS.length-1
              ? <button className="btn btn-primary btn-sm" onClick={()=>setCurrent(c=>c+1)}>Далее →</button>
              : <button className="btn btn-primary" onClick={submit}>Завершить тест</button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
