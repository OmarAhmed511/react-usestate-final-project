import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon, { HABIT_ICONS } from './icons.jsx';

const DEFAULT_HABITS = [
  { id: 'sport', name: 'رياضة', icon: 'dumbbell', color: '#34d399' },
  { id: 'quran', name: 'قراءة القرآن صفحتان يومياً', icon: 'book', color: '#4ade80' },
  { id: 'adhkar', name: 'أذكار الصباح والمساء', icon: 'moon', color: '#f472b6' },
];

const EMOJI_TO_ICON = {
  '🏃': 'dumbbell', '📖': 'book', '🌿': 'moon', '⭐': 'star', '📚': 'book',
  '💧': 'droplet', '🕌': 'moon', '💻': 'code', '🎯': 'target', '🧠': 'sparkles', '✍️': 'pen',
};
const normalizeIcon = (icon) => EMOJI_TO_ICON[icon] || icon || 'star';
const OLD_EXTRA_IDS = new Set(['learn', 'water', 'fajr', 'web', 'state', 'talk']);

const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

// ثلاث مهام أساسية، مع حفظ ما يضيفه المستخدم أو يحذفه بنفسه.
function loadHabits() {
  const saved = load('habit-tracker-habits', null);
  if (!Array.isArray(saved)) return DEFAULT_HABITS;
  const core = new Map(DEFAULT_HABITS.map((habit) => [habit.id, habit]));
  return saved
    .filter((habit) => habit && habit.id && habit.name && !OLD_EXTRA_IDS.has(habit.id))
    .map((habit) => ({ ...(core.get(habit.id) || {}), ...habit, icon: normalizeIcon(habit.icon) }));
}

function loadCompletions() {
  const saved = load('habit-tracker-completions', {});
  return Object.fromEntries(
    Object.entries(saved && typeof saved === 'object' ? saved : {})
      .filter(([id, dates]) => !OLD_EXTRA_IDS.has(id) && Array.isArray(dates)),
  );
}

