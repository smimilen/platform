import { create } from 'zustand'

let idCounter = 1
const uid = () => `id_${Date.now()}_${idCounter++}`

export const MOCK_COURSES = [
  { id: '1', title: 'Основы предпринимательства', description: 'Базовый курс для начинающих предпринимателей РФ и РБ', level: 'beginner', category: 'Бизнес', thumbnail: '📚', lessons_count: 12, duration: '4 часа' },
  { id: '2', title: 'Финансовая грамотность', description: 'Управление финансами, кэш-флоу, unit-экономика', level: 'beginner', category: 'Финансы', thumbnail: '💰', lessons_count: 8, duration: '3 часа' },
  { id: '3', title: 'Маркетинг и продажи', description: 'Как найти клиентов и выстроить продажи с нуля', level: 'intermediate', category: 'Маркетинг', thumbnail: '📣', lessons_count: 10, duration: '5 часов' },
  { id: '4', title: 'Законодательство для бизнеса', description: '44-ФЗ, 223-ФЗ, закупки РБ — всё что нужно знать', level: 'intermediate', category: 'Право', thumbnail: '⚖️', lessons_count: 6, duration: '2 часа' },
  { id: '5', title: 'Привлечение инвестиций', description: 'Питч-дек, переговоры с инвесторами, оценка', level: 'advanced', category: 'Инвестиции', thumbnail: '🚀', lessons_count: 9, duration: '4 часа' },
  { id: '6', title: 'Экспорт РФ ↔ РБ', description: 'Как вести бизнес между двумя странами', level: 'advanced', category: 'Торговля', thumbnail: '🤝', lessons_count: 7, duration: '3 часа' },
]

export const MOCK_TENDERS = [
  { id: '1', title: 'Разработка портала госуслуг', description: 'Создание веб-портала для предоставления государственных услуг гражданам', budget: 5000000, currency: 'RUB', category: 'IT', country_from: 'RU', country_for: 'both', law_basis: '44-ФЗ', status: 'open', deadline: '2026-06-30', creator_name: 'Минцифры РФ', applications_count: 7 },
  { id: '2', title: 'Поставка промышленного оборудования', description: 'Поставка и монтаж оборудования для производственного цеха', budget: 120000, currency: 'BYR', category: 'Производство', country_from: 'BY', country_for: 'RU', law_basis: 'Закон РБ о госзакупках', status: 'open', deadline: '2026-05-15', creator_name: 'БелАЗ', applications_count: 3 },
  { id: '3', title: 'Маркетинговые услуги для экспансии', description: 'Продвижение бренда на рынках России и Беларуси', budget: 800000, currency: 'RUB', category: 'Маркетинг', country_from: 'RU', country_for: 'BY', law_basis: '223-ФЗ', status: 'open', deadline: '2026-05-30', creator_name: 'Газпром Нефть', applications_count: 12 },
  { id: '4', title: 'Разработка мобильного приложения', description: 'Приложение для системы учёта товаров на складе', budget: 2500000, currency: 'RUB', category: 'IT', country_from: 'RU', country_for: 'both', law_basis: '223-ФЗ', status: 'open', deadline: '2026-07-01', creator_name: 'Wildberries', applications_count: 18 },
  { id: '5', title: 'Консалтинг по цифровой трансформации', description: 'Аудит и стратегия цифровизации производства', budget: 45000, currency: 'BYR', category: 'Консалтинг', country_from: 'BY', country_for: 'both', law_basis: 'Закон РБ о госзакупках', status: 'open', deadline: '2026-06-15', creator_name: 'МТС Беларусь', applications_count: 5 },
  { id: '6', title: 'Строительство логистического центра', description: 'Проектирование и строительство склада класса А', budget: 15000000, currency: 'RUB', category: 'Строительство', country_from: 'RU', country_for: 'both', law_basis: '44-ФЗ', status: 'open', deadline: '2026-08-01', creator_name: 'Минтранс РФ', applications_count: 4 },
]

export const MOCK_NETWORKS = [
  { id: '1', name: 'FinTech РФ+РБ', description: 'Сообщество финансовых технологий двух стран', type: 'industry', country_scope: 'both', members_count: 234 },
  { id: '2', name: 'Стартапы Беларуси', description: 'Белорусское стартап-сообщество', type: 'country', country_scope: 'BY', members_count: 89 },
  { id: '3', name: 'GovTech', description: 'Технологии для государственного сектора', type: 'industry', country_scope: 'both', members_count: 156 },
  { id: '4', name: 'Экспортёры РФ↔РБ', description: 'Компании на обоих рынках', type: 'interest', country_scope: 'both', members_count: 312 },
  { id: '5', name: 'AgriTech', description: 'Агро-технологии и продовольствие', type: 'industry', country_scope: 'both', members_count: 67 },
  { id: '6', name: 'IT Россия', description: 'Российское IT-сообщество', type: 'country', country_scope: 'RU', members_count: 891 },
]

