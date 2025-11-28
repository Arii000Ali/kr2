import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { createTask } from '../api';
import { toast } from 'react-toastify';

const schema = yup.object({
  title: yup.string().required('Укажите название'),
  description: yup.string().required('Укажите описание'),
  priority: yup.string().oneOf(['normal', 'middle', 'high', 'low']).required()
});

export default function TaskForm({ onSuccess }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { priority: 'normal' }
  });

  const onSubmit = async (data) => {
    try {
      await createTask({ ...data, status: false });
      toast.success('Задача создана');
      reset();
      onSuccess?.();
    } catch {
      toast.error('Ошибка создания');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="task-form-create">
      <div className="form-row">
        <input
          {...register('title')}
          placeholder="Название"
          className="form-input-create"
        />
        {errors.title && <span className="error-text">*Укажите название</span>}
      </div>

      <div className="form-row">
        <input
          {...register('description')}
          placeholder="Описание"
          className="form-input-create"
        />
        {errors.description && <span className="error-text">*Укажите описание</span>}
      </div>

      <div className="form-row">
        <span className="priority-label">Приоритет</span>
        <div className="priority-buttons">
          {['normal', 'middle', 'high', 'low'].map(p => (
            <label key={p} className="priority-radio">
              <input
                type="radio"
                {...register('priority')}
                value={p}
                className="hidden-radio"
              />
              <span className={`priority-btn-create priority-${p}`}>
                {p === 'middle' ? 'Middle' : p.charAt(0).toUpperCase() + p.slice(1)}
              </span>
            </label>
          ))}
        </div>
        {errors.priority && <span className="error-text">*Укажите приоритет</span>}
      </div>

      <button type="submit" className="create-task-btn">
        Создать задачу
      </button>
    </form>
  );
}