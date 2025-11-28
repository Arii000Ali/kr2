import { useState, useEffect } from 'react';
import { getTasks, deleteTask } from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function TaskList({ filter }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(res => setTasks(res.data));
  }, []);

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.status;
    if (filter === 'completed') return t.status;
    return true;
  });

  const handleDelete = async (id) => {
    if (confirm('Удалить задачу?')) {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      toast.success('Задача удалена');
    }
  };

  return (
    <div className="task-grid">
      {filtered.map(task => (
        <div key={task.id} className="task-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <h3>№{task.id} {task.title}</h3>
            <span className={`priority-tag priority-${task.priority}`}>
              {task.priority === 'middle' ? 'Middle' : task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>
          <p>{task.description}</p>
          <div className="task-actions" style={{ marginTop: '1rem' }}>
            <Link to={`/task/${task.id}`} className="btn btn-secondary">Открыть</Link>
            <Link to={`/edit/${task.id}`} className="btn btn-secondary">Изменить</Link>
            <button onClick={() => handleDelete(task.id)} className="btn btn-danger">Удалить</button>
          </div>
        </div>
      ))}
    </div>
  );
}