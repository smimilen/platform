const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'platform-secret-key-2026';

app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'], credentials: true }));
app.use(express.json());

// ─── In-memory DB ────────────────────────────────────────────────────────────
const db = {
  users: [],
  profiles: [],
  organizations: [],
  courses: [
    { id: '1', title: 'Основы предпринимательства', description: 'Базовый курс для начинающих предпринимателей РФ и РБ', level: 'beginner', category: 'Бизнес', thumbnail: '📚', lessons_count: 12, duration: '4 часа', country_access: ['RU', 'BY'], published: true },
    { id: '2', title: 'Финансовая грамотность', description: 'Управление финансами, кэш-флоу, unit-экономика', level: 'beginner', category: 'Финансы', thumbnail: '💰', lessons_count: 8, duration: '3 часа', country_access: ['RU', 'BY'], published: true },
    { id: '3', title: 'Маркетинг и продажи', description: 'Как найти клиентов и выстроить продажи', level: 'intermediate', category: 'Маркетинг', thumbnail: '📣', lessons_count: 10, duration: '5 часов', country_access: ['RU', 'BY'], published: true },
    { id: '4', title: 'Законодательство для бизнеса', description: '44-ФЗ, 223-ФЗ, закупки РБ — всё что нужно знать', level: 'intermediate', category: 'Право', thumbnail: '⚖️', lessons_count: 6, duration: '2 часа', country_access: ['RU', 'BY'], published: true },
    { id: '5', title: 'Привлечение инвестиций', description: 'Питч-дек, переговоры с инвесторами, оценка', level: 'advanced', category: 'Инвестиции', thumbnail: '🚀', lessons_count: 9, duration: '4 часа', country_access: ['RU', 'BY'], published: true },
    { id: '6', title: 'Экспорт РФ ↔ РБ', description: 'Как вести бизнес между двумя странами', level: 'advanced', category: 'Торговля', thumbnail: '🤝', lessons_count: 7, duration: '3 часа', country_access: ['RU', 'BY'], published: true },
  ],
  tenders: [
    { id: '1', title: 'Разработка портала госуслуг', description: 'Создание веб-портала для предоставления государственных услуг гражданам', budget: 5000000, currency: 'RUB', category: 'IT', country_from: 'RU', country_for: 'both', law_basis: '44-ФЗ', status: 'open', deadline: '2026-06-30', creator_name: 'Министерство цифрового развития РФ', applications_count: 7, created_at: '2026-04-01' },
    { id: '2', title: 'Поставка промышленного оборудования', description: 'Поставка и монтаж оборудования для производственного цеха', budget: 120000, currency: 'BYR', category: 'Производство', country_from: 'BY', country_for: 'RU', law_basis: 'Закон РБ о госзакупках', status: 'open', deadline: '2026-05-15', creator_name: 'БелАЗ', applications_count: 3, created_at: '2026-04-05' },
    { id: '3', title: 'Маркетинговые услуги для экспансии', description: 'Продвижение бренда на рынках России и Беларуси', budget: 800000, currency: 'RUB', category: 'Маркетинг', country_from: 'RU', country_for: 'BY', law_basis: '223-ФЗ', status: 'open', deadline: '2026-05-30', creator_name: 'Газпром Нефть', applications_count: 12, created_at: '2026-04-08' },
    { id: '4', title: 'Разработка мобильного приложения', description: 'Мобильное приложение для системы учёта товаров на складе', budget: 2500000, currency: 'RUB', category: 'IT', country_from: 'RU', country_for: 'both', law_basis: '223-ФЗ', status: 'open', deadline: '2026-07-01', creator_name: 'Wildberries', applications_count: 18, created_at: '2026-04-10' },
    { id: '5', title: 'Консалтинг по цифровой трансформации', description: 'Аудит и разработка стратегии цифровизации производства', budget: 45000, currency: 'BYR', category: 'Консалтинг', country_from: 'BY', country_for: 'both', law_basis: 'Закон РБ о госзакупках', status: 'open', deadline: '2026-06-15', creator_name: 'МТС Беларусь', applications_count: 5, created_at: '2026-04-12' },
  ],
  networks: [
    { id: '1', name: 'FinTech РФ+РБ', description: 'Сообщество финансовых технологий', type: 'industry', country_scope: 'both', members_count: 234, is_private: false, created_at: '2026-01-15' },
    { id: '2', name: 'Стартапы Беларуси', description: 'Белорусское стартап-сообщество', type: 'country', country_scope: 'BY', members_count: 89, is_private: false, created_at: '2026-02-01' },
    { id: '3', name: 'GovTech', description: 'Технологии для государственного сектора', type: 'industry', country_scope: 'both', members_count: 156, is_private: false, created_at: '2026-02-20' },
    { id: '4', name: 'Экспортёры', description: 'Компании, работающие на рынках РФ и РБ', type: 'interest', country_scope: 'both', members_count: 312, is_private: false, created_at: '2026-03-01' },
    { id: '5', name: 'AgriTech', description: 'Агро-технологии и продовольствие', type: 'industry', country_scope: 'both', members_count: 67, is_private: false, created_at: '2026-03-10' },
  ],
  projects: [],
  connections: [],
  notifications: [],
  tender_applications: [],
};

