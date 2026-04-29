import React, { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../store'

const navItems = [
  { to: '/dashboard', icon: '⊞', label: 'Дашборд' },
  { to: '/learning', icon: '📚', label: 'Обучение' },
  { to: '/incubator', icon: '💡', label: 'Инкубатор' },
  { to: '/accelerator', icon: '🚀', label: 'Акселератор' },
  { to: '/tenders', icon: '📋', label: 'Тендеры' },
  { to: '/network', icon: '🤝', label: 'Сетка' },
]

export function Sidebar() {
  const { user, logout } = useStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const initials = user?.profile
    ? `${user.profile.first_name?.[0] || ''}${user.profile.last_name?.[0] || ''}`.toUpperCase()
    : user?.email?.[0]?.toUpperCase() || 'U'

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--orange)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 14, color: 'white'
          }}>РБ</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, lineHeight: 1.2 }}>Платформа</div>
            <div style={{ fontSize: 11, color: 'var(--gray-500)', fontWeight: 500 }}>РФ + РБ</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 10px', flex: 1 }}>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 12px', borderRadius: 10, marginBottom: 2,
            fontSize: 14, fontWeight: 600,
            background: isActive ? 'var(--orange-pale)' : 'transparent',
            color: isActive ? 'var(--orange)' : 'var(--gray-700)',
            transition: 'all 0.15s',
          })}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: '16px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div className="avatar avatar-sm" style={{ minWidth: 32 }}>{initials}</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--black)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.profile?.first_name ? `${user.profile.first_name} ${user.profile.last_name}` : user?.email}
            </div>
            <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>
              {user?.country === 'RU' ? '🇷🇺 Россия' : '🇧🇾 Беларусь'}
            </div>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>
          Выйти
        </button>
      </div>
    </aside>
  )
}

export function Topbar({ title, children }) {
  const { user } = useStore()
  return (
    <header className="topbar">
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--black)' }}>{title}</h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {children}
        <div style={{ fontSize: 13, color: 'var(--gray-500)', fontWeight: 500 }}>
          {user?.country === 'RU' ? '🇷🇺 РФ' : '🇧🇾 РБ'}
        </div>
      </div>
    </header>
  )
}

export function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  const icons = { success: '✅', error: '❌', info: '🔔' }
  return (
    <div className="toast-container">
      <div className={`toast ${toast.type}`}>
        <span>{icons[toast.type]}</span>
        <span>{toast.message}</span>
      </div>
    </div>
  )
}

export function AppLayout({ title, children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Topbar title={title} />
        <main className="page-content animate-fadeUp">
          {children}
        </main>
      </div>
      <Toast />
    </div>
  )
}

export function StatCard({ label, value, change, accent, icon, color }) {
  return (
    <div className={`stat-card ${accent ? 'accent' : ''}`} style={color ? { background: color } : {}}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div className="stat-label">{label}</div>
        {icon && <span style={{ fontSize: 20 }}>{icon}</span>}
      </div>
      <div className="stat-value">{value}</div>
      {change && (
        <div className="stat-change" style={{ color: accent ? 'rgba(255,255,255,0.9)' : (change > 0 ? 'var(--green)' : 'var(--red)') }}>
          {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
        </div>
      )}
    </div>
  )
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }} onClick={onClose}>
      <div className="card animate-fadeUp" style={{ maxWidth: 560, width: '100%', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>{title}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, desc, action }) {
  return (
    <div className="empty-state">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      {desc && <p style={{ marginBottom: 20 }}>{desc}</p>}
      {action}
    </div>
  )
}

export function Loader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
      <div className="spinner" style={{ width: 36, height: 36 }} />
    </div>
  )
}