export const TEST_QUESTIONS = [
  { id: 1, text: 'Что такое MVP?', type: 'single', options: [{ id: 'a', text: 'Минимально жизнеспособный продукт для проверки гипотезы', is_correct: true }, { id: 'b', text: 'Самый дорогой продукт', is_correct: false }, { id: 'c', text: 'Маркетинговая стратегия', is_correct: false }, { id: 'd', text: 'Тип юридического лица', is_correct: false }] },
  { id: 2, text: 'Что такое unit-экономика?', type: 'single', options: [{ id: 'a', text: 'Экономика одной транзакции или клиента', is_correct: true }, { id: 'b', text: 'Государственный бухгалтерский учёт', is_correct: false }, { id: 'c', text: 'Банковский кредит', is_correct: false }, { id: 'd', text: 'Налоговая система', is_correct: false }] },
  { id: 3, text: 'Что такое кэш-флоу (Cash Flow)?', type: 'single', options: [{ id: 'a', text: 'Движение денежных средств в компании', is_correct: true }, { id: 'b', text: 'Иностранная валюта', is_correct: false }, { id: 'c', text: 'Кредитная история', is_correct: false }, { id: 'd', text: 'Финансовый план', is_correct: false }] },
  { id: 4, text: 'Что такое CAC?', type: 'single', options: [{ id: 'a', text: 'Стоимость привлечения одного клиента', is_correct: true }, { id: 'b', text: 'Ежемесячный доход', is_correct: false }, { id: 'c', text: 'Налог на прибыль', is_correct: false }, { id: 'd', text: 'Тип договора', is_correct: false }] },
  { id: 5, text: 'Документ для привлечения инвестиций?', type: 'single', options: [{ id: 'a', text: 'Питч-дек (Pitch Deck)', is_correct: true }, { id: 'b', text: 'Трудовой договор', is_correct: false }, { id: 'c', text: 'Устав компании', is_correct: false }, { id: 'd', text: 'Декларация', is_correct: false }] },
  { id: 6, text: 'У вас есть бизнес-идея?', type: 'idea', options: [{ id: 'yes', text: 'Да, есть конкретная идея' }, { id: 'partial', text: 'Есть направление' }, { id: 'no', text: 'Нет, ещё ищу' }] },
  { id: 7, text: 'На какой стадии ваша идея?', type: 'stage', options: [{ id: 'thought', text: 'Просто мысль' }, { id: 'concept', text: 'Есть концепция' }, { id: 'prototype', text: 'Есть прототип/MVP' }, { id: 'product', text: 'Работающий продукт' }] },
]

const load = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } }
const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)) } catch {} }

export const useStore = create((set, get) => ({
  user: load('user', null),
  toast: null,

  showToast: (message, type = 'info') => {
    set({ toast: { message, type, id: Date.now() } })
    setTimeout(() => set({ toast: null }), 3200)
  },

  logout: () => { localStorage.removeItem('user'); set({ user: null }) },

  login: (email, password) => {
    const users = load('users', [])
    const user = users.find(u => u.email === email)
    if (!user) throw new Error('Пользователь не найден')
    if (user.password !== password) throw new Error('Неверный пароль')
    const { password: _, ...safe } = user
    save('user', safe); set({ user: safe }); return safe
  },

  register: ({ email, password, firstName, lastName, country, userType }) => {
    const users = load('users', [])
    if (users.find(u => u.email === email)) throw new Error('Email уже зарегистрирован')
    const newUser = { id: uid(), email, password, country, user_type: userType || 'individual', role: 'user', profile: { first_name: firstName, last_name: lastName, track: null, test_score: null, expertise: [], goals: [] } }
    users.push(newUser)
    save('users', users)
    const { password: _, ...safe } = newUser
    save('user', safe); set({ user: safe }); return safe
  },

  saveTestResult: (score, track) => {
    const user = get().user; if (!user) return
    const updated = { ...user, profile: { ...user.profile, track, test_score: score } }
    save('user', updated)
    const users = load('users', []); const idx = users.findIndex(u => u.id === user.id)
    if (idx !== -1) { users[idx] = { ...users[idx], profile: updated.profile }; save('users', users) }
    set({ user: updated })
  },

  updateTrack: (track) => {
    const user = get().user; if (!user) return
    const updated = { ...user, profile: { ...user.profile, track } }
    save('user', updated)
    const users = load('users', []); const idx = users.findIndex(u => u.id === user.id)
    if (idx !== -1) { users[idx] = { ...users[idx], profile: updated.profile }; save('users', users) }
    set({ user: updated })
  },

  getTenders: () => load('tenders', MOCK_TENDERS),
  addTender: (tender) => {
    const list = load('tenders', MOCK_TENDERS)
    const t = { ...tender, id: uid(), applications_count: 0, status: 'open', created_at: new Date().toISOString() }
    list.unshift(t); save('tenders', list); return t
  },
  applyTender: (id) => {
    const list = load('tenders', MOCK_TENDERS)
    const idx = list.findIndex(t => t.id === id)
    if (idx !== -1) { list[idx] = { ...list[idx], applications_count: (list[idx].applications_count || 0) + 1 }; save('tenders', list) }
  },

  getNetworks: () => load('networks', MOCK_NETWORKS),
  addNetwork: (network) => {
    const list = load('networks', MOCK_NETWORKS)
    const n = { ...network, id: uid(), members_count: 1, created_at: new Date().toISOString() }
    list.unshift(n); save('networks', list); return n
  },

  getProjects: (userId) => load('projects', []).filter(p => p.owner_id === userId),
  addProject: (project, userId) => {
    const all = load('projects', [])
    const p = { ...project, id: uid(), owner_id: userId, created_at: new Date().toISOString() }
    all.push(p); save('projects', all); return p
  },

  getUsers: () => {
    const current = get().user
    return load('users', []).filter(u => u.id !== current?.id).map(({ password, ...u }) => u)
  },
}))
