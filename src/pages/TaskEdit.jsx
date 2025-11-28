import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getTask, updateTask } from '../api';
import { toast } from 'react-toastify';

export default function TaskEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({ title: '', description: '', priority: 'normal' });

  useEffect(() => {
    getTask(id)
      .then(res => setTask(res.data))
      .catch(() => toast.error('Ошибка'));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateTask(id, task);
    toast.success('Задача обновлена');
    navigate('/');
  };

  return (
    <div className="container">
      <Link to={`/task/${id}`} style={{ color: '#2563eb', marginBottom: '1.5rem', display: 'inline-block' }}>
        ← Назад
      </Link>

      <div className="detail-card">
        <h1 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>№{id} Редактировать задачу</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              value={task.title}
              onChange={e => setTask({ ...task, title: e.target.value })}
              placeholder="Название"
            />
          </div>

          <div className="form-group">
            <textarea
              value={task.description}
              onChange={e => setTask({ ...task, description: e.target.value })}
              placeholder="Описание"
            />
          </div>

          <div className="priority-group">
            {['normal', 'middle', 'high', 'low'].map(p => (
              <label key={p} className="priority-option">
                <input
                  type="radio"
                  name="priority"
                  value={p}
                  checked={task.priority === p}
                  onChange={e => setTask({ ...task, priority: e.target.value })}
                  style={{ display: 'none' }}
                />
                <span className={`priority-btn priority-${p} ${task.priority === p ? 'selected' : ''}`}>
                  {p === 'middle' ? 'Middle' : p.charAt(0).toUpperCase() + p.slice(1)}
                </span>
              </label>
            ))}
          </div>

          <button type="submit" className="btn btn-primary">
            Сохранить изменения
          </button>
        </form>
      </div>
    </div>
  );
}