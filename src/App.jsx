import HabitTracker from './HabitTracker.jsx';

// صفحة واحدة فقط: مهام العادات اليومية، مبنية بـ React useState.
export default function App() {
  return (
    <main className="page">
      <HabitTracker />
      <footer>React useState Hook — متتبع العادات اليومية</footer>
    </main>
  );
}
