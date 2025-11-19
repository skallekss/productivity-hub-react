import React, { useState, useMemo } from 'react';
import { Plus, Trash2, CheckCircle, Circle, Filter } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Task } from '../types';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks-data', []);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('medium');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      priority: newTaskPriority,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch =
        filterStatus === 'all'
          ? true
          : filterStatus === 'completed'
          ? task.completed
          : !task.completed;
      const priorityMatch =
        filterPriority === 'all' ? true : task.priority === filterPriority;
      return statusMatch && priorityMatch;
    });
  }, [tasks, filterStatus, filterPriority]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percent };
  }, [tasks]);

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'high': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
      case 'low': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Задачи</h1>
        <p className="text-slate-500 dark:text-slate-400">Управляйте своими делами и достигайте целей.</p>
      </header>

      {/* Статистика */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Прогресс дня</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">{stats.percent}%</span>
            <span className="text-sm text-slate-500">выполнено</span>
          </div>
        </div>
        <div className="w-32 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary-500 transition-all duration-500 ease-out"
            style={{ width: `${stats.percent}%` }}
          />
        </div>
      </div>

      {/* Форма добавления */}
      <form onSubmit={addTask} className="bg-white dark:bg-slate-800 rounded-2xl p-2 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Что нужно сделать?"
          className="flex-1 bg-transparent border-none px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-0 focus:outline-none"
        />
        <div className="flex items-center gap-2 px-2">
          <select
            value={newTaskPriority}
            onChange={(e) => setNewTaskPriority(e.target.value as Task['priority'])}
            className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
          <button
            type="submit"
            className="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-xl transition-colors flex items-center justify-center shadow-lg shadow-primary-600/20"
          >
            <Plus size={20} />
          </button>
        </div>
      </form>

      {/* Фильтры */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl overflow-hidden">
          {(['all', 'active', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {status === 'all' ? 'Все' : status === 'active' ? 'В работе' : 'Готово'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-slate-400" />
          <select
             value={filterPriority}
             onChange={(e) => setFilterPriority(e.target.value as any)}
             className="bg-transparent text-sm font-medium text-slate-600 dark:text-slate-400 border-none focus:ring-0 cursor-pointer"
          >
            <option value="all">Любой приоритет</option>
            <option value="high">Высокий</option>
            <option value="medium">Средний</option>
            <option value="low">Низкий</option>
          </select>
        </div>
      </div>

      {/* Список */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 opacity-50">
            <p>Задач не найдено</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`group flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md hover:border-primary-200 dark:hover:border-primary-900 ${
                task.completed ? 'opacity-60' : ''
              }`}
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`flex-shrink-0 transition-colors ${
                  task.completed ? 'text-primary-500' : 'text-slate-300 dark:text-slate-600 hover:text-primary-500'
                }`}
              >
                {task.completed ? <CheckCircle size={24} className="fill-current" /> : <Circle size={24} />}
              </button>
              
              <div className="flex-1 min-w-0">
                <p className={`text-lg font-medium truncate ${
                  task.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'
                }`}>
                  {task.title}
                </p>
              </div>

              <div className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                {task.priority === 'low' ? 'Low' : task.priority === 'medium' ? 'Med' : 'High'}
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-slate-300 hover:text-red-500 transition-colors p-2 opacity-0 group-hover:opacity-100"
                aria-label="Удалить"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;