function currentStreak(doneDates, today) {
  let streak = 0;
  const cursor = new Date(today);
  if (!doneDates.has(dateKey(cursor.getFullYear(), cursor.getMonth(), cursor.getDate()))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (doneDates.has(dateKey(cursor.getFullYear(), cursor.getMonth(), cursor.getDate()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function bestStreak(doneDates) {
  const sorted = [...doneDates].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const key of sorted) {
    const date = new Date(`${key}T12:00:00`);
    run = previous && (date - previous) / 86400000 === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = date;
  }
  return best;
}

export default function HabitTracker() {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [habits, setHabits] = useState(loadHabits);
  const [completions, setCompletions] = useState(loadCompletions);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [savedAt, setSavedAt] = useState('');
  const [alertBox, setAlertBox] = useState(null);
  const [toast, setToast] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('star');
  const [editing, setEditing] = useState(null);
  const [editName, setEditName] = useState('');
  const [editIcon, setEditIcon] = useState('star');
  const [editError, setEditError] = useState('');
  const [celebrate, setCelebrate] = useState(false);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
  const todayKey = dateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();

  useEffect(() => {
    localStorage.setItem('habit-tracker-habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('habit-tracker-completions', JSON.stringify(completions));
  }, [completions]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!celebrate) return undefined;
    const timer = setTimeout(() => setCelebrate(false), 4200);
    return () => clearTimeout(timer);
  }, [celebrate]);

  useEffect(() => {
    const handler = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const habitStats = useMemo(() => habits.map((habit) => {
    const doneDates = new Set(completions[habit.id] || []);
    const doneThisMonth = days.filter((day) => doneDates.has(dateKey(year, month, day))).length;
    return {
      ...habit,
      doneDates,
      doneThisMonth,
      percent: daysInMonth ? Math.round((doneThisMonth / daysInMonth) * 100) : 0,
      streak: currentStreak(doneDates, today),
      best: bestStreak(doneDates),
    };
  }), [habits, completions, daysInMonth, month, today, year]);

  const completedToday = habitStats.filter((habit) => habit.doneDates.has(todayKey)).length;
  const bestOverall = Math.max(0, ...habitStats.map((habit) => habit.best));
  const totalDoneThisMonth = habitStats.reduce((sum, habit) => sum + habit.doneThisMonth, 0);
  const completionRate = habits.length
    ? Math.round((totalDoneThisMonth / (habits.length * daysInMonth)) * 100)
    : 0;

  const perfectStreak = useMemo(() => {
    if (!habits.length) return 0;
    let streak = 0;
    const cursor = new Date(today);
    const allDone = (date) => habits.every((habit) => (
      (completions[habit.id] || []).includes(dateKey(date.getFullYear(), date.getMonth(), date.getDate()))
    ));
    if (!allDone(cursor)) cursor.setDate(cursor.getDate() - 1);
    while (allDone(cursor)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }, [habits, completions, today]);

  const celebrationFlakes = useMemo(() => (
    celebrate
      ? Array.from({ length: 70 }, (_, index) => ({
          id: index,
          left: Math.random() * 100,
          size: 4 + Math.random() * 8,
          delay: Math.random() * 0.9,
          duration: 2.2 + Math.random() * 1.8,
          drift: -60 + Math.random() * 120,
          opacity: 0.55 + Math.random() * 0.45,
        }))
      : []
  ), [celebrate]);

  function moveMonth(step) {
    setViewDate((previous) => new Date(previous.getFullYear(), previous.getMonth() + step, 1));
  }

  // الحفظ فوري ومتزامن لحظة الضغط على المربع، فلا تضيع أي علامة
  // حتى لو أُغلقت الصفحة مباشرة بعدها. العلامة تبقى محفوظة في الجهاز
  // ولا تزول إلا إذا ضغط المستخدم المربع نفسه مرة ثانية أو إعادة تعيين.
  function persistCompletions(next) {
    localStorage.setItem('habit-tracker-completions', JSON.stringify(next));
    setCompletions(next);
    setSavedAt(new Date().toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  }

  function persistHabits(next) {
    localStorage.setItem('habit-tracker-habits', JSON.stringify(next));
    setHabits(next);
  }

  function toggleDay(habitId, day) {
    const key = dateKey(year, month, day);
    const done = new Set(completions[habitId] || []);
    const wasDone = done.has(key);
    if (wasDone) done.delete(key);
    else done.add(key);
    const next = { ...completions, [habitId]: [...done].sort() };
    persistCompletions(next);
    // احتفال ثلجي فقط لحظة إكمال كل مهام اليوم.
    if (!wasDone && key === todayKey && habits.length > 0
      && habits.every((habit) => (next[habit.id] || []).includes(todayKey))) {
      setCelebrate(true);
    }
  }

  function downloadBackup() {
    const backup = JSON.stringify({ habits, completions }, null, 2);
    const url = URL.createObjectURL(new Blob([backup], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'habit-tracker-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  async function restoreBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.habits) || typeof data.completions !== 'object' || data.completions === null) throw new Error('bad backup');
      persistHabits(data.habits.filter((habit) => habit && habit.id && habit.name && !OLD_EXTRA_IDS.has(habit.id)));
      persistCompletions(Object.fromEntries(
        Object.entries(data.completions).filter(([id, dates]) => !OLD_EXTRA_IDS.has(id) && Array.isArray(dates)),
      ));
      setToast('تمت استعادة النسخة الاحتياطية بنجاح ✓');
    } catch {
      setAlertBox({
        icon: 'alert',
        title: 'ملف غير صالح',
        message: 'ملف النسخة الاحتياطية غير صالح. اختر ملف النسخة الذي نزّلته من هذا الموقع.',
        confirmLabel: 'حسناً',
        danger: false,
        onConfirm: null,
      });
    }
  }

  function addHabit(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    persistHabits([
      ...habits,
      { id: `habit-${Date.now()}`, name, icon: newIcon, color: '#a78bfa' },
    ]);
    setNewName('');
    setNewIcon('star');
    setShowForm(false);
    setToast(`تمت إضافة مهمة «${name}» بنجاح ✓`);
  }

  function startEdit(habit) {
    setEditing(habit);
    setEditName(habit.name);
    setEditIcon(normalizeIcon(habit.icon));
    setEditError('');
  }

  function saveEdit(event) {
    event.preventDefault();
    const name = editName.trim();
    if (!name) {
      setEditError('اكتب اسم المهمة أولاً.');
      return;
    }
    if (habits.some((habit) => habit.id !== editing.id && habit.name.trim() === name)) {
      setEditError('يوجد مهمة بنفس الاسم، اختر اسماً آخر.');
      return;
    }
    persistHabits(habits.map((habit) => (
      habit.id === editing.id ? { ...habit, name, icon: editIcon } : habit
    )));
    setEditing(null);
    setToast(`تم تعديل المهمة إلى «${name}» ✓`);
  }

  function deleteHabit(habit) {
    setAlertBox({
      icon: 'trash',
      title: 'حذف المهمة؟',
      message: `سيتم حذف مهمة «${habit.name}» وكل علامات إنجازها نهائياً.`,
      confirmLabel: 'نعم، احذفها',
      danger: true,
      onConfirm: () => {
        persistHabits(habits.filter((item) => item.id !== habit.id));
        const next = { ...completions };
        delete next[habit.id];
        persistCompletions(next);
        setToast(`تم حذف مهمة «${habit.name}» ✓`);
      },
    });
  }

  function resetAll() {
    setAlertBox({
      icon: 'reset',
      title: 'إعادة تعيين الإنجاز؟',
      message: 'سيتم مسح كل علامات الإنجاز في كل الشهور، وستبقى العادات كما هي.',
      confirmLabel: 'نعم، إعادة تعيين',
      danger: true,
      onConfirm: () => {
        persistCompletions({});
        setToast('تمت إعادة تعيين كل علامات الإنجاز ✓');
      },
    });
  }

  async function installApp() {
    if (installPrompt) {
      await installPrompt.prompt();
      setInstallPrompt(null);
      return;
    }
    setAlertBox({
      icon: 'phone',
      title: 'تثبيت التطبيق',
      message: 'افتح قائمة المتصفح ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»، وسيظهر متتبع العادات كتطبيق على جهازك.',
      confirmLabel: 'فهمت',
      danger: false,
      onConfirm: null,
    });
  }

  return (
    <section className="habit-app">
      <div className="habit-toolbar">
        <div className="habit-title">
          <span className="live-dot" aria-hidden="true" />
          <h2>Habit Tracker</h2>
        </div>

        <div className="toolbar-actions">
          <div className="month-switcher" aria-label="اختيار الشهر">
            <button type="button" onClick={() => moveMonth(-1)} aria-label="الشهر السابق">‹</button>
            <strong>{MONTHS[month]} {year}</strong>
            <button type="button" onClick={() => moveMonth(1)} aria-label="الشهر التالي">›</button>
          </div>
          <button className="reset-button" type="button" onClick={resetAll}><Icon name="reset" size={17} /> إعادة تعيين</button>
          <button className="install-button" type="button" onClick={installApp}><Icon name="phone" size={17} /> تثبيت التطبيق</button>
          <button className="add-habit-button" type="button" onClick={() => setShowForm((value) => !value)}>
            {showForm ? 'إغلاق' : <><Icon name="plus" size={17} /> إضافة مهمة</>}
          </button>
        </div>
      </div>

      {showForm && (
        <form className="habit-form" onSubmit={addHabit}>
          <label>
            اسم المهمة
            <input
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="مثال: مراجعة درس اليوم"
              autoFocus
            />
          </label>
          <div className="icon-picker-wrap">
            <span>الأيقونة</span>
            <div className="icon-picker" role="radiogroup" aria-label="اختيار الأيقونة">
              {HABIT_ICONS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={newIcon === key}
                  aria-label={label}
                  title={label}
                  className={newIcon === key ? 'selected' : ''}
                  onClick={() => setNewIcon(key)}
                >
                  <Icon name={key} size={20} />
                </button>
              ))}
            </div>
          </div>
          <button type="submit">إضافة المهمة</button>
        </form>
      )}

      <div className="habit-stats">
        <article><strong className="purple">{habits.length}</strong><span>إجمالي العادات</span></article>
        <article><strong className="green">{completedToday}</strong><span>مكتملة اليوم</span></article>
        <article><strong className="orange">{bestOverall}</strong><span className="stat-label"><Icon name="flame" size={16} /> أفضل سلسلة</span></article>
        <article><strong className="blue">{completionRate}%</strong><span>معدل الإنجاز</span></article>
      </div>

      <div className="habit-table-wrap">
        <table className="habit-table">
          <thead>
            <tr>
              <th className="habit-column">العادة</th>
              <th className="meta-column">نسبة %</th>
              <th className="meta-column">السلسلة</th>
              {days.map((day) => {
                const weekday = WEEKDAYS[new Date(year, month, day).getDay()];
                const isToday = isCurrentMonth && day === today.getDate();
                return (
                  <th key={day} className={`day-column ${isToday ? 'today-column' : ''}`}>
                    <span>{day}</span>
                    <small>{weekday}</small>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {habitStats.map((habit) => (
              <tr key={habit.id}>
                <th className="habit-column" scope="row">
                  <span className="habit-icon" style={{ background: `${habit.color}22`, color: habit.color }}><Icon name={normalizeIcon(habit.icon)} size={20} /></span>
                  <span className="habit-name">{habit.name}</span>
                  <button
                    type="button"
                    className="edit-habit"
                    onClick={() => startEdit(habit)}
                    aria-label={`تعديل مهمة ${habit.name}`}
                    title="تعديل المهمة"
                  >
                    <Icon name="pencil" size={16} />
                  </button>
                  <button
                    type="button"
                    className="delete-habit"
                    onClick={() => deleteHabit(habit)}
                    aria-label={`حذف مهمة ${habit.name}`}
                    title="حذف المهمة"
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </th>
                <td className="meta-column percent" style={{ color: habit.color }}>{habit.percent}%</td>
                <td className="meta-column"><span className="streak-badge">{habit.streak}</span></td>
                {days.map((day) => {
                  const key = dateKey(year, month, day);
                  const done = habit.doneDates.has(key);
                  const isToday = isCurrentMonth && day === today.getDate();
                  return (
                    <td key={day} className={`day-column ${isToday ? 'today-column' : ''}`}>
                      <button
                        type="button"
                        className={`day-check ${done ? 'done' : ''} ${isToday ? 'today' : ''}`}
                        style={done ? { background: habit.color, borderColor: habit.color } : undefined}
                        onClick={() => toggleDay(habit.id, day)}
                        aria-pressed={done}
                        aria-label={`${habit.name} يوم ${day}: ${done ? 'منجزة' : 'غير منجزة'}`}
                      >
                        {done ? <Icon name="check" size={15} /> : ''}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="habit-footer">
        <p className="habit-note">
          اضغط أي مربع لتسجيل الإنجاز، فيُحفظ فوراً في جهازك ويبقى موجوداً عند رجوعك،
          ولا يزول إلا إذا ضغطت المربع نفسه مرة ثانية.
          {savedAt && <span className="saved-badge"><Icon name="check" size={14} /> تم الحفظ {savedAt}</span>}
        </p>
        <div className="backup-actions">
          <button type="button" onClick={downloadBackup}><Icon name="download" size={16} /> نسخة احتياطية</button>
          <label>
            <Icon name="upload" size={16} /> استعادة نسخة
            <input type="file" accept="application/json" onChange={restoreBackup} hidden />
          </label>
        </div>
      </div>

      {createPortal(<>
        {toast && <div className="toast" role="status">{toast}</div>}

      {celebrate && (
        <div className="celebration" role="status" onClick={() => setCelebrate(false)}>
          {celebrationFlakes.map((flake) => (
            <span
              key={flake.id}
              className="celebration-flake"
              style={{
                left: `${flake.left}%`,
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
                animationDelay: `${flake.delay}s`,
                animationDuration: `${flake.duration}s`,
                '--drift': `${flake.drift}px`,
              }}
            />
          ))}
          <div className="celebration-card">
            <span className="celebration-icon"><Icon name="snow" size={34} /></span>
            <h3>أكملت كل مهام اليوم</h3>
            <p>
              أحسنت يا بطل، يوم كامل بلا نقص.
              {perfectStreak > 1 ? ` هذه ${perfectStreak} أيام كاملة ورا بعض.` : ''}
            </p>
          </div>
        </div>
      )}

      {editing && (
        <div className="alert-overlay" role="presentation" onClick={() => setEditing(null)}>
          <form
            className="alert-card edit-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-title"
            onClick={(event) => event.stopPropagation()}
            onSubmit={saveEdit}
          >
            <span className="alert-icon" aria-hidden="true"><Icon name="pencil" size={26} /></span>
            <h3 id="edit-title">تعديل المهمة</h3>
            <p>غيّر الاسم والأيقونة، وستبقى كل علامات الإنجاز كما هي.</p>
            <label className="edit-field">
              اسم المهمة
              <input
                value={editName}
                onChange={(event) => { setEditName(event.target.value); setEditError(''); }}
                autoFocus
              />
            </label>
            <div className="edit-field">
              <span>الأيقونة</span>
              <div className="icon-picker" role="radiogroup" aria-label="اختيار الأيقونة">
                {HABIT_ICONS.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={editIcon === key}
                    aria-label={label}
                    title={label}
                    className={editIcon === key ? 'selected' : ''}
                    onClick={() => setEditIcon(key)}
                  >
                    <Icon name={key} size={20} />
                  </button>
                ))}
              </div>
            </div>
            {editError && <p className="edit-error" role="alert">{editError}</p>}
            <div className="alert-actions">
              <button type="button" className="alert-cancel" onClick={() => setEditing(null)}>إلغاء</button>
              <button type="submit" className="alert-confirm">حفظ التعديل</button>
            </div>
          </form>
        </div>
      )}

      {alertBox && (
        <div className="alert-overlay" role="presentation" onClick={() => setAlertBox(null)}>
          <div
            className="alert-card"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="alert-title"
            onClick={(event) => event.stopPropagation()}
          >
            <span className={`alert-icon ${alertBox.danger ? 'danger' : ''}`} aria-hidden="true">
              <Icon name={alertBox.icon} size={26} />
            </span>
            <h3 id="alert-title">{alertBox.title}</h3>
            <p>{alertBox.message}</p>
            <div className="alert-actions">
              {alertBox.onConfirm && (
                <button type="button" className="alert-cancel" onClick={() => setAlertBox(null)}>
                  إلغاء
                </button>
              )}
              <button
                type="button"
                autoFocus
                className={alertBox.danger ? 'alert-confirm danger' : 'alert-confirm'}
                onClick={() => {
                  alertBox.onConfirm?.();
                  setAlertBox(null);
                }}
              >
                {alertBox.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
      </>, document.body)}
    </section>
  );
}
