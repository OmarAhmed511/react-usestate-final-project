import { useEffect, useMemo, useState } from 'react';
import HabitTracker from './HabitTracker.jsx';

const PRODUCT = {
  name: 'سماعات Nova Pro اللاسلكية',
  description: 'صوت نقي، عزل ضوضاء ذكي، وبطارية تدوم حتى 36 ساعة.',
  price: 49,
  oldPrice: 69,
};

const STARTER_TASKS = [
  { id: 1, title: 'مراجعة درس useState', done: true },
  { id: 2, title: 'تجربة بطاقة المنتج والكمية', done: false },
  { id: 3, title: 'رفع المشروع على GitHub', done: false },
];

const FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'done', label: 'المنجزة' },
  { value: 'remaining', label: 'المتبقية' },
];

const VIEWS = [
  { value: 'habits', label: '🔥 متتبع العادات' },
  { value: 'product', label: '🛒 بطاقة المنتج' },
  { value: 'todo', label: '✅ قائمة المهام' },
];

function loadTasks() {
  try {
    const saved = localStorage.getItem('usestate-final-tasks');
    return saved ? JSON.parse(saved) : STARTER_TASKS;
  } catch {
    return STARTER_TASKS;
  }
}

export default function App() {
  // State هي ذاكرة الـ Component: كل قيمة هنا تتذكّرها الواجهة وتعيد رسم نفسها عند تغيّرها.
  const [view, setView] = useState('habits');
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [addedMessage, setAddedMessage] = useState('');

  const [tasks, setTasks] = useState(loadTasks);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');

  const total = quantity * PRODUCT.price;
  const doneCount = tasks.filter((task) => task.done).length;
  const remainingCount = tasks.length - doneCount;

  const visibleTasks = useMemo(() => {
    if (filter === 'done') return tasks.filter((task) => task.done);
    if (filter === 'remaining') return tasks.filter((task) => !task.done);
    return tasks;
  }, [tasks, filter]);

  useEffect(() => {
    localStorage.setItem('usestate-final-tasks', JSON.stringify(tasks));
  }, [tasks]);

  function changeQuantity(step) {
    // Functional Update: القيمة الجديدة تعتمد على القيمة السابقة.
    setQuantity((previous) => Math.min(10, Math.max(1, previous + step)));
    setAddedMessage('');
  }

  function addToCart() {
    setCartCount((previous) => previous + quantity);
    setCartTotal((previous) => previous + total);
    setAddedMessage(`تمت إضافة ${quantity} ${quantity === 1 ? 'قطعة' : 'قطع'} إلى السلة بنجاح.`);
  }

  function addTask(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    // لا نعدّل المصفوفة القديمة؛ نصنع نسخة جديدة منها.
    setTasks((previous) => [...previous, { id: Date.now(), title, done: false }]);
    setNewTask('');
    setFilter('all');
  }

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  return (
    <main className="page">
      <header className="hero">
        <div>
          <span className="eyebrow">الخلاصة · React useState Hook</span>
          <h1>المشروع الختامي وخطوتك التالية</h1>
          <p>
            واجهة واحدة تتذكّر وتستجيب: متتبع عادات شهري، وبطاقة منتج بسلة،
            وقائمة مهام بفلترة وحفظ تلقائي.
          </p>
          <div className="concepts" aria-label="مفاهيم المشروع">
            <span>State = ذاكرة Component</span>
            <span>Setter = Re-render جديد</span>
            <span>Functional Update</span>
            <span>نسخة جديدة، لا تعديل مباشر</span>
          </div>
        </div>
        <div className="cart-summary" aria-live="polite">
          <span className="cart-icon" aria-hidden="true">🛒</span>
          <strong>{cartCount}</strong>
          <small>قطعة في السلة</small>
          <b>${cartTotal}</b>
        </div>
      </header>

      <nav className="view-tabs" aria-label="أقسام المشروع">
        {VIEWS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={view === item.value ? 'active' : ''}
            onClick={() => setView(item.value)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {view === 'habits' && <HabitTracker />}

      {view === 'product' && (
        <section className="single-grid">
          <article className="card product-card">
            <div className="section-heading">
              <span className="number">01</span>
              <div>
                <h2>مشروع مقترح</h2>
                <p>بطاقة منتج: كمية وسعر ومجموع وزر إضافة إلى السلة.</p>
              </div>
            </div>

            <div className="product-visual" aria-hidden="true">
              <div className="headphones">
                <span className="band" />
                <span className="cup cup-right" />
                <span className="cup cup-left" />
              </div>
              <span className="discount">خصم 29%</span>
            </div>

            <div className="product-info">
              <div>
                <h3>{PRODUCT.name}</h3>
                <p>{PRODUCT.description}</p>
              </div>
              <div className="price">
                <strong>${PRODUCT.price}</strong>
                <del>${PRODUCT.oldPrice}</del>
              </div>
            </div>

            <div className="quantity-row">
              <span>الكمية</span>
              <div className="quantity-control">
                <button type="button" onClick={() => changeQuantity(1)} aria-label="زيادة الكمية">+</button>
                <output aria-live="polite">{quantity}</output>
                <button type="button" onClick={() => changeQuantity(-1)} aria-label="إنقاص الكمية">−</button>
              </div>
              <small>الحد الأقصى 10 قطع</small>
            </div>

            <div className="total-row">
              <span>المجموع</span>
              <strong>${total}</strong>
            </div>

            <button className="primary-button" type="button" onClick={addToCart}>
              إضافة إلى السلة
            </button>
            {addedMessage && <p className="success" role="status">✓ {addedMessage}</p>}
          </article>
        </section>
      )}

      {view === 'todo' && (
        <section className="single-grid">
          <article className="card todo-card">
            <div className="section-heading">
              <span className="number green">02</span>
              <div>
                <h2>أو طوّر Todo</h2>
                <p>فلترة: الكل / المنجزة / المتبقية، وحفظ في localStorage.</p>
              </div>
            </div>

            <div className="stats">
              <div><strong>{tasks.length}</strong><span>كل المهام</span></div>
              <div><strong>{doneCount}</strong><span>منجزة</span></div>
              <div><strong>{remainingCount}</strong><span>متبقية</span></div>
            </div>

            <form className="task-form" onSubmit={addTask}>
              <label className="sr-only" htmlFor="new-task">مهمة جديدة</label>
              <input
                id="new-task"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="اكتب مهمة جديدة..."
                maxLength="80"
              />
              <button type="submit">إضافة</button>
            </form>

            <div className="filters" aria-label="فلترة المهام">
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={filter === item.value ? 'active' : ''}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <ul className="task-list">
              {visibleTasks.map((task) => (
                <li key={task.id} className={task.done ? 'done' : ''}>
                  <label>
                    <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                    <span className="check" aria-hidden="true">✓</span>
                    <span>{task.title}</span>
                  </label>
                  <button type="button" onClick={() => deleteTask(task.id)} aria-label={`حذف ${task.title}`}>
                    حذف
                  </button>
                </li>
              ))}
            </ul>

            {visibleTasks.length === 0 && (
              <p className="empty">لا توجد مهام هنا الآن. أضف مهمة جديدة وابدأ.</p>
            )}
          </article>
        </section>
      )}

      <section className="final-question">
        <span aria-hidden="true">✅</span>
        <div>
          <h2>سؤال أخير قبل أن تغادر</h2>
          <p><b>لماذا لا يكفي متغير عادي لبناء Counter؟</b></p>
          <p>
            لأن تغيير المتغير العادي لا يخبر React أن يعيد رسم الواجهة، بينما
            دالة التحديث في <code>useState</code> تحفظ القيمة الجديدة وتطلق
            Re-render بلقطة جديدة.
          </p>
        </div>
      </section>

      <footer>React useState Hook — مشروع ختامي صغير كامل</footer>
    </main>
  );
}
