import { Link } from 'react-router-dom';


export default function About() {
  return (
    <div className="container">
      <header>
        <h1>Task Manager</h1>
        <Link to="/">О приложении</Link>
      </header>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>О приложении</h2>
        <p style={{ color: '#6b7280', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день — легко, удобно и без лишнего хаоса.
        </p>
        <Link to="/" className="btn btn-primary">перейти к задачам</Link>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
          <h3>01. Просто и эффективно</h3>
          <p style={{ color: '#6b7280' }}>Создавайте задачи, ставьте приоритеты и управляйте своим временем.</p>
        </div>
        <div className="about-card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
          <h3>02. Умный трекинг</h3>
          <p style={{ color: '#6b7280' }}>Система отслеживания помогает видеть прогресс и структурировать день.</p>
        </div>
        <div className="about-card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
          <h3>03. Современный дизайн</h3>
          <p style={{ color: '#6b7280' }}>Интерфейс, который идеально смотрится на любом устройстве.</p>
        </div>
        <div className="about-card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚙️</div>
          <h3>04. Персональные настройки</h3>
          <p style={{ color: '#6b7280' }}>Гибкие категории, напоминания и приоритеты — под вас.</p>
        </div>
      </div>
    </div>
  );
}