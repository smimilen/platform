import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'

function AuthLayout({ children, title, subtitle }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--gray-50)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:440 }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:8 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:'var(--orange)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontWeight:700, fontSize:16, color:'white' }}>РБ</div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:18 }}>Платформа</span>
          </Link>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:700, marginBottom:6 }}>{title}</h1>
          {subtitle && <p style={{ color:'var(--gray-500)', fontSize:14 }}>{subtitle}</p>}
        </div>
        <div className="card" style={{ padding:32 }}>{children}</div>
      </div>
    </div>
  )
}

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useStore()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault(); setLoading(true); setError('')
    try {
      const user = login(email, password)
      navigate(user?.profile?.track ? '/dashboard' : '/onboarding')
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <AuthLayout title="Добро пожаловать" subtitle="Войдите в свой аккаунт">
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom:16 }}>
          <label className="label">Email</label>
          <input className="input" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom:20 }}>
          <label className="label">Пароль</label>
          <input className="input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div style={{ color:'var(--red)', fontSize:13, marginBottom:12, padding:'10px 12px', background:'#fee2e2', borderRadius:8 }}>{error}</div>}
        <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', padding:12 }} disabled={loading}>
          {loading ? 'Вход...' : 'Войти'}
        </button>
      </form>
      <div className="divider" />
      <p style={{ textAlign:'center', fontSize:14, color:'var(--gray-500)' }}>
        Нет аккаунта? <Link to="/register" style={{ color:'var(--orange)', fontWeight:600 }}>Зарегистрироваться</Link>
      </p>
    </AuthLayout>
  )
}

export function Register() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', password:'', country:'', userType:'individual' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useStore()
  const navigate = useNavigate()
  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const handleSubmit = (e) => {
    e.preventDefault(); setLoading(true); setError('')
    try { register(form); navigate('/onboarding') }
    catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <AuthLayout title="Создать аккаунт" subtitle={step===1 ? 'Шаг 1 из 2 — выберите профиль' : 'Шаг 2 из 2 — данные для входа'}>
      {step === 1 ? (
        <div>
          <div style={{ marginBottom:20 }}>
            <p style={{ fontWeight:600, marginBottom:12 }}>Тип аккаунта</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {[['individual','👤','Физлицо'],['legal_entity','🏢','Организация']].map(([v,icon,label])=>(
                <button key={v} type="button" onClick={()=>set('userType',v)} style={{ padding:'16px', borderRadius:12, border:`2px solid ${form.userType===v?'var(--orange)':'var(--gray-300)'}`, background:form.userType===v?'var(--orange-pale)':'white', cursor:'pointer', textAlign:'center', transition:'all 0.15s' }}>
                  <div style={{ fontSize:28, marginBottom:4 }}>{icon}</div>
                  <div style={{ fontWeight:600, fontSize:14, color:form.userType===v?'var(--orange)':'var(--black)' }}>{label}</div>
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom:20 }}>
            <p style={{ fontWeight:600, marginBottom:12 }}>Страна</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {[['RU','🇷🇺','Россия'],['BY','🇧🇾','Беларусь']].map(([v,flag,label])=>(
                <button key={v} type="button" onClick={()=>set('country',v)} style={{ padding:'16px', borderRadius:12, border:`2px solid ${form.country===v?'var(--orange)':'var(--gray-300)'}`, background:form.country===v?'var(--orange-pale)':'white', cursor:'pointer', textAlign:'center', transition:'all 0.15s' }}>
                  <div style={{ fontSize:28, marginBottom:4 }}>{flag}</div>
                  <div style={{ fontWeight:600, fontSize:14, color:form.country===v?'var(--orange)':'var(--black)' }}>{label}</div>
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', padding:12 }} onClick={()=>setStep(2)} disabled={!form.country}>Далее →</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="grid-2" style={{ marginBottom:16 }}>
            <div><label className="label">Имя</label><input className="input" placeholder="Иван" value={form.firstName} onChange={e=>set('firstName',e.target.value)} required /></div>
            <div><label className="label">Фамилия</label><input className="input" placeholder="Иванов" value={form.lastName} onChange={e=>set('lastName',e.target.value)} required /></div>
          </div>
          <div style={{ marginBottom:16 }}><label className="label">Email</label><input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={e=>set('email',e.target.value)} required /></div>
          <div style={{ marginBottom:20 }}><label className="label">Пароль</label><input className="input" type="password" placeholder="Минимум 6 символов" value={form.password} onChange={e=>set('password',e.target.value)} required minLength={6} /></div>
          {error && <div style={{ color:'var(--red)', fontSize:13, marginBottom:12, padding:'10px 12px', background:'#fee2e2', borderRadius:8 }}>{error}</div>}
          <div style={{ display:'flex', gap:10 }}>
            <button type="button" className="btn btn-secondary" onClick={()=>setStep(1)}>← Назад</button>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} disabled={loading}>{loading?'Создание...':'Создать аккаунт'}</button>
          </div>
        </form>
      )}
      <div className="divider" />
      <p style={{ textAlign:'center', fontSize:14, color:'var(--gray-500)' }}>
        Уже есть аккаунт? <Link to="/login" style={{ color:'var(--orange)', fontWeight:600 }}>Войти</Link>
      </p>
    </AuthLayout>
  )
}

export default Login
