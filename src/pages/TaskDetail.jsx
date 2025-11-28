import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getTask } from '../api';
import { toast } from 'react-toastify';

export default function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    getTask(id)
      .then(res => setTask(res.data))
      .catch(() => toast.error('Ошибка загрузки'));
  }, [id]);

  if (!task) return <div className="container">Загрузка...</div>;

  return (
    <div className="container">
      <Link to="/" style={{ color: '#2563eb', marginBottom: '1.5rem', display: 'inline-block' }}>
        ← Назад
      </Link>

      <div className="detail-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <h1>№{task.id} {task.title}</h1>
          <span className={`priority-tag priority-${task.priority}`}>
            {task.priority === 'middle' ? 'Middle' : task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </div>

        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>{task.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" checked={task.status} readOnly style={{ width: '1.25rem', height: '1.25rem' }} />
            <span>Выполнено</span>
          </div>
          <Link to={`/edit/${task.id}`} className="btn btn-secondary">
            Редактировать
          </Link>
        </div>
      </div>
    </div>
  );
}