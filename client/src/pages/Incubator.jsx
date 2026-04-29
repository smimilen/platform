import React, { useState } from 'react'
import { AppLayout, Modal } from '../components/Layout'
import { useStore } from '../store'
import { api } from '../store'

const IDEAS = [
  { id: 1, icon: '🌾', title: 'AgriTech платформа', desc: 'Цифровизация сельского хозяйства РБ — маркетплейс для фермеров', industry: 'AgriTech', market: 'РФ+РБ', potential: 'Высокий' },
  { id: 2, icon: '⚕️', title: 'MedTech сервис', desc: 'Телемедицина и дистанционная диагностика для регионов', industry: 'MedTech', market: 'РФ', potential: 'Очень высокий' },
  { id: 3, icon: '🏗️', title: 'PropTech решение', desc: 'Цифровая платформа для строительства и недвижимости', industry: 'PropTech', market: 'РФ+РБ', potential: 'Средний' },
  { id: 4, icon: '🚚', title: 'LogTech стартап', desc: 'Оптимизация логистики между РФ и РБ с AI-маршрутизацией', industry: 'LogTech', market: 'РФ+РБ', potential: 'Высокий' },
  { id: 5, icon: '🎓', title: 'EdTech платформа', desc: 'Профессиональное онлайн-образование для СНГ', industry: 'EdTech', market: 'РФ+РБ', potential: 'Высокий' },
  { id: 6, icon: '💳', title: 'FinTech сервис', desc: 'Кросс-граничные платежи между РФ и РБ для бизнеса', industry: 'FinTech', market: 'РФ+РБ', potential: 'Очень высокий' },
]

const BMC_BLOCKS = [
  { key: 'partners', label: 'Ключевые партнёры', placeholder: 'Кто ваши ключевые партнёры?' },
  { key: 'activities', label: 'Ключевые активности', placeholder: 'Что вы делаете лучше всего?' },
  { key: 'value', label: 'Ценностное предложение', placeholder: 'Какую проблему вы решаете?' },
  { key: 'relations', label: 'Отношения с клиентами', placeholder: 'Как вы взаимодействуете с клиентами?' },
  { key: 'segments', label: 'Сегменты клиентов', placeholder: 'Кто ваши клиенты?' },
  { key: 'resources', label: 'Ключевые ресурсы', placeholder: 'Что вам нужно для работы?' },
  { key: 'channels', label: 'Каналы', placeholder: 'Как вы доставляете ценность?' },
  { key: 'costs', label: 'Структура затрат', placeholder: 'Каковы ваши расходы?' },
  { key: 'revenue', label: 'Потоки дохода', placeholder: 'Как вы зарабатываете?' },
]

export default function Incubator() {
  const [bmc, setBmc] = useState({})
  const [bmcOpen, setBmcOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const { showToast } = useStore()

  const POTENTIAL_COLOR = { 'Высокий': 'badge-blue', 'Очень высокий': 'badge-orange', 'Средний': 'badge-green' }

  return (
    <AppLayout title="Инкубатор">
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #F0FFF4 0%, #ECFDF5 100%)',
        borderRadius: 20, padding: '28px 32px', marginBottom: 24,
        border: '1px solid #A7F3D0',
        display: 'flex', gap: 24, alignItems: 'center',
      }}>
        <div style={{ fontSize: 56 }}>💡</div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            Найди свою идею
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: 14, lineHeight: 1.6 }}>
            Мы подобрали перспективные направления для рынков РФ и РБ. Изучи идеи, заполни Business Model Canvas и переходи в акселератор.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setBmcOpen(true)}>
          Заполнить BMC →
        </button>
      </div>

      {/* Process steps */}
      <div className="grid-3" style={{ marginBottom: 28, gap: 14 }}>
        {[
          { step: '01', title: 'Выбери идею', desc: 'Изучи перспективные направления' },
          { step: '02', title: 'Заполни BMC', desc: 'Опиши бизнес-модель по канвасу' },
          { step: '03', title: 'Переходи в акселератор', desc: 'Развивай идею с экспертами' },
        ].map(s => (
          <div key={s.step} style={{ display: 'flex', gap: 14, padding: '16px', background: 'var(--white)', borderRadius: 14, border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--orange)', opacity: 0.3, lineHeight: 1 }}>{s.step}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Ideas */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontWeight: 700, fontSize: 18 }}>Перспективные идеи</h3>
        <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>Подобраны для рынков РФ и РБ</span>
      </div>

      <div className="grid-3" style={{ gap: 16 }}>
        {IDEAS.map((idea, i) => (
          <div key={idea.id} className="card animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, cursor: 'pointer', transition: 'all 0.2s' }}
            onClick={() => setSelected(idea)}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <span style={{ fontSize: 36 }}>{idea.icon}</span>
              <span className={`badge ${POTENTIAL_COLOR[idea.potential]}`}>{idea.potential}</span>
            </div>
            <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{idea.title}</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: 13, lineHeight: 1.5, marginBottom: 14 }}>{idea.desc}</p>
            <div style={{ display: 'flex', gap: 6 }}>
              <span className="tag">{idea.industry}</span>
              <span className="tag">{idea.market}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Idea Detail Modal */}
      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title={selected.title}>
          <div style={{ textAlign: 'center', padding: '8px 0 16px' }}>
            <div style={{ fontSize: 56, marginBottom: 8 }}>{selected.icon}</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <span className="tag">{selected.industry}</span>
              <span className="tag">{selected.market}</span>
              <span className={`badge ${POTENTIAL_COLOR[selected.potential]}`}>Потенциал: {selected.potential}</span>
            </div>
          </div>
          <p style={{ color: 'var(--gray-500)', marginBottom: 20, lineHeight: 1.7 }}>{selected.desc}</p>
          <div style={{ background: 'var(--orange-pale)', borderRadius: 12, padding: '16px', marginBottom: 20 }}>
            <div style={{ fontWeight: 700, color: 'var(--orange)', marginBottom: 6 }}>💡 Почему это перспективно?</div>
            <div style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.6 }}>
              Рынки РФ и РБ активно развиваются в этом направлении. Единая экономическая зона создаёт возможности для масштабирования сразу в двух странах.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => {
              setSelected(null)
              showToast(`Идея "${selected.title}" выбрана! Заполни BMC.`, 'success')
              setTimeout(() => setBmcOpen(true), 500)
            }}>
              Взять эту идею →
            </button>
            <button className="btn btn-secondary" onClick={() => setSelected(null)}>Закрыть</button>
          </div>
        </Modal>
      )}

      {/* BMC Modal */}
      <Modal open={bmcOpen} onClose={() => setBmcOpen(false)} title="Business Model Canvas">
        <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 20 }}>
          Заполните ключевые блоки бизнес-модели. Это поможет структурировать вашу идею.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {BMC_BLOCKS.map(block => (
            <div key={block.key}>
              <label className="label">{block.label}</label>
              <textarea className="input" rows={2} placeholder={block.placeholder}
                value={bmc[block.key] || ''} onChange={e => setBmc(b => ({ ...b, [block.key]: e.target.value }))}
                style={{ resize: 'vertical' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => {
            setBmcOpen(false)
            showToast('BMC сохранён! Теперь создайте проект в акселераторе.', 'success')
          }}>
            Сохранить BMC
          </button>
          <button className="btn btn-secondary" onClick={() => setBmcOpen(false)}>Закрыть</button>
        </div>
      </Modal>
    </AppLayout>
  )
}
