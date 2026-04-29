import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 48px', borderBottom: '1px solid rgba(0,0,0,0.06)',
        position: 'sticky', top: 0, background: 'white', zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'var(--orange)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'white'
          }}>РБ</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>Платформа</span>
          <span style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 500, marginLeft: 4 }}>РФ + РБ</span>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/login" className="btn btn-ghost">Войти</Link>
          <Link to="/register" className="btn btn-primary">Начать</Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{ padding: '80px 48px 64px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div className="animate-fadeUp">
            <div className="badge badge-orange" style={{ marginBottom: 20, fontSize: 13, padding: '6px 14px' }}>
              🇷🇺 Россия + 🇧🇾 Беларусь
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 700,
              lineHeight: 1.15, color: 'var(--black)', marginBottom: 20,
            }}>
              Единая экосистема<br />
              <span style={{ color: 'var(--orange)' }}>для предпринимателей</span>
            </h1>
            <p style={{ fontSize: 18, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Обучение, инкубатор, акселератор, тендерная площадка и профессиональный нетворкинг — всё в одном месте для РФ и РБ.
            </p>
            <div style={{ display: 'flex', gap: 14 }}>
              <Link to="/register" className="btn btn-primary btn-lg">
                Начать бесплатно →
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Войти
              </Link>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
              {[['2 400+', 'участников'], ['340', 'тендеров'], ['6', 'курсов']].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--orange)' }}>{v}</div>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--orange-pale) 0%, #fff 100%)',
              borderRadius: 24, padding: 32, border: '1px solid var(--orange-mid)',
            }}>
              {/* Mini dashboard card */}
              <div className="card" style={{ marginBottom: 12, padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>Активные тендеры</span>
                  <span className="badge badge-green">+12 сегодня</span>
                </div>
                {['Разработка портала РФ — 5 млн ₽', 'Поставка оборудования РБ — 120к Br', 'Маркетинг РФ→РБ — 800к ₽'].map((t, i) => (
                  <div key={i} style={{
                    padding: '10px 12px', borderRadius: 8, background: 'var(--gray-50)',
                    marginBottom: 6, fontSize: 13, display: 'flex', justifyContent: 'space-between'
                  }}>
                    <span>{t}</span>
                    <span style={{ color: 'var(--orange)', fontWeight: 600 }}>→</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="stat-card accent" style={{ padding: 16 }}>
                  <div className="stat-label">Курсов</div>
                  <div className="stat-value" style={{ fontSize: 24 }}>6</div>
                </div>
                <div className="stat-card" style={{ padding: 16 }}>
                  <div className="stat-label">Сетки</div>
                  <div className="stat-value" style={{ fontSize: 24 }}>5</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '64px 48px', background: 'var(--gray-50)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 12 }}>
              Всё что нужно предпринимателю
            </h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 16 }}>Шесть модулей в одной платформе</p>
          </div>
          <div className="grid-3" style={{ gap: 20 }}>
            {[
              { icon: '📚', title: 'Обучение', desc: 'Видеокурсы с механикой Duolingo — пропускай то что знаешь, учи что нужно', color: '#EFF6FF' },
              { icon: '💡', title: 'Инкубатор', desc: 'Помогаем найти идею, формируем команду, даём менторов', color: '#F0FFF4' },
              { icon: '🚀', title: 'Акселератор', desc: 'Дерево представлений проекта, трекинг метрик, экспертиза', color: '#FFF0E8' },
              { icon: '📋', title: 'Тендеры', desc: 'Площадка для тендеров между государством и бизнесом РФ и РБ', color: '#FFF5F5' },
              { icon: '🤝', title: 'Сетка', desc: 'Профессиональный нетворкинг, сообщества по отрасли и интересам', color: '#F5F0FF' },
              { icon: '🔒', title: 'Безопасность', desc: 'Верификация юрлиц, 44-ФЗ / 223-ФЗ, законодательство РБ', color: '#F0F9FF' },
            ].map(f => (
              <div key={f.title} className="card" style={{ background: f.color, border: 'none' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section style={{ padding: '64px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {[
            { flag: '🇷🇺', name: 'Россия', desc: 'Тендеры по 44-ФЗ и 223-ФЗ. Авторизация через Яндекс ID, ВКонтакте. Расчёты в рублях ₽.', accent: '#1565C0' },
            { flag: '🇧🇾', name: 'Беларусь', desc: 'Тендеры по закону о госзакупках РБ. Авторизация через МТС ID. Расчёты в белорусских рублях Br.', accent: '#2E7D32' },
          ].map(c => (
            <div key={c.name} className="card" style={{ padding: 32, borderLeft: `4px solid ${c.accent}` }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{c.flag}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 10 }}>{c.name}</h3>
              <p style={{ color: 'var(--gray-500)', lineHeight: 1.7 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 48px', background: 'var(--black)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'white', marginBottom: 16 }}>
            Готовы начать?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, marginBottom: 32 }}>
            Зарегистрируйтесь бесплатно и пройдите тест знаний
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Регистрация — бесплатно →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 48px', borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 700, fontSize: 14 }}>Платформа РФ + РБ</span>
        <span style={{ color: 'var(--gray-500)', fontSize: 13 }}>© 2026 Все права защищены</span>
      </footer>
    </div>
  )
}