// ─── Middleware ───────────────────────────────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ─── AUTH ─────────────────────────────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  const { email, password, firstName, lastName, country, userType } = req.body;
  if (db.users.find(u => u.email === email))
    return res.status(400).json({ error: 'Email уже зарегистрирован' });

  const hashed = await bcrypt.hash(password, 10);
  const userId = uuidv4();
  const profileId = uuidv4();

  const user = { id: userId, email, password: hashed, country, user_type: userType || 'individual', role: 'user', profile_id: profileId, created_at: new Date().toISOString() };
  const profile = { id: profileId, user_id: userId, first_name: firstName, last_name: lastName, avatar_url: null, bio: '', city: '', expertise: [], goals: [], test_score: null, track: null, verified: false };

  db.users.push(user);
  db.profiles.push(profile);

  const token = jwt.sign({ id: userId, email, role: 'user' }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, user: { id: userId, email, country, userType, profile } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(400).json({ error: 'Пользователь не найден' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: 'Неверный пароль' });

  const profile = db.profiles.find(p => p.user_id === user.id);
  const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, user: { id: user.id, email: user.email, country: user.country, userType: user.user_type, role: user.role, profile } });
});

app.get('/api/auth/me', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const profile = db.profiles.find(p => p.user_id === user.id);
  const { password, ...safeUser } = user;
  res.json({ ...safeUser, profile });
});

// ─── ONBOARDING / TEST ────────────────────────────────────────────────────────
const testQuestions = [
  { id: 1, text: 'Что такое MVP (Minimum Viable Product)?', type: 'single', options: [{ id: 'a', text: 'Минимально жизнеспособный продукт для проверки гипотезы', is_correct: true }, { id: 'b', text: 'Самый дорогой продукт', is_correct: false }, { id: 'c', text: 'Маркетинговая стратегия', is_correct: false }, { id: 'd', text: 'Тип юридического лица', is_correct: false }] },
  { id: 2, text: 'Что такое unit-экономика?', type: 'single', options: [{ id: 'a', text: 'Экономика одной транзакции или клиента', is_correct: true }, { id: 'b', text: 'Бухгалтерский учёт', is_correct: false }, { id: 'c', text: 'Банковский кредит', is_correct: false }, { id: 'd', text: 'Налоговая система', is_correct: false }] },
  { id: 3, text: 'Что такое кэш-флоу (Cash Flow)?', type: 'single', options: [{ id: 'a', text: 'Движение денежных средств в компании', is_correct: true }, { id: 'b', text: 'Иностранная валюта', is_correct: false }, { id: 'c', text: 'Кредитная история', is_correct: false }, { id: 'd', text: 'Финансовый план', is_correct: false }] },
  { id: 4, text: 'Что такое CAC (Customer Acquisition Cost)?', type: 'single', options: [{ id: 'a', text: 'Стоимость привлечения одного клиента', is_correct: true }, { id: 'b', text: 'Доход от клиента', is_correct: false }, { id: 'c', text: 'Налог на прибыль', is_correct: false }, { id: 'd', text: 'Тип договора', is_correct: false }] },
  { id: 5, text: 'Как называется документ для привлечения инвестиций?', type: 'single', options: [{ id: 'a', text: 'Питч-дек (Pitch Deck)', is_correct: true }, { id: 'b', text: 'Трудовой договор', is_correct: false }, { id: 'c', text: 'Устав компании', is_correct: false }, { id: 'd', text: 'Декларация', is_correct: false }] },
  { id: 6, text: 'У вас есть бизнес-идея?', type: 'idea', options: [{ id: 'yes', text: 'Да, есть конкретная идея' }, { id: 'partial', text: 'Есть направление, но не оформлено' }, { id: 'no', text: 'Нет, ищу идею' }] },
  { id: 7, text: 'На какой стадии ваша идея?', type: 'stage', options: [{ id: 'thought', text: 'Просто мысль' }, { id: 'concept', text: 'Есть концепция' }, { id: 'prototype', text: 'Есть прототип / MVP' }, { id: 'product', text: 'Работающий продукт' }] },
];

