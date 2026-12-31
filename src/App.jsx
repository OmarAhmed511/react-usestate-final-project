import HabitTracker from './HabitTracker.jsx';
import Snowfall from './Snowfall.jsx';

// صفحة واحدة فقط: مهام العادات اليومية، مبنية بـ React useState.
export default function App() {
  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <Snowfall />
      <main className="page">
        <HabitTracker />
        <footer>❄️ React useState Hook — متتبع العادات اليومية</footer>
      </main>
    </>
  );
}
