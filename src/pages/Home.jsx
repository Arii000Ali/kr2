import { useState } from 'react';
import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList.jsx';
import TaskForm from '../components/TaskForm.jsx';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container">
      <header className="head" style={{display: 'flex', justifyContent: 'center', gap: '70px', margin: '54 auto'}}>
        <h1 className="cc">Task Manager</h1>
        <Link to="/about" className="link" style={{display: 'flex', textDecoration: 'none', color: 'black', fontSize: '20px',}}>О приложении</Link>
      </header>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-blue-600">Задачи</h2>
        <div className="flex gap-2 mb-6">
          {['all', 'active', 'completed'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full font-medium ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              {f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Выполненные'}
            </button>
          ))}
        </div>
        <TaskList filter={filter} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6 text-blue-600">Форма добавления</h2>
        {showForm ? (
          <TaskForm onSuccess={() => setShowForm(false)} />
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700"
          >
            Создать задачу
          </button>
        )}
      </section>
    </div>
  );
}