app.get('/api/onboarding/test', (req, res) => res.json(testQuestions));

app.post('/api/onboarding/test', auth, (req, res) => {
  const { answers } = req.body;
  let correct = 0, total = 0;
  let hasIdea = false, stage = 'thought';

  answers.forEach(ans => {
    const q = testQuestions.find(q => q.id === ans.questionId);
    if (!q) return;
    if (q.type === 'single') {
      total++;
      const opt = q.options.find(o => o.id === ans.answerId);
      if (opt?.is_correct) correct++;
    } else if (q.type === 'idea') {
      hasIdea = ans.answerId === 'yes' || ans.answerId === 'partial';
    } else if (q.type === 'stage') {
      stage = ans.answerId;
    }
  });

  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  let track = 'learning';
  if (score >= 70 && hasIdea) track = 'accelerator';
  else if (score >= 30 || hasIdea) track = 'incubator';

  const profile = db.profiles.find(p => p.user_id === req.user.id);
  if (profile) { profile.test_score = score; profile.track = track; }

  res.json({ score, track, correct, total, hasIdea, stage });
});

app.patch('/api/users/me/track', auth, (req, res) => {
  const { track } = req.body;
  const profile = db.profiles.find(p => p.user_id === req.user.id);
  if (profile) profile.track = track;
  res.json({ track });
});

// ─── COURSES ──────────────────────────────────────────────────────────────────
app.get('/api/courses', (req, res) => {
  const { level, category, country } = req.query;
  let courses = db.courses.filter(c => c.published);
  if (level) courses = courses.filter(c => c.level === level);
  if (category) courses = courses.filter(c => c.category === category);
  if (country) courses = courses.filter(c => c.country_access.includes(country));
  res.json(courses);
});

app.get('/api/courses/:id', (req, res) => {
  const course = db.courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Not found' });
  res.json(course);
});

// ─── PROJECTS ────────────────────────────────────────────────────────────────
app.get('/api/projects', auth, (req, res) => {
  const projects = db.projects.filter(p => p.owner_id === req.user.id);
  res.json(projects);
});

app.post('/api/projects', auth, (req, res) => {
  const project = { id: uuidv4(), owner_id: req.user.id, ...req.body, tree_nodes: [], metrics: [], created_at: new Date().toISOString() };
  db.projects.push(project);
  res.json(project);
});

app.get('/api/projects/:id', auth, (req, res) => {
  const project = db.projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
});

app.patch('/api/projects/:id', auth, (req, res) => {
  const idx = db.projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.projects[idx] = { ...db.projects[idx], ...req.body };
  res.json(db.projects[idx]);
});

// Tree nodes
app.post('/api/projects/:id/tree/nodes', auth, (req, res) => {
  const project = db.projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: 'Not found' });
  const node = { id: uuidv4(), project_id: req.params.id, ...req.body, created_at: new Date().toISOString() };
  project.tree_nodes = project.tree_nodes || [];
  project.tree_nodes.push(node);
  res.json(node);
});

app.patch('/api/tree/nodes/:nodeId', auth, (req, res) => {
  for (const project of db.projects) {
    const idx = (project.tree_nodes || []).findIndex(n => n.id === req.params.nodeId);
    if (idx !== -1) {
      project.tree_nodes[idx] = { ...project.tree_nodes[idx], ...req.body };
      return res.json(project.tree_nodes[idx]);
    }
  }
  res.status(404).json({ error: 'Not found' });
});

app.delete('/api/tree/nodes/:nodeId', auth, (req, res) => {
  for (const project of db.projects) {
    const idx = (project.tree_nodes || []).findIndex(n => n.id === req.params.nodeId);
    if (idx !== -1) { project.tree_nodes.splice(idx, 1); return res.json({ ok: true }); }
  }
  res.status(404).json({ error: 'Not found' });
});

// ─── TENDERS ─────────────────────────────────────────────────────────────────
app.get('/api/tenders', (req, res) => {
  const { country, category, status } = req.query;
  let tenders = [...db.tenders];
  if (country) tenders = tenders.filter(t => t.country_from === country || t.country_for === country || t.country_for === 'both');
  if (category) tenders = tenders.filter(t => t.category === category);
  if (status) tenders = tenders.filter(t => t.status === status);
  res.json(tenders);
});

app.get('/api/tenders/:id', (req, res) => {
  const tender = db.tenders.find(t => t.id === req.params.id);
  if (!tender) return res.status(404).json({ error: 'Not found' });
  res.json(tender);
});

app.post('/api/tenders', auth, (req, res) => {
  const tender = { id: uuidv4(), creator_id: req.user.id, applications_count: 0, status: 'open', created_at: new Date().toISOString(), ...req.body };
  db.tenders.push(tender);
  res.json(tender);
});

app.post('/api/tenders/:id/applications', auth, (req, res) => {
  const app_entry = { id: uuidv4(), tender_id: req.params.id, applicant_id: req.user.id, status: 'submitted', submitted_at: new Date().toISOString(), ...req.body };
  db.tender_applications.push(app_entry);
  const tender = db.tenders.find(t => t.id === req.params.id);
  if (tender) tender.applications_count = (tender.applications_count || 0) + 1;
  res.json(app_entry);
});

app.get('/api/tenders/my/applications', auth, (req, res) => {
  const apps = db.tender_applications.filter(a => a.applicant_id === req.user.id);
  res.json(apps);
});

// ─── NETWORKS ────────────────────────────────────────────────────────────────
app.get('/api/networks', (req, res) => {
  const { type, country } = req.query;
  let networks = [...db.networks];
  if (type) networks = networks.filter(n => n.type === type);
  if (country) networks = networks.filter(n => n.country_scope === country || n.country_scope === 'both');
  res.json(networks);
});

app.post('/api/networks', auth, (req, res) => {
  const network = { id: uuidv4(), creator_id: req.user.id, members_count: 1, created_at: new Date().toISOString(), ...req.body };
  db.networks.push(network);
  res.json(network);
});

// ─── PROFILE ─────────────────────────────────────────────────────────────────
app.patch('/api/users/me/profile', auth, (req, res) => {
  const profile = db.profiles.find(p => p.user_id === req.user.id);
  if (!profile) return res.status(404).json({ error: 'Not found' });
  Object.assign(profile, req.body);
  res.json(profile);
});

app.get('/api/users/search', auth, (req, res) => {
  const { q } = req.query;
  const results = db.users
    .filter(u => u.id !== req.user.id)
    .map(u => {
      const profile = db.profiles.find(p => p.user_id === u.id);
      return { id: u.id, email: u.email, country: u.country, profile };
    })
    .filter(u => !q || u.email.includes(q) || `${u.profile?.first_name} ${u.profile?.last_name}`.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 20);
  res.json(results);
});

// ─── STATS ───────────────────────────────────────────────────────────────────
app.get('/api/stats', (req, res) => {
  res.json({
    users: db.users.length,
    tenders: db.tenders.length,
    networks: db.networks.length,
    courses: db.courses.length,
    projects: db.projects.length,
  });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
